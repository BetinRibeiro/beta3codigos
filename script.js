// ----------------------
// Estado do jogo
// ----------------------
let score = 0;
let timeLeft = 120; // segundos
let timerInterval = null;
let currentNumber = null;
let gameActive = false;

// ----------------------
// Elementos do DOM
// ----------------------
const scoreEl = document.getElementById("score");
const timerEl = document.getElementById("timer");
const imgEl = document.getElementById("randomImage");
const feedbackEl = document.getElementById("feedbackText");
const startBtn = document.getElementById("startBtn");
const overlay = document.getElementById("overlay");
const finalScoreEl = document.getElementById("finalScore");
const playAgainBtn = document.getElementById("playAgainBtn");

// Botões de número
const numberButtons = Array.from(document.querySelectorAll(".number-btn"));

// ----------------------
// Funções utilitárias
// ----------------------
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function setFeedback(msg, ok = true) {
  feedbackEl.textContent = msg || "";
  if (!msg) return;
  feedbackEl.classList.remove("text-green-400", "text-red-400");
  feedbackEl.classList.add(ok ? "text-green-400" : "text-red-400");
  setTimeout(() => {
    feedbackEl.textContent = "";
  }, 900);
}

function updateTimerDisplay() {
  timerEl.textContent = formatTime(timeLeft);
}

// ----------------------
// Controle do timer
// ----------------------
function startTimer() {
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    if (!gameActive) return;
    timeLeft -= 1;
    updateTimerDisplay();
    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

// ----------------------
// Controle do jogo
// ----------------------
function nextNumber() {
  const pool = shuffle(Array.from({ length: 9 }, (_, i) => i + 1));
  let n = pool[0];
  if (pool.length > 1 && n === currentNumber) {
    n = pool[1];
  }
  setNumber(n);
}

function setNumber(n) {
  currentNumber = n;
  // Carrega imagem correspondente na pasta img
  imgEl.src = `img/${n}.jpg`;
}

function handleGuess(guess) {
  if (!gameActive) return;
  if (guess === currentNumber) {
    score += 1;
    scoreEl.textContent = String(score);
    setFeedback("Acertou!", true);
    nextNumber();
  } else {
    setFeedback(`Errou! Era ${currentNumber}.`, false);
    nextNumber();
  }
}

function startGame() {
  // Reinicia estado
  score = 0;
  timeLeft = 120;
  gameActive = true;

  overlay.classList.add("hidden");
  overlay.classList.remove("flex");

  scoreEl.textContent = String(score);
  updateTimerDisplay();
  setFeedback("");

  numberButtons.forEach((btn) => (btn.disabled = false));

  nextNumber();
  startTimer();
}

function endGame() {
  gameActive = false;
  clearInterval(timerInterval);
  numberButtons.forEach((btn) => (btn.disabled = true));

  finalScoreEl.textContent = String(score);
  overlay.classList.remove("hidden");
  overlay.classList.add("flex");

  setFeedback("");
}

// ----------------------
// Eventos
// ----------------------
numberButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const n = Number(e.currentTarget.dataset.number);
    handleGuess(n);
  });
});

window.addEventListener("keydown", (e) => {
  if (!gameActive) return;
  const n = Number(e.key);
  if (n >= 1 && n <= 9) {
    handleGuess(n);
  }
});

startBtn.addEventListener("click", startGame);
playAgainBtn.addEventListener("click", startGame);

// Inicializa o jogo em estado parado
updateTimerDisplay();
numberButtons.forEach((btn) => (btn.disabled = true));
