function getPieces() {return { p: L("Piyon", "Pawn"), r: L("Kale", "Rook"), n: L("At", "Knight"), b: L("Fil", "Bishop"), q: L("Vezir", "Queen"), k: L("Şah", "King") }}
var pieces = getPieces();
var side = (t) => t === "w" ? L("Beyaz", "White") : L("Siyah", "Black");
var displaySAN = (san) => EN ? san : san.replace(/[KQRBN]/g, (c) => ({ K: "Ş", Q: "V", R: "K", B: "F", N: "A" })[c]);
var other = (col) => col === "w" ? "b" : "w";
function setup(position = "") {
  if (position.includes("/")) return new Chess(position);
  if (!position.includes("|")) {
    const game3 = new Chess();
    if (position) position.split(" ").forEach((s) => game3.move(s, { strict: true }));
    return new Chess(game3.fen());
  }
  const board = new Chess();
  board.clear();
  position.replace(/^!/, "").split("|").forEach((list2, i) => {
    list2.trim().split(" ").forEach((unit) => {
      const square = unit.slice(1);
      if (board.get(square) || !board.put({ type: unit[0].toLowerCase(), color: i ? "b" : "w" }, square)) throw Error(L("Taş konumu ", "Piece placement ") + unit);
    });
  });
  const turn = position.startsWith("!") ? "b" : "w";
  const fen = board.fen().split(" ")[0] + " " + turn + " - - 0 1";
  if (board.isAttacked(board.findPiece({ type: "k", color: other(turn) })[0], turn)) throw Error(L("Oyuncu sırası hatalı: ", "Wrong side to move ") + position);
  return new Chess(fen);
}
function compile(day2, test = false) {
  const board = setup(test ? day2.testStart : day2.start);
  const base3 = board.fen();
  const steps = (test ? day2.test.split(" ").map((s) => [s]) : day2.line).map(([san, note = "", marks = ""]) => {
    if (board.isGameOver()) throw Error(L("Oyun bitmiş: ", "Game already over ") + board.fen());
    const move = board.move(san, { strict: true });
    if (move.san !== san) throw Error(san + L(" yerine ", " instead of ") + move.san);
    return { move, note, marks: marks.split(" ").filter(Boolean) };
  });
  return { base: base3, steps, side: steps[0].move.color };
}
