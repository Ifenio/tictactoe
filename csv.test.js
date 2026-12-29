const assert = require("assert");
const { csvCell, statsToCsv, historyToCsv } = require("./csv");
assert.strictEqual(csvCell("plain"), "plain");
assert.strictEqual(csvCell('a,"b"'), '"a,""b"""');
const csv = statsToCsv({ X: 3, O: 1, draws: 2 }, { player: "X", count: 2 });
assert.ok(csv.includes("X,3"));
assert.ok(csv.includes("current streak,X x2"));
assert.ok(historyToCsv(["X played A1"]).includes("1,X played A1"));
console.log("All csv tests passed.");
