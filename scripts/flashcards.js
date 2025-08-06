// Flashcards functionality

// Sample flashcard data
const flashcardsData = [
  { english: "Hello", kannada: "ನಮಸ್ಕಾರ", transliteration: "namaskara" },
  { english: "Thank you", kannada: "ಧನ್ಯವಾದ", transliteration: "dhanyavada" },
  { english: "Good morning", kannada: "ಶುಭೋದಯ", transliteration: "shubhodaya" },
  {
    english: "How are you?",
    kannada: "ಹೇಗಿದ್ದೀರಿ?",
    transliteration: "hegiddiri?",
  },
  {
    english: "My name is...",
    kannada: "ನನ್ನ ಹೆಸರು...",
    transliteration: "nanna hesaru...",
  },
  {
    english: "I don't understand",
    kannada: "ನನಗೆ ಅರ್ಥವಾಗಲಿಲ್ಲ",
    transliteration: "nanage arthavaagalilla",
  },
  { english: "Excuse me", kannada: "ಕ್ಷಮಿಸಿ", transliteration: "kshamisii" },
  {
    english: "Please help me",
    kannada: "ದಯವಿಟ್ಟು ಸಹಾಯ ಮಾಡಿ",
    transliteration: "dayavittu sahaaya maadi",
  },
  { english: "One", kannada: "ಒಂದು", transliteration: "ondu" },
  { english: "Two", kannada: "ಎರಡು", transliteration: "eradu" },
  { english: "Three", kannada: "ಮೂರು", transliteration: "mooru" },
  { english: "Four", kannada: "ನಾಲ್ಕು", transliteration: "naalku" },
];

let currentCardIndex = 0;
let flashcards = [...flashcardsData];
let isFlipped = false;
let studiedCards = new Set();
let stats = {
  cardsStudied: 0,
  correctAnswers: 0,
  totalAnswers: 0,
  currentStreak: 0,
  longestStreak: 0,
};

document.addEventListener("DOMContentLoaded", function () {
  initializeFlashcards();
});

function initializeFlashcards() {
  // Load saved progress
  loadProgress();

  // Set up event listeners
  setupEventListeners();

  // Display first card
  displayCard(currentCardIndex);

  // Update UI
  updateStats();
  updateProgress();
  updateNavigation();
}

function setupEventListeners() {
  // Card flip
  const flashcard = document.getElementById("flashcard");
  flashcard.addEventListener("click", flipCard);

  // Navigation buttons
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");

  prevBtn.addEventListener("click", () => navigateCard(-1));
  nextBtn.addEventListener("click", () => navigateCard(1));

  // Control buttons
  const shuffleBtn = document.getElementById("shuffle-btn");
  const resetBtn = document.getElementById("reset-btn");

  shuffleBtn.addEventListener("click", shuffleCards);
  resetBtn.addEventListener("click", resetProgress);

  // Difficulty buttons
  const difficultyButtons = document.querySelectorAll(".difficulty-btn");
  difficultyButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const difficulty = e.target.dataset.difficulty;
      rateDifficulty(difficulty);
    });
  });

  // Keyboard navigation
  document.addEventListener("keydown", handleKeyPress);

  // Audio button (in card)
  const audioBtn = document.getElementById("audio-btn");
  if (audioBtn) {
    audioBtn.addEventListener("click", (e) => {
      e.stopPropagation(); // Prevent card flip
      playAudio();
    });
  }
}

function displayCard(index) {
  if (index < 0 || index >= flashcards.length) return;

  const card = flashcards[index];

  // Update card content
  document.getElementById("english-text").textContent = card.english;
  document.getElementById("kannada-text").textContent = card.kannada;
  document.getElementById("pronunciation-text").textContent =
    card.transliteration;

  // Update audio button
  const audioBtn = document.getElementById("audio-btn");
  if (audioBtn) {
    audioBtn.setAttribute("data-text", card.transliteration);
  }

  // Reset flip state
  isFlipped = false;
  document.getElementById("flashcard").classList.remove("flipped");

  // Update counter
  document.getElementById("current-card").textContent = index + 1;
  document.getElementById("total-cards").textContent = flashcards.length;

  // Mark as studied
  if (!studiedCards.has(index)) {
    studiedCards.add(index);
    stats.cardsStudied = studiedCards.size;
    updateStats();
  }

  // Update navigation
  updateNavigation();

  // Update progress bar
  updateProgress();

  // Analytics
  if (typeof Analytics !== "undefined") {
    Analytics.track("flashcard_viewed", {
      cardIndex: index,
      english: card.english,
      kannada: card.kannada,
    });
  }
}

