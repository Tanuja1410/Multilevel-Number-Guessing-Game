const qs = s => document.querySelector(s);

const startBtn = qs('#startBtn');
const submitBtn = qs('#submitBtn');
const replayBtn = qs('#replayBtn');
const gameEl = qs('#game');
const difficultyEl = qs('#difficulty');
const rangeEl = qs('#range');
const attemptsEl = qs('#attempts');
const scoreEl = qs('#score');
const highEl = qs('#high');
const guessInput = qs('#guess');
const hintEl = qs('#hint');

let state = {secret:0, attemptsLeft:0, score:0, high:0, range:[1,10], multiplier:1};

const DIFFICULTY = {
  easy: {max:10, attempts:5, mult:1},
  medium: {max:50, attempts:7, mult:2},
  hard: {max:100, attempts:10, mult:3}
};

function loadHigh() {
  const h = Number(localStorage.getItem('mlg_high') || 0);
  state.high = h; highEl.textContent = h;
}

function startGame() {
  const d = difficultyEl.value;
  const config = DIFFICULTY[d];
  state.range = [1, config.max];
  state.attemptsLeft = config.attempts;
  state.multiplier = config.mult;
  state.secret = Math.floor(Math.random() * config.max) + 1;
  state.score = 0;
  rangeEl.textContent = `${state.range[0]} – ${state.range[1]}`;
  attemptsEl.textContent = state.attemptsLeft;
  scoreEl.textContent = state.score;
  hintEl.textContent = '';
  gameEl.classList.remove('hidden');
  replayBtn.classList.add('hidden');
  guessInput.value = '';
  guessInput.focus();
}

function endGame(won) {
  if (won) {
    hintEl.textContent = `Correct! You scored ${state.score} points.`;
    if (state.score > state.high) {
      state.high = state.score; localStorage.setItem('mlg_high', state.high); highEl.textContent = state.high;
    }
  } else {
    hintEl.textContent = `Out of attempts — the number was ${state.secret}.`;
  }
  replayBtn.classList.remove('hidden');
}

function submitGuess() {
  const raw = guessInput.value.trim();
  if (!raw) return;
  const g = Number(raw);
  if (!Number.isFinite(g) || g < state.range[0] || g > state.range[1]) {
    hintEl.textContent = `Please enter a number between ${state.range[0]} and ${state.range[1]}.`;
    return;
  }

  state.attemptsLeft -= 1;
  attemptsEl.textContent = state.attemptsLeft;

  if (g === state.secret) {
    // award points based on attempts remaining and multiplier
    const points = (state.attemptsLeft + 1) * 10 * state.multiplier;
    state.score += points;
    scoreEl.textContent = state.score;
    endGame(true);
    return;
  }

  // hint
  hintEl.textContent = g < state.secret ? 'Too low — try higher.' : 'Too high — try lower.';

  // small score for near misses
  const diff = Math.abs(g - state.secret);
  if (diff <= 2) state.score += 2 * state.multiplier;
  else if (diff <= 5) state.score += 1 * state.multiplier;
  scoreEl.textContent = state.score;

  if (state.attemptsLeft <= 0) {
    endGame(false);
  } else {
    guessInput.value = '';
    guessInput.focus();
  }
}

startBtn.addEventListener('click', startGame);
submitBtn.addEventListener('click', submitGuess);
guessInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') submitGuess(); });
replayBtn.addEventListener('click', startGame);

loadHigh();
