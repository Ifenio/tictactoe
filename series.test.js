const assert = require("assert");
const { emptySeries, recordSeriesWin, seriesWinner } = require("./series");

let series = emptySeries();
series = recordSeriesWin(series, "X");
series = recordSeriesWin(series, "draw");
series = recordSeriesWin(series, "X");
assert.deepStrictEqual(series, { X: 2, O: 0 });
assert.strictEqual(seriesWinner(series, 3), null);
series = recordSeriesWin(series, "X");
assert.strictEqual(seriesWinner(series, 3), "X");
assert.strictEqual(seriesWinner(series, 0), null);
console.log("All series tests passed.");
