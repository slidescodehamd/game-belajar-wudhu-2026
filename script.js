
"use strict";

/* ==========================================
   DATA TAHAP WUDHU
========================================== */

const stages = [
  {
    id: "handZone",
    name: "Telapak Tangan",
    icon: "👐",
    short: "Basuh kedua telapak tangan",
    task: "Basuh kedua telapak tangan.",
    instruction: "Usap kedua telapak tangan sebanyak tiga kali.",
    educationTitle: "Membasuh Telapak Tangan",
    education: "Membasuh kedua telapak tangan sampai pergelangan merupakan sunnah wudhu yang dilakukan pada awal wudhu.",
    speech: "Pertama, kita basuh kedua telapak tangan!",
    sideSpeech: "Aku sedang membasuh kedua telapak tanganku.",
    bounds: { x1: 45, x2: 295, y1: 285, y2: 345 }
  },
  {
    id: "mouthZone",
    name: "Mulut dan Hidung",
    icon: "👃",
    short: "Berkumur dan membersihkan hidung",
    task: "Berkumur dan membersihkan hidung.",
    instruction: "Lakukan gerakan pada area mulut dan hidung.",
    educationTitle: "Berkumur dan Membersihkan Hidung",
    education: "Berkumur dan memasukkan air ke hidung kemudian mengeluarkannya merupakan sunnah wudhu.",
    speech: "Sekarang berkumur dan bersihkan hidung!",
    sideSpeech: "Jangan lupa berkumur dan membersihkan hidung.",
    bounds: { x1: 135, x2: 205, y1: 105, y2: 145 }
  },
  {
    id: "faceZone",
    name: "Membasuh Wajah",
    icon: "😊",
    short: "Basuh seluruh bagian wajah",
    task: "Basuh seluruh wajah.",
    instruction: "Usap wajah dari dahi sampai dagu dan sisi ke sisi.",
    educationTitle: "Rukun Wudhu: Membasuh Wajah",
    education: "Membasuh seluruh wajah merupakan rukun wudhu. Niat dilakukan bersamaan dengan awal membasuh wajah.",
    speech: "Sekarang wajah! Jangan lupa niat wudhu.",
    sideSpeech: "Membasuh wajah adalah salah satu rukun wudhu.",
    bounds: { x1: 110, x2: 230, y1: 55, y2: 175 }
  },
  {
    id: "armZone",
    name: "Kedua Lengan",
    icon: "💪",
    short: "Basuh tangan sampai siku",
    task: "Basuh kedua tangan hingga siku.",
    instruction: "Usap lengan kanan dan kiri sampai siku.",
    educationTitle: "Rukun Wudhu: Membasuh Kedua Tangan",
    education: "Membasuh kedua tangan hingga siku merupakan rukun wudhu. Dianjurkan memulai dari tangan kanan.",
    speech: "Bagus! Sekarang basuh kedua tangan sampai siku.",
    sideSpeech: "Pastikan air mengenai tangan sampai siku.",
    bounds: { x1: 45, x2: 295, y1: 185, y2: 325 }
  },
  {
    id: "headZone",
    name: "Mengusap Kepala",
    icon: "🧢",
    short: "Usap sebagian kepala",
    task: "Usap sebagian kepala.",
    instruction: "Gerakkan usapan pada bagian kepala.",
    educationTitle: "Rukun Wudhu: Mengusap Kepala",
    education: "Mengusap sebagian kepala merupakan rukun wudhu menurut mazhab Syafi'i.",
    speech: "Selanjutnya, usap sebagian kepala.",
    sideSpeech: "Mengusap sebagian kepala termasuk rukun wudhu.",
    bounds: { x1: 105, x2: 235, y1: 25, y2: 100 }
  },
  {
    id: "earZone",
    name: "Kedua Telinga",
    icon: "👂",
    short: "Usap kedua telinga",
    task: "Usap kedua telinga.",
    instruction: "Usap bagian telinga kanan dan kiri.",
    educationTitle: "Mengusap Kedua Telinga",
    education: "Mengusap kedua telinga merupakan sunnah wudhu dan dilakukan setelah mengusap kepala.",
    speech: "Jangan lupa mengusap kedua telinga.",
    sideSpeech: "Telinga juga disunnahkan untuk diusap.",
    bounds: { x1: 95, x2: 245, y1: 90, y2: 145 }
  },
  {
    id: "footZone",
    name: "Kedua Kaki",
    icon: "🦶",
    short: "Basuh kaki sampai mata kaki",
    task: "Basuh kedua kaki hingga mata kaki.",
    instruction: "Usap kedua kaki sampai mata kaki.",
    educationTitle: "Rukun Wudhu: Membasuh Kedua Kaki",
    education: "Membasuh kedua kaki hingga mata kaki merupakan rukun wudhu. Pastikan air mengenai bagian yang wajib dibasuh.",
    speech: "Terakhir, basuh kedua kaki sampai mata kaki!",
    sideSpeech: "Pastikan kedua kaki dan mata kaki terkena air.",
    bounds: { x1: 90, x2: 250, y1: 315, y2: 430 }
  }
];

