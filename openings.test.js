const assert = require("assert");
const { openingName, openingTip } = require("./openings");
assert.strictEqual(openingName([]), "No moves yet");
assert.strictEqual(openingName([{ player: "X", index: 4 }]), "Centre opening");
assert.strictEqual(openingName([{ player: "X", index: 0 }]), "Corner opening");
assert.strictEqual(openingName([{ player: "X", index: 0 }, { player: "O", index: 8 }]), "Opposite-corner opening");
assert.strictEqual(openingName([{ player: "X", index: 1 }]), "Edge opening");
assert.ok(openingTip([{ player: "X", index: 4 }]).includes("corner"));
console.log("All openings tests passed.");
