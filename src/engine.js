var url;
function createEngine() {
  let worker, current, timer;
  function stopEngine2() {
    clearTimeout(timer);
    if (worker) worker.terminate();
    worker = void 0;
    if (current) current(null);
    current = null;
  }
  function search2(board, { depth = 10, skill = 20, ms = 1900 } = {}) {
    stopEngine2();
    const history = board.history({ verbose: true });
    const fen = history[0]?.before || board.fen();
    return new Promise((resolve) => {
      current = resolve;
      const done = (value) => {
        if (current !== resolve) return;
        current = null;
        stopEngine2();
        resolve(value);
      };
      try {
        url ??= URL.createObjectURL(new Blob([window.sfWorker], { type: "text/javascript" }));
        worker = new Worker(url);
        worker.onerror = () => done(null);
        let score = "", pv = [];
        worker.onmessage = (e) => {
          if (current !== resolve) return;
          const line = String(e.data);
          if (line === "uciok") {
            worker.postMessage("setoption name Skill Level value " + skill);
            worker.postMessage("position fen " + fen + " moves " + history.map((m) => m.lan).join(" "));
            worker.postMessage("go depth " + depth + " movetime " + ms);
          }
          if (line.includes(" multipv 1 ") || !line.includes(" multipv ") && line.includes(" pv ")) {
            const s = line.match(/score (cp|mate) (-?\d+)/);
            if (s) score = { type: s[1], value: Number(s[2]) };
            if (line.includes(" pv ")) pv = line.split(" pv ")[1].split(" ").filter(Boolean);
          }
          if (line.startsWith("bestmove ")) {
            const best = line.split(" ")[1];
            done({ best, score, pv: pv[0] === best ? pv : [best] });
          }
        };
        timer = setTimeout(() => done(null), 6500);
        worker.postMessage("uci");
      } catch {
        done(null);
      }
    });
  }
  return { search: search2, stopEngine: stopEngine2 };
}
var { search, stopEngine } = createEngine();