const decoys = [
  {
    id: "neck",
    name: "Membasuh Leher",
    icon: "🧣",
    short: "Pengecoh"
  },
  {
    id: "towel",
    name: "Mengeringkan",
    icon: "🧻",
    short: "Pengecoh"
  }
];

/* ==========================================
   DOM
========================================== */

const $ = (id) => document.getElementById(id);

const startScreen = $("startScreen");
const gameScreen = $("gameScreen");
const endScreen = $("endScreen");

const startButton = $("startButton");
const restartButton = $("restartButton");
const soundButton = $("soundButton");
const quitButton = $("quitButton");

const timerDisplay = $("timer");
const scoreDisplay = $("score");
const comboDisplay = $("combo");
const livesDisplay = $("lives");

const waterBar = $("waterBar");
const waterValue = $("waterValue");
const waterMessage = $("waterMessage");

const actionList = $("actionList");
const scene = $("scene");
const character = $("character");
const characterWrap = $("characterWrap");
const waterStream = $("waterStream");

const speechBubble = $("speechBubble");
const characterSpeech = $("characterSpeech");
const sideMessage = $("sideMessage");

const sceneHint = $("sceneHint");
const selectedPart = $("selectedPart");
const washPercent = $("washPercent");
const washBar = $("washBar");
const washCounter = $("washCounter");
const washInstruction = $("washInstruction");
const washPips = $("washPips");

const currentTask = $("currentTask");
const currentTaskHint = $("currentTaskHint");

const journeyCount = $("journeyCount");
const journeyBar = $("journeyBar");
const journeySteps = $("journeySteps");
const journeyMessage = $("journeyMessage");
const overallPercent = $("overallPercent");

const educationBox = $("educationBox");
const educationTitle = $("educationTitle");
const educationText = $("educationText");
const educationIcon = $("educationIcon");
const nextStageButton = $("nextStageButton");

const sparkleLayer = $("sparkleLayer");

const normalEyes = $("normalEyes");
const happyEyes = $("happyEyes");
const sadEyes = $("sadEyes");
const mouthExpression = $("mouthExpression");

/* ==========================================
   STATE
========================================== */

let currentStage = 0;
let selectedStage = null;
let washCount = 0;

let score = 0;
let lives = 3;
let combo = 0;
let bestCombo = 0;

let water = 100;
let elapsedSeconds = 0;

let timerInterval = null;
let waterInterval = null;

let isGameActive = false;
let isWashing = false;
let isEducationOpen = false;
let soundEnabled = true;

let audioContext = null;
let strokeDistance = 0;
let lastPointerX = 0;
let lastPointerY = 0;
let lastWaterSound = 0;

const REQUIRED_STROKES = 3;

/* ==========================================
   AUDIO
========================================== */

function getAudio() {
  if (!audioContext) {
    const AudioClass =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioClass) return null;

    audioContext = new AudioClass();
  }

  if (audioContext.state === "suspended") {
    audioContext.resume();
  }

  return audioContext;
}

function tone(frequency, duration, type = "sine", volume = 0.05) {
  if (!soundEnabled) return;

  const ctx = getAudio();
  if (!ctx) return;

  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);

  gain.gain.setValueAtTime(volume, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(
    0.001,
    ctx.currentTime + duration
  );

  oscillator.connect(gain);
  gain.connect(ctx.destination);

  oscillator.start();
  oscillator.stop(ctx.currentTime + duration);
}

