function replay(m, n = m.moves.length) {
  const board = new Chess(m.base);
  for (let i = 0; i < n; i++) board.move(m.moves[i]);
  return board;
}
function resultOf(board) {
  if (board.isCheckmate()) return board.turn() === "w" ? "0-1" : "1-0";
  return board.isDraw() ? "1/2-1/2" : "*";
}
function colorAt(m, index2) {
  const first = m.base.split(" ")[1];
  return index2 % 2 ? other(first) : first;
}
function moveNumber(m, index2) {
  const fields = m.base.split(" ");
  return Number(fields[5]) + Math.floor((index2 + (fields[1] === "b" ? 1 : 0)) / 2);
}
function belongsToPlayer(m, i) {
  return m.opponent === "local" || colorAt(m, i) === m.human;
}
var getGame = (state, id) => state.games[id - 1];
function migrate(state, previousDate = null) {
  state.games ??= [];
  state.matchId ??= 0;
  if (!state.match?.moves.length || getGame(state, state.matchId)) return;
  storeGame(state, state.match, { date: previousDate, origin: "legacy" });
  const row = getGame(state, state.matchId);
  const b = new Chess(row.base);
  for (const [index2, san] of row.moves.entries()) {
    for (const job of state.pendingChecks || []) {
      if (job.fen === b.fen() && job.san === san) Object.assign(job, { gameId: row.id, index: index2 });
    }
    b.move(san);
  }
}
function storeGame(state, m, { board = null, date = Date.now(), origin = "free", importResult = null } = {}) {
  if (state.match !== m) state.matchId = 0;
  state.match = m;
  if (!m.moves.length) return null;
  let row = getGame(state, state.matchId);
  if (!row) {
    row = { id: state.games.length + 1, base: m.base, origin, created: date, moves: [], checked: [], errors: [] };
    state.games.push(row);
    state.matchId = row.id;
  }
  const difference = m.moves.findIndex((s, i) => s !== row.moves[i]);
  const shared = difference < 0 ? m.moves.length : difference;
  if (shared < row.moves.length) {
    row.checked.length = Math.min(shared, row.checked.length);
    for (const error of row.errors) if (error.index >= shared) error.removed = true;
  }
  row.updated = date;
  row.human = m.human;
  row.opponent = m.opponent;
  row.moves = m.moves.slice();
  row.result = resultOf(board || replay(m));
  if (row.result === "*" && ["1-0", "0-1", "1/2-1/2"].includes(importResult)) row.result = importResult;
  return row;
}
function detachBranch(state, cut, branch = false) {
  const old = getGame(state, state.matchId);
  if (!old || cut >= old.moves.length) return;
  if (old.result === "*" && old.origin !== "pgn" && !branch) return;
  state.matchId = 0;
}
function saveCheck(row, index2, fen, san, report) {
  if (!row || index2 < 0) return;
  const onLine = row.moves[index2] === san && replay(row, index2).fen() === fen;
  if (onLine) row.checked[index2] = true;
  if (!report?.mistake) return;
  const found = row.errors.find((e) => e.index === index2 && e.san === san && e.fen === fen);
  const error = found || {};
  Object.assign(error, {
    index: index2,
    fen,
    san,
    removed: !onLine,
    title: report.title,
    reason: report.reason,
    consequence: report.consequence,
    advice: report.advice,
    demonstration: report.demonstration,
    solution: report.solution.map((m) => m.san),
    danger: report.danger.map((m) => m.san)
  });
  if (!found) row.errors.push(error);
  row.errors.sort((a, b) => a.index - b.index);
  return error;
}
function expandError(error) {
  const board = new Chess(error.fen);
  const played = board.move(error.san);
  const danger = error.danger.map((s) => board.move(s));
  board.load(error.fen);
  const solution = error.solution.map((s) => board.move(s));
  return { ...error, played, danger, solution, mistake: true, same: false };
}
function missingChecks(row) {
  const indices = [];
  for (let i = 0; i < row.moves.length; i++) {
    if (!row.checked[i] && belongsToPlayer(row, i) && !row.moves[i].endsWith("#")) indices.push(i);
  }
  return indices;
}
