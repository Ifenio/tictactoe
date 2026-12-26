// Board notation helpers: cell 0 is A1, cell 8 is C3.
function cellName(index) {
  if (index < 0 || index > 8) return null;
  return "ABC"[index % 3] + (Math.floor(index / 3) + 1);
}

function exportGame(moves) {
  return moves.map((m) => m.player + cellName(m.index)).join(" ");
}

function importGame(text) {
  const tokens = String(text).trim().split(/\s+/).filter(Boolean);
  const moves = [];
  for (const token of tokens) {
    const match = /^([XO])([A-C])([1-3])$/i.exec(token);
    if (!match) return null;
    const index = (Number(match[3]) - 1) * 3 + "ABC".indexOf(match[2].toUpperCase());
    if (moves.some((m) => m.index === index)) return null;
    moves.push({ player: match[1].toUpperCase(), index });
  }
  return moves;
}

if (typeof module !== "undefined") {
  module.exports = { cellName, exportGame, importGame };
}