function flipCard() {
  const flashcard = document.getElementById("flashcard");
  isFlipped = !isFlipped;

  if (isFlipped) {
    flashcard.classList.add("flipped");
  } else {
    flashcard.classList.remove("flipped");
  }

  // Analytics
  if (typeof Analytics !== "undefined") {
    Analytics.track("flashcard_flipped", {
      cardIndex: currentCardIndex,
      side: isFlipped ? "back" : "front",
    });
  }
}

function navigateCard(direction) {
  const newIndex = currentCardIndex + direction;

  if (newIndex >= 0 && newIndex < flashcards.length) {
    currentCardIndex = newIndex;
    displayCard(currentCardIndex);

    // Save progress
    saveProgress();
  }
}

function updateNavigation() {
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");

  prevBtn.disabled = currentCardIndex === 0;
  nextBtn.disabled = currentCardIndex === flashcards.length - 1;
}

function updateProgress() {
  const progressFill = document.getElementById("progress-fill");
  const progress = ((currentCardIndex + 1) / flashcards.length) * 100;
  progressFill.style.width = `${progress}%`;
}

function updateStats() {
  document.getElementById("cards-studied").textContent = stats.cardsStudied;

  const accuracy =
    stats.totalAnswers > 0
      ? Math.round((stats.correctAnswers / stats.totalAnswers) * 100)
      : 0;
  document.getElementById("accuracy").textContent = `${accuracy}%`;

  document.getElementById("streak").textContent = stats.currentStreak;
}

function shuffleCards() {
  // Fisher-Yates shuffle
  for (let i = flashcards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [flashcards[i], flashcards[j]] = [flashcards[j], flashcards[i]];
  }

  // Reset to first card
  currentCardIndex = 0;
  studiedCards.clear();
  stats.cardsStudied = 0;

  displayCard(currentCardIndex);
  updateStats();

  // Show feedback
  if (typeof showTooltip !== "undefined") {
    const shuffleBtn = document.getElementById("shuffle-btn");
    showTooltip(shuffleBtn, "Cards shuffled!");
  }

  // Analytics
  if (typeof Analytics !== "undefined") {
    Analytics.track("flashcards_shuffled");
  }
}

function resetProgress() {
  if (
    confirm(
      "Are you sure you want to reset your progress? This will clear all statistics."
    )
  ) {
    currentCardIndex = 0;
    studiedCards.clear();
    stats = {
      cardsStudied: 0,
      correctAnswers: 0,
      totalAnswers: 0,
      currentStreak: 0,
      longestStreak: 0,
    };

    // Reset to original order
    flashcards = [...flashcardsData];

    displayCard(currentCardIndex);
    updateStats();
    saveProgress();

    // Analytics
    if (typeof Analytics !== "undefined") {
      Analytics.track("flashcard_progress_reset");
    }
  }
}

function rateDifficulty(difficulty) {
  stats.totalAnswers++;

  // Difficulty affects scoring
  switch (difficulty) {
    case "easy":
      stats.correctAnswers++;
      stats.currentStreak++;
      break;
    case "medium":
      stats.correctAnswers += 0.7;
      stats.currentStreak++;
      break;
    case "hard":
      stats.correctAnswers += 0.4;
      stats.currentStreak = 0;
      break;
  }

  // Update longest streak
  if (stats.currentStreak > stats.longestStreak) {
    stats.longestStreak = stats.currentStreak;
  }

  updateStats();
  saveProgress();

  // Visual feedback
  const difficultyButtons = document.querySelectorAll(".difficulty-btn");
  difficultyButtons.forEach((btn) => {
    btn.style.transform = "scale(0.95)";
    setTimeout(() => {
      btn.style.transform = "scale(1)";
    }, 150);
  });

  // Auto-advance to next card after rating
  setTimeout(() => {
    if (currentCardIndex < flashcards.length - 1) {
      navigateCard(1);
    }
  }, 500);

  // Analytics
  if (typeof Analytics !== "undefined") {
    Analytics.track("flashcard_rated", {
      cardIndex: currentCardIndex,
      difficulty: difficulty,
      english: flashcards[currentCardIndex].english,
    });
  }
}

