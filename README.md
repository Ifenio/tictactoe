# Tic-Tac-Toe on Base

A small tic-tac-toe game with two-player and vs-computer (minimax) modes, move history, and a Base wallet connection with a Mainnet/Sepolia network selector that runs in the browser.
Built by Ifenio as a learning project: plain HTML, CSS and JavaScript,
no frameworks and no build step.

## Run it

Open `index.html` in any browser, or serve the folder:

```sh
python3 -m http.server
```

Then visit http://localhost:8000

## Tests

The game rules live in `game.js` as pure functions, covered by
`game.test.js`:

```sh
node game.test.js
node ai.test.js
node stats.test.js
node series.test.js
node replay.test.js
node notation.test.js
node achievements.test.js
node analysis.test.js
node leaderboard.test.js
node storage.test.js
node tournament.test.js
node openings.test.js
node wallet.test.js
node csv.test.js
```

Or run everything with `npm test`.

## Base connection

The page includes a **Connect to Base** button. It switches your
wallet to Base Mainnet (chain ID 8453, RPC https://mainnet.base.org,
explorer https://basescan.org), adding the network first if your
wallet does not have it yet. No transaction is sent; connecting only
reads your account address to show it on the page.

Built while learning to build on Base: https://www.base.org/build

## Features

- Two-player or vs-computer mode, with easy, medium and hard
  (minimax) difficulty
- Move history, undo, score tracking across rounds
- Keyboard navigation with the arrow keys
- Light and dark themes, remembered between visits
- Win-streak tracking and a share-result button
- Installable PWA with offline support (manifest + service worker)
- Best-of series mode, blitz timer, and step-by-step game replay
- Achievements, a local leaderboard, opening names with tips, and
  move analysis (winning, blocking, fork, centre, corner, edge)
- Downloadable stats and history as CSV
- Export/import game codes (e.g. `XA1 OB2 XC3`), rematch button,
  win confetti and a custom accent colour
- Player names, first-player choice, sound effects, and scores saved
  between visits

See [CHANGELOG.md](CHANGELOG.md) for release notes and
[CONTRIBUTING.md](CONTRIBUTING.md) to contribute. MIT licensed.
- Connect to Base Mainnet or Base Sepolia from the page

See [ARCHITECTURE.md](ARCHITECTURE.md) for how the code is organised
and [ROADMAP.md](ROADMAP.md) for what is planned next.
