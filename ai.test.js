const assert = require("assert");
const { bestMove, availableMoves, chooseMove } = require("./ai");

assert.deepStrictEqual(availableMoves(["X", null, "O", null, null, null, null, null, null]), [1, 3, 4, 5, 6, 7, 8]);
// AI takes the winning move.
assert.strictEqual(bestMove(["O", "O", null, "X", "X", null, null, null, null], "O"), 2);
// AI blocks the human win.
assert.strictEqual(bestMove(["X", "X", null, null, "O", null, null, null, null], "O"), 2);
// AI never loses to itself: full game ends in a draw.
const { emptyBoard, makeMove, winner, isDraw } = require("./game");
let board = emptyBoard();
let turn = "X";
while (!winner(board) && !isDraw(board)) {
  board = makeMove(board, bestMove(board, turn), turn);
  turn = turn === "X" ? "O" : "X";
}
assert.strictEqual(isDraw(board), true);
// Easy mode picks a random available move (seeded here for the test).
assert.strictEqual(chooseMove(["X", null, null, null, null, null, null, null, null], "O", "easy", () => 0), 1);
// Hard mode is the minimax move.
assert.strictEqual(chooseMove(["O", "O", null, "X", "X", null, null, null, null], "O", "hard"), 2);
assert.strictEqual(chooseMove(Array(9).fill("X"), "O", "hard"), null);
console.log("All AI tests passed.");
