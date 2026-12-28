# Contributing to Chessmaxxing

Start with the [build instructions](README.md#get-started). Make small changes that you can check on a board. If a lesson is wrong, include the lesson number, whose turn it is and the move sequence. For a free-play issue, a short FEN or a few moves usually suffice. Keep personal notes and saved progress out of reports.

## Where to edit

| Feature | Source |
| --- | --- |
| Shared positions and Turkish course | `src/course.js` |
| English course explanations | `src/english.js` |
| Language switching and interface | `src/locale.js`, `src/app.js` |
| Board, pieces and rules | `src/board.js`, `src/art.js`, `src/chess.js` |
| Offline engine and coaching | `src/engine.js`, `src/coach.js`, `src/coach-en.js` |
| Replays and drills | `src/archive.js`, `src/review.js` |
| Native macOS wrapper | `macos/main.swift` |

Use standard algebraic notation for shared chess lines. Each ply has one explanation in each language. Keep the starting FEN, highlighted squares and solutions in sync.

## Tests

```sh
npm test
npm run test:ui
```

The first command tests all 30 lessons and quizzes in both languages, the final checkmates and a saved coach report. The second runs a Chrome session with an isolated profile. Set `CHROME_PATH` if Chrome is outside the macOS Applications folder.

For native changes run `npm run mac` and test **⌘L** in a lesson. The app’s bundle identifier is `local.chessmaxxing.desktop`. The browser test uses a separate store.

Generated files include `web/vendor/`, `web/app.js` and `dist/`. Edit the source and rebuild locally. The build embeds the engine's WebAssembly payload in the worker so that local play needs no server.
