const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");
const scoreEl = document.getElementById("score");
const resetEl = document.getElementById("reset");

let board = emptyBoard();
let turn = "X";
let score = { X: 0, O: 0, draws: 0 };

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
}

function play(index) {
  const next = makeMove(board, index, turn);
  if (!next) return;
  board = next;
  const result = winner(board);
  if (result) score[result.player] += 1;
  else if (isDraw(board)) score.draws += 1;
  else turn = turn === "X" ? "O" : "X";
  render();
}

resetEl.addEventListener("click", () => {
  board = emptyBoard();
  turn = "X";
  render();
});

render();
