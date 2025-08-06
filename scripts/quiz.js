// Quiz functionality

// Quiz data organized by categories
const quizData = {
  alphabets: [
    {
      question: "What does the Kannada letter 'ಅ' represent?",
      options: ["A", "E", "I", "O"],
      correct: 0,
      explanation:
        "ಅ (a) is the first vowel in the Kannada alphabet, representing the sound 'A'.",
    },
    {
      question: "Which Kannada letter sounds like 'Ka'?",
      options: ["ಖ", "ಕ", "ಗ", "ಘ"],
      correct: 1,
      explanation:
        "ಕ (ka) is the first consonant in the Ka-varga (Ka series) of Kannada alphabet.",
    },
    {
      question: "What is the Kannada letter for the sound 'I'?",
      options: ["ಅ", "ಆ", "ಇ", "ಈ"],
      correct: 2,
      explanation: "ಇ (i) represents the short 'I' sound in Kannada.",
    },
    {
      question: "Which letter represents the sound 'U' in Kannada?",
      options: ["ಉ", "ಊ", "ಋ", "ಎ"],
      correct: 0,
      explanation: "ಉ (u) represents the short 'U' sound in Kannada.",
    },
    {
      question: "What does 'ಮ' sound like?",
      options: ["Na", "Ma", "La", "Ra"],
      correct: 1,
      explanation:
        "ಮ (ma) is the first letter in the Ma-varga of Kannada consonants.",
    },
  ],
  numbers: [
    {
      question: "What does 'ಒಂದು' mean in English?",
      options: ["Zero", "One", "Two", "Three"],
      correct: 1,
      explanation: "ಒಂದು (ondu) means 'One' in Kannada.",
    },
    {
      question: "How do you say 'Three' in Kannada?",
      options: ["ಎರಡು", "ಮೂರು", "ನಾಲ್ಕು", "ಐದು"],
      correct: 1,
      explanation: "ಮೂರು (mooru) means 'Three' in Kannada.",
    },
    {
      question: "What number does 'ನಾಲ್ಕು' represent?",
      options: ["Three", "Four", "Five", "Six"],
      correct: 1,
      explanation: "ನಾಲ್ಕು (naalku) means 'Four' in Kannada.",
    },
    {
      question: "How do you write 'Two' in Kannada?",
      options: ["ಒಂದು", "ಎರಡು", "ಮೂರು", "ನಾಲ್ಕು"],
      correct: 1,
      explanation: "ಎರಡು (eradu) means 'Two' in Kannada.",
    },
    {
      question: "What does 'ಐದು' mean?",
      options: ["Four", "Five", "Six", "Seven"],
      correct: 1,
      explanation: "ಐದು (aidu) means 'Five' in Kannada.",
    },
  ],
  greetings: [
    {
      question: "What does 'ನಮಸ್ಕಾರ' mean in English?",
      options: ["Goodbye", "Thank you", "Hello", "Please"],
      correct: 2,
      explanation:
        "ನಮಸ್ಕಾರ (namaskara) is a common greeting meaning 'Hello' in Kannada.",
    },
    {
      question: "How do you say 'Good morning' in Kannada?",
      options: ["ಶುಭರಾತ್ರಿ", "ಶುಭೋದಯ", "ಶುಭ ಸಂಜೆ", "ನಮಸ್ಕಾರ"],
      correct: 1,
      explanation: "ಶುಭೋದಯ (shubhodaya) means 'Good morning' in Kannada.",
    },
    {
      question: "What does 'ಧನ್ಯವಾದ' mean?",
      options: ["Hello", "Goodbye", "Thank you", "Sorry"],
      correct: 2,
      explanation: "ಧನ್ಯವಾದ (dhanyavada) means 'Thank you' in Kannada.",
    },
    {
      question: "How do you ask 'How are you?' in Kannada?",
      options: [
        "ಹೇಗಿದ್ದೀರಿ?",
        "ಏನು ಮಾಡುತ್ತಿದ್ದೀರಿ?",
        "ಎಲ್ಲಿಗೆ ಹೋಗುತ್ತಿದ್ದೀರಿ?",
        "ಏನು ಬೇಕು?",
      ],
      correct: 0,
      explanation: "ಹೇಗಿದ್ದೀರಿ? (hegiddiri?) means 'How are you?' in Kannada.",
    },
    {
      question: "What is the meaning of 'ಕ್ಷಮಿಸಿ'?",
      options: ["Thank you", "Excuse me", "Hello", "Goodbye"],
      correct: 1,
      explanation:
        "ಕ್ಷಮಿಸಿ (kshamisii) means 'Excuse me' or 'Sorry' in Kannada.",
    },
  ],
  phrases: [
    {
      question: "How do you say 'My name is...' in Kannada?",
      options: [
        "ನನ್ನ ಹೆಸರು...",
        "ನನ್ನ ವಯಸ್ಸು...",
        "ನನ್ನ ಮನೆ...",
        "ನನ್ನ ಕೆಲಸ...",
      ],
      correct: 0,
      explanation:
        "ನನ್ನ ಹೆಸರು... (nanna hesaru...) means 'My name is...' in Kannada.",
    },
    {
      question: "What does 'ನನಗೆ ಅರ್ಥವಾಗಲಿಲ್ಲ' mean?",
      options: ["I am fine", "I don't understand", "I am hungry", "I am tired"],
      correct: 1,
      explanation:
        "ನನಗೆ ಅರ್ಥವಾಗಲಿಲ್ಲ (nanage arthavaagalilla) means 'I don't understand' in Kannada.",
    },
    {
      question: "How do you say 'Please help me' in Kannada?",
      options: [
        "ದಯವಿಟ್ಟು ಬನ್ನಿ",
        "ದಯವಿಟ್ಟು ಸಹಾಯ ಮಾಡಿ",
        "ದಯವಿಟ್ಟು ಹೋಗಿ",
        "ದಯವಿಟ್ಟು ಕೂರಿ",
      ],
      correct: 1,
      explanation:
        "ದಯವಿಟ್ಟು ಸಹಾಯ ಮಾಡಿ (dayavittu sahaaya maadi) means 'Please help me' in Kannada.",
    },
    {
      question: "What does 'ಇದು ಎಷ್ಟು?' mean?",
      options: [
        "What is this?",
        "How much is this?",
        "Where is this?",
        "When is this?",
      ],
      correct: 1,
      explanation:
        "ಇದು ಎಷ್ಟು? (idu eshtu?) means 'How much is this?' in Kannada.",
    },
    {
      question: "How do you say 'I am fine' in Kannada?",
      options: [
        "ನಾನು ಚೆನ್ನಾಗಿದ್ದೇನೆ",
        "ನಾನು ಕೆಟ್ಟವನು",
        "ನಾನು ದಣಿದಿದ್ದೇನೆ",
        "ನಾನು ಭಿನ್ನವಾಗಿದ್ದೇನೆ",
      ],
      correct: 0,
      explanation:
        "ನಾನು ಚೆನ್ನಾಗಿದ್ದೇನೆ (naanu chennaagiddene) means 'I am fine' in Kannada.",
    },
  ],
};

