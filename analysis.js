// Move classification: explains what a move does on the board.
const ANALYSIS_LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

function threatsFor(board, player) {
  const threats = [];
  for (const line of ANALYSIS_LINES) {
    const values = line.map((i) => board[i]);
    if (values.filter((v) => v === player).length === 2 && values.includes(null)) {
      threats.push(line[values.indexOf(null)]);
    }
  }
  return threats;
}

function classifyMove(board, index, player) {
  if (board[index]) return "occupied";
  const opponent = player === "X" ? "O" : "X";
  const next = board.slice();
  next[index] = player;
  const wins = ANALYSIS_LINES.some((line) => line.every((i) => next[i] === player));
  if (wins) return "winning move";
  if (threatsFor(board, opponent).includes(index)) return "blocking move";
  if (threatsFor(next, player).length >= 2) return "fork";
  if (index === 4) return "centre";
  if ([0, 2, 6, 8].includes(index)) return "corner";
  return "edge";
}

if (typeof module !== "undefined") module.exports = { threatsFor, classifyMove };
