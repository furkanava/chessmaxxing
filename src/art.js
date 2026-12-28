var base = '<path d="M11 51h42c2 1 4 4 4 7H7c0-3 2-6 4-7Z"/>';
var plinth = '<path d="M15 45h34l4 6H11z"/>' + base;
var forms = {
  p: '<path d="M16 50c6-6 9-13 9-19-4-2-6-6-6-10a13 13 0 1 1 26 0c0 4-2 8-6 10 0 6 3 13 9 19Z"/><path d="M17 49h30c4 1 6 6 6 9H11c0-3 2-8 6-9Z"/>',
  r: '<path d="m17 45 2-19-6-6V8h8v6h7V8h8v6h7V8h8v12l-6 6 2 19Z"/><path class="detail" d="M14 20h36M20 26h24M19 39h26"/>' + plinth,
  n: '<path d="M13 51c1-6 7-11 14-16 5-4 7-8 7-13-3 8-12 7-15 13-1 3-4 4-7 2l-5-4c-1-1-1-3 0-5l10-13 6-4V4l8 5c16-1 25 11 24 29l-1 13Z"/><path class="detail" d="M31 10c11 3 16 11 17 19m-7-10c8 9 7 18 6 24M41 28c2 5 1 10-1 15M10 30l1-1"/><path class="dot" d="m21 20 6-3-2 5-5 1Z"/>' + base,
  b: '<circle cx="32" cy="8" r="4.5"/><path d="M21 34C14 28 16 20 32 11c16 9 18 17 11 23l-5 4 6 7H20l6-7Z"/><path class="detail" d="m38 16-8 11m-7 3h18"/><rect x="19" y="33" width="26" height="5" rx="2.5"/>' + plinth,
  q: '<path d="M17 39 7 17l14 11-3-17 10 14 4-18 5 18 9-14-3 17 14-11-10 22 1 6H16Z"/><path class="detail" d="M16 37q16-8 32 0M17 41q15-6 30 0"/>' + [[7, 17], [18, 11], [32, 7], [46, 11], [57, 17]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="3.8"/>').join("") + plinth,
  k: '<path stroke-width="4.3" stroke="var(--outline)" d="M32 3v16M26 9h12"/><path d="M16 45l1-9C2 18 15 13 26 21c-1-4 1-7 6-10 5 3 7 6 6 10C49 13 62 18 47 36l1 9Z"/><path class="detail" d="M17 36q15-7 30 0M17 41q15-7 30 0M26 21l6 12 6-12"/>' + plinth
};
function pieceSVG(piece) {
  const dark = piece.color === "b";
  const fill = dark ? "#25292a" : "#fffdf4";
  return '<svg viewBox="0 0 64 64" aria-hidden="true" class="piece ' + (dark ? "dark" : "light") + '" fill="' + fill + '" stroke="#1b2020" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.4">' + forms[piece.type || piece.piece] + "</svg>";
}
var paths = {
  history: "M3 11a9 9 0 1 1 2 7M3 4v7h7M12 7v5l3 2",
  book: "M12 6c-3-2-7-2-10-1v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14",
  repeat: "M20 9a8.5 8.5 0 1 0 0 7M20 4v5h-5M12 7v5l3 2",
  game: "M3 3h18v18H3z M9 3v18m6-18v18M3 9h18M3 15h18",
  board: "M3 3h18v18H3zM3 12h18M12 3v18",
  full: "M3 9V4h6m6 0h6v5m0 6v5h-6m-6 0H3v-5",
  shrink: "M9 4v5H3m12-5v5h6M3 15h6v5m6 0v-5h6",
  close: "m6 6 12 12M6 18 18 6",
  menu: "M3 6h18M3 12h18M3 18h18",
  down: "m6 9 6 6 6-6",
  left: "m15 6-6 6 6 6",
  right: "m9 6 6 6-6 6",
  forward: "M4 12h16m-6-6 6 6-6 6",
  first: "M5 5v14m13-13-7 6 7 6",
  last: "M19 5v14M6 6l7 6-7 6",
  flip: "M4 7h16l-4-4m4 14H4l4 4",
  check: "m4 12 5 5L20 6",
  idea: "M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 21h4",
  play: "M6 4 19 12 6 20Z",
  pause: "M8 5v14M16 5v14",
  undo: "M3 10h12a6 6 0 0 1 0 12h-4M9 4l-6 6 6 6",
  reset: "M4 4v6h6m-6 0a8.5 8.5 0 1 1 1 7",
  plus: "M12 4v16M4 12h16",
  help: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M9.5 9a2.6 2.6 0 1 1 4 2.3c-1.3.7-1.5 1-1.5 2M12 17h.01",
  layers: "m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5",
  target: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 12h.01",
  shield: "m12 2 8 3v6q0 7-8 11-8-4-8-11V5Z",
  flag: "M5 21V4c5-4 10 4 15 0v10c-5 4-10-4-15 0",
  crown: "M4 17 2 6l6 5 4-8 4 8 6-5-2 11zM5 21h14",
  info: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5M12 7.5h.01",
  edit: "M4 16 16 4q2-2 4 0t0 4L8 20l-5 1zM14 6l4 4",
  file: "M14 3H5v18h14V8zM14 3v5h5M9 12h6m-6 4h6",
  save: "M12 3v12M7 10l5 5 5-5M4 16v5h16v-5",
  volume: "M11 4 6 8H3v8h3l5 4ZM15 8q4 4 0 8m3-11q7 7 0 14",
  mute: "M11 4 6 8H3v8h3l5 4ZM16 9l6 6m0-6-6 6",
  chart: "M4 20v-8m8 8V4m8 16V9"
};
var icon = (n) => '<svg class="icon" viewBox="0 0 24 24" stroke="currentColor" fill="' + (n === "play" ? "currentColor" : "none") + '" stroke-width="' + (n === "pause" ? 4 : 1.8) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + paths[n] + '"/></svg>';
