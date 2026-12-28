![Chessmaxxing — A 30-day chess course for macOS and the web. 100% free and open source.](docs/cover.jpg)

<p align="center">
  <a href="#get-started"><strong>Get started</strong></a> &nbsp; · &nbsp;
  <a href="#the-30-day-course">Course</a> &nbsp; · &nbsp;
  <a href="#try-a-position">Try a position</a> &nbsp; · &nbsp;
  <a href="docs/README.tr.md">Türkçe</a> &nbsp; · &nbsp;
  <a href="LICENSE">GPLv3</a>
</p>

**You know how the pieces move. What should you play next?** Chessmaxxing gives you a position to study, a line to practice and a fresh puzzle to solve each day. Play a game between lessons and the coach turns your mistakes into puzzles you can try again.

**100% free and open source.** No account, subscription or paid lessons. The course and analysis engine run on your device in English or Turkish.

![Day one. Play e4, then find a way to attack the e5 pawn while developing a piece.](docs/learn.jpg)

## Get started

Install Node.js 22 or later and npm. Clone the repository or [download the source ZIP](https://github.com/furkanava/chessmaxxing/archive/refs/heads/main.zip).

```sh
git clone https://github.com/furkanava/chessmaxxing.git
cd chessmaxxing
npm ci
npm run build
```

**In a browser**, open [web/index.html](web/index.html) from the built folder. Everything in `web/` works offline after the build.

**On macOS**, use macOS 14 or later and a Swift 6 toolchain with the macOS SDK. From the same folder, run

```sh
npm run mac
open dist/Chessmaxxing.app
```

The app builds for your Mac’s CPU and is signed locally. It has no Developer ID signature or notarization. Choose **EN** or **TR** in the toolbar, or press **⌘L** on Mac to switch languages without losing your place.

## The 30-day course

| Days | Focus | A question you’ll learn to answer |
| --- | --- | --- |
| 01–06 | Opening principles | How can I develop a piece and attack at the same time? |
| 07–12 | Tactical patterns | Where can my knight threaten both the king and queen? |
| 13–18 | Calculation and defense | What does my opponent want to play next? |
| 19–24 | Endgames | Can my king catch that passed pawn? |
| 25–30 | Strategy and planning | What happens if I give up my queen? |

In **Free play**, face a friend on the same board or pick a computer level. **Game history** keeps the entire game. Step through the moves, jump to a mistake or export a PGN to study elsewhere.

## Try a position

White has just played **1. f3 e5**. You’re thinking about **2. g4**. What would Black play?

![Review mode showing the position before White’s second move](docs/review.jpg)

<details>
<summary><strong>Show Black’s reply and the coach’s explanation</strong></summary>

**2...Qh4#** ends the game. The queen checks along h4–g3–f2–e1. The f-pawn has already moved and the g-pawn can no longer block on g3.

Try **2. e3** instead. If Black plays **2...Qh4+**, you can block with **3. g3**. The red and green arrows compare the two choices.

![The Chessmaxxing coach demonstrates the mistake and an alternative](docs/coach.jpg)

</details>

## Local progress

| Platform | Storage |
| --- | --- |
| macOS | `~/Library/Application Support/Chessmaxxing/progress.json` |
| Browser | Local storage under `chessmaxxing-v1` in the current browser profile and origin |

The two stores are independent. Quit the Mac app before copying the progress file for a backup. Clearing browser storage removes that browser’s saved progress.

## Contributing

A correction to one move or one translation is a useful contribution. Include the lesson number, position and line you tried. See [the development guide](CONTRIBUTING.md) for the source layout and test commands.

## License and credits

Chessmaxxing is free software under the [GNU General Public License v3.0](LICENSE).

- [chess.js](https://github.com/jhlywa/chess.js) 1.4.0 handles legal moves and PGN under BSD-2-Clause.
- [stockfish.js](https://github.com/niklasf/stockfish.js) 10.0.2 provides local analysis under GPL-3.0. Short engine searches can miss tactics.
- [DM Sans](web/assets/DM-Sans-OFL.txt) is bundled under the SIL Open Font License.

The build copies the engine and chess.js license texts to `web/vendor/`.
