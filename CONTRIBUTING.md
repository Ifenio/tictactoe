# Contributing

Thanks for your interest in Tic-Tac-Toe on Base.

## Getting started

No build step or dependencies. Open `index.html` in a browser, or run:

```sh
python3 -m http.server
```

## Tests

Game and AI logic are pure functions with Node tests. Run both before
opening a pull request:

```sh
node game.test.js
node ai.test.js
node stats.test.js
```

## Pull requests

- Keep changes small and focused, one feature or fix per pull request.
- Add or update tests when you change game, AI or stats logic.
- Wallet code must never send a transaction without explicit user action.

## Running tests

Run the full suite with `npm test`. New logic should live in a small
pure module with a matching `*.test.js` file, following the existing
pattern, and the new suite should be added to the `test` script in
`package.json`.
