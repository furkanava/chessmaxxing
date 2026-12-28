var positionKey = (fen) => fen.split(" ").slice(0, 4).join(" ");
function recordMistake(records, report, when = Date.now(), reopen = true) {
  if (!report?.mistake) return null;
  const fen = report.played.before;
  const existing = records.find((row) => positionKey(row.fen) === positionKey(fen));
  if (existing && (!reopen || existing.date > when)) return existing;
  const entry = existing || {};
  Object.assign(entry, {
    fen,
    wrong: report.played.lan,
    answer: report.solution[0].lan,
    advice: report.advice,
    date: when,
    solvedAt: null
  });
  if (!existing) records.push(entry);
  return entry;
}
function reviewMoves(entry) {
  const options = new Chess(entry.fen).moves({ verbose: true });
  const answer = options.find((m) => m.lan === entry.answer);
  const wrong = options.find((m) => m.lan === entry.wrong);
  if (!answer || !wrong || wrong.lan === answer.lan) return null;
  return { answer, wrong };
}
async function quietReview(item, search2) {
  const b = new Chess(item.fen);
  const opts = { depth: 12, ms: 550 };
  const optimal = await search2(b, opts);
  if (!optimal?.best) throw Error(L("Analiz yapılamadı", "Analysis unavailable"));
  const played = b.move(item.san);
  if (played.lan === optimal.best) return null;
  const response = item.end ? null : await search2(b, opts);
  if (!item.end && !response?.best) throw Error(L("Cevap hesaplanamadı", "Unable to calculate a reply"));
  return assess(played, optimal, response, item.end);
}
function equivalent(best, reply2) {
  if (!best || !reply2) return null;
  if (reply2.type === "mate") return reply2.value < 0;
  if (best.type === "mate") return best.value < 0;
  return best.value + reply2.value <= 60;
}
async function grade(entry, move, search2) {
  if (move.lan === entry.answer || move.san.endsWith("#")) return { correct: true };
  if (move.lan === entry.wrong) return { correct: false, repeated: true };
  const b = new Chess(entry.fen);
  const opts = { depth: 13, ms: 850 };
  const best = await search2(b, opts);
  if (!best?.best) return { correct: null };
  if (best.best === move.lan) return { correct: true };
  b.move(move.san);
  const reply2 = b.isDraw() ? { score: { type: "cp", value: 0 } } : await search2(b, opts);
  const correct = equivalent(best.score, reply2?.score);
  const counter = b.moves({ verbose: true }).find((m) => m.lan === reply2?.best);
  return { correct, counter };
}
