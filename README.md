# Tic-Tac-Toe

A small two-player tic-tac-toe game that runs in the browser.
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
```
