const assert = require("assert");
const { boardAt, clampStep } = require("./replay");

const moves = [
  { player: "X", index: 0 },
  { player: "O", index: 4 },
  { player: "X", index: 1 },
];
assert.deepStrictEqual(boardAt(moves, 0), Array(9).fill(null));
assert.strictEqual(boardAt(moves, 2)[4], "O");
assert.strictEqual(boardAt(moves, 99)[1], "X");
assert.strictEqual(clampStep(-3, moves), 0);
assert.strictEqual(clampStep(99, moves), 3);
console.log("All replay tests passed.");
