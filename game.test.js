const assert = require("assert");
const { emptyBoard, winner, isDraw, makeMove, updateStreak, shareText } = require("./game");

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

let streak = { player: null, count: 0 };
streak = updateStreak(streak, "X");
streak = updateStreak(streak, "X");
assert.deepStrictEqual(streak, { player: "X", count: 2 });
streak = updateStreak(streak, "O");
assert.deepStrictEqual(streak, { player: "O", count: 1 });
streak = updateStreak(streak, "draw");
assert.deepStrictEqual(streak, { player: null, count: 0 });
assert.strictEqual(
  shareText({ X: 3, O: 1, draws: 2 }, { player: "X", count: 3 }),
  "Tic-Tac-Toe on Base — X: 3, O: 1, Draws: 2. X is on a 3-win streak!");
console.log("All game logic tests passed.");