function soundClick() {
  tone(520, 0.08, "sine", 0.035);
}

function soundCorrect() {
  tone(660, 0.12);
  setTimeout(() => tone(880, 0.16), 100);
}

function soundWrong() {
  tone(180, 0.25, "sawtooth", 0.06);
}

function soundWater() {
  if (!soundEnabled || !isWashing) return;

  const now = Date.now();

  if (now - lastWaterSound < 300) return;

  lastWaterSound = now;
  tone(900 + Math.random() * 300, 0.07, "sine", 0.025);
}

function soundVictory() {
  [523, 659, 784, 1046].forEach((frequency, index) => {
    setTimeout(() => tone(frequency, 0.28, "triangle", 0.07), index * 160);
  });
}

function soundGameOver() {
  [390, 320, 240].forEach((frequency, index) => {
    setTimeout(() => tone(frequency, 0.28, "triangle", 0.05), index * 200);
  });
}

soundButton.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  soundButton.textContent = soundEnabled ? "🔊" : "🔇";

  if (soundEnabled) {
    getAudio();
    soundClick();
  }
});

/* ==========================================
   KARAKTER
========================================== */

function characterTalk(message, side = message) {
  characterSpeech.textContent = message;
  sideMessage.textContent = side;

  speechBubble.classList.remove("talking");
  void speechBubble.offsetWidth;
  speechBubble.classList.add("talking");
}

function characterHappy(message, side) {
  setFace("happy");

  characterWrap.classList.remove("wrong");
  characterWrap.classList.remove("happy");

  void characterWrap.offsetWidth;
  characterWrap.classList.add("happy");

  characterTalk(message, side);

  setTimeout(() => {
    if (isGameActive) setFace("normal");
  }, 900);
}

function characterWrong(message) {
  setFace("sad");

  characterWrap.classList.remove("happy");
  characterWrap.classList.remove("wrong");

  void characterWrap.offsetWidth;
  characterWrap.classList.add("wrong");

  characterTalk(message, "Ayo lebih teliti, ya!");

  setTimeout(() => {
    if (isGameActive) setFace("normal");
  }, 1000);
}

function setFace(expression) {
  normalEyes.classList.toggle("hidden", expression !== "normal");
  happyEyes.classList.toggle("hidden", expression !== "happy");
  sadEyes.classList.toggle("hidden", expression !== "sad");

  if (expression === "happy") {
    mouthExpression.setAttribute("d", "M148 137 Q170 162 192 137");
  } else if (expression === "sad") {
    mouthExpression.setAttribute("d", "M150 151 Q170 132 190 151");
  } else {
    mouthExpression.setAttribute("d", "M151 141 Q170 155 189 141");
  }
}

/* ==========================================
   MULAI / RESET
========================================== */

startButton.addEventListener("click", () => {
  getAudio();
  soundClick();
  startGame();
});

restartButton.addEventListener("click", () => {
  getAudio();
  soundClick();
  startGame();
});

function startGame() {
  clearInterval(timerInterval);
  clearInterval(waterInterval);

  currentStage = 0;
  selectedStage = null;
  washCount = 0;

  score = 0;
  lives = 3;
  combo = 0;
  bestCombo = 0;

  water = 100;
  elapsedSeconds = 0;

  isGameActive = true;
  isWashing = false;
  isEducationOpen = false;

  startScreen.classList.add("hidden");
  endScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");

  educationBox.classList.add("hidden");
  waterStream.classList.add("hidden");

  timerDisplay.textContent = "00:00";

  setFace("normal");
  characterTalk(
    "Halo! Ayo kita mulai wudhu dengan tertib!",
    "Aku siap belajar wudhu bersamamu!"
  );

  updateStats();
  updateWater();
  updateWashProgress();
  updateJourney();
  renderActions();
  updateCharacterZone();

  resetWashPanel();
  startWaterSystem();
  startTimer();
}

/* ==========================================
   TIMER
========================================== */