let currentQuiz = null;
let currentQuestionIndex = 0;
let score = 0;
let quizStartTime = null;
let selectedAnswers = [];
let hasAnswered = false;

document.addEventListener("DOMContentLoaded", function () {
  initializeQuiz();
});

function initializeQuiz() {
  showQuizStart();
  setupEventListeners();
}

function setupEventListeners() {
  // Category selection
  const categoryCards = document.querySelectorAll(".category-card");
  categoryCards.forEach((card) => {
    card.addEventListener("click", function () {
      const category = this.dataset.category;
      startQuiz(category);
    });
  });

  // Option buttons
  const optionBtns = document.querySelectorAll(".option-btn");
  optionBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      if (!hasAnswered) {
        selectOption(parseInt(this.dataset.option));
      }
    });
  });

  // Next question button
  const nextBtn = document.getElementById("next-question-btn");
  if (nextBtn) {
    nextBtn.addEventListener("click", nextQuestion);
  }

  // Result buttons
  const retakeBtn = document.getElementById("retake-quiz-btn");
  const newQuizBtn = document.getElementById("new-quiz-btn");

  if (retakeBtn) {
    retakeBtn.addEventListener("click", () => {
      if (currentQuiz) {
        startQuiz(currentQuiz.category);
      }
    });
  }

  if (newQuizBtn) {
    newQuizBtn.addEventListener("click", showQuizStart);
  }

  // Keyboard support
  document.addEventListener("keydown", handleQuizKeyPress);
}

function startQuiz(category) {
  if (!quizData[category]) {
    console.error("Invalid quiz category:", category);
    return;
  }

  currentQuiz = {
    category: category,
    questions: [...quizData[category]].sort(() => Math.random() - 0.5), // Shuffle questions
  };

  currentQuestionIndex = 0;
  score = 0;
  selectedAnswers = [];
  quizStartTime = new Date();

  showQuizGame();
  displayQuestion();

  // Analytics
  if (typeof Analytics !== "undefined") {
    Analytics.track("quiz_started", {
      category: category,
      questionsCount: currentQuiz.questions.length,
    });
  }
}

