const assert = require("assert");
const { seedBracket, advanceBracket } = require("./tournament");
const semis = seedBracket(["Ada", "Bola", "Chidi", "Dara"]);
assert.strictEqual(semis.length, 2);
assert.strictEqual(advanceBracket(semis), null);
semis[0].winner = "Ada";
semis[1].winner = "Dara";
const final = advanceBracket(semis);
assert.strictEqual(final.matches[0].home, "Ada");
assert.strictEqual(final.matches[0].away, "Dara");
final.matches[0].winner = "Dara";
assert.strictEqual(advanceBracket(final.matches).champion, "Dara");
assert.strictEqual(seedBracket(["Solo"])[0].winner, "Solo"); // bye
console.log("All tournament tests passed.");