function startTimer() {
  clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    if (!isGameActive) return;

    elapsedSeconds++;
    timerDisplay.textContent = formatTime(elapsedSeconds);
  }, 1000);
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remaining = seconds % 60;

  return (
    String(minutes).padStart(2, "0") +
    ":" +
    String(remaining).padStart(2, "0")
  );
}

/* ==========================================
   METERAN AIR
========================================== */

function startWaterSystem() {
  clearInterval(waterInterval);

  waterInterval = setInterval(() => {
    if (!isGameActive || isEducationOpen) return;

    if (isWashing) {
      water = Math.max(0, water - 0.12);
    } else if (selectedStage !== null) {
      water = Math.max(0, water - 0.04);
    }

    updateWater();

    if (water <= 0) {
      finishGame(false, "Persediaan air habis. Coba bermain lebih hemat.");
    }
  }, 250);
}

function updateWater() {
  const value = Math.round(water);

  waterValue.textContent = value + "%";
  waterBar.style.width = value + "%";

  if (value > 65) {
    waterBar.style.background = "linear-gradient(90deg,#63cce0,#2789b4)";
    waterMessage.textContent = "Hebat! Penggunaan airmu cukup hemat.";
  } else if (value > 30) {
    waterBar.style.background = "linear-gradient(90deg,#f1c85c,#e69d3d)";
    waterMessage.textContent = "Perhatikan penggunaan airmu.";
  } else {
    waterBar.style.background = "linear-gradient(90deg,#ed8d79,#d95e5e)";
    waterMessage.textContent = "Air hampir habis. Segera hemat!";
  }
}

/* ==========================================
   STATISTIK
========================================== */

function updateStats() {
  scoreDisplay.textContent = score;
  comboDisplay.textContent = combo + "x";
  livesDisplay.textContent =
    "❤️".repeat(lives) + "🖤".repeat(3 - lives);
}

/* ==========================================
   PROGRES PERJALANAN WUDHU
========================================== */

function buildJourney() {
  journeySteps.innerHTML = "";

  stages.forEach((stage, index) => {
    const item = document.createElement("div");
    item.className = "journey-step";
    item.dataset.index = index;

    item.innerHTML = `
      <div class="journey-step-icon">${stage.icon}</div>
      <small>${stage.name}</small>
    `;

    journeySteps.appendChild(item);
  });
}

function updateJourney() {
  const completed = currentStage;
  const total = stages.length;
  const percentage = Math.round((completed / total) * 100);

  journeyCount.textContent = completed + "/" + total;
  journeyBar.style.width = percentage + "%";
  overallPercent.textContent = percentage + "% selesai";

  [...journeySteps.children].forEach((element, index) => {
    element.classList.remove("active", "completed");

    if (index < currentStage) {
      element.classList.add("completed");
      element.querySelector(".journey-step-icon").textContent = "✓";
    } else {
      element.querySelector(".journey-step-icon").textContent = stages[index].icon;
    }

    if (index === currentStage && currentStage < stages.length) {
      element.classList.add("active");
    }
  });

  if (currentStage === 0) {
    journeyMessage.textContent = "Tahap pertama menunggumu.";
  } else if (currentStage < stages.length) {
    journeyMessage.textContent =
      "Bagus! Sekarang lanjut ke " + stages[currentStage].name + ".";
  } else {
    journeyMessage.textContent = "Semua tahapan berhasil diselesaikan!";
  }
}

buildJourney();

/* ==========================================
   PANEL AKSI ACAK
========================================== */

