/* =====================
   MASCOT & BUBBLE
===================== */

const mascotTexts = {
  start: ["SELAMAT DATANG DI KUIS DAR DER DOR"],
  correct: ["EDAN TAKTIK OMKE GAS", "HOKI BUDE", "BOLEHHH"],
  wrong: ["KAMU NENYE??", "AYO PIKIRKAN SECARA LOGIKA", "KIRAIN SUHU TERNYATA CUPU"],
  click: ["NIHAHAHA", "JANGAN SENTUH AKU", "YEE SI BAGONG"]
};

const mascot = document.getElementById("mascot");

mascot.addEventListener("click", () => {
  mascot.classList.remove("bounce");
  void mascot.offsetWidth;
  mascot.classList.add("bounce");
  setBubble(randomText("click"));
});

function randomText(type) {
  const arr = mascotTexts[type];
  return arr[Math.floor(Math.random() * arr.length)];
}

function setBubble(text) {
  document.getElementById("bubble").innerText = text;
}

setBubble(randomText("start"));

/* =====================
   BACK BUTTON SYSTEM
===================== */

let lastScreen = "game";

function goBack() {
  const container = document.querySelector(".game-container");
  container.classList.remove("dark-scene");

  switch (lastScreen) {
    case "game":
     if (currentLevel > 1) {
    currentLevel--;
    updateLevelText();
    loadQuestion();
  } else {
    startGame();
  }
  break;

    case "result":
      loadQuestion();
      break;

    case "transition":
      showResultScreen();
      break;

    case "letter":
      showTransition();
      break;

    case "confession":
      showLetterScreen();
      break;

    case "final":
      showConfessionScreen();
      break;

    default:
      startGame();
  }
}

/* =====================
   LEVEL DATA
===================== */

const levels = [
  { img1: "hantu.jpg", img2: "anjay.jpg", answer: "hantu anjay" },
  { img1: "pasir.jpg", img2: "putih.jpg", answer: "pasir putih" },
  { img1: "yuk.jpg", img2: "villa.jpg", answer: "yuk villa" },
  { img1: "ada.png", img2: "labalaba.jpg", answer: "ada laba-laba" },
  { img1: "enak.jpg", img2: "ngeteh.jpg", answer: "enak ngeteh" },
  { img1: "tulang.jpg", img2: "ikan.jpg", answer: "tulang ikan" },
  { img1: "nikah.jpeg", img2: "edan.png", answer: "nikah edan" },
  { img1: "solo.jpg", img2: "diam.jpg", answer: "solo diam" },
  { img1: "ahli.jpg", img2: "yoyo.jpg", answer: "ahli yoyo" },
  { img1: "me.jpg", img2: null, answer: "arin" }
];

let currentLevel = 1;
let isShowingAnswer = false;
const totalLevel = 10;

function updateLevelText() {
  document.getElementById("levelText").innerText =
    "LEVEL " + currentLevel;
}

/* =====================
   LOAD QUESTION
===================== */

function loadQuestion() {
  lastScreen = "game";

  const levelData = levels[currentLevel - 1];

  document.getElementById("img1").src =
    "assets/images/" + levelData.img1;

  if (levelData.img2) {
    document.getElementById("img2").style.display = "block";
    document.getElementById("img2").src =
      "assets/images/" + levelData.img2;
  } else {
    document.getElementById("img2").style.display = "none";
  }

  document.getElementById("answerInput").value = "";
  document.getElementById("feedback").innerText = "";
  document.getElementById("shownAnswer").innerText = "";
  isShowingAnswer = false;
}

/* =====================
   SUBMIT ANSWER
===================== */

function submitAnswer() {
  const input = document.getElementById("answerInput");
  const shownAnswer = document.getElementById("shownAnswer");

  if (isShowingAnswer) {
    currentLevel++;

    if (currentLevel > totalLevel) {
      showResultScreen();
      return;
    }

    updateLevelText();
    loadQuestion();
    return;
  }

  const userAnswer = input.value
    .toLowerCase()
    .replace(/\s/g, "");

  if (!userAnswer) {
    document.getElementById("feedback").innerText =
      "JAWABAN TIDAK BOLEH KOSONG";
    return;
  }

  const correctAnswer =
    levels[currentLevel - 1].answer
      .toLowerCase()
      .replace(/\s/g, "");

  if (userAnswer === correctAnswer) {
    setBubble(randomText("correct"));
    shownAnswer.innerText =
      levels[currentLevel - 1].answer.toUpperCase();
    isShowingAnswer = true;
  } else {
    setBubble(randomText("wrong"));
    document.getElementById("feedback").innerText = "SALAH";
  }

  input.value = "";
}

