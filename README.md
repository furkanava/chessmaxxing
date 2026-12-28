# Chessmaxxing

A 30-day chess course for people who know how the pieces move and want to know what to play next. Available in English and Turkish on macOS and in the browser. The board, lessons and engine work offline after the build.

![Day one, learning to control the center](docs/learn.jpg)

## What you can practice

- **Lessons** · Play through annotated positions, repeat the line on the board and solve a different position on your own. The course covers openings, tactics, calculation, defense, endgames and planning.
- **Free play** · Play another person locally or choose an engine level. The coach draws arrows for your move, the reply and a suggested alternative.
- **Review** · Return to the position just before a mistake. Try another move before revealing a hint or the answer.
- **Game history** · Step through saved games, jump to mistakes, and import or export PGN.

![The coach explains how Black can mate on h4](docs/coach.jpg)

## Build from source

Use Node.js 22 or later with npm. The native build also needs macOS 14 or later and a Swift 6 toolchain with the macOS SDK.

```sh
npm ci
npm run build
```

Open `web/index.html` in a modern browser, or serve the generated `web/` directory locally. To build and open the macOS app, run

```sh
npm run mac
open dist/Chessmaxxing.app
```

The macOS build is signed locally for the current CPU architecture. It has no Developer ID signature or notarization.

## Language and progress

Choose **EN** or **TR** in the toolbar. On macOS, **⌘L** switches languages in place. The course uses the same positions and solutions in both languages. PGN files always use standard notation.

**Türkçe** · Sağ üstteki **TR** ile Türkçeye, **EN** ile İngilizceye geçebilirsin. Mac’te **⌘L** kısayolunu da kullanabilirsin. Dil değiştiğinde kaldığın hamle, notların, oyunların ve tekrar listen korunur.

The Mac app keeps progress in `~/Library/Application Support/Chessmaxxing/progress.json` and uses the original `local.chessmaxxing.desktop` bundle identifier. Quit the app before copying this file for a backup. The browser uses local storage under `chessmaxxing-v1` in the current browser profile and origin. The two stores are independent.

## Development

```sh
npm test
npm run test:ui
```

The first command checks all lesson and quiz positions in both languages, both final mates and a saved coach report. The second uses Chrome via Playwright. It looks for Google Chrome in Applications on macOS. Set `CHROME_PATH` to use another installed Chromium executable.

Edit the shared lesson lines in `src/course.js`, English explanations in `src/english.js` and language switching in `src/locale.js`. The Swift shell lives in `macos/`. Generated files in `web/vendor/`, `web/app.js` and `dist/` are excluded from version control.

![Retrying the saved position without revealing the answer](docs/review.jpg)

## Dependencies

- [chess.js](https://github.com/jhlywa/chess.js) 1.4.0 handles legal moves and PGN under BSD-2-Clause.
- [stockfish.js](https://github.com/niklasf/stockfish.js) 10.0.2 provides the local WebAssembly engine under GPL-3.0. The build embeds its WebAssembly payload in a local worker. Short searches can miss tactics.
- [DM Sans](web/assets/DM-Sans-OFL.txt) is bundled under the SIL Open Font License.

The build copies the engine and chess.js license texts into `web/vendor/`.
