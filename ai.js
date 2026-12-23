// Minimax computer opponent. Depends on game.js (winner, isDraw, makeMove).
function availableMoves(board) {
  return board.map((v, i) => (v ? null : i)).filter((v) => v !== null);
}

function minimax(board, isMaximizing, aiPlayer, humanPlayer) {
  const result = winner(board);
  if (result) return result.player === aiPlayer ? 10 : -10;
  if (isDraw(board)) return 0;
  const moves = availableMoves(board);
  if (isMaximizing) {
    return Math.max(...moves.map((i) => minimax(makeMove(board, i, aiPlayer), false, aiPlayer, humanPlayer)));
  }
  return Math.min(...moves.map((i) => minimax(makeMove(board, i, humanPlayer), true, aiPlayer, humanPlayer)));
}

function bestMove(board, aiPlayer) {
  const humanPlayer = aiPlayer === "X" ? "O" : "X";
  let best = null;
  let bestScore = -Infinity;
  for (const i of availableMoves(board)) {
    const score = minimax(makeMove(board, i, aiPlayer), false, aiPlayer, humanPlayer);
    if (score > bestScore) {
      bestScore = score;
      best = i;
    }
  }
  return best;
}

function chooseMove(board, aiPlayer, difficulty, random) {
  const rand = random || Math.random;
  const moves = availableMoves(board);
  if (!moves.length) return null;
  if (difficulty === "easy") return moves[Math.floor(rand() * moves.length)];
  if (difficulty === "medium" && rand() < 0.5) {
    return moves[Math.floor(rand() * moves.length)];
  }
  return bestMove(board, aiPlayer);
}

if (typeof module !== "undefined") {
  const game = require("./game");
  global.winner = game.winner;
  global.isDraw = game.isDraw;
  global.makeMove = game.makeMove;
  module.exports = { availableMoves, bestMove, chooseMove };
}
