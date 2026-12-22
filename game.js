// Pure tic-tac-toe logic, shared by the page and the tests.
const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function emptyBoard() {
  return Array(9).fill(null);
}

function winner(board) {
  for (const [a, b, c] of LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { player: board[a], line: [a, b, c] };
    }
  }
  return null;
}

function isDraw(board) {
  return !winner(board) && board.every(Boolean);
}

function makeMove(board, index, player) {
  if (index < 0 || index > 8 || board[index] || winner(board)) return null;
  const next = board.slice();
  next[index] = player;
  return next;
}

if (typeof module !== "undefined") {
  module.exports = { LINES, emptyBoard, winner, isDraw, makeMove };
}
