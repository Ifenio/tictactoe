const assert = require("assert");
const { defaultStats, parseStats, serializeStats } = require("./stats");

assert.deepStrictEqual(parseStats("not json"), defaultStats());
assert.deepStrictEqual(parseStats(null), defaultStats());
const roundTrip = parseStats(serializeStats(
  { X: 4, O: 2, draws: 1 }, { player: "X", count: 3 }));
assert.deepStrictEqual(roundTrip, {
  score: { X: 4, O: 2, draws: 1 },
  streak: { player: "X", count: 3 },
});
// Corrupt values fall back to defaults instead of breaking the game.
const corrupt = parseStats(JSON.stringify({
  score: { X: -5, O: "many", draws: 2 },
  streak: { player: "Z", count: 9 },
}));
assert.deepStrictEqual(corrupt.score, { X: 0, O: 0, draws: 2 });
assert.deepStrictEqual(corrupt.streak, { player: null, count: 0 });
console.log("All stats tests passed.");
