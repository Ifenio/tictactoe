# Architecture

Plain HTML, CSS and JavaScript with no build step. Logic lives in small
pure modules that run in the browser and under Node for tests:

| Module | Responsibility |
| --- | --- |
| `game.js` | Board state, moves, win/draw detection |
| `ai.js` | Minimax opponent with difficulty levels |
| `series.js` | Best-of series scoring |
| `replay.js` | Rebuilding board states from recorded moves |
| `notation.js` | Board coordinates and game export/import codes |
| `achievements.js` | Unlockable achievements from lifetime stats |
| `analysis.js` | Move classification (winning, blocking, fork, ...) |
| `leaderboard.js` | Local leaderboard ranking |
| `storage.js` | Versioned localStorage envelope with migration |
| `tournament.js` | Single-elimination bracket helpers |
| `openings.js` | Named openings and tips |
| `wallet.js` | Address validation and explorer links |
| `csv.js` | Stats and history CSV export |
| `base.js` | Base Mainnet/Sepolia wallet connection (EIP-1193) |
| `script.js` | DOM wiring for the page |

The wallet connection only switches network and reads the account address;
it never sends a transaction.
