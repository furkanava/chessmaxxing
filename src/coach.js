var name = (p) => pieces[p].toLocaleLowerCase("tr-TR");
var object = { q: "veziri", r: "kaleyi", n: "atı", b: "fili", p: "piyonu", k: "şahı" };
var mine = { q: "vezirini", r: "kaleni", n: "atını", b: "filini", p: "piyonunu", k: "şahını" };
var label = (m) => displaySAN(m.san);
var cost = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };
var king = (b, color) => b.findPiece({ type: "k", color })[0];
var checking = (m) => /[+#]$/.test(m?.san);
var mates = (m) => m?.san.endsWith("#");
var legal = (b, lan) => b.moves({ verbose: true }).find((m) => m.lan === lan);
var mateCount = (n) => n === 1 ? "tek" : String(n);
function lineFrom(fen, result) {
  if (!result?.best) return [];
  const board = new Chess(fen), out = [];
  const line = result.pv?.[0] === result.best ? result.pv : [result.best];
  for (const code of line.slice(0, 5)) {
    if (board.isGameOver()) break;
    const move = legal(board, code);
    if (!move) break;
    out.push(board.move(move.san));
  }
  return out;
}
function guardedAfter(capture) {
  return new Chess(capture.after).moves({ verbose: true }).some((m) => m.to === capture.to && m.captured);
}
function targets2(m) {
  const b = new Chess(m.after);
  return b.board().flat().filter((p) => p && p.color !== m.color && p.type !== "k" && b.attackers(p.square, m.color).includes(m.to)).sort((a, b2) => cost[b2.type] - cost[a.type]);
}
function matePath(m) {
  const b = new Chess(m.after), sq = king(b, other(m.color));
  const attacker = b.attackers(sq, m.color).find((s) => s === m.to) || b.attackers(sq, m.color)[0];
  return { attacker, sq };
}
function mateText(m, opponent = false) {
  const { attacker, sq } = matePath(m);
  const unit = new Chess(m.after).get(attacker);
  return `${pieces[unit.type]} ${attacker} karesinden ${sq} karesindeki şaha saldırıyor. Şah kaçamıyor. ${opponent ? "Saldırıyı durduramıyorsun." : "Rakip saldırıyı durduramıyor."}`;
}
function lineSquares(from, to) {
  const x = to.charCodeAt(0) - from.charCodeAt(0), y = +to[1] - Number(from[1]);
  if (x && y && Math.abs(x) !== Math.abs(y)) return [];
  const path = [];
  for (let i = 1; i < Math.max(Math.abs(x), Math.abs(y)); i++)
    path.push(String.fromCharCode(from.charCodeAt(0) + Math.sign(x) * i) + (+from[1] + Math.sign(y) * i));
  return path;
}
function mateCause(played, counter) {
  const { attacker, sq } = matePath(counter);
  const ray = lineSquares(attacker, sq);
  if (played.piece === "p" && Math.abs(+played.from[1] - played.to[1]) === 2) {
    const skipped = played.from[0] + (+played.from[1] + Number(played.to[1])) / 2;
    if (ray.includes(skipped)) return `Piyonu iki kare sürünce ${skipped} karesini geçtin. Artık o piyonla ${attacker}–${sq} hattını kapatamazsın.`;
  }
  if (ray.includes(played.from)) return `${played.from} karesini boşalttığında şahına giden ${attacker}–${sq} hattı açıldı. Rakip bunu ${label(counter)} ile kullanıyor.`;
  const b = new Chess(counter.after);
  const support = b.attackers(attacker, counter.color)[0];
  if (support && b.attackers(attacker, played.color).includes(sq)) {
    return `${support} karesindeki ${name(b.get(support).type)} ${attacker} karesini koruyor. Bu yüzden şahın, ${label(counter)} sonrasında saldıran taşı alamıyor.`;
  }
  if (counter.captured) return `${counter.to} karesindeki ${mine[counter.captured]} kaybetmek şahına giden yolu açıyor. ${label(counter)} hamlesini önlemeliydin.`;
  return `${label(played)} sonrasında ${label(counter)} mat ediyor. Hamleni yapmadan önce rakibin şah çekebileceği karelere bak.`;
}
function defensiveIdea(b, threat) {
  if (!threat) return null;
  const response = legal(b, threat.lan);
  if (mates(threat)) {
    if (!response) {
      if (b.isCheck()) return { text: "Şah çektiğin için rakip önce şahını kurtarmak zorunda. Mat hamlesini hemen oynayamıyor." };
      return { text: `Rakip artık ${threat.from} → ${threat.to} hamlesini oynayamıyor. Böylece bu mat tehdidini ortadan kaldırıyorsun.` };
    }
    if (!checking(response)) return { text: `Rakip ${label(response)} oynasa bile artık şah çekemiyor. Şahın saldırı hattının dışında kalıyor.`, line: [response] };
    const defenses = new Chess(response.after).moves({ verbose: true });
    const defense = defenses.find((r) => r.to === response.to && r.captured) || defenses.find((r) => r.piece !== "k") || defenses[0];
    if (defense) {
      const method = defense.to === response.to ? "saldıran taşı alabilirsin" : defense.piece === "k" ? "şahını kaçırabilirsin" : "araya taş koyabilirsin";
      return { text: `${label(response)} gelirse ${label(defense)} ile ${method}. Böylece tek hamlede matı önlüyorsun.`, line: [response, defense] };
    }
  }
  if (threat.captured) {
    if (!b.get(threat.to) && !threat.isEnPassant()) return { text: `${threat.to} karesinde rakibin hemen alabileceği bir taş bırakmıyorsun.` };
    if (!response && b.get(threat.to)?.type === threat.captured)
      return { text: `Rakip artık ${threat.from} karesinden ${threat.to} karesindeki ${mine[threat.captured]} alamıyor.` };
    if (response?.captured && !guardedAfter(threat)) {
      const recapture = new Chess(response.after).moves({ verbose: true }).find((m) => m.to === response.to && m.captured);
      if (recapture) return { text: `${label(response)} gelirse ${label(recapture)} ile geri alabilirsin. ${threat.to} artık savunuluyor.`, line: [response, recapture] };
    }
  }
  return null;
}
function explainMove(m) {
  const b = new Chess(m.after);
  if (mates(m)) return mateText(m);
  if (m.promotion) return `Piyonu ${m.to} karesinde ${name(m.promotion)} yapıyorsun. Yeni taşının kontrol ettiği karelere bak.`;
  if (m.san.startsWith("O")) return "Rok yaparak şahını merkezden uzaklaştırıp kaleni oyuna sokuyorsun.";
  if (m.captured) {
    if (m.isEnPassant()) return "Rakibin iki kare ilerleyen piyonunu geçerken alıyorsun. Bu hakkı yalnızca bu hamlede kullanabilirsin.";
    return `${m.to} karesindeki ${object[m.captured]} alıyorsun.${checking(m) ? " Aynı anda şah çektiğin için rakibin cevapları sınırlı." : !guardedAfter(m) ? " Rakip bu karede hemen geri alamıyor." : " Geri alıştan sonra kalan taşları karşılaştır."}`;
  }
  const prey = targets2(m);
  if (checking(m) && prey.length && cost[prey[0].type] >= 3)
    return `Şah çekerken ${prey[0].square} karesindeki ${object[prey[0].type]} de hedef alıyorsun. Rakip ilk olarak şahını kurtarmalı.`;
  if (checking(m)) return `Şah çekerek rakibi savunmaya zorluyorsun. Rakibin ${b.moves().length} yasal cevabı var.`;
  const fromCheck = new Chess(m.before).inCheck();
  if (fromCheck) return m.piece === "k" ? `Şahın ${m.to} karesinde saldırıdan çıkıyor.` : `${m.to} karesine girerek şahına uzanan hattı kesiyorsun.`;
  const joint = prey.find((p) => p.type === "p" && b.attackers(p.square, m.color).length > 1 && b.attackers(p.square, p.color).includes(king(b, p.color)));
  if (joint) return `${m.to} karesinden ${joint.square} piyonuna ikinci bir saldırı ekliyorsun. Şahın yanındaki bu piyonu hangi taşların koruduğunu say.`;
  const center = ["d4", "e4", "d5", "e5"].filter((s) => b.attackers(s, m.color).includes(m.to));
  const developed = ["b", "n"].includes(m.piece) && m.from[1] === (m.color === "w" ? "1" : "8");
  if (prey.length && cost[prey[0].type] >= 3) return `${m.to} karesinden ${prey[0].square} karesindeki ${object[prey[0].type]} hedef alıyorsun. Rakip bu tehdidi hesaba katmalı.`;
  if (center.length) return `${developed ? "Taşını geliştirirken" : "Bu hamleyle"} merkezde ${center.join(" ve ")} karelerini kontrol ediyorsun.`.replace(" karelerini", center.length === 1 ? " karesini" : " karelerini");
  if (developed) return `${pieces[m.piece]} ilk sıradan çıkıp oyuna katılıyor. ${m.from} karesi diğer taşlarına açılıyor.`;
  if (m.piece === "p" && ["d4", "e4", "d5", "e5"].includes(m.to)) return `${m.to} karesine piyon yerleştirerek merkezde alan kazanıyorsun.`;
  if (m.piece === "k") return `Şahını ${m.to} karesine getirip komşu kareleri denetliyorsun. Rakip şahın yaklaşabileceği kareleri kontrol et.`;
  const protectedPiece = b.board().flat().filter((p) => p && p.color === m.color && p.type !== "k" && b.isAttacked(p.square, other(m.color)) && b.attackers(p.square, m.color).includes(m.to)).sort((a, b2) => cost[b2.type] - cost[a.type])[0];
  if (protectedPiece) return `${m.to} karesinden tehdit altındaki ${protectedPiece.square} karesini savunuyorsun. Rakip alırsa geri almayı hesapla.`;
  return `${pieces[m.piece]} için ${m.to} karesini dene. Tahtadaki devam yolunda rakibin ilk cevabını ve ona nasıl karşılık vereceğini izle.`;
}
function threatText(m, line) {
  if (!m) return "Oyun burada bitiyor. Rakibin oynayacağı bir hamle kalmıyor.";
  if (mates(m)) return mateText(m, true);
  if (m.promotion) return `Piyon ${m.to} karesinde ${name(m.promotion)} oluyor. Terfi eden taşın yeni tehditlerine bak.`;
  if (m.captured) {
    const answer = line[1];
    if (m.isEnPassant()) return "Rakip son sürdüğün piyonu geçerken alabiliyor. Piyonunu iki kare sürmeden önce yanındaki düşman piyonuna bak.";
    if (answer?.to === m.to && answer.captured)
      return `Rakip ${object[m.captured]} alıyor. ${label(answer)} ile geri alırsan rakibin ${object[m.piece]} de tahtadan çıkar. Değişimin bedelini karşılaştır.`;
    return `${pieces[m.piece]} ${m.from} karesinden gelip ${m.to} karesindeki ${mine[m.captured]} alıyor.${!guardedAfter(m) ? " Hemen geri alamıyorsun." : checking(m) ? " Ayrıca şah çekiyor." : ""}`;
  }
  const prey = targets2(m);
  if (checking(m) && prey.length && cost[prey[0].type] >= 3) return `Rakip şah çekiyor ve ${prey[0].square} karesindeki ${mine[prey[0].type]} hedef alıyor. Şahını kurtarırken ikinci hedefi de koruyabilir misin?`;
  if (checking(m)) return `Rakip şah çekip seni savunmaya zorluyor. ${new Chess(m.after).moves().length} yasal cevabın var.`;
  if (prey.length) return `${pieces[m.piece]} ${m.to} karesinden ${prey[0].square} karesindeki ${mine[prey[0].type]} tehdit ediyor.`;
  return line[1] ? `${label(m)} sonrasında ${label(line[1])} cevabını tahtada izle. Bu konumda hangi taşın savunmaya bağlı kalıyor?` : `${pieces[m.piece]} ${m.to} karesine geliyor. Bu taşın yeni bir tehdidi var mı?`;
}
function assessTurkish(played, bestResult, replyResult, end = "") {
  const solution = lineFrom(played.before, bestResult);
  const best = solution[0];
  if (!best) return null;
  const danger = end ? [] : lineFrom(played.after, replyResult);
  const counter = danger[0], same = played.lan === best.lan;
  const a = bestResult.score, b = end ? { type: "cp", value: 0 } : replyResult?.score;
  const lost = a?.type === "cp" && b?.type === "cp" ? a.value + b.value : null;
  const hadMate = mates(best) || a?.type === "mate" && a.value > 0;
  const wasLost = a?.type === "mate" && a.value < 0;
  const nowLosing = mates(counter) || b?.type === "mate" && b.value > 0;
  const wins = mates(played) || b?.type === "mate" && b.value < 0;
  const mateRisk = nowLosing && !wasLost;
  const missed = hadMate && !wins;
  const freeCapture = counter?.captured && !guardedAfter(counter);
  const threshold = freeCapture ? 95 : 140;
  const mistake = !same && !wins && (mateRisk || missed || lost !== null && lost >= threshold && (a.value > -600 || b.value < 1200));
  const titlePiece = counter?.captured && pieces[counter.captured];
  let title = "Hamleni inceleyelim", reason = "";
  if (mates(played)) {
    title = "Şah mat";
    reason = "Rakip şahını hiçbir yasal hamleyle kurtaramıyor.";
  } else if (same) {
    title = "Güçlü hamle";
    reason = "Motorun ilk tercihine ulaştın. Şimdi rakibin cevabını hesapla.";
  } else if (mateRisk) {
    title = mates(counter) ? "Tek hamlede mat tehlikesi" : "Mat tehlikesi";
    reason = mates(counter) ? mateCause(played, counter) : `Rakip ${mateCount(b.value)} hamlede mat edebiliyor. ${label(counter)} ile başlayan saldırıyı tahtada incele.`;
  } else if (missed) {
    title = "Mat fırsatını kaçırdın";
    reason = mates(best) ? `${label(best)} ile hemen mat edebilirdin. Önce bütün şah çekişlerini kontrol et.` : `Bu konumda ${a.value} hamlede mat yolu vardı. İlk şah çekişini ve kaçış karelerini incele.`;
  } else if (end) {
    title = mistake ? "Avantajın kayboldu" : "Oyun sona erdi";
    reason = end + ".";
  } else if (mistake && freeCapture) {
    title = titlePiece + " kaybı";
    reason = counter.isEnPassant() ? "Piyonun iki kare ilerlediğinde rakip onu geçerken alabiliyor." : (counter.to === played.to ? `${pieces[played.promotion || played.piece]} ${played.to} karesinde rakibin saldırısına açık kaldı.` : `${counter.to} karesindeki ${mine[counter.captured]} kaybetme tehlikesi var.`) + " Taşını bırakmadan önce bu kareyi kimlerin tuttuğuna bak.";
  } else if (mistake && best.captured && !guardedAfter(best)) {
    title = "Bir fırsatı kaçırdın";
    reason = `${best.to} karesindeki ${object[best.captured]} alabilirdin. Rakip bu karede hemen geri alamıyordu.`;
  } else if (mistake && counter?.captured) {
    title = "Değişimi yeniden hesapla";
    reason = `${label(played)} sonrasında rakibin ${label(counter)} alışını hesaba kat. İlk alıştan sonra karşılıklı hamleleri de say.`;
  } else if (mistake) {
    title = checking(counter) ? "Şah tehdidini kaçırdın" : "Daha güçlü bir plan var";
    const follow = danger.slice(1, 4).find((m) => m.color !== played.color && m.captured);
    reason = follow ? `Bu devam yolunda rakip ${label(follow)} ile ${mine[follow.captured]} alabiliyor. İlk tehdidin nerede başladığını bul.` : `${label(played)} sonrasında rakip ${label(counter)} ile karşılık verebilir. İki devam yolunu karşılaştır ve rakibin hangi hamlesinin zorlaştığına bak.`;
  } else {
    title = wins ? "Mat yolu açık" : "Oynanabilir hamle";
    reason = "Kısa analizde belirgin bir kayıp görünmüyor. İki planı tahtada karşılaştırabilirsin.";
  }
  const defense = mistake && !mates(best) ? defensiveIdea(new Chess(best.after), counter) : null;
  const advice = defense?.text || explainMove(best);
  return {
    mistake,
    title,
    played,
    solution: defense?.line ? [best, ...defense.line] : solution,
    demonstration: !!defense?.line,
    danger,
    reason,
    consequence: end || threatText(counter, danger),
    advice,
    same,
    lost
  };
}


// Keep the existing save format in Turkish. The English coach reconstructs
// the explanation on demand from the same moves, including pre-upgrade games.
function assess(played,best,reply,end) {
  const english = EN
  if (!english) return assessTurkish(played,best,reply,end)
  try {
    EN = false
    pieces = getPieces()
    return assessTurkish(played,best,reply,end ? outcome(new Chess(played.after)) : "")
  } finally {
    EN = english
    pieces = getPieces()
  }
}