function shuffle(array) {
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

function renderActions() {
  actionList.innerHTML = "";

  if (currentStage >= stages.length) return;

  const correct = {
    ...stages[currentStage],
    index: currentStage
  };

  const otherStages = shuffle(
    stages
      .map((stage, index) => ({ ...stage, index }))
      .filter((stage) => stage.index > currentStage)
  ).slice(0, 3);

  const wrongOptions = shuffle(decoys).slice(0, 2);

  const options = shuffle([
    correct,
    ...otherStages,
    ...wrongOptions
  ]);

  options.forEach((item) => {
    const button = document.createElement("button");

    button.className = "action-button";

    if (item.index === undefined) {
      button.classList.add("decoy");
    }

    button.innerHTML = `
      <span class="action-icon">${item.icon}</span>
      <strong>${item.name}</strong>
      <small>${item.short}</small>
    `;

    button.addEventListener("click", () => {
      if (!isGameActive || isEducationOpen) return;

      soundClick();

      if (item.index === undefined) {
        wrongAction(
          "Itu bukan tahapan yang tepat!",
          item.id === "neck"
            ? "Membasuh leher bukan termasuk rukun wudhu. Perhatikan urutannya."
            : "Mengeringkan tubuh bukan bagian dari tahapan wudhu."
        );
        return;
      }

      chooseStage(item.index);
    });

    actionList.appendChild(button);
  });
}

/* ==========================================
   MEMILIH TAHAP
========================================== */

function chooseStage(index) {
  if (!isGameActive || isEducationOpen) return;

  if (index !== currentStage) {
    wrongAction(
      "Urutannya belum tepat!",
      "Selesaikan " + stages[currentStage].name + " terlebih dahulu."
    );
    return;
  }

  if (selectedStage === index) {
    characterTalk(
      "Bagian ini sudah kamu pilih. Ayo usap sampai bersih!",
      "Lanjutkan gerakan usapanmu."
    );
    return;
  }

  selectedStage = index;
  washCount = 0;

  const stage = stages[index];

  selectedPart.textContent = stage.name;
  washInstruction.textContent = stage.instruction;
  sceneHint.textContent = "Usap area " + stage.name + " sebanyak 3 kali.";

  currentTask.textContent = stage.task;
  currentTaskHint.textContent = "Tahan dan gerakkan mouse atau jari.";

  characterTalk(stage.speech, stage.sideSpeech);

  waterStream.classList.remove("hidden");

  updateCharacterZone();
  updateWashProgress();
  renderActions();

  soundCorrect();
}

/* ==========================================
   HIGHLIGHT AREA KARAKTER
========================================== */

function updateCharacterZone() {
  document.querySelectorAll(".body-zone").forEach((zone) => {
    zone.classList.remove("active-zone", "wrong-zone");
  });

  if (selectedStage === null) return;

  const stage = stages[selectedStage];
  const zone = $(stage.id);

  if (zone) zone.classList.add("active-zone");
}

/* ==========================================
   INTERAKSI MENGUSAP
========================================== */

function getSvgPoint(event) {
  const rect = character.getBoundingClientRect();

  return {
    x: ((event.clientX - rect.left) / rect.width) * 340,
    y: ((event.clientY - rect.top) / rect.height) * 440
  };
}

function isInsideSelectedArea(point) {
  if (selectedStage === null) return false;

  const bounds = stages[selectedStage].bounds;

  return (
    point.x >= bounds.x1 &&
    point.x <= bounds.x2 &&
    point.y >= bounds.y1 &&
    point.y <= bounds.y2
  );
}

character.addEventListener("pointerdown", (event) => {
  if (!isGameActive || isEducationOpen) return;

  if (selectedStage === null) {
    wrongAction(
      "Pilih bagian terlebih dahulu!",
      "Pilih anggota wudhu di panel sebelah kanan sebelum mengusap karakter."
    );
    return;
  }

  const point = getSvgPoint(event);

  if (!isInsideSelectedArea(point)) {
    wrongAction(
      "Area usapan belum tepat!",
      "Usap bagian tubuh yang sedang menyala hijau."
    );
    return;
  }

  event.preventDefault();

  character.setPointerCapture(event.pointerId);

  isWashing = true;
  strokeDistance = 0;

  lastPointerX = event.clientX;
  lastPointerY = event.clientY;

  waterStream.classList.remove("hidden");
  sceneHint.textContent = "Gerakkan mouse atau jari untuk mengusap.";

  createSparkle(event.clientX, event.clientY);
  soundWater();
});

character.addEventListener("pointermove", (event) => {
  if (!isWashing || !isGameActive || isEducationOpen) return;

  const point = getSvgPoint(event);

  const dx = event.clientX - lastPointerX;
  const dy = event.clientY - lastPointerY;
  const distance = Math.sqrt(dx * dx + dy * dy);

  lastPointerX = event.clientX;
  lastPointerY = event.clientY;

  if (!isInsideSelectedArea(point)) return;

  strokeDistance += distance;

  createSparkle(event.clientX, event.clientY);
  soundWater();
});

character.addEventListener("pointerup", finishStroke);
character.addEventListener("pointercancel", cancelStroke);
character.addEventListener("lostpointercapture", cancelStroke);

function finishStroke() {
  if (!isWashing) return;

  isWashing = false;
  waterStream.classList.add("hidden");

  if (strokeDistance >= 25) {
    registerWash();
  } else {
    characterTalk(
      "Usapannya masih terlalu pendek. Coba lagi!",
      "Gerakkan jari atau mouse sedikit lebih jauh."
    );
  }
}

function cancelStroke() {
  if (!isWashing) return;

  isWashing = false;
  waterStream.classList.add("hidden");
}

/* ==========================================
   MENCATAT BASUHAN
========================================== */

function registerWash() {
  if (washCount >= REQUIRED_STROKES) return;

  washCount++;

  score += 5;

  updateWashProgress();
  updateStats();

  soundCorrect();

  characterHappy(
    "Bagus! " + washCount + " dari 3 usapan selesai!",
    "Usapan berhasil! Teruskan sampai tiga kali."
  );

  sceneHint.textContent =
    "Usapan " + washCount + " dari " + REQUIRED_STROKES + " berhasil!";

  createCelebration();

  if (washCount >= REQUIRED_STROKES) {
    completeStage();
  }
}

function updateWashProgress() {
  const percentage = Math.round(
    (washCount / REQUIRED_STROKES) * 100
  );

  washPercent.textContent = percentage + "%";
  washBar.style.width = percentage + "%";

  washCounter.textContent =
    washCount + " dari " + REQUIRED_STROKES + " usapan";

  [...washPips.children].forEach((pip, index) => {
    pip.classList.toggle("done", index < washCount);
  });
}

function resetWashPanel() {
  selectedPart.textContent = "Belum memilih bagian";
  washInstruction.textContent = "Pilih bagian tubuh terlebih dahulu.";
  sceneHint.textContent = "Pilih bagian tubuh untuk memulai.";
  currentTask.textContent = "Menunggu pilihanmu";
  currentTaskHint.textContent = "Pilih anggota wudhu pertama.";

  washCount = 0;
  updateWashProgress();
}

/* ==========================================
   MENYELESAIKAN SATU TAHAP
========================================== */

function completeStage() {
  const stage = stages[currentStage];

  isWashing = false;
  waterStream.classList.add("hidden");

  score += 25 + combo * 5;
  combo++;
  bestCombo = Math.max(bestCombo, combo);

  const zone = $(stage.id);

  zone.classList.remove("active-zone");
  zone.classList.add("clean-zone");

  soundCorrect();
  createCelebration();

  characterHappy(
    "Alhamdulillah! " + stage.name + " selesai!",
    "Satu tahap berhasil diselesaikan. Semangat!"
  );

  isEducationOpen = true;

  educationBox.classList.remove("hidden");
  educationIcon.textContent = "📖";
  educationTitle.textContent = stage.educationTitle;
  educationText.textContent = stage.education;

  currentStage++;

  nextStageButton.textContent =
    currentStage >= stages.length
      ? "LIHAT HASIL ➜"
      : "LANJUT ➜";

  updateStats();
  updateJourney();
  renderActions();
}

/* ==========================================
   TOMBOL LANJUT
========================================== */

nextStageButton.addEventListener("click", () => {
  if (!isEducationOpen) return;

  soundClick();

  educationBox.classList.add("hidden");
  isEducationOpen = false;

  if (currentStage >= stages.length) {
    finishGame(true);
    return;
  }

  selectedStage = null;
  washCount = 0;

  resetWashPanel();
  updateCharacterZone();

  const next = stages[currentStage];

  currentTask.textContent = next.task;
  currentTaskHint.textContent = "Pilih tahap berikutnya.";
  sceneHint.textContent = "Lanjutkan ke tahap berikutnya.";

  characterTalk(
    "Bagus! Sekarang kita lanjut ke " + next.name + ".",
    "Ayo selesaikan tahapan berikutnya."
  );

  updateWashProgress();
  renderActions();
});

/* ==========================================
   KESALAHAN DAN NYAWA
========================================== */

function wrongAction(title, message) {
  if (!isGameActive || isEducationOpen) return;

  lives--;
  combo = 0;
  score = Math.max(0, score - 10);

  isWashing = false;
  waterStream.classList.add("hidden");

  updateStats();

  soundWrong();
  characterWrong(message);

  scene.classList.remove("shake");
  void scene.offsetWidth;
  scene.classList.add("shake");

  sceneHint.textContent = title;

  if (lives <= 0) {
    finishGame(false, "Nyawamu habis karena terlalu banyak kesalahan.");
  }
}

/* ==========================================
   EFEK VISUAL
========================================== */

function createSparkle(x, y) {
  const rect = scene.getBoundingClientRect();

  const sparkle = document.createElement("span");
  sparkle.className = "sparkle";

  const symbols = ["💦", "💧", "✨"];
  sparkle.textContent = symbols[Math.floor(Math.random() * symbols.length)];

  sparkle.style.left = (x - rect.left) + "px";
  sparkle.style.top = (y - rect.top) + "px";

  sparkleLayer.appendChild(sparkle);

  setTimeout(() => sparkle.remove(), 850);
}

function createCelebration() {
  const rect = scene.getBoundingClientRect();

  for (let i = 0; i < 10; i++) {
    const sparkle = document.createElement("span");

    sparkle.className = "sparkle";
    sparkle.textContent = ["✨", "💧", "⭐"][i % 3];

    sparkle.style.left = (rect.width * (0.2 + Math.random() * 0.6)) + "px";
    sparkle.style.top = (rect.height * (0.2 + Math.random() * 0.6)) + "px";
    sparkle.style.fontSize = (17 + Math.random() * 13) + "px";

    sparkleLayer.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 1000);
  }
}

