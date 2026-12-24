const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");
const scoreEl = document.getElementById("score");
const resetEl = document.getElementById("reset");
const modeEl = document.getElementById("mode");
const historyEl = document.getElementById("history");
const difficultyEl = document.getElementById("difficulty");
const undoEl = document.getElementById("undo");
const themeEl = document.getElementById("theme");
const streakEl = document.getElementById("streak");
const shareEl = document.getElementById("share");
const nameXEl = document.getElementById("name-x");
const nameOEl = document.getElementById("name-o");
const firstPlayerEl = document.getElementById("first-player");
const soundEl = document.getElementById("sound");
const resetScoreEl = document.getElementById("reset-score");

let board = emptyBoard();
let turn = "X";
let saved = defaultStats();
try { saved = parseStats(localStorage.getItem("tictactoe-stats")); } catch (e) {}
let score = saved.score;
let history = [];
let snapshots = [];
let streak = saved.streak;

function playerName(player) {
  const input = player === "X" ? nameXEl : nameOEl;
  const name = input.value.trim();
  return name ? name + " (" + player + ")" : player;
}

function saveStats() {
  try { localStorage.setItem("tictactoe-stats", serializeStats(score, streak)); } catch (e) {}
}

function render() {
  const result = winner(board);
  boardEl.innerHTML = "";
  board.forEach((value, index) => {
    const cell = document.createElement("button");
    cell.className = "cell" + (result && result.line.includes(index) ? " win" : "");
    cell.textContent = value || "";
    cell.disabled = Boolean(value) || Boolean(result);
    cell.setAttribute("aria-label", "Cell " + (index + 1));
    cell.dataset.index = index;
    cell.addEventListener("keydown", onCellKeydown);
    cell.addEventListener("click", () => play(index));
    boardEl.appendChild(cell);
  });
  if (result) statusEl.textContent = playerName(result.player) + " wins";
  else if (isDraw(board)) statusEl.textContent = "Draw";
  else statusEl.textContent = playerName(turn) + " to move";
  scoreEl.textContent =
    playerName("X") + ": " + score.X + " · " + playerName("O") + ": " +
    score.O + " · Draws: " + score.draws;
  historyEl.innerHTML = history.map((h) => "<li>" + h + "</li>").join("");
  streakEl.textContent = streak.count > 1
    ? streak.player + " is on a " + streak.count + "-win streak"
    : "";
}

function onCellKeydown(event) {
  const index = Number(event.target.dataset.index);
  const moves = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 3, ArrowUp: -3 };
  if (!(event.key in moves)) return;
  event.preventDefault();
  const target = index + moves[event.key];
  if (target < 0 || target > 8) return;
  const cell = boardEl.querySelector('[data-index="' + target + '"]');
  if (cell) cell.focus();
}

function play(index) {
  const next = makeMove(board, index, turn);
  if (!next) return;
  snapshots.push({ board, turn, history: history.slice(), score: { ...score }, streak: { ...streak } });
  board = next;
  history.push(playerName(turn) + " played cell " + (index + 1));
  const result = winner(board);
  if (result) { score[result.player] += 1; streak = updateStreak(streak, result.player); playWinSound(); saveStats(); }
  else if (isDraw(board)) { score.draws += 1; streak = updateStreak(streak, "draw"); playDrawSound(); saveStats(); }
  else { playMoveSound(); turn = turn === "X" ? "O" : "X"; }
  render();
  if (modeEl.value === "computer" && turn === "O" && !winner(board) && !isDraw(board)) {
    setTimeout(() => play(chooseMove(board, "O", difficultyEl.value)), 300);
  }
}

resetEl.addEventListener("click", () => {
  board = emptyBoard();
  turn = firstPlayerEl.value;
  history = [];
  snapshots = [];
  render();
  if (modeEl.value === "computer" && turn === "O") {
    setTimeout(() => play(chooseMove(board, "O", difficultyEl.value)), 300);
  }
});

[nameXEl, nameOEl].forEach((el) => el.addEventListener("input", render));
soundEl.addEventListener("change", () => setSoundEnabled(soundEl.checked));
resetScoreEl.addEventListener("click", () => {
  const fresh = defaultStats();
  score = fresh.score;
  streak = fresh.streak;
  saveStats();
  render();
});

render();

modeEl.addEventListener("change", () => resetEl.click());

undoEl.addEventListener("click", () => {
  if (!snapshots.length) return;
  // In computer mode, step back over the computer reply as well.
  let snapshot = snapshots.pop();
  if (modeEl.value === "computer" && snapshots.length) snapshot = snapshots.pop();
  board = snapshot.board;
  turn = snapshot.turn;
  history = snapshot.history;
  score = snapshot.score;
  streak = snapshot.streak;
  saveStats();
  render();
});

function applyTheme(light) {
  document.body.classList.toggle("light", light);
  themeEl.textContent = light ? "Dark theme" : "Light theme";
  try { localStorage.setItem("tictactoe-theme", light ? "light" : "dark"); } catch (e) {}
}
themeEl.addEventListener("click", () =>
  applyTheme(!document.body.classList.contains("light")));
try {
  if (localStorage.getItem("tictactoe-theme") === "light") applyTheme(true);
} catch (e) {}

shareEl.addEventListener("click", async () => {
  const text = shareText(score, streak);
  try {
    if (navigator.share) await navigator.share({ title: "Tic-Tac-Toe on Base", text });
    else {
      await navigator.clipboard.writeText(text);
      shareEl.textContent = "Copied!";
      setTimeout(() => { shareEl.textContent = "Share result"; }, 1500);
    }
  } catch (e) { /* user cancelled the share sheet */ }
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
