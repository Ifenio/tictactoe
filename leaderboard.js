// Local leaderboard helpers keyed by player display name.
function recordResult(entries, name, result) {
  const clean = String(name || "Player").trim() || "Player";
  const next = entries.map((e) => ({ ...e }));
  let entry = next.find((e) => e.name === clean);
  if (!entry) { entry = { name: clean, wins: 0, draws: 0, losses: 0 }; next.push(entry); }
  if (result === "win") entry.wins += 1;
  else if (result === "draw") entry.draws += 1;
  else if (result === "loss") entry.losses += 1;
  return next;
}

function winRate(entry) {
  const games = entry.wins + entry.draws + entry.losses;
  return games ? Math.round((entry.wins / games) * 100) : 0;
}

function ranked(entries) {
  return entries.slice().sort((a, b) => b.wins - a.wins || winRate(b) - winRate(a) || a.name.localeCompare(b.name));
}

if (typeof module !== "undefined") module.exports = { recordResult, winRate, ranked };