function playAudio() {
  const card = flashcards[currentCardIndex];
  console.log(`Playing audio for: ${card.transliteration}`);

  // Placeholder for audio functionality
  // In a real implementation, you would use Web Speech API or audio files

  // Visual feedback
  const audioBtn = document.getElementById("audio-btn");
  audioBtn.style.backgroundColor = "#a8c966";
  audioBtn.textContent = "🔊 Playing...";

  setTimeout(() => {
    audioBtn.style.backgroundColor = "";
    audioBtn.textContent = "🔊 Play";
  }, 1000);

  // Analytics
  if (typeof Analytics !== "undefined") {
    Analytics.track("flashcard_audio_played", {
      cardIndex: currentCardIndex,
      text: card.transliteration,
    });
  }
}

function handleKeyPress(e) {
  // Prevent default if search is not focused
  const searchInput = document.getElementById("lesson-search");
  if (searchInput && document.activeElement === searchInput) return;

  switch (e.key) {
    case " ":
    case "Enter":
      e.preventDefault();
      flipCard();
      break;
    case "ArrowLeft":
      e.preventDefault();
      navigateCard(-1);
      break;
    case "ArrowRight":
      e.preventDefault();
      navigateCard(1);
      break;
    case "1":
      e.preventDefault();
      rateDifficulty("easy");
      break;
    case "2":
      e.preventDefault();
      rateDifficulty("medium");
      break;
    case "3":
      e.preventDefault();
      rateDifficulty("hard");
      break;
    case "s":
      e.preventDefault();
      shuffleCards();
      break;
    case "p":
      e.preventDefault();
      playAudio();
      break;
  }
}

function saveProgress() {
  if (typeof Storage !== "undefined") {
    Storage.set("flashcard_progress", {
      currentCardIndex: currentCardIndex,
      studiedCards: Array.from(studiedCards),
      stats: stats,
      flashcards: flashcards,
    });

    // Update global stats
    Storage.set("flashcardsStudied", stats.cardsStudied);
  }
}

function loadProgress() {
  if (typeof Storage !== "undefined") {
    const saved = Storage.get("flashcard_progress");
    if (saved) {
      currentCardIndex = saved.currentCardIndex || 0;
      studiedCards = new Set(saved.studiedCards || []);
      stats = { ...stats, ...saved.stats };
      if (saved.flashcards) {
        flashcards = saved.flashcards;
      }
    }
  }
}

// Add keyboard shortcuts help
document.addEventListener("DOMContentLoaded", function () {
  const helpText = document.createElement("div");
  helpText.className = "keyboard-help";
  helpText.innerHTML = `
        <div class="help-toggle" onclick="this.parentElement.classList.toggle('expanded')">
            ⌨️ Keyboard Shortcuts
        </div>
        <div class="help-content">
            <div><kbd>Space</kbd> or <kbd>Enter</kbd> - Flip card</div>
            <div><kbd>←</kbd> <kbd>→</kbd> - Navigate cards</div>
            <div><kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> - Rate difficulty</div>
            <div><kbd>S</kbd> - Shuffle cards</div>
            <div><kbd>P</kbd> - Play audio</div>
        </div>
    `;

  // Add CSS for help
  const helpStyles = document.createElement("style");
  helpStyles.textContent = `
        .keyboard-help {
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: var(--dark-color);
            color: white;
            border-radius: var(--border-radius);
            padding: 10px;
            font-size: 0.8rem;
            z-index: 1000;
            max-width: 250px;
            transition: var(--transition);
        }
        .help-toggle {
            cursor: pointer;
            padding: 5px;
            border-radius: 5px;
            transition: var(--transition);
        }
        .help-toggle:hover {
            background-color: rgba(255, 255, 255, 0.1);
        }
        .help-content {
            display: none;
            margin-top: 10px;
            padding-top: 10px;
            border-top: 1px solid rgba(255, 255, 255, 0.2);
        }
        .keyboard-help.expanded .help-content {
            display: block;
        }
        .help-content div {
            margin: 5px 0;
        }
        kbd {
            background-color: #f0f0f0;
            color: #333;
            padding: 2px 6px;
            border-radius: 3px;
            font-size: 0.7rem;
            margin: 0 2px;
        }
        @media (max-width: 768px) {
            .keyboard-help {
                display: none;
            }
        }
    `;
  document.head.appendChild(helpStyles);
  document.body.appendChild(helpText);
});

// Export for testing
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    initializeFlashcards,
    flipCard,
    navigateCard,
    shuffleCards,
    rateDifficulty,
    flashcardsData,
  };
}
