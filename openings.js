// Named openings based on the first moves of the game.
function openingName(moves) {
  if (!moves.length) return "No moves yet";
  const first = moves[0].index;
  if (first === 4) return "Centre opening";
  if ([0, 2, 6, 8].includes(first)) {
    if (moves.length > 1 && moves[1].index === 8 - first) return "Opposite-corner opening";
    return "Corner opening";
  }
  return "Edge opening";
}

function openingTip(moves) {
  const name = openingName(moves);
  if (name === "Centre opening") return "Answer in a corner to stay safe.";
  if (name === "Corner opening") return "Take the centre, or the opposite corner risks a fork.";
  if (name === "Edge opening") return "Edges are the weakest first move; take the centre.";
  if (name === "Opposite-corner opening") return "Watch for a fork on the remaining corners.";
  return "The centre and corners are the strongest starts.";
}

if (typeof module !== "undefined") module.exports = { openingName, openingTip };
