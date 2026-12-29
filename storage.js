// Versioned persistence envelope with migration from the v1 stats shape.
const STORAGE_VERSION = 2;

function packState(state) {
  return JSON.stringify({ version: STORAGE_VERSION, savedAt: new Date().toISOString(), state });
}

function unpackState(json, fallback) {
  try {
    const data = JSON.parse(json);
    if (!data || typeof data !== "object") return fallback;
    if (data.version === STORAGE_VERSION && data.state) return data.state;
    if (data.score) return data; // v1: raw stats object
    return fallback;
  } catch (e) {
    return fallback;
  }
}

if (typeof module !== "undefined") module.exports = { STORAGE_VERSION, packState, unpackState };
