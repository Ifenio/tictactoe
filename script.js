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
const seriesTargetEl = document.getElementById("series-target");
const seriesEl = document.getElementById("series");
const blitzEl = document.getElementById("blitz");
const timerEl = document.getElementById("timer");
const announcerEl = document.getElementById("announcer");
const replayStartEl = document.getElementById("replay-start");
const replayPrevEl = document.getElementById("replay-prev");
const replayNextEl = document.getElementById("replay-next");
const replayExitEl = document.getElementById("replay-exit");

let board = emptyBoard();
let turn = "X";
let saved = defaultStats();
try { saved = parseStats(localStorage.getItem("tictactoe-stats")); } catch (e) {}
let score = saved.score;
let history = [];
let snapshots = [];
let streak = saved.streak;
let series = emptySeries();
let moves = [];
let replayStep = null;
let timerId = null;
let secondsLeft = 10;

function playerName(player) {
  const input = player === "X" ? nameXEl : nameOEl;
  const name = input.value.trim();
  return name ? name + " (" + player + ")" : player;
}

function saveStats() {
  try { localStorage.setItem("tictactoe-stats", serializeStats(score, streak)); } catch (e) {}
}

function render() {
  const shown = replayStep === null ? board : boardAt(moves, replayStep);
  const result = winner(shown);
  boardEl.innerHTML = "";
  shown.forEach((value, index) => {
    const cell = document.createElement("button");
    cell.className = "cell" + (result && result.line.includes(index) ? " win" : "");
    cell.textContent = value || "";
    cell.disabled = Boolean(value) || Boolean(result) || replayStep !== null;
    cell.setAttribute("aria-label", "Cell " + (index + 1));
    cell.dataset.index = index;
    cell.addEventListener("keydown", onCellKeydown);
    cell.addEventListener("click", () => play(index));
    boardEl.appendChild(cell);
  });
  if (replayStep !== null) {
    statusEl.textContent = "Replay: move " + replayStep + " of " + moves.length;
  } else if (result) statusEl.textContent = playerName(result.player) + " wins";
  else if (isDraw(board)) statusEl.textContent = "Draw";
  else statusEl.textContent = playerName(turn) + " to move";
  scoreEl.textContent =
    playerName("X") + ": " + score.X + " · " + playerName("O") + ": " +
    score.O + " · Draws: " + score.draws;
  historyEl.innerHTML = history.map((h) => "<li>" + h + "</li>").join("");
  streakEl.textContent = streak.count > 1
    ? streak.player + " is on a " + streak.count + "-win streak"
    : "";
  const target = Number(seriesTargetEl.value);
  const champion = seriesWinner(series, target);
  seriesEl.textContent = target
    ? "Series (first to " + target + "): " + playerName("X") + " " + series.X +
      " · " + playerName("O") + " " + series.O +
      (champion ? " — " + playerName(champion) + " takes the series!" : "")
    : "";
  replayPrevEl.disabled = replayStep === null || replayStep === 0;
  replayNextEl.disabled = replayStep === null || replayStep === moves.length;
  replayExitEl.disabled = replayStep === null;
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
  snapshots.push({ board, turn, history: history.slice(), score: { ...score }, streak: { ...streak }, series: { ...series }, moves: moves.slice() });
  board = next;
  history.push(playerName(turn) + " played cell " + (index + 1));
  moves.push({ player: turn, index });
  announcerEl.textContent = playerName(turn) + " played cell " + (index + 1);
  const result = winner(board);
  if (result) { score[result.player] += 1; streak = updateStreak(streak, result.player); series = recordSeriesWin(series, result.player); playWinSound(); saveStats(); announcerEl.textContent = playerName(result.player) + " wins the round"; }
  else if (isDraw(board)) { score.draws += 1; streak = updateStreak(streak, "draw"); playDrawSound(); saveStats(); announcerEl.textContent = "The round is a draw"; }
  else { playMoveSound(); turn = turn === "X" ? "O" : "X"; }
  render();
  startTimer();
  if (modeEl.value === "computer" && turn === "O" && !winner(board) && !isDraw(board)) {
    setTimeout(() => play(chooseMove(board, "O", difficultyEl.value)), 300);
  }
}

function startTimer() {
  clearInterval(timerId);
  timerEl.textContent = "";
  if (!blitzEl.checked || winner(board) || isDraw(board) || replayStep !== null) return;
  secondsLeft = 10;
  timerEl.textContent = secondsLeft + "s";
  timerId = setInterval(() => {
    secondsLeft -= 1;
    timerEl.textContent = Math.max(secondsLeft, 0) + "s";
    if (secondsLeft <= 0) {
      clearInterval(timerId);
      history.push(playerName(turn) + " ran out of time and forfeits the turn");
      announcerEl.textContent = playerName(turn) + " ran out of time";
      turn = turn === "X" ? "O" : "X";
      render();
      startTimer();
      if (modeEl.value === "computer" && turn === "O" && !winner(board) && !isDraw(board)) {
        setTimeout(() => play(chooseMove(board, "O", difficultyEl.value)), 300);
      }
    }
  }, 1000);
}

resetEl.addEventListener("click", () => {
  board = emptyBoard();
  turn = firstPlayerEl.value;
  history = [];
  snapshots = [];
  moves = [];
  replayStep = null;
  render();
  startTimer();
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
  series = emptySeries();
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
  series = snapshot.series || emptySeries();
  moves = snapshot.moves || [];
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

seriesTargetEl.addEventListener("change", render);
blitzEl.addEventListener("change", startTimer);
replayStartEl.addEventListener("click", () => {
  if (!moves.length) return;
  replayStep = 0;
  clearInterval(timerId);
  timerEl.textContent = "";
  render();
});
replayPrevEl.addEventListener("click", () => {
  replayStep = clampStep(replayStep - 1, moves);
  render();
});
replayNextEl.addEventListener("click", () => {
  replayStep = clampStep(replayStep + 1, moves);
  render();
});
replayExitEl.addEventListener("click", () => {
  replayStep = null;
  render();
  startTimer();
});
