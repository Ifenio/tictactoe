// Replay helpers: rebuild the board after any number of recorded moves.
// A move is { player: "X" | "O", index: 0-8 }.
function boardAt(moves, step) {
  const board = Array(9).fill(null);
  const count = Math.max(0, Math.min(step, moves.length));
  for (let i = 0; i < count; i += 1) {
    board[moves[i].index] = moves[i].player;
  }
  return board;
}

function clampStep(step, moves) {
  return Math.max(0, Math.min(step, moves.length));
}

if (typeof module !== "undefined") {
  module.exports = { boardAt, clampStep };
}
