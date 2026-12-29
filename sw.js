// Offline cache for the game shell. Bump the version when files change.
const CACHE = "tictactoe-v5";
const ASSETS = [
  ".", "index.html", "style.css", "game.js", "ai.js",
  "script.js", "base.js", "stats.js", "sound.js", "series.js", "replay.js", "notation.js", "achievements.js", "analysis.js",
  "leaderboard.js", "storage.js", "openings.js", "wallet.js", "csv.js",
  "offline.html", "manifest.json", "icon.svg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) =>
      cached || fetch(event.request).catch(() =>
        event.request.mode === "navigate" ? caches.match("offline.html") : Response.error())));
});