/* =====================
   RESULT SCREEN
===================== */

function showResultScreen() {
  lastScreen = "result";

  const gameContainer = document.querySelector(".game-container");

  gameContainer.innerHTML = `
    <h2>SKOR KAMU</h2>

    <div class="score-emoji">
      <img src="assets/images/bunga.jpg">
      <img src="assets/images/100.jpg">
    </div>

    <p>KAMU RANKING 1 LHO!</p>

    <button onclick="showTransition()">NEXT</button>
    <button class="back-btn" onclick="goBack()">BACK</button>
  `;
}

/* =====================
   TRANSITION
===================== */

function showTransition() {
  lastScreen = "transition";

  const gameContainer = document.querySelector(".game-container");

  gameContainer.classList.add("dark-scene");
  gameContainer.innerHTML = `<p class="fade-text">BUT..</p>`;

  setTimeout(() => {
    gameContainer.innerHTML =
      `<p class="fade-text">DO YOU REMEMBER?</p>`;
  }, 2200);

  setTimeout(() => {
    showLetterScreen();
  }, 4400);
}

/* =====================
   LETTER REVEAL
===================== */

const message = "HAPPY VALENTINES DAY ARIN";
let letterIndex = 0;
let finishedLetters = false;

function showLetterScreen() {
  lastScreen = "letter";

  const container = document.querySelector(".game-container");
  container.classList.add("dark-scene");

  letterIndex = 0;
  finishedLetters = false;

  container.innerHTML = `
    <div class="letter-screen">
      <p id="letterOutput" class="letter-text"></p>
      <button onclick="revealLetters()">PRESS ME!</button>
      <button class="back-btn" onclick="goBack()">BACK</button>
    </div>
  `;
}

function revealLetters() {
  const output = document.getElementById("letterOutput");

  if (finishedLetters) {
    showConfessionScreen();
    return;
  }

  output.textContent += message.charAt(letterIndex);
  letterIndex++;

  if (letterIndex >= message.length) {
    finishedLetters = true;
  }
}

/* =====================
   CONFESSION SCREEN
===================== */

let noClickCount = 0;

function showConfessionScreen() {
  lastScreen = "confession";

  const container = document.querySelector(".game-container");
  container.classList.remove("dark-scene");

  noClickCount = 0;

  container.innerHTML = `
    <div class="confession-screen">
      <img src="assets/images/shy.jpg" class="confession-img">
      <h2>Will you be my kisah?</h2>

      <div class="choice-buttons">
        <button id="yesBtn">YES</button>
        <button id="noBtn">NO</button>
      </div>

      <button class="back-btn" onclick="goBack()">BACK</button>
    </div>
  `;

  document.getElementById("yesBtn").onclick = acceptLove;
  document.getElementById("noBtn").onclick = rejectLove;
}

function rejectLove() {
  const noBtn = document.getElementById("noBtn");
  const yesBtn = document.getElementById("yesBtn");

  noClickCount++;

  noBtn.style.transform =
    `scale(${Math.max(0.2, 1 - noClickCount * 0.25)})`;

  yesBtn.style.transform =
    `scale(${1 + noClickCount * 0.25})`;

  if (noClickCount >= 3) {
    noBtn.style.display = "none";
  }
}

function acceptLove() {
  showFinalScreen();
}

/* =====================
   FINAL SCREEN
===================== */

function showFinalScreen() {
  lastScreen = "final";

  const container = document.querySelector(".game-container");

  container.innerHTML = `
    <div class="final-screen">
      <p>
        Untuk orang yang paling aku sayang, yang selalu nemenin aku,
        yang selalu ketawa sama hal receh, yang selalu support aku,
        kamu adalah berkat luar biasa yang Tuhan kasih ke aku.
        <br><br>
        Thank you for coming to my world, I love you ♥
      </p>

      <img src="assets/images/mykisah.jpg" class="final-img">
      <button class="back-btn" onclick="goBack()">BACK</button>
    </div>
  `;
}

/* =====================
   START GAME
===================== */

function startGame() {
  document.getElementById("startScreen").style.display = "none";
  document.getElementById("gameScreen").style.display = "block";

  currentLevel = 1;

  updateLevelText();
  loadQuestion();
}

updateLevelText();
loadQuestion();
