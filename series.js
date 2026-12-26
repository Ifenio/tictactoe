// Best-of series helpers: pure functions, unit tested in series.test.js.
function emptySeries() {
  return { X: 0, O: 0 };
}

function recordSeriesWin(series, player) {
  const next = { ...series };
  if (player === "X" || player === "O") next[player] += 1;
  return next;
}

function seriesWinner(series, target) {
  if (!target || target < 1) return null;
  if (series.X >= target) return "X";
  if (series.O >= target) return "O";
  return null;
}

if (typeof module !== "undefined") {
  module.exports = { emptySeries, recordSeriesWin, seriesWinner };
}