function showQuizStart() {
  hideAllSections();
  document.getElementById("quiz-start").classList.remove("hidden");
}

function showQuizGame() {
  hideAllSections();
  document.getElementById("quiz-game").classList.remove("hidden");
}

function showQuizResults() {
  hideAllSections();
  document.getElementById("quiz-results").classList.remove("hidden");
}

function hideAllSections() {
  const sections = document.querySelectorAll(".quiz-section");
  sections.forEach((section) => section.classList.add("hidden"));
}

function displayQuestion() {
  if (currentQuestionIndex >= currentQuiz.questions.length) {
    showResults();
    return;
  }

  const question = currentQuiz.questions[currentQuestionIndex];
  hasAnswered = false;

  // Update question text
  document.getElementById("question-text").textContent = question.question;

  // Update options
  const optionBtns = document.querySelectorAll(".option-btn");
  optionBtns.forEach((btn, index) => {
    if (index < question.options.length) {
      btn.style.display = "flex";
      btn.querySelector(".option-text").textContent = question.options[index];
      btn.className = "option-btn"; // Reset classes
      btn.disabled = false;
    } else {
      btn.style.display = "none";
    }
  });

  // Update progress
  document.getElementById("current-question").textContent =
    currentQuestionIndex + 1;
  document.getElementById("total-questions").textContent =
    currentQuiz.questions.length;

  const progress =
    ((currentQuestionIndex + 1) / currentQuiz.questions.length) * 100;
  document.getElementById("quiz-progress-fill").style.width = `${progress}%`;

  // Update score
  document.getElementById("current-score").textContent = score;

  // Hide feedback and next button
  document.getElementById("feedback").classList.add("hidden");
  document.getElementById("next-question-btn").classList.add("hidden");
}

function selectOption(optionIndex) {
  if (hasAnswered) return;

  const question = currentQuiz.questions[currentQuestionIndex];
  const isCorrect = optionIndex === question.correct;
  const optionBtns = document.querySelectorAll(".option-btn");

  hasAnswered = true;
  selectedAnswers[currentQuestionIndex] = optionIndex;

  // Disable all options
  optionBtns.forEach((btn) => (btn.disabled = true));

  // Style the selected option
  optionBtns[optionIndex].classList.add("selected");

  // Show correct/incorrect styling
  optionBtns.forEach((btn, index) => {
    if (index === question.correct) {
      btn.classList.add("correct");
    } else if (index === optionIndex && !isCorrect) {
      btn.classList.add("incorrect");
    }
  });

  // Update score
  if (isCorrect) {
    score++;
    document.getElementById("current-score").textContent = score;
  }

  // Show feedback
  showFeedback(isCorrect, question.explanation);

  // Show next button
  document.getElementById("next-question-btn").classList.remove("hidden");

  // Analytics
  if (typeof Analytics !== "undefined") {
    Analytics.track("quiz_question_answered", {
      category: currentQuiz.category,
      questionIndex: currentQuestionIndex,
      selectedOption: optionIndex,
      correctOption: question.correct,
      isCorrect: isCorrect,
    });
  }
}

function showFeedback(isCorrect, explanation) {
  const feedback = document.getElementById("feedback");
  const feedbackIcon = feedback.querySelector(".feedback-icon");
  const feedbackText = feedback.querySelector(".feedback-text");

  if (isCorrect) {
    feedbackIcon.textContent = "✓";
    feedbackIcon.style.color = "var(--success-color)";
    feedbackText.innerHTML = `<strong>Correct!</strong><p>${explanation}</p>`;
    feedback.style.backgroundColor = "rgba(39, 174, 96, 0.1)";
    feedback.style.borderLeft = "4px solid var(--success-color)";
  } else {
    feedbackIcon.textContent = "✗";
    feedbackIcon.style.color = "var(--error-color)";
    feedbackText.innerHTML = `<strong>Incorrect.</strong><p>${explanation}</p>`;
    feedback.style.backgroundColor = "rgba(231, 76, 60, 0.1)";
    feedback.style.borderLeft = "4px solid var(--error-color)";
  }

  feedback.classList.remove("hidden");
}

function nextQuestion() {
  currentQuestionIndex++;
  displayQuestion();
}

