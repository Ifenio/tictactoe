const assert = require("assert");
const { emptyBoard, winner, isDraw, makeMove } = require("./game");

assert.deepStrictEqual(emptyBoard(), Array(9).fill(null));
assert.strictEqual(winner(emptyBoard()), null);

let board = emptyBoard();
board = makeMove(board, 0, "X");
board = makeMove(board, 3, "O");
board = makeMove(board, 1, "X");
board = makeMove(board, 4, "O");
board = makeMove(board, 2, "X");
assert.strictEqual(winner(board).player, "X");
assert.deepStrictEqual(winner(board).line, [0, 1, 2]);
assert.strictEqual(makeMove(board, 5, "O"), null, "no moves after a win");
assert.strictEqual(makeMove(emptyBoard(), 9, "X"), null, "out of range rejected");

const drawn = ["X", "O", "X", "X", "O", "O", "O", "X", "X"];
assert.strictEqual(isDraw(drawn), true);

console.log("All game logic tests passed.");
