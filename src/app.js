var $ = (s) => document.querySelector(s);
var native = window.webkit?.messageHandlers?.chessmaxxing;
var key = "chessmaxxing-v1";
var saved = { mistakes: [], pendingChecks: [], coaching: true, completed: [], review: [], notes: {}, day: 0, sound: true, match: null, lesson: null };
try {
  Object.assign(saved, JSON.parse(window.macSave || localStorage.getItem(key) || "{}"));
} catch {
}
migrate(saved, window.macSavedAt);
var save = () => {
  const value = JSON.stringify(saved);
  try {
    if (native) native.postMessage({ save: value });
    else localStorage.setItem(key, value);
  } catch {
    notify(L("Kayıt yapılamadı. Depolama iznini kontrol et.", "Unable to save. Check storage permissions."));
  }
};
var escapeHTML = (t) => String(t).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
var num = (i) => String(i + 1).padStart(2, "0");
var button = (id, symbol, title, cls = "") => `<button type="button" data-do="${id}" class="tool ${cls}" title="${title}" aria-label="${title}">${icon(symbol)}</button>`;
var action = (id, title, symbol = "", cls = "primary", disabled = false) => `<button type="button" class="${cls}" data-do="${id}" ${disabled ? "disabled" : ""}>${symbol ? icon(symbol) : ""}${title}</button>`;
var dialog = $("#dialog");
function getModes() {return [["learn", "book", L("Dersler", "Lessons")], ["review", "repeat", L("Tekrar", "Review")], ["play", "game", L("Serbest oyun", "Free play")], ["archive", "history", L("Maç geçmişi", "Game history")]]}
var modes = getModes();
function getPhases() {return [L("Öğren", "Learn"), L("Uygula", "Practice"), L("Sınav", "Test")]}
var phases = getPhases();
var symbols = ["layers", "target", "shield", "flag", "crown"];
var mode = "learn";
var day = saved.day;
var chapter = Math.floor(day / 6);
var part = 0;
var step = 0;
var seq;
var game2;
var orientation;
var hint = false;
var assisted = false;
var feedback = "";
var wait = false;
var auto = false;
var delayed;
var toastTimer;
var soundContext;
var lastMove;
var coach = null;
var checkingMove = null;
var drill = null;
var foregroundJob = null;
var draining = false;
var background = createEngine();
var archiveEngine = createEngine();
var audit = null;
var archiveFilter = "all";
var selectedIssue = null;
var archiveFailed = false;
var reviewCount = () => saved.review.length + saved.mistakes.filter((r) => !r.solvedAt).length;
var match;
var cursor = 0;
var analysis = null;
var evaluating = false;
var runId = 0;
var full = false;
function notify(msg) {
  clearTimeout(toastTimer);
  $("#toast").textContent = msg;
  toastTimer = setTimeout(() => {
    $("#toast").textContent = "";
  }, 2800);
}
function openModal(title, html) {
  if (auto) {
    clearTimeout(delayed);
    auto = false;
    draw();
  }
  dialog.innerHTML = `<div class="heading"><h2 id="dialog-title">${title}</h2>${button("close", "close", L("Kapat", "Close"))}</div>${html}`;
  if (!dialog.open) dialog.showModal();
}
dialog.addEventListener("click", (e) => {
  if (e.target === dialog && e.clientX < dialog.getBoundingClientRect().left || e.target === dialog && e.clientX > dialog.getBoundingClientRect().right) dialog.close();
});
function interrupt() {
  clearTimeout(toastTimer);
  $("#toast").textContent = "";
  clearTimeout(delayed);
  auto = false;
  wait = false;
  hint = false;
  feedback = "";
  runId++;
  stopEngine();
  analysis = null;
  evaluating = false;
  coach = null;
  checkingMove = null;
  drill = null;
}
function tick(capture = false) {
  if (!saved.sound) return;
  try {
    soundContext ??= new AudioContext();
    const ctx = soundContext;
    if (ctx.state === "suspended") ctx.resume().catch(() => {
    });
    const wave = ctx.createOscillator(), envelope = ctx.createGain(), t = ctx.currentTime;
    wave.type = "triangle";
    wave.frequency.setValueAtTime(capture ? 380 : 560, t);
    wave.frequency.exponentialRampToValueAtTime(90, t + 0.05);
    envelope.gain.setValueAtTime(0.075, t);
    envelope.gain.exponentialRampToValueAtTime(1e-4, t + 0.085);
    wave.connect(envelope).connect(ctx.destination);
    wave.start(t);
    wave.stop(t + 0.09);
  } catch {
  }
}
function header() {
  const count = reviewCount();
  $("body").classList.toggle("playing", mode === "play");
  $("body").classList.toggle("archiving", mode === "archive");
  $("nav").innerHTML = modes.map(([id, ic, title]) => `<button data-do="nav-${id}" aria-pressed="${mode === id}">${icon(ic)}${title}${id === "review" && count ? "<sup>" + count + "</sup>" : ""}</button>`).join("");
  $("#tools").innerHTML = languageControl() + button("sound", saved.sound ? "volume" : "mute", saved.sound ? L("Hamle sesini kapat", "Mute move sounds") : L("Hamle sesini aç", "Enable move sounds")) + button("help", "help", L("Tahta ve notasyon rehberi", "Board and notation guide")) + button("fullscreen", full ? "shrink" : "full", full ? L("Tam ekrandan çık", "Exit full screen") : L("Tam ekran", "Full screen"));
  $(".mobile").innerHTML = icon("menu");
}
function syllabus() {
  const area = $("#syllabus");
  const pos = area.scrollTop;
  const line = (i) => `<button class="day ${!drill && day === i ? "current" : ""}" data-do="day-${i}" ${!drill && day === i ? 'aria-current="step"' : ""}>
 <span class="number ${saved.completed.includes(i) ? "complete" : ""}">${saved.completed.includes(i) ? icon("check") : num(i)}</span>
 <span>${course[i].title}</span></button>`;
  if (mode === "review") {
    const solvedOpen = area.querySelector("#solvedList")?.open || drill?.entry.solvedAt;
    area.innerHTML = `${L("<div class=\"sideHead\"><div class=\"between\"><h2>Tekrar listesi</h2><span>", "<div class=\"sideHead\"><div class=\"between\"><h2>Review queue</h2><span>")}${reviewCount()}${L(" bekliyor</span></div></div>\n ", " pending</span></div></div>\n ")}${reviewList(solvedOpen)}${L("\n <h3 class=\"indent reviewTitle\">Ders tekrarları <small>", "\n <h3 class=\"indent reviewTitle\">Lesson reviews <small>")}${saved.review.length}</small></h3>
 ${saved.review.length ? saved.review.map(line).join("") : L("<p class=\"muted indent\">Bekleyen ders yok.</p>", "<p class=\"muted indent\">No lessons waiting.</p>")}
 <div class="replay">${action("shuffle", L("Karışık soru", "Random puzzle"), "repeat", "secondary")}${L("</div>\n <h3 class=\"indent reviewTitle\">Tüm sınavlar</h3>", "</div>\n <h3 class=\"indent reviewTitle\">All tests</h3>")}${course.map((d, i) => line(i)).join("")}`;
  } else if (mode === "learn") {
    area.innerHTML = `${L("<div class=\"sideHead\"><div class=\"between\"><h2>30 günlük plan</h2><span>", "<div class=\"sideHead\"><div class=\"between\"><h2>30-day plan</h2><span>")}${saved.completed.length}/30</span></div>
 <div class="track"><span style="width:${100 * saved.completed.length / 30}%"></span></div></div>
 ${chapters.map((c, n) => `<section class="group ${chapter === n ? "expanded" : ""}">
  <button data-do="group-${n}" aria-expanded="${chapter === n}" class="groupHead">${icon(symbols[n])}<b>${c}</b>${icon("down")}</button>
  ${chapter === n ? Array.from({ length: 6 }, (_, k) => line(n * 6 + k)).join("") : ""}</section>`).join("")}
 <div class="bottom-link">${action("guide", L("Çalışma rehberi", "Study guide"), "book", "link")}</div>`;
  }
  area.scrollTop = pos;
}
function showDay(i, phase = 0, progress = 0, used = false, alternate = null) {
  $("#panel").scrollTop = 0;
  interrupt();
  day = i;
  chapter = Math.floor(i / 6);
  part = phase;
  assisted = used;
  if (mode === "learn") saved.day = i;
  seq = compile(course[i], phase >= 2);
  orientation = seq.side;
  step = Math.min(progress, seq.steps.length);
  game2 = new Chess(seq.base);
  if (alternate && phase === 3 && step > 0) {
    const b = new Chess(seq.steps[step - 1].move.before);
    seq.steps = [...seq.steps.slice(0, step - 1), { move: b.move(alternate), note: L("Farklı bir yoldan matı buldun.", "You found another way to checkmate."), alternate: true }];
  }
  for (const { move } of seq.steps.slice(0, step)) game2.move(move.san);
  lastMove = seq.steps[step - 1]?.move || null;
  header();
  syllabus();
  draw(false);
  if (part !== 0 && part !== 3 && step < seq.steps.length && game2.turn() !== seq.side) reply();
  const selected = $("#syllabus .current");
  if (selected && mode === "learn") selected.scrollIntoView({ block: "nearest" });
}
function noteProgress() {
  if (mode !== "learn") return;
  const alternate = part === 3 && seq.steps.at(-1).alternate ? seq.steps.at(-1).move.san : null;
  saved.lesson = { day, part, step: step - (part > 0 && wait ? 1 : 0), assisted, alternate };
  save();
}
function nametag(c) {
  const top = orientation !== c, isGame = mode === "play" || mode === "archive", isTurn = game2.turn() === c && !game2.isGameOver() && (isGame || step < seq.steps.length);
  const who = isGame ? match.opponent !== "local" ? match.human === c ? L("Sen", "You") : "Stockfish" : side(c) : side(c);
  const detail = isGame && match.opponent !== "local" ? side(c) : !isGame && c === seq.side ? L("Sen", "You") : "";
  const text = coach || checkingMove ? "" : isTurn ? game2.isCheck() ? L("Şah!", "Check!") : wait ? L("Düşünüyor", "Thinking") : isGame || part > 0 ? L("Hamle sırası", "To move") : L("Sıradaki hamle", "Next move") : "";
  return `<div class="idtag"><div class="avatar">${pieceSVG({ type: "k", color: c })}</div>${who}${detail ? "<span>·&nbsp; " + detail + "</span>" : ""}</div>
 <div class="playerTools">${text ? '<span class="turn"><i></i>' + text + "</span>" : ""}
 ${top ? button("flip", "flip", L("Tahtayı çevir (F)", "Flip board (F)")) : ""}</div>`;
}
function draw(animate = true) {
  if (coach) {
    drawCoach(animate);
    return;
  }
  if (drill) {
    drawDrill(animate);
    return;
  }
  if (mode === "archive") {
    drawArchive(animate);
    return;
  }
  const isGame = mode === "play";
  const next = !isGame && seq.steps[step];
  let arrow = isGame ? analysis?.move : next && (part === 0 || hint) ? next.move : null;
  boardView({
    board: game2,
    orientation,
    onMove: attempt,
    canMove: !wait && !evaluating && (!isGame || !game2.isGameOver() && (match.opponent === "local" || game2.turn() === match.human)),
    message: notify,
    arrow,
    highlights: !isGame && part === 0 && next ? next.marks : [],
    last: lastMove,
    animate
  });
  $("#topPlayer").innerHTML = nametag(other(orientation));
  $("#bottomPlayer").innerHTML = nametag(orientation);
  const cur = isGame ? cursor : step, length = isGame ? match.moves.length : seq.steps.length;
  const locked = !isGame && part !== 0;
  $("#transport").innerHTML = `<div class="navBtns">
${button("first", "first", L("Başlangıca dön", "Starting position")) + button("prev", "left", L("Geri (←)", "Back (←)"))}
<span class="position">${cur} <span>/</span> ${length}</span>
${button("next", "right", L("İleri (→)", "Forward (→)")) + button("last", "last", L("Son konum", "Final position"))}
 </div>${isGame ? button("undo", "undo", L("Son hamleyi geri al", "Undo last move")) : locked ? button("reset", "reset", L("Alıştırmayı sıfırla", "Reset exercise")) : button("auto", auto ? "pause" : "play", auto ? L("Durdur", "Stop") : L("Otomatik oynat", "Autoplay"))}`;
  for (const id of ["prev", "first"]) $("#transport [data-do=" + id + "]").disabled = !cur || wait || locked;
  for (const id of ["next", "last"]) $("#transport [data-do=" + id + "]").disabled = cur === length || wait || locked;
  if (isGame) gamePanel();
  else lessonPanel();
}
function timeline() {
  return `<div class="phases">${phases.map((title, i) => `<button class="${part === i ? "active" : ""}" data-do="phase-${i}"><span>${i + 1}</span>${title}</button>`).join("")}</div>`;
}
function lessonPanel() {
  const d = course[day], review = mode === "review", done = step >= seq.steps.length;
  const next = seq.steps[step], move = next?.move;
  let caption = part === 0 ? L("Örnek oyun", "Example game") : part === 1 ? L("Sıra sende", "Your turn") : review ? L("Tekrar", "Review") : L("Günün sınavı", "Daily test");
  let content = "", actions = "";
  if (part === 3) {
    content = `<div class="success">${icon("check")}${review ? L("Tekrar tamamlandı", "Review complete") : (EN?"Day ":"") + num(day) + L(". gün tamamlandı", " complete")}</div>
  <h2>${d.title}</h2><p>${d.takeaway}</p>
  <div class="assignment"><h3>${icon("flag")}${L("Günün çalışması</h3><p>", "Today’s practice</h3><p>")}${d.homework}</p></div>
  ${assisted ? L("<p class=\"muted\">Bu konumu tekrar listene ekledim. İpucu almadan çözünce listeden kalkar.</p>", "<p class=\"muted\">This position is now in your review queue. Solve it without a hint to clear it.</p>") : ""}${L("\n  <label class=\"noteLabel\">Kendi notun<textarea id=\"notes\" placeholder=\"Bu dersten ne öğrendin?\" maxlength=\"2000\">", "\n  <label class=\"noteLabel\">Your notes<textarea id=\"notes\" placeholder=\"What did you learn?\" maxlength=\"2000\">")}${escapeHTML(saved.notes[day] || "")}</textarea></label>`;
    actions = action(review ? "shuffle" : day === 29 ? "guide" : "advance", review ? L("Sıradaki soru", "Next puzzle") : day === 29 ? L("Sonraki adımlar", "Next steps") : L("Sonraki ders", "Next lesson"), "forward") + action("reset", L("Tekrar çöz", "Solve again"), "repeat", "link");
  } else {
    content = `<div class="overline">${EN?"DAY ":""}${num(day)}${L(". GÜN <span>·</span> ", " <span>·</span> ")}${chapters[Math.floor(day / 6)].toLocaleUpperCase(L("tr-TR", "en-US"))}</div>
 <h1>${d.title}</h1>
 <p class="intro">${[d.intro, d.aim, d.question][part]}</p>
 ${review ? "" : timeline()}`;
    if (done) {
      content += `<div class="success">${icon("check")}${part === 0 ? L("Örnek tamamlandı", "Example complete") : L("Doğru oynadın", "Well played")}</div>
  <p>${part === 0 ? d.aim : L("Şimdi aynı fikri yeni bir konumda dene. Bu kez sana ilk hamleyi göstermeyeceğim.", "Try the same idea in a new position. This time the first move is up to you.")}</p>`;
      actions = action("phase-" + (part + 1), part === 0 ? L("Şimdi sen oyna", "Your turn") : L("Sınava geç", "Take the test"), "forward") + action("reset", L("Yeniden başlat", "Start over"), "reset", "link");
    } else {
      content += `<div class="between stephead"><h3>${caption}</h3><span>${part === 0 ? step + 1 + " / " + seq.steps.length : Math.floor(step / 2) + " / " + Math.ceil(seq.steps.length / 2)}</span></div>`;
      if (part === 0) {
        content += `<div class="callout"><div class="moveHeading">${pieceSVG(move)}<b>${displaySAN(move.san)}</b>
    <span>${move.from} ${icon("forward")} ${move.to}</span></div>
    <p>${next.note}</p></div>`;
        actions = action("next", step === 0 ? L("Hamleyi göster", "Show move") : L("Sonraki hamle", "Next move"), "forward") + action("auto", auto ? L("Duraklat", "Pause") : L("Otomatik oynat", "Autoplay"), auto ? "pause" : "play", "link");
      } else {
        content += `<div class="callout">
   <div class="turnMessage">${icon(wait ? "repeat" : "target")}${wait ? L("Rakibin cevabı", "Opponent’s reply") : side(seq.side) + L(" ile oyna", " to move")}</div>
   <p aria-live="polite">${feedback || (part === 1 ? L("Örnekteki planı tahtada uygula. Rakibin cevaplarını ben oynayacağım.", "Recreate the plan on the board. I’ll play your opponent’s replies.") : L("Hamleni tahtada yap. Doğru hamleden sonra rakibin cevabını izle.", "Make your move on the board. If it’s correct, watch the reply."))}</p>
   ${hint ? '<p class="hint">' + pieces[move.piece] + " · " + move.from + " → " + move.to + " · " + displaySAN(move.san) + "</p>" : ""}</div>`;
        actions = action("hint", L("İpucu göster", "Show hint"), "idea", "secondary", wait || hint) + action("reset", L("Yeniden dene", "Try again"), "reset", "link");
      }
    }
    content += `<div class="notation">${seq.steps.slice(0, step).map(({ move: move2 }) => "<span>" + displaySAN(move2.san) + "</span>").join("")}</div>`;
  }
  $("#panel").innerHTML = `<div class="inner">${content}</div>
 <div class="actions">${actions}<button data-do="explore" class="openBoard">${icon("board")}${L("Konumu serbest tahtada aç</button></div>", "Open in free play</button></div>")}`;
  noteProgress();
}
function lessonStep() {
  const entry = seq.steps[step];
  if (!entry) return;
  lastMove = game2.move(entry.move.san);
  tick(lastMove.captured);
  step++;
  hint = false;
  if (step === seq.steps.length) {
    auto = false;
    if (part === 2) {
      part = 3;
      if (!saved.completed.includes(day) && mode === "learn") saved.completed.push(day);
      if (!assisted) saved.review = saved.review.filter((i) => i !== day);
      save();
      syllabus();
      header();
    }
  }
}
function reviewLater() {
  assisted = true;
  if (!saved.review.includes(day)) saved.review.push(day);
  save();
  header();
}
function reply() {
  wait = true;
  draw();
  delayed = setTimeout(() => {
    wait = false;
    lessonStep();
    feedback = part === 1 ? seq.steps[step - 1]?.note || "" : "";
    draw();
  }, 650);
}
function attempt(move) {
  if (wait || evaluating) return;
  if (drill) {
    tryDrill(move);
    return;
  }
  if (mode === "play") {
    playMove(move);
    return;
  }
  if (auto) {
    clearTimeout(delayed);
    auto = false;
  }
  const expected = seq.steps[step]?.move;
  if (!expected) {
    notify(L("Bu bölüm bitti. Sonraki aşamaya geçebilirsin.", "This section is complete. Move on to the next stage."));
    return;
  }
  if (expected.lan !== move.lan) {
    if (part === 0) {
      notify(L("Bu örnek için oku izle. Diğer hamleleri serbest tahtada deneyebilirsin.", "Follow the arrow for this example. Try other moves in free play."));
      draw();
      return;
    }
    if (move.san.endsWith("#")) {
      seq.steps = [...seq.steps.slice(0, step), { move, note: L("Farklı bir yoldan matı buldun.", "You found another way to checkmate."), alternate: true }];
      notify(L("Mat! Alternatif çözümün de doğru.", "Checkmate! Your alternative works too."));
    } else {
      reviewLater();
      feedback = `${displaySAN(move.san)}${L(" yasal bir hamle. Burada başka bir fikir çalışıyoruz. ", " is legal. This exercise focuses on a different idea. ")}${move.piece !== expected.piece ? L("Bu kez ", "Try using the ") + pieces[expected.piece].toLocaleLowerCase(L("tr-TR", "en-US")) + L(" ile düşün.", " this time.") : expected.san.includes("+") || expected.san.includes("#") ? L("Şah çekebileceğin kareleri ara.", "Look for checks.") : expected.captured ? L("Rakibin hangi taşını alabilirsin?", "Which enemy piece can you capture?") : L("Hedef kareyi tekrar kontrol et.", "Check your destination square again.")}`;
      draw();
      return;
    }
  }
  lessonStep();
  if (part === 1 || part === 2) {
    feedback = seq.steps[step - 1].note || L("Doğru hamle.", "Correct move.");
    if (step < seq.steps.length && game2.turn() !== seq.side) {
      reply();
      return;
    }
  }
  draw();
}
function demoPlay() {
  if (step === seq.steps.length) {
    auto = false;
    draw();
    return;
  }
  lessonStep();
  draw();
  if (auto) delayed = setTimeout(demoPlay, 3500);
}
function navigate(n) {
  if (wait || drill) return;
  if (mode === "play") {
    seek(n);
    return;
  }
  if (part !== 0) return;
  clearTimeout(delayed);
  auto = false;
  if (n === step + 1) {
    lessonStep();
    draw();
    return;
  }
  const prev = step;
  step = Math.min(seq.steps.length, Math.max(0, n));
  game2 = new Chess(seq.base);
  for (const e of seq.steps.slice(0, step)) game2.move(e.move.san);
  lastMove = seq.steps[step - 1]?.move;
  draw(Math.abs(step - prev) === 1);
}
function getOpponents() {return { local: L("İki kişi", "Two players"), easy: L("Başlangıç", "Beginner"), medium: L("Orta", "Intermediate"), strong: L("Zor", "Hard") }}
var opponents = getOpponents();
var fresh = (base3 = DEFAULT_POSITION, opponent = "local", human = "w") => ({ base: base3, opponent, human, moves: [] });
var thinking = () => match.opponent !== "local" && game2.turn() !== match.human && !game2.isGameOver();
function outcome(board = game2) {
  if (board.isCheckmate()) return L("Mat · ", "Checkmate · ") + side(other(board.turn())) + L(" kazandı", " wins");
  if (board.isStalemate()) return L("Pat · Berabere", "Stalemate · Draw");
  if (board.isInsufficientMaterial()) return L("Yetersiz materyal · Berabere", "Insufficient material · Draw");
  if (board.isThreefoldRepetition()) return L("Üç tekrar · Berabere", "Threefold repetition · Draw");
  if (board.isDraw()) return L("50 hamle · Berabere", "Fifty-move rule · Draw");
  return "";
}
function keepMatch(options) {
  storeGame(saved, match, options);
  save();
}
function loadMatch(m, options) {
  interrupt();
  mode = "play";
  match = m;
  orientation = match.human;
  if (saved.match !== m) keepMatch(options);
  header();
  $("#panel").scrollTop = 0;
  seek(m.moves.length);
}
function seek(n) {
  interrupt();
  cursor = Math.max(0, Math.min(n, match.moves.length));
  game2 = new Chess(match.base);
  lastMove = null;
  for (const san of match.moves.slice(0, cursor)) lastMove = game2.move(san);
  draw(false);
  if (cursor === match.moves.length && thinking()) bot();
}
function playMove(m, byEngine = false) {
  interrupt();
  if (cursor < match.moves.length) detachBranch(saved, cursor, true);
  else if (getGame(saved, saved.matchId)?.result && getGame(saved, saved.matchId).result !== "*") saved.matchId = 0;
  lastMove = game2.move(m.san);
  match.moves.splice(cursor, Infinity, lastMove.san);
  cursor++;
  tick(lastMove.captured);
  let job = null;
  if (!byEngine && !game2.isCheckmate()) {
    job = { fen: lastMove.before, san: lastMove.san, end: outcome(), date: Date.now() };
    saved.pendingChecks.push(job);
  }
  const row = storeGame(saved, match, { board: game2 });
  if (job) Object.assign(job, { gameId: row.id, index: cursor - 1 });
  if (byEngine && row && lastMove.color === match.human) row.checked[cursor - 1] = true;
  save();
  if (job && saved.coaching) {
    foregroundJob = job;
    inspect(cursor - 1, true, job);
    return;
  }
  if (job) drainChecks();
  draw();
  if (thinking()) bot();
}
function engineMove(b, lan) {
  return b.moves({ verbose: true }).find((m) => m.lan === lan);
}
async function bot() {
  const run = runId, level = match.opponent;
  wait = true;
  draw();
  const [depth, skill] = { easy: [2, 0], medium: [6, 6], strong: [12, 19] }[level];
  const [result] = await Promise.all([search(game2, { depth, skill }), new Promise((r) => setTimeout(r, 440))]);
  if (run !== runId) return;
  wait = false;
  let m = engineMove(game2, result?.best);
  if (!m) {
    match.opponent = "local";
    keepMatch();
    draw();
    notify(L("Motor yanıt vermedi. İki kişilik moda geçildi.", "The engine did not respond. Switched to two-player mode."));
    return;
  }
  if (level === "easy" && Math.random() < 0.28) {
    const options = game2.moves({ verbose: true });
    m = options[Math.floor(Math.random() * options.length)];
  }
  playMove(m, true);
}
function reviewIndex() {
  let i = cursor - 1;
  if (match.opponent !== "local" && game2.turn() === match.human) i--;
  return i;
}
async function evaluate() {
  if (wait || game2.isGameOver()) return;
  interrupt();
  const run = runId;
  evaluating = true;
  draw();
  const result = await search(game2, { depth: 12 });
  if (run !== runId) return;
  evaluating = false;
  const line = lineFrom(game2.fen(), result);
  const move = line[0];
  if (!move) {
    notify(L("Motor şu anda yanıt veremedi.", "The engine did not respond. Try again."));
    draw();
    return;
  }
  const s = result.score, sc = s?.type === "mate" ? (s.value > 0 ? L("Lehine", "You can give mate in") : L("Aleyhine", "Your opponent can give mate in")) + " " + Math.abs(s.value) + L(" hamlede mat", " moves") : s ? (s.value > 0 ? "+" : "") + (s.value / 100).toFixed(2).replace(".", EN ? "." : ",") : "";
  analysis = { move, variation: line.map((m) => displaySAN(m.san)), sc, why: EN ? explainEnglish(move) : explainMove(move) };
  draw();
}
function gamePanel() {
  const end = outcome(), first = match.base.split(" "), black = first[1] === "b" ? 1 : 0;
  const past = cursor < match.moves.length;
  let moves = "";
  for (let i = -black; i < match.moves.length; i += 2) {
    moves += "<small>" + (Number(first[5]) + (i + black) / 2) + ".</small>";
    for (const k of [i, i + 1]) moves += match.moves[k] ? action("ply-" + (k + 1), escapeHTML(displaySAN(match.moves[k])), "", cursor === k + 1 ? "here" : "ply") : "<span></span>";
  }
  const title = match.opponent === "local" ? L("İki kişi · Aynı tahta", "Two players · Same board") : "Stockfish · " + opponents[match.opponent];
  $("#panel").innerHTML = `<div class="inner">
 <div class="overline">${title.toLocaleUpperCase(L("tr-TR", "en-US")).replace("STOCKFİSH", "STOCKFISH")}${L("</div><h1>Serbest oyun</h1>\n ", "</div><h1>Free play</h1>\n ")}${coachSwitch()}
 <div class="between"><h3>${end || (checkingMove ? L("Hamlen inceleniyor…", "Checking your move…") : "") || (wait ? L("Stockfish düşünüyor…", "Stockfish is thinking…") : side(game2.turn()) + L(" oynar", " to move") + (game2.inCheck() ? L(" · Şah!", " · Check!") : ""))}</h3>
 ${button("setup", "edit", L("Bu konumdan oyna", "Play this position"))}</div>
 <div id="history">${moves || L("<p>İlk hamleni tahtada yap. Hamleler burada listelenecek.</p>", "<p>Make a move on the board to start the move list.</p>")}</div>
 ${past ? L("<p class=\"muted\">Geçmiş bir hamledesin. Yeni bir hamle yaparsan ayrı bir maç kaydedilir.</p>", "<p class=\"muted\">You’re viewing an earlier move. Play a different move to save a separate game.</p>") : ""}
 ${analysis ? `<div class="callout engine"><div class="between"><h3>${displaySAN(analysis.move.san)} · ${analysis.move.from} → ${analysis.move.to}</h3><b>${analysis.sc}</b></div>
 <p>${analysis.why}</p><div class="notation">${analysis.variation.map((m) => "<span>" + m + "</span>").join("")}${L("</div>\n <small>Değerlendirme ", "</div>\n <small>Evaluation for ")}${side(game2.turn())}${L(" açısından.</small></div>", ".</small></div>")}` : ""}
 </div><div class="actions">
 ${'<div class="reviewBtns">' + action("evaluate", evaluating ? L("İnceleniyor…", "Analyzing…") : L("Hamle öner", "Suggest a move"), "idea", "secondary", !!end || wait || evaluating) + action("compare", match.opponent === "local" ? L("Son hamleyi incele", "Review last move") : L("Hamlemi incele", "Review my move"), "chart", "secondary", wait || evaluating || reviewIndex() < 0) + "</div>"}
 ${action("new", L("Yeni oyun", "New game"), "plus")}
 <div class="between">${action("import", L("PGN / FEN aç", "Load PGN / FEN"), "file", "link") + action("export", L("Dışa aktar", "Export"), "save", "link")}</div>
 </div>`;
  const h = $("#history"), mark = h.querySelector(".here");
  if (mark) h.scrollTop = mark.offsetTop - h.clientHeight / 2;
  $("#transport [data-do=undo]").disabled = !cursor || cursor === 1 && match.opponent !== "local" && first[1] !== match.human;
}
function setupDialog(position = false) {
  openModal(position ? L("Bu konumdan oyna", "Play this position") : L("Yeni oyun", "New game"), `${L("<form id=\"newGame\">\n <label>Rakip<select name=\"opponent\">", "<form id=\"newGame\">\n <label>Opponent<select name=\"opponent\">")}${Object.entries(opponents).map(([k, t]) => `<option value="${k}" ${(match.opponent === "local" ? "easy" : match.opponent) === k ? "selected" : ""}>${k === "local" ? t + L(" · Aynı tahta", " · Same board") : "Stockfish · " + t}</option>`).join("")}${L("</select></label>\n <label>Senin rengin<select name=\"human\"><option value=\"w\">Beyaz</option><option value=\"b\" ", "</select></label>\n <label>Your color<select name=\"human\"><option value=\"w\">White</option><option value=\"b\" ")}${(position ? game2.turn() : orientation) === "b" ? "selected" : ""}${L(">Siyah</option></select></label>\n <p>", ">Black</option></select></label>\n <p>")}${match.moves.length ? L("Mevcut oyununu Maç geçmişi bölümünde bulabilirsin.", "Your current game will stay in Game history.") : L("Aynı tahtada iki kişi de oynayabilirsin. Başlangıç seviyesinde motor ara sıra rastgele hamleler seçer.", "Play on the same board with a friend. On Beginner, the engine occasionally chooses a random move.")}${L("</p>\n <button class=\"primary\">Oyuna başla</button></form>", "</p>\n <button class=\"primary\">Start game</button></form>")}`);
  $("#newGame").onsubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    dialog.close();
    loadMatch(fresh(position ? game2.fen() : DEFAULT_POSITION, data.get("opponent"), data.get("human")));
  };
}
function inputDialog() {
  openModal(L("Oyun veya konum aç", "Load a game or position"), `${L("<p>Bir oyunun PGN metnini veya bir konumun FEN kodunu yapıştır. Önceki oyunun Maç geçmişi bölümünde kalır.</p>\n <textarea id=\"importText\" maxlength=\"60000\" placeholder=\"1. e4 e5 2. Nf3 Nc6 …\" spellcheck=\"false\"></textarea>\n <p id=\"error\" role=\"alert\"></p>", "<p>Paste a game in PGN or a position in FEN. Your previous game will stay in Game history.</p>\n <textarea id=\"importText\" maxlength=\"60000\" placeholder=\"1. e4 e5 2. Nf3 Nc6 …\" spellcheck=\"false\"></textarea>\n <p id=\"error\" role=\"alert\"></p>")}${action("read", L("Tahtada aç", "Open on board"))}`);
  $("#importText").focus();
}
function readGame() {
  const t = $("#importText").value.trim();
  try {
    const b = new Chess();
    if (/^\S*\/\S*\s+[wb]\s/.test(t)) b.load(t);
    else {
      b.loadPgn(t);
      if (!b.history().length && b.fen() === DEFAULT_POSITION && !t.includes("[FEN")) throw Error();
    }
    const base3 = b.history({ verbose: true })[0]?.before || b.fen(), start = new Chess(base3);
    for (const c of ["w", "b"]) {
      if (start.findPiece({ type: "k", color: c }).length !== 1 || start.board().flat().filter((p) => p?.color === c).length > 16) throw Error();
    }
    if (start.isAttacked(start.findPiece({ type: "k", color: other(start.turn()) })[0], start.turn())) throw Error();
    const m = fresh(base3);
    m.moves = b.history();
    dialog.close();
    loadMatch(m, { origin: "pgn", board: b, importResult: b.getHeaders().Result });
  } catch {
    $("#error").textContent = L("Konum okunamadı. Geçerli bir FEN veya uluslararası harflerle yazılmış bir PGN kullan.", "Could not load the position. Use valid FEN or PGN with international piece letters.");
  }
}
function exportGame() {
  const b = new Chess(match.base);
  for (const s of match.moves) b.move(s);
  const result = b.isCheckmate() ? b.turn() === "w" ? "0-1" : "1-0" : b.isDraw() ? "1/2-1/2" : "*";
  b.setHeader("Result", mode === "archive" ? match.result : result);
  openModal(L("Dışa aktar", "Export"), `${L("<label>Oyunun tamamı · PGN<textarea id=\"pgn\" readonly>", "<label>Full game · PGN<textarea id=\"pgn\" readonly>")}${escapeHTML(b.pgn())}${L("</textarea></label>\n <label>Tahtadaki konum · FEN<textarea readonly>", "</textarea></label>\n <label>Current position · FEN<textarea readonly>")}${escapeHTML(game2.fen())}${L("</textarea></label>\n <p>Metni seç ve kopyala. Mac’te ⌘ C kullanabilirsin.</p>", "</textarea></label>\n <p>Select the text and copy it. On a Mac, press ⌘C.</p>")}`);
  $("#pgn").select();
}
function guide() {
  openModal(L("Çalışma rehberi", "Study guide"), `${L("<h3>Her gün 30–45 dakika</h3>\n <p>Önce dünkü soruyu ipucusuz çöz. Günün örneğinde her oktan önce bir hamle tahmin et. Uygula bölümünde aynı planı kendin oyna. Sınavda farklı bir konumda aynı fikri bul.</p>\n <h3>Hamleden önce üç soru</h3><p>Rakibin son hamlesi neyi tehdit etti? Şah, alış veya tehdit içeren hangi hamlelerim var? Seçtiğim hamleden sonra rakibin en güçlü cevabı ne?</p>\n <h3>Üstünlüğü nasıl kazanırsın?</h3><p>Açılışta merkezi tut, atlarını ve fillerini çıkar, rok yap. Orta oyunda korunmayan taşları ara. Aynı anda iki tehdit kurabilir misin? Taktik yoksa en az işe yarayan taşının yerini iyileştir.</p>\n <h3>Öne geçince ne yapmalısın?</h3><p>Fazladan taşın varsa rakibin karşı oyununu azaltan eşit taş değişimlerini ara. Son piyonlarını kolayca verme. Oyun sonunda şahını merkeze yaklaştırıp geçer piyonunu destekle. Mat veya terfi öncesinde patı kontrol et.</p>\n <h3>Gerçek oyun ve analiz</h3><p>Haftada en az iki kez 15+10 oyna. Yani 15 dakika, hamle başına 10 saniye ek süre. PGN’yi Serbest oyun bölümünde aç. Kırılma anında önce kendi adayını yaz, sonra motorun önerisiyle karşılaştır.</p>\n <h3>30. günden sonra</h3><p>Tekrar listesini bitir. Bir kulüpte uzun tempolu turnuvalar oyna ve kendi oyunlarını bir antrenörle incele. Bu program uzun vadeli ustalık çalışmasının ilk ayı.</p>\n <p class=\"muted\">Dersler belirli bir fikri öğretir. Başka iyi hamleler de olabilir. İlerleme, notlar ve son serbest oyun bu cihazda saklanır.</p>", "<h3>Spend 30–45 minutes a day</h3>\n <p>Solve yesterday’s puzzle without a hint. Predict each move in the example, then play the plan yourself in Practice. The test asks you to recognize the same idea in another position.</p>\n <h3>Three questions before you move</h3><p>What did the last move threaten? Which checks, captures and threats do I have? What is the strongest reply to my candidate move?</p>\n <h3>Build an advantage</h3><p>Control the center, develop the knights and bishops, then castle. In the middlegame look for loose pieces and double threats. If there is no tactic, improve your least active piece.</p>\n <h3>Convert a lead</h3><p>When ahead in material, look for equal exchanges that reduce counterplay. Keep enough pawns to win. In the ending, activate your king, support passed pawns and watch for stalemate.</p>\n <h3>Play and analyze</h3><p>Twice a week, play a 15+10 game with 15 minutes per player and ten seconds added per move. Import the PGN in Free play. Pick a turning point and write down your idea before checking the engine.</p>\n <h3>After day 30</h3><p>Finish the review queue. Play longer tournament games at a club and analyze them with a coach. This course covers the first month of a longer learning process.</p>\n <p class=\"muted\">Lessons demonstrate a particular idea. Other moves may also be good. This device stores your progress, notes and games.</p>")}`);
}
function help() {
  openModal(L("Tahta rehberi", "Board guide"), `${L("<h3>Hamle yap</h3><p>Taşı sürükle veya önce taşa, sonra hedef kareye tıkla. Noktalar boş hedefleri, halkalar alabileceğin taşları gösterir. Rok için şahı iki kare oynat. Piyon son sıraya geldiğinde yeni taşını seç.</p>\n <h3>Tahtada düşün</h3><p>Sağ tıkla bir kareyi işaretle. Sağ tuşu basılı tutup sürükleyerek ok çiz. Sol tıkla sil. F tahtayı çevirir. ← ve → örnek oyunda veya maç geçmişinde ilerletir.</p>\n <h3>Hamleleri oku</h3><p>Ş şah, V vezir, K kale, F fil, A at. Harf yoksa piyon oynar. Axf7+ atın f7’de taş alıp şah çektiğini söyler. # mat, O-O kısa rok, O-O-O uzun rok. PGN aktarımında uluslararası harfler kullanılır.</p>\n <h3>Serbest oyun</h3><p>Aynı tahtada iki kişi oynayabilir veya Yeni oyun ile rakibini seçebilirsin. Saat yok. Üç tekrar ve 50 hamle kuralı burada otomatik beraberlik sayılır. Hoca modu, belirgin hatalarda oyunu durdurur. Yapılan hatalar, hoca modu kapalıyken de Tekrar bölümüne kaydedilir. Kırmızı ok senin hamleni, turuncu rakibin olası cevabını, yeşil daha iyi bir seçeneği gösterir. Kartları seçip hamleleri adım adım izle. “Hamle öner” Stockfish’in kısa analizidir. Hamleni incelemek için önceki konuma dönüp oynadığın hamleyi motorun önerisiyle karşılaştırabilirsin.</p>\n <h3>Maç geçmişi</h3><p>Bir maç seç. Ok tuşlarıyla ilerle veya hamleye tıkla. Kırmızı işaretler maçtaki hataları, turuncular geri aldığın denemeleri gösterir. “Hatayı incele” ile hocanın açıklamasını açabilirsin. Burada yaptığın inceleme oyununu değiştirmez.</p>\n <p class=\"muted\">Chessmaxxing · chess.js 1.4 · Stockfish.js 10</p>", "<h3>Make a move</h3><p>Drag a piece or click it and then its destination. Dots mark empty squares and rings mark captures. To castle, move the king two squares. Choose a piece when a pawn promotes.</p>\n <h3>Mark the board</h3><p>Right-click a square to highlight it. Drag with the right button to draw an arrow. Left-click to clear. Press F to flip and ← or → to step through moves.</p>\n <h3>Read the moves</h3><p>K is king, Q queen, R rook, B bishop and N knight. A pawn has no letter. Nxf7+ means a knight captures on f7 with check. # means mate. O-O and O-O-O mean kingside and queenside castling.</p>\n <h3>Free play</h3><p>Choose a friend or Stockfish under New game. Games are untimed. Threefold repetition and the fifty-move rule trigger automatic draws. Coach mode pauses after significant mistakes. These positions are saved for review even with coaching off. Red shows your move, orange a possible reply and green a better choice. Pick a card to examine its line. Use Suggest a move for a short Stockfish analysis.</p>\n <h3>Game history</h3><p>Choose a game and click a move or use the arrow keys. Red marks mistakes. Orange marks moves you took back. Choose Review mistake for an explanation. Replaying a game leaves your live position untouched.</p>\n <p class=\"muted\">Chessmaxxing · chess.js 1.4 · Stockfish.js 10</p>")}${action("guide", L("Çalışma rehberi", "Study guide"), "book", "secondary")}`);
}
function resume() {
  mode = "learn";
  const l = saved.lesson;
  if (l && course[l.day]) showDay(l.day, l.part, l.step, l.assisted && saved.review.includes(l.day), l.alternate);
  else showDay(saved.day || 0);
}
function shuffle() {
  const pool = [...pendingMistakes(), ...saved.review];
  if (!pool.length) pool.push(...course.map((d, i) => i));
  const options = pool.length === 1 ? pool : pool.filter((v) => v !== (drill?.entry ?? day));
  const chosen2 = options[Math.floor(Math.random() * options.length)];
  if (typeof chosen2 === "number") showDay(chosen2, 2);
  else startDrill(chosen2);
}
window.syncFullscreen = (value) => {
  full = value;
  document.body.classList.toggle("windowed", !!native && !full);
  header();
};
document.addEventListener("fullscreenchange", () => window.syncFullscreen(!!document.fullscreenElement));
function control(id) {
  if (id === "language") return toggleLanguage();
  if (id === "menu") {
    document.body.classList.toggle("drawer");
    return;
  }
  if (!id.startsWith("group-")) document.body.classList.remove("drawer");
  const [type, arg] = id.split("-"), n = Number(arg), isGame = mode === "play";
  if (mode === "archive" && type === "nav" && arg !== "archive") stopAudit();
  if (mode === "archive" && archiveControl(type, n)) return;
  if (coach) {
    if (type === "last") {
      seek(match.moves.length);
      return;
    }
    if (type === "next" || type === "prev") {
      moveStage(type === "next" ? 1 : -1);
      return;
    }
    if (type === "first") {
      setStage(0);
      return;
    }
    if (type === "undo") {
      retryMove(false);
      return;
    }
  }
  switch (type) {
    case "close":
      dialog.close();
      break;
    case "nav":
      if (arg === mode) return;
      if (arg === "archive") openArchive();
      if (arg === "learn") resume();
      if (arg === "review") {
        mode = "review";
        const first = pendingMistakes()[0];
        if (first) startDrill(first);
        else showDay(saved.review[0] ?? day, 2);
        $("#syllabus").scrollTop = 0;
      }
      if (arg === "play") loadMatch(saved.match || fresh(DEFAULT_POSITION, "easy"));
      break;
    case "day":
      showDay(n, mode === "review" ? 2 : 0);
      break;
    case "drill":
      startDrill(saved.mistakes[n]);
      break;
    case "drillreset":
      if (drill) startDrill(drill.entry);
      break;
    case "drillhint":
      if (drill && !evaluating) {
        drill.hinted = true;
        draw(false);
      }
      break;
    case "reveal":
      if (drill && !evaluating) {
        drill.hinted = true;
        finishDrill(drill.answer, true);
      }
      break;
    case "more":
      if (drill) nextDrill();
      break;
    case "group":
      chapter = chapter === n ? -1 : n;
      syllabus();
      break;
    case "phase":
      showDay(day, n);
      break;
    case "reset":
      showDay(day, Math.min(part, 2));
      break;
    case "advance":
      showDay(Math.min(day + 1, 29));
      break;
    case "shuffle":
      shuffle();
      break;
    case "guide":
      guide();
      break;
    case "help":
      help();
      break;
    case "sound":
      saved.sound = !saved.sound;
      save();
      header();
      tick();
      break;
    case "fullscreen":
      if (native) native.postMessage("toggleFullscreen");
      else if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen?.().catch(() => notify(L("Tam ekran açılamadı.", "Could not enter full screen.")));
      break;
    case "hint":
      if (!wait) {
        reviewLater();
        hint = true;
        draw();
      }
      break;
    case "flip":
      orientation = other(orientation);
      draw(false);
      break;
    case "first":
      navigate(0);
      break;
    case "last":
      navigate(isGame ? match.moves.length : seq.steps.length);
      break;
    case "next":
      navigate((isGame ? cursor : step) + 1);
      break;
    case "prev":
      navigate((isGame ? cursor : step) - 1);
      break;
    case "auto":
      if (auto) {
        clearTimeout(delayed);
        auto = false;
        draw();
      } else {
        if (step === seq.steps.length) navigate(0);
        auto = true;
        demoPlay();
      }
      break;
    case "explore":
      if (saved.match?.moves.length) openModal(L("Konumu aç", "Open position"), `${L("<p>Bu konumla yeni bir oyun açılacak. Önceki oyunun Maç geçmişi bölümünde kalır.</p>", "<p>A new game will start from this position. The previous game will remain in Game history.</p>")}${action("confirm", L("Konumu aç", "Open position")) + action("close", L("Vazgeç", "Cancel"), "", "link")}`);
      else control("confirm");
      break;
    case "confirm":
      dialog.close();
      loadMatch(fresh(game2.fen(), "local", orientation));
      break;
    case "evaluate":
      evaluate();
      break;
    case "compare":
      inspect(reviewIndex(), false);
      break;
    case "coaching":
      saved.coaching = !saved.coaching;
      save();
      if (!saved.coaching && (coach || checkingMove === "auto")) finishCoach();
      else draw(false);
      break;
    case "stage":
      if (coach) setStage(n);
      break;
    case "line":
      if (coach) showPly(n);
      break;
    case "retry":
      if (coach) retryMove(false);
      break;
    case "adopt":
      if (coach) retryMove(true);
      break;
    case "continue":
      if (coach) finishCoach();
      break;
    case "ply":
      seek(n);
      break;
    case "new":
      setupDialog();
      break;
    case "setup":
      setupDialog(true);
      break;
    case "undo": {
      let target = cursor - 1;
      if (match.opponent !== "local" && game2.turn() === match.human) target--;
      if (target < 0) break;
      detachBranch(saved, target);
      match.moves.splice(target);
      keepMatch();
      seek(target);
      break;
    }
    case "import":
      inputDialog();
      break;
    case "read":
      readGame();
      break;
    case "export":
      exportGame();
      break;
  }
}
document.addEventListener("click", (e) => {
  const el = e.target.closest("button[data-do]");
  if (el && !el.disabled) control(el.dataset.do);
});
document.addEventListener("input", (e) => {
  if (e.target.id === "notes") {
    saved.notes[day] = e.target.value;
    save();
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") document.body.classList.remove("drawer");
  if (dialog.open || e.target.matches("textarea,select,input") || e.ctrlKey || e.metaKey || e.altKey || !$("#promotion").hidden) return;
  const id = { f: "flip", F: "flip", ArrowLeft: "prev", ArrowRight: "next" }[e.key];
  if (id) {
    e.preventDefault();
    control(id);
  }
});
applyLanguage(saved.language || window.macLanguage || (navigator.language.startsWith("tr") ? "tr" : "en"));
window.syncFullscreen(false);
resume();
native?.postMessage("ready");
drainChecks();
window.showSaveError = () => notify(L("İlerleme kaydedilemedi. Disk alanını kontrol et.", "Could not save progress. Check the free space on your device."));
function coachSwitch() {
  return `<button data-do="coaching" class="coachSwitch" role="switch" aria-checked="${saved.coaching}${L("\" aria-label=\"Hoca modu\">\n ", "\" aria-label=\"Coach mode\">\n ")}${icon("idea")}${L("<span>Hoca modu</span><small>", "<span>Coach mode</span><small>")}${saved.coaching ? L("Açık", "On") : L("Kapalı", "Off")}</small><i></i></button>`;
}
function finishCoach() {
  interrupt();
  $("#panel").scrollTop = 0;
  draw();
  if (cursor === match.moves.length && thinking()) bot();
}
async function inspect(index2, automatic, job = null) {
  if (index2 < 0 || wait || evaluating) return;
  interrupt();
  const run = runId;
  checkingMove = automatic ? "auto" : "manual";
  evaluating = true;
  draw();
  const position = new Chess(match.base);
  for (const san of match.moves.slice(0, index2)) position.move(san);
  const options = automatic ? { depth: 12, ms: 550 } : { depth: 14, ms: 1350 };
  try {
    const best = await search(position, options);
    if (run !== runId) return;
    if (!best?.best) throw Error(L("Motor cevap vermedi", "Engine unavailable"));
    const played = position.move(match.moves[index2]);
    if (automatic && played.lan === best.best) {
      completeCheck(job, null);
      finishCoach();
      return;
    }
    const end = outcome(position);
    const reply2 = end ? null : await search(position, options);
    if (run !== runId) return;
    if (!end && !reply2?.best) throw Error(L("Cevap alınamadı", "No response"));
    const report = assess(played, best, reply2, end);
    if (!report || !end && !report.danger.length) throw Error(L("Geçersiz devam yolu", "Invalid continuation"));
    let recorded;
    if (mode === "archive") {
      if (belongsToPlayer(match, index2)) {
        saveCheck(match, index2, report.played.before, report.played.san, report);
        save();
        archiveList();
      }
    } else recorded = completeCheck(job, report, index2);
    if (automatic && !report.mistake) {
      finishCoach();
      return;
    }
    checkingMove = null;
    evaluating = false;
    coach = { ...report, index: index2, automatic, recorded, stage: 0, ply: 0 };
    $("#panel").scrollTop = 0;
    draw();
  } catch (error) {
    if (run !== runId) return;
    if (mode === "archive") {
      evaluating = false;
      checkingMove = null;
      draw(false);
    } else finishCoach();
    notify(L("Bu hamle incelenemedi. Oyuna devam edebilirsin.", "Could not analyze this move. You can keep playing."));
  } finally {
    if (job && job === foregroundJob) foregroundJob = null;
    if (job) drainChecks();
  }
}
function retryMove(adopt) {
  const { index: index2, automatic, solution } = coach;
  if (automatic) {
    match.moves.splice(index2);
    keepMatch();
  }
  seek(index2);
  $("#panel").scrollTop = 0;
  if (adopt) playMove(solution[0], true);
  else notify(L("Aynı konumdasın. Şimdi yeni hamleni dene.", "Try a different move from this position."));
}
function setStage(stage) {
  if (stage < 0 || stage > 2) return;
  coach.stage = stage;
  coach.ply = 0;
  draw();
}
function showPly(ply) {
  const line = coach.stage === 1 ? coach.danger : coach.solution;
  coach.ply = Math.max(0, Math.min(line.length, ply));
  draw();
}
function moveStage(step2) {
  const { stage, ply, danger, solution } = coach;
  if (step2 < 0) {
    if (ply) showPly(ply - 1);
    else if (stage) setStage(stage - 1);
  } else if (!stage) setStage(1);
  else if (ply < (stage === 1 ? danger : solution).length) showPly(ply + 1);
  else if (stage === 1) setStage(2);
}
function drawCoach(animate) {
  const { stage, ply, solution, danger, played, same, reason, title, consequence, advice, automatic, mistake } = localizedReport(coach);
  const best = solution[0], reply2 = danger[0];
  const line = stage === 1 ? danger : solution;
  const initial = stage === 1 ? played.after : played.before;
  const view = new Chess(ply ? line[ply - 1].after : initial);
  const last = ply ? line[ply - 1] : stage === 1 ? played : null;
  const arrows2 = [];
  const add = (m, kind) => {
    if (m) arrows2.push({ from: m.from, to: m.to, kind });
  };
  if (!stage) {
    if (!same) add(played, mistake ? "played" : "neutral");
    add(best, "better");
  } else {
    if (ply === 0) add(line[0], stage === 1 ? "reply" : "better");
    else if (line[ply]) add(line[ply], line[ply].color === played.color ? "better" : "reply");
    else if (last && !view.inCheck()) add(last, stage === 1 ? "reply" : "better");
    if (view.inCheck()) {
      const sq = view.findPiece({ type: "k", color: view.turn() })[0];
      for (const from of view.attackers(sq, other(view.turn()))) {
        if (view.isCheckmate() && view.attackers(from, view.turn()).includes(sq)) {
          const defender = view.attackers(from, other(view.turn()))[0];
          if (defender) add({ from: defender, to: from }, "reply");
        }
        add({ from, to: sq }, "attack");
      }
    }
  }
  boardView({ board: view, orientation, onMove: () => {
  }, canMove: false, message: notify, arrow: arrows2, last, animate });
  $("#topPlayer").innerHTML = nametag(other(orientation));
  $("#bottomPlayer").innerHTML = nametag(orientation);
  const state = outcome(view) || (view.inCheck() ? L("Şah!", "Check!") : stage === 0 ? L("Hamleden önce", "Before your move") : ply === 0 ? stage === 1 ? L("Hamleden sonra", "After your move") : L("Önerilen hamle", "Suggested move") : side(view.turn()) + L(" oynar", " to move"));
  $("#transport").innerHTML = `<div class="navBtns coachBtns">${button("first", "first", L("İlk konum", "Initial position")) + button("prev", "left", L("Önceki adım (←)", "Previous step (←)"))}<span class="position">${state}</span>${button("next", "right", L("Sonraki adım (→)", "Next step (→)")) + button("last", "last", L("Oyuna dön", "Back to game"))}</div>`;
  for (const id of ["first", "prev"]) $("#transport [data-do=" + id + "]").disabled = !stage;
  $("#transport [data-do=next]").disabled = stage === 2 && ply === line.length;
  const row = (i, kind, label2, move, text) => `<button data-do="stage-${i}" class="coachCard ${kind}" aria-pressed="${stage === i}">
<span class="coachTitle"><i></i>${label2}<strong>${move ? displaySAN(move.san) : "—"}</strong>${move ? "<small>" + move.from + " → " + move.to + "</small>" : ""}</span>
<span class="explanation">${text}</span></button>`;
  const continuation = stage && line.length ? `<div class="coachLine">
 <div class="between"><small>${stage === 2 && coach.demonstration ? L("Aynı saldırıya karşı savunma", "Defending the same threat") : L("Olası devam", "Possible continuation")}</small><small>${ply} / ${line.length}</small></div>
 <div>${action("line-0", L("Başlangıç", "Start"), "", ply === 0 ? "here" : "ply") + line.map((m, i) => action("line-" + (i + 1), displaySAN(m.san), "", ply === i + 1 ? "here" : "ply")).join("")}</div></div>` : "";
  $("#panel").innerHTML = `<div class="coachView">
 <div class="coachTop"><span class="overline">${icon("idea")}${automatic ? L("HOCA MODU", "COACH MODE") : L("HAMLE ANALİZİ", "MOVE ANALYSIS")} · ${side(played.color).toLocaleUpperCase(L("tr-TR", "en-US"))}</span>
 ${button("continue", "close", L("Oyuna dön", "Back to game"))}</div>
 <h1 aria-live="polite">${title}</h1>
 ${coach.recorded ? '<div class="savedReview">' + icon("check") + (coach.recorded.solvedAt ? L("Çözülenlerde kayıtlı", "Saved in Solved") : L("Tekrar listene kaydedildi", "Saved for review")) + "</div>" : ""}
 <div class="coachCards recap">
 ${row(0, mistake ? "mistake" : "neutral", L("Senin hamlen", "Your move"), played, reason)}
 ${row(1, "danger", reply2 ? L("Rakibin cevabı", "Opponent’s reply") : L("Sonuç", "Result"), reply2, consequence)}
 ${row(2, "better", same ? L("Neden iyi?", "Why it works") : L("Önerim", "My suggestion"), best, advice)}
 </div>
 ${continuation || '<div class="coachHelp">' + icon("board") + L("Bir karta dokunarak konumu tahtada incele.</div>", "Select a card to explore the position on the board.</div>")}
 </div><div class="actions coachActions">
 ${mode === "archive" ? action("continue", L("Maça dön", "Back to replay"), "left") + (mistake ? action("practice", L("Kendin çöz", "Solve it yourself"), "target", "secondary") : "") : automatic ? action("retry", L("Tekrar dene", "Try again"), "reset") + '<div class="reviewBtns">' + action("adopt", L("Öneriyi oyna", "Play suggestion"), "check", "secondary") + action("continue", L("Hamlemle devam et", "Keep my move"), "forward", "secondary") + "</div>" : action("continue", L("Oyuna dön", "Back to game"), "forward") + action("retry", L("Bu konumdan dene", "Try this position"), "reset", "link")}
 </div>`;
}
function completeCheck(job, report, index2) {
  const gameId = job?.gameId ?? (job ? null : saved.matchId);
  const row = getGame(saved, gameId);
  if (row) saveCheck(row, job?.index ?? index2, job?.fen ?? report.played.before, job?.san ?? report.played.san, report);
  const record = recordMistake(saved.mistakes, report, job?.date || Date.now(), !!job);
  if (job) saved.pendingChecks = saved.pendingChecks.filter((item) => item !== job);
  if (job || record) {
    save();
    if (record) header();
    if (mode === "review") syllabus();
    if (mode === "archive" && row === match) refreshArchive();
  }
  return record;
}
async function drainChecks() {
  if (draining) return;
  draining = true;
  try {
    for (; ; ) {
      const item = saved.pendingChecks.find((v) => v !== foregroundJob);
      if (!item) break;
      const report = await quietReview(item, background.search);
      completeCheck(item, report);
    }
  } catch {
    notify(L("Bekleyen hamle bir sonraki açılışta tekrar incelenecek.", "The remaining move will be checked when you next open the app."));
  } finally {
    draining = false;
  }
}
function pendingMistakes() {
  return saved.mistakes.filter((r) => !r.solvedAt).sort((a, b) => b.date - a.date);
}
function moveLabel(entry) {
  const f = entry.fen.split(" ");
  return side(f[1]) + " · " + (EN?"Move ":"") + Number(f[5]) + L(". hamle", "");
}
function shortDate(entry) {
  return new Date(entry.date).toLocaleString(L("tr-TR", "en-US"), { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
}
function reviewList(open) {
  const pending = pendingMistakes();
  const solved = saved.mistakes.filter((r) => r.solvedAt).sort((a, b) => b.solvedAt - a.solvedAt);
  const ids = new Map(saved.mistakes.map((entry, id) => [entry, id]));
  const item = (entry) => {
    const selected = drill?.entry === entry;
    return `<button class="day gameReview ${selected ? "current" : ""}" data-do="drill-${ids.get(entry)}" ${selected ? 'aria-current="step"' : ""}>
<span class="avatar">${pieceSVG({ type: "k", color: entry.fen.split(" ")[1] })}</span>
<span>${moveLabel(entry)}<small>${shortDate(entry)}</small></span>
${entry.solvedAt ? icon("check") : selected ? icon("right") : ""}</button>`;
  };
  return `${L("<h3 class=\"indent reviewTitle\">Serbest oyun <small>", "<h3 class=\"indent reviewTitle\">Free play <small>")}${pending.length}</small></h3>
 ${pending.length ? pending.map(item).join("") : '<p class="muted indent">' + (solved.length ? L("Tüm konumları çözdün.", "You solved every position.") : L("Oyunlarında bulunan hatalar burada birikecek.", "Mistakes from your games will appear here.")) + "</p>"}
 ${saved.pendingChecks.length ? '<p class="muted indent">' + saved.pendingChecks.length + L(" hamle inceleniyor…</p>", " under review…</p>") : ""}
 ${solved.length ? `<details id="solvedList" ${open ? "open" : ""}${L("><summary>Çözülenler · ", "><summary>Solved · ")}${solved.length}</summary>${solved.map(item).join("")}</details>` : ""}`;
}
function startDrill(entry) {
  if (!entry) return;
  const moves = reviewMoves(entry);
  if (!moves) {
    notify(L("Bu konum açılamadı.", "Could not open this position."));
    return;
  }
  interrupt();
  mode = "review";
  drill = { entry, ...moves, hinted: false, done: false, feedback: "" };
  game2 = new Chess(entry.fen);
  orientation = game2.turn();
  seq = { side: orientation, steps: [{ move: drill.answer }] };
  part = 2;
  step = 0;
  lastMove = null;
  $("#panel").scrollTop = 0;
  header();
  syllabus();
  draw(false);
  $("#syllabus .gameReview.current")?.scrollIntoView({ block: "nearest" });
}
function nextDrill() {
  const otherEntry = pendingMistakes().find((r) => r !== drill.entry);
  if (otherEntry) startDrill(otherEntry);
  else if (saved.review.length) showDay(saved.review[0], 2);
  else if (!drill.entry.solvedAt) startDrill(drill.entry);
  else loadMatch(saved.match || fresh(DEFAULT_POSITION, "easy"));
}
async function tryDrill(move) {
  if (drill.done) return;
  const run = runId;
  if (move.lan !== drill.answer.lan && move.lan !== drill.wrong.lan && !move.san.endsWith("#")) {
    evaluating = true;
    draw(false);
  }
  const answer = await grade(drill.entry, move, search).catch(() => ({ correct: null }));
  if (run !== runId) return;
  evaluating = false;
  if (answer.correct) {
    finishDrill(move, false);
    return;
  }
  const san = displaySAN(move.san);
  drill.feedback = answer.repeated ? `${san}${L(" maçta oynadığın hamleydi. Rakibin bu hamleden sonra neyi tehdit edebileceğini düşün.", " was your original move. What could your opponent threaten after it?")}` : answer.correct === null ? L("Motor bu seçeneği doğrulayamadı. Tekrar deneyebilir veya çözümü inceleyebilirsin.", "The engine could not verify this move. Try again or view the solution.") : answer.counter ? `${san}${L(" oynarsan rakip ", " allows the reply ")}${displaySAN(answer.counter.san)}${L(" ile karşılık verebilir. Daha güçlü bir hamle ara.", ". Look for a stronger move.")}` : `${san}${L(" oyunu berabere bitiriyor. Kazancı sürdüren bir yol ara.", " draws the game. Find a way to keep your advantage.")}`;
  draw(false);
}
function finishDrill(move, reveal) {
  lastMove = game2.move(move.san);
  step = 1;
  drill.done = true;
  drill.reveal = reveal;
  if (!drill.hinted && !drill.entry.solvedAt) {
    drill.entry.solvedAt = Date.now();
    save();
    header();
    syllabus();
  }
  tick(move.captured);
  draw();
}
function drawDrill(animate) {
  const { entry, done, answer, wrong, hinted, reveal } = drill;
  const color = seq.side;
  boardView({
    board: game2,
    orientation,
    onMove: attempt,
    canMove: !evaluating && !done,
    message: done ? () => notify(L("Yeni bir deneme için “Tekrar çöz” düğmesine bas.", "Select Solve again to try another move.")) : notify,
    arrow: done ? { from: lastMove.from, to: lastMove.to, kind: "better" } : null,
    highlights: hinted && !done ? [answer.from] : [],
    last: lastMove,
    animate
  });
  $("#topPlayer").innerHTML = nametag(other(orientation));
  $("#bottomPlayer").innerHTML = nametag(orientation);
  $("#transport").innerHTML = `<div class="navBtns"><span class="position">${moveLabel(entry)}</span>
 ${button("drillreset", "reset", L("Konumu baştan çöz", "Restart puzzle"))}</div>`;
  const remaining = pendingMistakes().filter((r) => r !== entry).length;
  const intro = `${L("<div class=\"overline\">SERBEST OYUN · TEKRAR</div>\n <h1>", "<div class=\"overline\">FREE PLAY · REVIEW</div>\n <h1>")}${done ? reveal ? L("Çözümü incele", "Study the solution") : L("Doğru hamle!", "Correct move!") : L("Nasıl oynardın?", "What would you play?")}</h1>
 <div class="drillMeta">${icon("repeat")}${shortDate(entry)} <span>·</span> ${moveLabel(entry)}</div>`;
  let content, actions;
  if (!done) {
    const msg = evaluating ? L("Hamlen kontrol ediliyor…", "Checking your move…") : drill.feedback || L("Rakibin tehditlerini kontrol et. Sonra en iyi hamleni tahtada oyna.", "Check your opponent’s threats. Then play your best move on the board.");
    content = `${L("<p class=\"intro\">Tahta, hatandan hemen önceki konumda. Bu kez hangi hamleyi seçersin?</p>\n <div class=\"callout drillCall\"><div class=\"turnMessage\">", "<p class=\"intro\">You’re back at the position just before your mistake. Which move would you choose this time?</p>\n <div class=\"callout drillCall\"><div class=\"turnMessage\">")}${icon("target")}${side(color)}${L(" ile oyna</div>\n <p aria-live=\"polite\">", " to move</div>\n <p aria-live=\"polite\">")}${msg}</p>
 ${hinted ? `<p class="drillHint">${answer.from}${L(" karesindeki taşa odaklan.</p>", " is the square to focus on.</p>")}` : ""}</div>`;
    actions = action("drillhint", hinted ? L("Başlangıç karesi işaretli", "Starting square highlighted") : L("İpucu al", "Get a hint"), "idea", "secondary", evaluating || hinted) + action("reveal", L("Çözümü göster", "Show solution"), "board", "link", evaluating);
  } else {
    const alternate = lastMove.lan !== answer.lan;
    content = `${L("<div class=\"drillMoves\"><div><small>Maçtaki hamlen</small><b>", "<div class=\"drillMoves\"><div><small>Your original move</small><b>")}${displaySAN(wrong.san)}</b></div>
 <div><small>${reveal ? L("Önerilen hamle", "Suggested move") : L("Bulduğun hamle", "Your solution")}</small><b>${displaySAN(lastMove.san)}</b></div></div>
 <div class="callout drillCall"><div class="turnMessage">${icon("check")}${alternate ? L("Başka bir iyi hamle buldun", "You found another good move") : L("Neden iyi?", "Why it works")}</div>
 <p>${EN ? explainEnglish(lastMove) : !alternate && entry.advice ? escapeHTML(entry.advice) : explainMove(lastMove)}</p>
 ${alternate ? `${L("<p>Hocanın ilk önerisi de ", "<p>The coach first suggested ")}${displaySAN(answer.san)}${L(" idi.</p>", ".</p>")}` : ""}</div>
 <p class="muted drillNote">${entry.solvedAt ? L("Çözülenler bölümünde tekrar oynayabilirsin.", "You can replay this position in Solved.") : L("Bu konum listende kaldı. İpucusuz çözünce Çözülenler bölümüne geçer.", "This position stays in your queue until you solve it without a hint.")}</p>`;
    actions = action("more", remaining ? L("Sıradaki konum", "Next puzzle") : saved.review.length ? L("Ders tekrarına geç", "Review a lesson") : entry.solvedAt ? L("Serbest oyuna dön", "Back to free play") : L("İpucusuz dene", "Try without hints"), "forward");
    if (remaining || saved.review.length || entry.solvedAt) actions += action("drillreset", L("Tekrar çöz", "Solve again"), "reset", "link");
  }
  $("#panel").innerHTML = `<div class="inner drillPanel">${intro}${content}</div><div class="actions">${actions}
 ${!done && remaining ? action("more", L("Sonraki konum", "Next position"), "forward", "openBoard") : ""}</div>`;
}
function stopAudit() {
  audit = null;
  archiveEngine.stopEngine();
}
function gameResult(row) {
  const result = row.result;
  if (result === "*") return row.id === saved.matchId ? L("Devam ediyor", "In progress") : L("Yarım kaldı", "Unfinished");
  if (result === "1/2-1/2") return L("Berabere", "Draw");
  const winner = result === "1-0" ? "w" : "b";
  if (row.opponent === "local") return side(winner) + L(" kazandı", " wins");
  return row.human === winner ? L("Kazandın", "You won") : L("Kaybettin", "You lost");
}
function gameName(row) {
  if (row.opponent === "local") return row.origin === "pgn" ? L("İçe aktarılan oyun", "Imported game") : L("İki kişi", "Two players");
  return "Stockfish · " + opponents[row.opponent];
}
function gameDate(row) {
  return row.updated ? new Date(row.updated).toLocaleString(L("tr-TR", "en-US"), { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : L("Önceki kayıt", "Previous game");
}
function visibleGames() {
  return saved.games.filter((g) => archiveFilter === "all" || (archiveFilter === "errors" ? g.errors.length : archiveFilter === "finished" ? g.result !== "*" : g.result === "*")).reverse();
}
function archiveList(reset = false) {
  const area = $("#syllabus");
  const scroll = reset ? 0 : area.scrollTop;
  const games = visibleGames();
  const filters = { all: L("Tüm maçlar", "All games"), errors: L("Hata bulunanlar", "With mistakes"), finished: L("Biten maçlar", "Finished"), unfinished: L("Yarım kalanlar", "Unfinished") };
  const card = (row) => {
    const playing = row.id === match?.id;
    const status = gameResult(row);
    const cls = status === L("Kazandın", "You won") ? "won" : status === L("Kaybettin", "You lost") ? "lost" : "";
    return `<button class="archiveItem ${playing ? "current" : ""}" data-do="record-${row.id}" ${playing ? 'aria-current="true"' : ""}>
 <span class="between"><strong class="${cls}">${status}</strong><small>#${row.id}</small></span>
 <span class="opponent">${gameName(row)}${row.opponent === "local" ? "" : " · " + side(row.human)}</span>
 <span class="stamp">${gameDate(row)}</span>
 <span class="archiveStats">${Math.ceil(row.moves.length / 2)}${L(" hamle ",row.moves.length <= 2 ? " move " : " moves ")}${row.errors.length ? "<em>" + row.errors.length + L(" hata</em>", row.errors.length === 1 ? " mistake</em>" : " mistakes</em>") : ""}</span>
</button>`;
  };
  area.innerHTML = `${L("<div class=\"sideHead\"><div class=\"between\"><h2>Maç geçmişi</h2><span>", "<div class=\"sideHead\"><div class=\"between\"><h2>Game history</h2><span>")}${saved.games.length}${L(" maç</span></div>\n <select id=\"archiveFilter\" aria-label=\"Maçları filtrele\">", (saved.games.length===1?" game":" games")+"</span></div>\n <select id=\"archiveFilter\" aria-label=\"Filter games\">")}${Object.entries(filters).map(([k, t]) => `<option value="${k}" ${archiveFilter === k ? "selected" : ""}>${t}</option>`).join("")}</select></div>
 ${games.map(card).join("") || '<p class="muted indent">' + (saved.games.length ? L("Bu filtreye uyan maç yok.", "No games match this filter.") : L("İlk hamlenden sonra maçın burada görünecek.", "Your game will appear here after your first move.")) + "</p>"}`;
  area.scrollTop = scroll;
}
function openArchive(id) {
  stopAudit();
  interrupt();
  mode = "archive";
  if (id === void 0) archiveFilter = "all";
  match = getGame(saved, id) || visibleGames()[0] || fresh();
  orientation = match.human;
  archiveFailed = false;
  cursor = 0;
  lastMove = null;
  selectedIssue = null;
  game2 = new Chess(match.base);
  header();
  archiveList(id === void 0);
  draw(false);
  $("#panel").scrollTop = 0;
  if (match.id) startAudit();
}
document.addEventListener("change", (e) => {
  if (e.target.id !== "archiveFilter") return;
  archiveFilter = e.target.value;
  const rows = visibleGames();
  if (!rows.includes(match)) openArchive(rows[0]?.id || 0);
  else archiveList(true);
});
async function startAudit() {
  stopAudit();
  if (!match?.id) return;
  const row = match, token = { row };
  archiveFailed = false;
  const todo = missingChecks(row).filter((i) => !saved.pendingChecks.some((p) => p.gameId === row.id && p.index === i && row.moves[i] === p.san));
  if (!todo.length) {
    refreshArchive();
    return;
  }
  audit = token;
  const position = new Chess(row.base);
  let n = 0;
  try {
    for (const index2 of todo) {
      if (audit !== token) return;
      while (n < index2) position.move(row.moves[n++]);
      const fen = position.fen(), san = row.moves[index2];
      position.move(san);
      n++;
      const report = await quietReview({ fen, san, end: outcome(position) }, archiveEngine.search);
      if (audit !== token) return;
      saveCheck(row, index2, fen, san, report);
      save();
      if (report?.mistake) refreshArchive();
      else updateProgress();
    }
  } catch {
    if (audit === token) archiveFailed = true;
  } finally {
    if (audit === token) {
      audit = null;
      refreshArchive();
    }
  }
}
function analysisProgress() {
  const left = missingChecks(match).length;
  const total = match.moves.reduce((v, s, i) => v + (match.opponent === "local" || colorAt(match, i) === match.human ? 1 : 0), 0);
  if (archiveFailed) return L("Analiz durdu", "Analysis paused");
  if (left) return `${L("İnceleniyor · ", "Analyzing · ")}${total - left}/${total}`;
  return L("Analiz tamamlandı", "Analysis complete");
}
function updateProgress() {
  if (mode === "archive" && $("#scanProgress")) $("#scanProgress").textContent = analysisProgress();
}
function refreshArchive() {
  if (mode !== "archive") return;
  archiveList();
  if (coach || !match.id) return;
  const history = $("#history"), scroll = history?.scrollTop;
  const pos = $("#panel").scrollTop;
  archivePanel();
  if (scroll != null) $("#history").scrollTop = scroll;
  $("#panel").scrollTop = pos;
}
function jumpArchive(n, issue = null, playing = false) {
  if (!match.id) return;
  if (evaluating) interrupt();
  clearTimeout(delayed);
  auto = playing;
  coach = null;
  const previous = cursor;
  cursor = Math.min(match.moves.length, Math.max(0, n));
  selectedIssue = issue;
  game2 = replay(match, cursor);
  lastMove = game2.history({ verbose: true }).at(-1) || null;
  if (auto && (issueHere() || cursor === match.moves.length)) auto = false;
  if (cursor === previous + 1) tick(lastMove?.captured);
  draw(Math.abs(previous - cursor) === 1 && !issue);
  if (auto) delayed = setTimeout(() => jumpArchive(cursor + 1, null, true), 1350);
}
function issueHere() {
  return selectedIssue || match.errors?.find((e) => !e.removed && e.index === cursor - 1);
}
function jumpIssue(e) {
  if (!e) return;
  jumpArchive(e.index + (e.removed ? 0 : 1), e);
}
function drawArchive(animate) {
  const issue = issueHere();
  const view = issue?.removed ? new Chess(issue.fen) : game2;
  const arrows2 = [];
  if (issue?.removed) {
    const report = expandError(issue);
    arrows2.push({ ...report.played, kind: "played" }, { ...report.solution[0], kind: "better" });
  } else if (issue && lastMove) arrows2.push({ ...lastMove, kind: "played" });
  boardView({
    board: view,
    orientation,
    canMove: false,
    onMove: () => {
    },
    message: () => notify(L("Maç geçmişinde ok tuşlarıyla hamleleri inceleyebilirsin.", "Use the arrow keys to review moves in Game history.")),
    arrow: arrows2,
    last: issue?.removed ? null : lastMove,
    animate
  });
  $("#topPlayer").innerHTML = nametag(other(orientation));
  $("#bottomPlayer").innerHTML = nametag(orientation);
  $("#transport").innerHTML = `<div class="navBtns">
 ${button("first", "first", L("Başlangıç", "Start")) + button("prev", "left", L("Önceki hamle (←)", "Previous move (←)"))}
 <span class="position">${cursor} <span>/</span> ${match.moves.length}</span>
 ${button("next", "right", L("Sonraki hamle (→)", "Next move (→)")) + button("last", "last", L("Son konum", "Final position"))}</div>
 ${button("auto", auto ? "pause" : "play", auto ? L("Durdur", "Stop") : L("Maçı oynat", "Replay game"))}`;
  for (const id of ["prev", "first"]) $("#transport [data-do=" + id + "]").disabled = !cursor && !selectedIssue;
  for (const id of ["next", "last"]) $("#transport [data-do=" + id + "]").disabled = cursor === match.moves.length && !selectedIssue;
  $("#transport [data-do=auto]").disabled = !match.moves.length;
  archivePanel();
}
function archiveNotation() {
  const offset = match.base.split(" ")[1] === "b" ? 1 : 0;
  const flagged = new Map(match.errors.filter((e) => !e.removed).map((e) => [e.index, e]));
  const retries = new Set(match.errors.filter((e) => e.removed).map((e) => e.index));
  const html = [];
  for (let i = -offset; i < match.moves.length; i += 2) {
    html.push("<small>" + moveNumber(match, i) + ".</small>");
    for (const k of [i, i + 1]) {
      if (!match.moves[k]) {
        html.push("<span></span>");
        continue;
      }
      const err = flagged.get(k);
      html.push(`<button data-do="ply-${k + 1}" class="${cursor === k + 1 ? "here" : "ply"} ${err ? "flagged" : ""}" ${err ? 'title="' + escapeHTML(archiveText(err).title) + '"' : ""}>${escapeHTML(displaySAN(match.moves[k]))}${err ? "<b>?</b>" : retries.has(k) ? '<span class="retaken" title="Bu sırada geri alınmış bir hamle var">' + icon("undo") + "</span>" : ""}</button>`);
    }
  }
  return html.join("");
}
function archivePanel() {
  if (!match.id) {
    $("#panel").innerHTML = `<div class="inner"><h1>${saved.games.length ? L("Eşleşen maç yok", "No matching games") : L("Maç geçmişi", "Game history")}</h1>
 <p>${saved.games.length ? L("Diğer oyunları görmek için filtreyi değiştir.", "Change the filter to see more games.") : L("Serbest oyunda ilk hamleni yaptığında maçın otomatik kaydedilir. Burada hamlelerini ve hatalarını inceleyebilirsin.", "Your first move in Free play saves a game automatically. Come back to review moves and mistakes.")}</p></div>${action(saved.games.length ? "showall" : "nav-play", saved.games.length ? L("Tüm maçları göster", "Show all games") : L("Serbest oyuna geç", "Go to free play"), "forward")}`;
    return;
  }
  const issue = issueHere(), errors = match.errors;
  const chips = errors.map((err, i) => {
    const notation = moveNumber(match, err.index) + (colorAt(match, err.index) === "w" ? "." : "…") + displaySAN(err.san);
    const note = err.removed ? L(" · Geri alındı", " · Taken back") : "";
    return `<button data-do="issue-${i}" class="errorChip ${err.removed ? "changed" : ""}" aria-pressed="${issue === err}" title="${escapeHTML(archiveText(err).title + note)}">${err.removed ? icon("undo") : ""}${escapeHTML(notation)}?</button>`;
  }).join("");
  const color = match.opponent === "local" ? "" : " · " + side(match.human);
  const detail = issue ? `<div class="issueCard"><div class="between"><h3>${escapeHTML(archiveText(issue).title)}</h3><b>${escapeHTML(displaySAN(issue.san))}</b></div>
 ${issue.removed ? L("<small>Geri aldığın deneme · Maçın ana dizisinde yok</small>", "<small>Undone move · Outside the main line</small>") : ""}
 <p>${escapeHTML(archiveText(issue).reason)}</p>
 ${action("why", L("Hatayı incele", "Review mistake"), "idea", "secondary")}</div>` : "";
  const progress = analysisProgress();
  $("#panel").innerHTML = `${L("<div class=\"inner archivePanel\">\n <div class=\"overline\">MAÇ #", "<div class=\"inner archivePanel\">\n <div class=\"overline\">GAME #")}${match.id} · ${gameDate(match).toLocaleUpperCase(L("tr-TR", "en-US"))}</div>
 <div class="between"><h1>${gameResult(match)}</h1><strong>${match.result === "*" ? "" : match.result.replace("1/2-1/2", "½–½")}</strong></div>
 <p class="muted">${gameName(match)}${color}${L("</p>\n <div class=\"between replayLabel\"><h3>Hamleler</h3><small>", "</p>\n <div class=\"between replayLabel\"><h3>Moves</h3><small>")}${cursor ? (EN?"Move ":"") + moveNumber(match, cursor - 1) + L(". hamle · ", " · ") + side(lastMove.color) : L("Başlangıç", "Start")}</small></div>
 <div id="history">${archiveNotation()}${L("</div>\n <div class=\"between\"><h3>Hatalar · ", "</div>\n <div class=\"between\"><h3>Mistakes · ")}${errors.length}</h3><small id="scanProgress" aria-live="polite">${progress}</small></div>
 ${archiveFailed ? action("audit", L("Analizi sürdür", "Resume analysis"), "repeat", "link") : ""}
 ${chips ? '<div class="issueList">' + chips + "</div>" : '<p class="muted">' + (missingChecks(match).length ? L("Kontrol edilen hamlelerde henüz hata bulunmadı.", "No mistakes in the moves checked so far.") : L("Belirgin bir hata bulunmadı.", "No major mistakes found.")) + "</p>"}
 ${detail}</div>
 <div class="actions">
 ${!issue ? action("analyze", evaluating ? L("İnceleniyor…", "Analyzing…") : L("Hamleyi incele", "Analyze move"), "idea", "secondary", evaluating || !cursor || !belongsToPlayer(match, cursor - 1)) : ""}
 ${errors.length && (!issue || errors.length > 1) ? action("nexterror", issue ? L("Sonraki hata", "Next mistake") : L("İlk hataya git", "First mistake"), "target") : ""}
 <div class="between">${action("export", L("Dışa aktar", "Export"), "save", "link") + action("nav-play", L("Serbest oyuna dön", "Back to free play"), "forward", "link")}</div>
 </div>`;
  const h = $("#history"), mark = h.querySelector(".here");
  if (mark) h.scrollTop = mark.offsetTop - h.clientHeight / 2 + mark.clientHeight / 2;
  if (issue) $("#panel").scrollTop = $("#panel").scrollHeight;
}
function archiveControl(type, n) {
  if (type === "record") {
    openArchive(n);
    return true;
  }
  if (type === "showall") {
    openArchive();
    return true;
  }
  if (coach) {
    if (["last", "continue"].includes(type)) {
      coach = null;
      draw(false);
      return true;
    }
    if (type === "practice") {
      const record = recordMistake(saved.mistakes, coach, Date.now(), false);
      if (record) {
        stopAudit();
        save();
        startDrill(record);
      }
      return true;
    }
    return false;
  }
  switch (type) {
    case "first":
      jumpArchive(0);
      break;
    case "last":
      jumpArchive(match.moves.length);
      break;
    case "prev":
      jumpArchive(cursor - 1);
      break;
    case "next":
      jumpArchive(cursor + 1);
      break;
    case "ply":
      jumpArchive(n);
      break;
    case "auto":
      jumpArchive(auto ? cursor : cursor === match.moves.length ? 0 : cursor + 1, null, !auto);
      break;
    case "analyze":
      if (cursor && belongsToPlayer(match, cursor - 1)) inspect(cursor - 1, false);
      break;
    case "audit":
      startAudit();
      break;
    case "issue":
      jumpIssue(match.errors[n]);
      break;
    case "nexterror": {
      const index2 = match.errors.indexOf(issueHere());
      jumpIssue(match.errors[(index2 + 1) % match.errors.length]);
      break;
    }
    case "why":
      if (issueHere()) {
        if (evaluating) interrupt();
        clearTimeout(delayed);
        auto = false;
        coach = { ...expandError(issueHere()), stage: 0, ply: 0, automatic: false };
        $("#panel").scrollTop = 0;
        draw();
      }
      break;
    default:
      return false;
  }
  return true;
}