function showResults() {
  const quizEndTime = new Date();
  const timeTaken = Math.round((quizEndTime - quizStartTime) / 1000);
  const percentage = Math.round((score / currentQuiz.questions.length) * 100);
  const correct = score;
  const incorrect = currentQuiz.questions.length - score;

  // Update result display
  document.getElementById("final-score").textContent = score;
  document.getElementById("final-total").textContent =
    currentQuiz.questions.length;
  document.getElementById("score-percentage").textContent = `${percentage}%`;

  // Performance feedback
  const performanceIcon = document.getElementById("performance-icon");
  const performanceTitle = document.getElementById("performance-title");
  const performanceMessage = document.getElementById("performance-message");

  if (percentage >= 90) {
    performanceIcon.textContent = "🏆";
    performanceTitle.textContent = "Excellent!";
    performanceMessage.textContent =
      "Outstanding performance! You have mastered this topic.";
  } else if (percentage >= 70) {
    performanceIcon.textContent = "🎯";
    performanceTitle.textContent = "Great Job!";
    performanceMessage.textContent =
      "You're doing very well! Keep practicing to perfect your skills.";
  } else if (percentage >= 50) {
    performanceIcon.textContent = "👍";
    performanceTitle.textContent = "Good Effort!";
    performanceMessage.textContent =
      "You're making progress! Review the lessons and try again.";
  } else {
    performanceIcon.textContent = "📚";
    performanceTitle.textContent = "Keep Learning!";
    performanceMessage.textContent =
      "Don't give up! Review the lessons and practice more.";
  }

  // Update statistics
  document.getElementById("correct-answers").textContent = correct;
  document.getElementById("incorrect-answers").textContent = incorrect;
  document.getElementById("time-taken").textContent = `${timeTaken}s`;

  // Save progress
  saveQuizProgress(percentage, timeTaken);

  showQuizResults();

  // Analytics
  if (typeof Analytics !== "undefined") {
    Analytics.track("quiz_completed", {
      category: currentQuiz.category,
      score: score,
      totalQuestions: currentQuiz.questions.length,
      percentage: percentage,
      timeTaken: timeTaken,
    });
  }
}

function saveQuizProgress(percentage, timeTaken) {
  if (typeof Storage !== "undefined") {
    const quizHistory = Storage.get("quiz_history", []);

    const quizResult = {
      category: currentQuiz.category,
      score: score,
      totalQuestions: currentQuiz.questions.length,
      percentage: percentage,
      timeTaken: timeTaken,
      date: new Date().toISOString(),
      answers: selectedAnswers,
    };

    quizHistory.push(quizResult);

    // Keep only last 50 quiz results
    if (quizHistory.length > 50) {
      quizHistory.splice(0, quizHistory.length - 50);
    }

    Storage.set("quiz_history", quizHistory);

    // Update global stats
    const quizzesTaken = Storage.get("quizzesTaken", 0);
    const totalScore = Storage.get("totalScore", 0);

    Storage.set("quizzesTaken", quizzesTaken + 1);
    Storage.set("totalScore", totalScore + score);
  }
}

function handleQuizKeyPress(e) {
  // Only handle keys during quiz game
  if (document.getElementById("quiz-game").classList.contains("hidden")) return;

  // Number keys for selecting options
  const num = parseInt(e.key);
  if (num >= 1 && num <= 4 && !hasAnswered) {
    e.preventDefault();
    const optionBtns = document.querySelectorAll(".option-btn");
    if (optionBtns[num - 1] && optionBtns[num - 1].style.display !== "none") {
      selectOption(num - 1);
    }
  }

  // Enter or Space for next question
  if ((e.key === "Enter" || e.key === " ") && hasAnswered) {
    e.preventDefault();
    const nextBtn = document.getElementById("next-question-btn");
    if (!nextBtn.classList.contains("hidden")) {
      nextQuestion();
    }
  }
}

// Add quiz statistics display
function displayQuizHistory() {
  if (typeof Storage === "undefined") return;

  const history = Storage.get("quiz_history", []);
  if (history.length === 0) return;

  const stats = {
    totalQuizzes: history.length,
    averageScore: Math.round(
      history.reduce((sum, quiz) => sum + quiz.percentage, 0) / history.length
    ),
    bestScore: Math.max(...history.map((quiz) => quiz.percentage)),
    favoriteCategory: getMostFrequentCategory(history),
    totalTime: history.reduce((sum, quiz) => sum + quiz.timeTaken, 0),
  };

  console.log("Quiz Statistics:", stats);
}

function getMostFrequentCategory(history) {
  const categoryCount = {};
  history.forEach((quiz) => {
    categoryCount[quiz.category] = (categoryCount[quiz.category] || 0) + 1;
  });

  return Object.keys(categoryCount).reduce((a, b) =>
    categoryCount[a] > categoryCount[b] ? a : b
  );
}

// Load quiz history on page load
document.addEventListener("DOMContentLoaded", function () {
  displayQuizHistory();
});

// Export for testing
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    initializeQuiz,
    startQuiz,
    selectOption,
    nextQuestion,
    quizData,
  };
}
