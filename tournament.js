// Single-elimination bracket helpers for friendly local tournaments.
function seedBracket(players) {
  const names = players.map((p) => String(p).trim()).filter(Boolean);
  const matches = [];
  for (let i = 0; i < names.length; i += 2) {
    matches.push({ home: names[i], away: names[i + 1] || null, winner: names[i + 1] ? null : names[i] });
  }
  return matches;
}

function advanceBracket(matches) {
  const winners = matches.map((m) => m.winner).filter(Boolean);
  if (winners.length !== matches.length) return null; // round not finished
  if (winners.length === 1) return { champion: winners[0], matches: [] };
  return { champion: null, matches: seedBracket(winners) };
}

if (typeof module !== "undefined") module.exports = { seedBracket, advanceBracket };