/* ==========================================
   KELUAR DAN HASIL
========================================== */

quitButton.addEventListener("click", () => {
  if (!isGameActive) return;

  finishGame(false, "Kamu memilih mengakhiri permainan.");
});

function finishGame(victory, reason = "") {
  if (!isGameActive) return;

  isGameActive = false;
  isWashing = false;
  isEducationOpen = false;

  clearInterval(timerInterval);
  clearInterval(waterInterval);

  waterStream.classList.add("hidden");

  showResult(victory, reason);
}

function showResult(victory, reason) {
  gameScreen.classList.add("hidden");
  endScreen.classList.remove("hidden");

  const completedAll = currentStage >= stages.length;

  let stars = 0;

  if (victory && completedAll) {
    if (water >= 70 && lives === 3 && elapsedSeconds <= 180) {
      stars = 3;
    } else if (water >= 35 && lives >= 2) {
      stars = 2;
    } else {
      stars = 1;
    }

    $("resultCharacter").textContent = "🏆";
    $("resultTitle").textContent = "Masyaallah, Hebat!";
    $("resultDescription").textContent =
      "Kamu berhasil menyelesaikan semua tahapan simulasi wudhu!";

    $("resultMessage").textContent =
      "Pertahankan kebiasaan berwudhu dengan tertib, memahami rukun dan sunnahnya, serta tidak berlebihan menggunakan air.";

    soundVictory();
  } else {
    $("resultCharacter").textContent = "💧";
    $("resultTitle").textContent = "Ayo Coba Lagi!";
    $("resultDescription").textContent = reason;

    $("resultMessage").textContent =
      "Jangan menyerah. Pelajari urutan wudhu dan gunakan air secukupnya pada percobaan berikutnya.";

    soundGameOver();
  }

  $("resultStars").textContent =
    "⭐".repeat(stars) + "☆".repeat(3 - stars);

  $("finalScore").textContent = score;
  $("finalWater").textContent = Math.round(water) + "%";
  $("finalTime").textContent = formatTime(elapsedSeconds);
  $("finalCombo").textContent = bestCombo + "x";
}

/* ==========================================
   INISIALISASI
========================================== */

function initialize() {
  timerDisplay.textContent = "00:00";
  updateStats();
  updateWater();
  updateWashProgress();
  updateJourney();
}

initialize();
