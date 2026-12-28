var root = document.getElementById("board");
var squares = document.getElementById("squares");
var men = document.getElementById("men");
var layer = document.getElementById("arrows");
var promo = document.getElementById("promotion");
var files = "abcdefgh";
var game;
var flip = false;
var chosen;
var targets = [];
var playable;
var play;
var alert;
var gesture;
var manual = [];
var tip;
var base2 = "";
var activeColor;
var list = Array.from({ length: 64 }, (_, i) => files[i % 8] + (8 - Math.floor(i / 8)));
var index = (s) => files.indexOf(s[0]) + 8 * (8 - Number(s[1]));
function xy(s) {
  const i = flip ? 63 - index(s) : index(s);
  return [i % 8, Math.floor(i / 8)];
}
var trans = (s) => {
  const [x, y] = xy(s);
  return "translate(" + x * 100 + "%," + y * 100 + "%)";
};
var btn = (s) => document.getElementById("s-" + s);
function getSquare(x, y) {
  const rect = root.getBoundingClientRect();
  const c = Math.floor((x - rect.left) * 8 / rect.width), r = Math.floor((y - rect.top) * 8 / rect.height);
  if (c < 0 || c > 7 || r < 0 || r > 7) return null;
  return list[flip ? 63 - r * 8 - c : r * 8 + c];
}
for (const s of list) {
  const el = document.createElement("button");
  el.dataset.sq = s;
  el.id = "s-" + s;
  el.tabIndex = -1;
  el.setAttribute("role", "gridcell");
  squares.append(el);
}
function arrows() {
  layer.replaceChildren();
  const draw2 = (src, dest, color, kind, offset = 0) => {
    const [x, y] = xy(src).map((n) => n * 100 + 50), [a, b] = xy(dest).map((n) => n * 100 + 50);
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("fill", color);
    if (kind) {
      path.dataset.kind = kind;
      path.dataset.from = src;
      path.dataset.to = dest;
      path.setAttribute("stroke", "rgba(20,25,25,.3)");
      path.setAttribute("stroke-width", "2");
    }
    if (src === dest) {
      path.setAttribute("d", "M " + (x + 41) + " " + y + " a41 41 0 1 0 -82 0 a41 41 0 1 0 82 0");
      path.setAttribute("stroke", color);
      path.setAttribute("stroke-width", "8");
      path.setAttribute("fill", "none");
    } else {
      const length = Math.hypot(a - x, b - y) - 5;
      path.setAttribute("transform", "translate(" + x + " " + y + ") rotate(" + Math.atan2(b - y, a - x) * 180 / Math.PI + ")");
      path.setAttribute("d", "M24 -9 H" + (length - 34) + " V-25 L" + length + " 0 l-34 25 V9 H24 a9 9 0 0 1 0-18");
      if (offset) path.setAttribute("transform", path.getAttribute("transform") + " translate(0 " + offset + ")");
    }
    layer.append(path);
  };
  if (tip && !chosen) {
    const tips = Array.isArray(tip) ? tip : [tip];
    const overlap = tips.length === 2 && tips[0].from === tips[1].from && (tips[0].to === tips[1].to || Math.abs(index(tips[0].from) - index(tips[0].to)) % 8 === 0 && Math.abs(index(tips[1].from) - index(tips[1].to)) % 8 === 0);
    for (const a of tips) {
      const colors = { played: "#d43e3bea", better: "#00895bec", reply: "#e88210f0", attack: "#d94739bf", neutral: "#417bc8ec" };
      draw2(a.from, a.to, colors[a.kind] || "rgba(15,116,79,.90)", a.kind, overlap ? a === tips[0] ? -16 : 16 : 0);
    }
  }
  for (const pair of manual) draw2(...pair, "rgba(223,113,44,.88)");
}
function clearSelection() {
  for (const s of squares.querySelectorAll(".chosen,.target,.capture")) s.classList.remove("chosen", "target", "capture");
  chosen = null;
  targets = [];
  arrows();
}
function select(s) {
  clearSelection();
  if (!s) return;
  const p = game.get(s);
  if (!p || p.color !== game.turn()) return;
  chosen = s;
  btn(s).classList.add("chosen");
  targets = game.moves({ square: s, verbose: true });
  for (const t of targets) btn(t.to).classList.add(t.captured ? "capture" : "target");
  if (!targets.length) alert(L("Bu taşın şu anda yasal hamlesi yok.", "This piece has no legal moves."));
  arrows();
}
function chooseMove(dest) {
  const moves = targets.filter((t) => t.to === dest);
  if (!moves.length) return false;
  clearSelection();
  if (moves.length === 1) play(moves[0]);
  else {
    promo.replaceChildren();
    const tray = document.createElement("div");
    for (const m of moves) {
      const b = document.createElement("button");
      b.setAttribute("aria-label", pieces[m.promotion] + L(" seç", " promotion"));
      b.innerHTML = pieceSVG({ type: m.promotion, color: m.color }) + "<small>" + pieces[m.promotion] + "</small>";
      b.onclick = () => {
        promo.hidden = true;
        play(m);
      };
      tray.append(b);
    }
    promo.append(tray);
    promo.hidden = false;
    tray.firstChild.focus();
  }
  return true;
}
promo.onclick = (e) => {
  if (e.target === promo) promo.hidden = true;
};
function click(s) {
  if (chosen && chooseMove(s)) return;
  if (s === chosen) {
    clearSelection();
    return;
  }
  if (game.get(s)?.color === game.turn()) select(s);
  else {
    if (chosen) alert(L("Bu kareye gidemezsin. İşaretli karelerden birini seç.", "Choose one of the highlighted squares."));
    else if (game.get(s)) alert(L("Hamle sırası ", "To move · ") + (game.turn() === "w" ? L("beyazda.", "White.") : L("siyahta.", "Black.")));
    clearSelection();
  }
}
function cleanup() {
  if (gesture?.ghost) {
    gesture.ghost.remove();
    gesture.original.style.visibility = "";
  }
  gesture = null;
}
root.addEventListener("contextmenu", (e) => e.preventDefault());
root.addEventListener("pointerdown", (e) => {
  if (!promo.hidden || gesture || e.button === 1) return;
  const from = getSquare(e.clientX, e.clientY);
  if (!from) return;
  if (!playable && e.button !== 2) {
    alert(Array.isArray(tip) ? L("Ana hamleleri incele veya “Tekrar dene” ile hamleni değiştir.", "Follow the main line or choose “Try again” to change your move.") : game.isGameOver() ? L("Oyun bitti. Yeni oyun başlatabilir veya önceki hamlelere dönebilirsin.", "Game over. Start a new game or step back through the moves.") : L("Hamle sırasını bekle veya oyun geçmişinde ilerle.", "Wait for your turn or step through the game."));
    return;
  }
  e.preventDefault();
  root.setPointerCapture(e.pointerId);
  gesture = { from, x: e.clientX, y: e.clientY, id: e.pointerId, mark: e.button === 2 || e.ctrlKey };
  if (!gesture.mark && manual.length) {
    manual = [];
    arrows();
  }
});
root.addEventListener("pointermove", (e) => {
  if (!gesture || gesture.id !== e.pointerId || gesture.mark) return;
  const g = gesture;
  if (!g.ghost && Math.hypot(e.clientX - g.x, e.clientY - g.y) > 5 && game.get(g.from)?.color === game.turn()) {
    select(g.from);
    g.original = men.querySelector('[data-piece="' + g.from + '"]');
    g.ghost = g.original.cloneNode(true);
    g.original.style.visibility = "hidden";
    g.ghost.className = "ghost";
    g.ghost.style.cssText = "width:" + root.getBoundingClientRect().width / 8 + "px";
    document.body.append(g.ghost);
  }
  if (g.ghost) g.ghost.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px) translate(-50%,-50%)";
});
root.addEventListener("pointercancel", cleanup);
root.addEventListener("lostpointercapture", cleanup);
root.addEventListener("pointerup", (e) => {
  if (!gesture || gesture.id !== e.pointerId) return;
  const g = gesture, dest = getSquare(e.clientX, e.clientY);
  cleanup();
  if (!dest) return;
  if (g.mark) {
    const i = manual.findIndex(([a, b]) => a === g.from && b === dest);
    if (i >= 0) manual.splice(i, 1);
    else manual.push([g.from, dest]);
    arrows();
  } else if (g.ghost) {
    if (dest !== g.from && !chooseMove(dest)) alert(L("Bu taş o kareye gidemez.", "That piece cannot move there."));
  } else if (dest === g.from) click(dest);
});
root.addEventListener("keydown", (e) => {
  const s = e.target.dataset.sq;
  if (!s || !promo.hidden) return;
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    if (playable) click(s);
    return;
  }
  const step2 = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -8, ArrowDown: 8 }[e.key];
  if (!step2) return;
  e.stopPropagation();
  e.preventDefault();
  const next = list[index(s) + (flip ? -step2 : step2)];
  if (next) {
    btn(s).tabIndex = -1;
    btn(next).tabIndex = 0;
    btn(next).focus();
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    clearSelection();
    manual = [];
    promo.hidden = true;
    cleanup();
    arrows();
  }
});
function boardView({ board, orientation: orientation2, onMove, canMove = true, message, arrow = null, highlights = [], last = null, animate = true }) {
  cleanup();
  promo.hidden = true;
  const oldSide = flip;
  flip = orientation2 === "b";
  game = board;
  tip = arrow;
  playable = canMove;
  play = onMove;
  alert = message;
  const fen = game.fen();
  if (base2 !== fen || flip !== oldSide) {
    manual = [];
    base2 = fen;
  }
  clearSelection();
  activeColor = game.turn();
  const check = game.isCheck();
  const old = [...men.children];
  const map = [];
  for (const s of list) {
    const [x, y] = xy(s), el = btn(s), p = game.get(s);
    el.style.transform = trans(s);
    el.className = ((x + y) % 2 ? "deep" : "pale") + (last && (s === last.to || s === last.from) ? " moved" : "") + (highlights.includes(s) ? " goal" : "");
    el.innerHTML = (x === 0 ? "<b>" + s[1] + "</b>" : "") + (y === 7 ? "<i>" + s[0] + "</i>" : "");
    if (p && check && p.type === "k" && p.color === activeColor) el.classList.add("check");
    el.setAttribute("aria-label", s + (p ? " " + side(p.color) + " " + pieces[p.type] : L(" boş", " empty")));
    if (p) map.push({ s, p, id: p.color + p.type });
  }
  if (!squares.querySelector('[tabindex="0"]')) btn("e2").tabIndex = 0;
  for (const v of map) {
    v.node = old.find((n) => n.dataset.piece === v.s && n.dataset.kind === v.id);
    if (v.node) old.splice(old.indexOf(v.node), 1);
  }
  for (const v of map) {
    if (!v.node) {
      const i = old.findIndex((n) => n.dataset.kind === v.id);
      if (i >= 0 && animate) v.node = old.splice(i, 1)[0];
      else {
        v.node = document.createElement("div");
        v.node.innerHTML = pieceSVG(v.p);
        v.node.dataset.kind = v.id;
        men.append(v.node);
      }
    }
    v.node.style.transitionDuration = animate ? "" : "0ms";
    v.node.dataset.piece = v.s;
    v.node.style.transform = trans(v.s);
    v.node.style.zIndex = last?.to === v.s ? "2" : "1";
  }
  old.forEach((n) => n.remove());
  arrows();
}
