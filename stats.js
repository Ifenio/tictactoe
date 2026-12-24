// Score persistence helpers: pure functions so they can be unit tested.
function defaultStats() {
  return {
    score: { X: 0, O: 0, draws: 0 },
    streak: { player: null, count: 0 },
  };
}

function parseStats(json) {
  try {
    const data = JSON.parse(json);
    const stats = defaultStats();
    if (data && data.score) {
      for (const key of ["X", "O", "draws"]) {
        if (Number.isFinite(data.score[key]) && data.score[key] >= 0) {
          stats.score[key] = data.score[key];
        }
      }
    }
    if (data && data.streak && ["X", "O", null].includes(data.streak.player) &&
        Number.isFinite(data.streak.count) && data.streak.count >= 0) {
      stats.streak = { player: data.streak.player, count: data.streak.count };
    }
    return stats;
  } catch (e) {
    return defaultStats();
  }
}

function serializeStats(score, streak) {
  return JSON.stringify({ score, streak });
}

if (typeof module !== "undefined") {
  module.exports = { defaultStats, parseStats, serializeStats };
}
