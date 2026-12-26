const assert = require("assert");
const { cellName, exportGame, importGame } = require("./notation");

assert.strictEqual(cellName(0), "A1");
assert.strictEqual(cellName(4), "B2");
assert.strictEqual(cellName(8), "C3");
assert.strictEqual(cellName(9), null);
const moves = [
  { player: "X", index: 0 },
  { player: "O", index: 4 },
  { player: "X", index: 8 },
];
assert.strictEqual(exportGame(moves), "XA1 OB2 XC3");
assert.deepStrictEqual(importGame("XA1 OB2 XC3"), moves);
assert.strictEqual(importGame("XA1 XA1"), null);
assert.strictEqual(importGame("hello"), null);
console.log("All notation tests passed.");
