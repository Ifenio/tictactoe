const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");
const scoreEl = document.getElementById("score");
const resetEl = document.getElementById("reset");
const modeEl = document.getElementById("mode");
const historyEl = document.getElementById("history");
const difficultyEl = document.getElementById("difficulty");
const undoEl = document.getElementById("undo");
const themeEl = document.getElementById("theme");

let board = emptyBoard();
let turn = "X";
let score = { X: 0, O: 0, draws: 0 };
let history = [];
let snapshots = [];

function render() {
  const result = winner(board);
  boardEl.innerHTML = "";
  board.forEach((value, index) => {
    const cell = document.createElement("button");
    cell.className = "cell" + (result && result.line.includes(index) ? " win" : "");
    cell.textContent = value || "";
    cell.disabled = Boolean(value) || Boolean(result);
    cell.setAttribute("aria-label", "Cell " + (index + 1));
    cell.dataset.index = index;
    cell.addEventListener("keydown", onCellKeydown);
    cell.addEventListener("click", () => play(index));
    boardEl.appendChild(cell);
  });
  if (result) statusEl.textContent = result.player + " wins";
  else if (isDraw(board)) statusEl.textContent = "Draw";
  else statusEl.textContent = turn + " to move";
  scoreEl.textContent =
    "X: " + score.X + " · O: " + score.O + " · Draws: " + score.draws;
  historyEl.innerHTML = history.map((h) => "<li>" + h + "</li>").join("");
}

function onCellKeydown(event) {
  const index = Number(event.target.dataset.index);
  const moves = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 3, ArrowUp: -3 };
  if (!(event.key in moves)) return;
  event.preventDefault();
  const target = index + moves[event.key];
  if (target < 0 || target > 8) return;
  const cell = boardEl.querySelector('[data-index="' + target + '"]');
  if (cell) cell.focus();
}

function play(index) {
  const next = makeMove(board, index, turn);
  if (!next) return;
  snapshots.push({ board, turn, history: history.slice(), score: { ...score } });
  board = next;
  history.push(turn + " played cell " + (index + 1));
  const result = winner(board);
  if (result) score[result.player] += 1;
  else if (isDraw(board)) score.draws += 1;
  else turn = turn === "X" ? "O" : "X";
  render();
  if (modeEl.value === "computer" && turn === "O" && !winner(board) && !isDraw(board)) {
    setTimeout(() => play(chooseMove(board, "O", difficultyEl.value)), 300);
  }
}

resetEl.addEventListener("click", () => {
  board = emptyBoard();
  turn = "X";
  history = [];
  snapshots = [];
  render();
});

render();

modeEl.addEventListener("change", () => resetEl.click());

undoEl.addEventListener("click", () => {
  if (!snapshots.length) return;
  // In computer mode, step back over the computer reply as well.
  let snapshot = snapshots.pop();
  if (modeEl.value === "computer" && snapshots.length) snapshot = snapshots.pop();
  board = snapshot.board;
  turn = snapshot.turn;
  history = snapshot.history;
  score = snapshot.score;
  render();
});

function applyTheme(light) {
  document.body.classList.toggle("light", light);
  themeEl.textContent = light ? "Dark theme" : "Light theme";
  try { localStorage.setItem("tictactoe-theme", light ? "light" : "dark"); } catch (e) {}
}
themeEl.addEventListener("click", () =>
  applyTheme(!document.body.classList.contains("light")));
try {
  if (localStorage.getItem("tictactoe-theme") === "light") applyTheme(true);
} catch (e) {}
