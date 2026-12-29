const assert = require("assert");
const { packState, unpackState } = require("./storage");
assert.deepStrictEqual(unpackState(packState({ score: { X: 1 } }), null), { score: { X: 1 } });
assert.deepStrictEqual(unpackState('{"score":{"X":2}}', null), { score: { X: 2 } });
assert.strictEqual(unpackState("not json", "fallback"), "fallback");
assert.strictEqual(unpackState(null, "fallback"), "fallback");
console.log("All storage tests passed.");
