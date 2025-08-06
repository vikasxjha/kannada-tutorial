// Main JavaScript file for common functionality across all pages

// Mobile Navigation Toggle
document.addEventListener("DOMContentLoaded", function () {
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", function () {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
      });
    });
  }

  // Audio Placeholder Function
  const audioButtons = document.querySelectorAll(".audio-btn");
  audioButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.stopPropagation();
      const text = this.getAttribute("data-text");

      // Placeholder for audio functionality
      console.log(`Playing audio for: ${text}`);

      // Visual feedback
      this.style.transform = "scale(0.95)";
      this.style.backgroundColor = "#a8c966";

      setTimeout(() => {
        this.style.transform = "scale(1)";
        this.style.backgroundColor = "";
      }, 200);

      // Show tooltip
      showTooltip(this, `Audio for "${text}" would play here`);
    });
  });

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
});

// Utility Functions
function showTooltip(element, message) {
  const tooltip = document.createElement("div");
  tooltip.className = "tooltip";
  tooltip.textContent = message;
  tooltip.style.cssText = `
        position: absolute;
        background: #2c3e50;
        color: white;
        padding: 8px 12px;
        border-radius: 6px;
        font-size: 0.8rem;
        z-index: 1000;
        white-space: nowrap;
        pointer-events: none;
        opacity: 0;
        transform: translateY(-100%);
        transition: all 0.3s ease;
    `;

  document.body.appendChild(tooltip);

  const rect = element.getBoundingClientRect();
  tooltip.style.left =
    rect.left + rect.width / 2 - tooltip.offsetWidth / 2 + "px";
  tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + "px";

  // Animate in
  setTimeout(() => {
    tooltip.style.opacity = "1";
    tooltip.style.transform = "translateY(-100%)";
  }, 10);

  // Remove after delay
  setTimeout(() => {
    tooltip.style.opacity = "0";
    setTimeout(() => {
      if (tooltip.parentNode) {
        tooltip.parentNode.removeChild(tooltip);
      }
    }, 300);
  }, 2000);
}

// Local Storage Helper Functions
const Storage = {
  set: function (key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn("LocalStorage not available:", e);
    }
  },

  get: function (key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
      console.warn("LocalStorage not available:", e);
      return defaultValue;
    }
  },

  remove: function (key) {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      console.warn("LocalStorage not available:", e);
    }
  },
};

// Progress Tracking
const Progress = {
  updateStreak: function () {
    const today = new Date().toDateString();
    const lastVisit = Storage.get("lastVisit");
    const streak = Storage.get("streak", 0);

    if (lastVisit !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);

      if (lastVisit === yesterday.toDateString()) {
        Storage.set("streak", streak + 1);
      } else {
        Storage.set("streak", 1);
      }

      Storage.set("lastVisit", today);
    }

    return Storage.get("streak", 0);
  },

  incrementLessonsCompleted: function () {
    const completed = Storage.get("lessonsCompleted", 0);
    Storage.set("lessonsCompleted", completed + 1);
    return completed + 1;
  },

  getStats: function () {
    return {
      streak: Storage.get("streak", 0),
      lessonsCompleted: Storage.get("lessonsCompleted", 0),
      quizzesTaken: Storage.get("quizzesTaken", 0),
      flashcardsStudied: Storage.get("flashcardsStudied", 0),
      totalScore: Storage.get("totalScore", 0),
    };
  },
};

// Initialize progress tracking
document.addEventListener("DOMContentLoaded", function () {
  Progress.updateStreak();
});

// Analytics (placeholder)
const Analytics = {
  track: function (event, data = {}) {
    console.log("Analytics Event:", event, data);
    // In a real app, you would send this to your analytics service
  },
};

// Export for use in other scripts
if (typeof module !== "undefined" && module.exports) {
  module.exports = { Storage, Progress, Analytics, showTooltip };
}
