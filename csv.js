// CSV export helpers for scores and move history.
function csvCell(value) {
  const text = String(value == null ? "" : value);
  return /[",\n]/.test(text) ? '"' + text.replace(/"/g, '""') + '"' : text;
}

function statsToCsv(score, streak) {
  const rows = [["player", "wins"], ["X", score.X], ["O", score.O], ["draws", score.draws],
    ["current streak", streak.player ? streak.player + " x" + streak.count : "none"]];
  return rows.map((r) => r.map(csvCell).join(",")).join("\n") + "\n";
}

function historyToCsv(history) {
  return "move,description\n" + history.map((h, i) => [i + 1, csvCell(h)].join(",")).join("\n") + "\n";
}

if (typeof module !== "undefined") module.exports = { csvCell, statsToCsv, historyToCsv };
