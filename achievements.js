// Achievement definitions evaluated from lifetime score and streak data.
const ACHIEVEMENTS = [
  { id: "first-win", label: "First win", test: (s) => s.score.X + s.score.O >= 1 },
  { id: "five-wins", label: "Five wins", test: (s) => s.score.X + s.score.O >= 5 },
  { id: "ten-games", label: "Ten games played", test: (s) => s.score.X + s.score.O + s.score.draws >= 10 },
  { id: "hat-trick", label: "Three-win streak", test: (s) => s.streak.count >= 3 },
  { id: "peacemaker", label: "Five draws", test: (s) => s.score.draws >= 5 },
  { id: "century", label: "One hundred games", test: (s) => s.score.X + s.score.O + s.score.draws >= 100 },
];

function evaluateAchievements(stats) {
  return ACHIEVEMENTS.map((a) => ({ id: a.id, label: a.label, unlocked: Boolean(a.test(stats)) }));
}

if (typeof module !== "undefined") module.exports = { ACHIEVEMENTS, evaluateAchievements };
