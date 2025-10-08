// Words will be loaded from JSON files

let currentLevel = null;
let currentWords = [];
let currentIndex = 0;

// Get DOM elements
const levelScreen = document.getElementById("levelScreen");
const wordScreen = document.getElementById("wordScreen");
const levelButtons = document.querySelectorAll(".level-btn");
const backBtn = document.getElementById("backBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const wordText = document.getElementById("wordText");
const wordCounter = document.getElementById("wordCounter");
const levelTitle = document.getElementById("levelTitle");

// Level selection
levelButtons.forEach((btn) => {
  btn.addEventListener("click", async () => {
    currentLevel = parseInt(btn.dataset.level);
    await loadWords(currentLevel);
    currentIndex = 0;
    showWordScreen();
  });
});

// Load words from JSON file
async function loadWords(level) {
  try {
    const response = await fetch(`data/words-${level}.json`);
    if (!response.ok) {
      throw new Error(`Failed to load words for level ${level}`);
    }
    currentWords = await response.json();
  } catch (error) {
    console.error("Error loading words:", error);
    alert("فشل تحميل الكلمات. يرجى التحقق من الملفات.");
    currentWords = [];
  }
}

// Back to level selection
backBtn.addEventListener("click", () => {
  showLevelScreen();
});

// Navigation buttons
prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    updateWordDisplay();
  }
});

nextBtn.addEventListener("click", () => {
  if (currentIndex < currentWords.length - 1) {
    currentIndex++;
    updateWordDisplay();
  }
});

// Keyboard navigation
document.addEventListener("keydown", (e) => {
  if (wordScreen.classList.contains("active")) {
    if (e.key === "ArrowRight" && currentIndex < currentWords.length - 1) {
      currentIndex++;
      updateWordDisplay();
    } else if (e.key === "ArrowLeft" && currentIndex > 0) {
      currentIndex--;
      updateWordDisplay();
    }
  }
});

function showLevelScreen() {
  levelScreen.classList.add("active");
  wordScreen.classList.remove("active");
}

function showWordScreen() {
  levelScreen.classList.remove("active");
  wordScreen.classList.add("active");
  levelTitle.textContent = `${currentLevel} حروف`;
  updateWordDisplay();
}

function updateWordDisplay() {
  wordText.textContent = currentWords[currentIndex];
  wordCounter.textContent = `${currentIndex + 1} / ${currentWords.length}`;

  // Update button states
  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === currentWords.length - 1;
}

// Initialize
showLevelScreen();
