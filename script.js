const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");
const scoreEl = document.getElementById("score");
const resetEl = document.getElementById("reset");
const modeEl = document.getElementById("mode");
const historyEl = document.getElementById("history");

let board = emptyBoard();
let turn = "X";
let score = { X: 0, O: 0, draws: 0 };
let history = [];

function render() {
  const result = winner(board);
  boardEl.innerHTML = "";
  board.forEach((value, index) => {
    const cell = document.createElement("button");
    cell.className = "cell" + (result && result.line.includes(index) ? " win" : "");
    cell.textContent = value || "";
    cell.disabled = Boolean(value) || Boolean(result);
    cell.setAttribute("aria-label", "Cell " + (index + 1));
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

function play(index) {
  const next = makeMove(board, index, turn);
  if (!next) return;
  board = next;
  history.push(turn + " played cell " + (index + 1));
  const result = winner(board);
  if (result) score[result.player] += 1;
  else if (isDraw(board)) score.draws += 1;
  else turn = turn === "X" ? "O" : "X";
  render();
  if (modeEl.value === "computer" && turn === "O" && !winner(board) && !isDraw(board)) {
    setTimeout(() => play(bestMove(board, "O")), 300);
  }
}

resetEl.addEventListener("click", () => {
  board = emptyBoard();
  turn = "X";
  history = [];
  render();
});

render();

modeEl.addEventListener("change", () => resetEl.click());
