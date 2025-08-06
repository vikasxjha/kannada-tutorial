// Lessons page functionality

document.addEventListener("DOMContentLoaded", function () {
  initializeLessons();
});

function initializeLessons() {
  // Category Toggle Functionality
  const categoryTitles = document.querySelectorAll(".category-title");

  categoryTitles.forEach((title) => {
    title.addEventListener("click", function () {
      const category = this.closest(".lesson-category");
      const content = category.querySelector(".lesson-content");
      const toggleIcon = this.querySelector(".toggle-icon");

      // Toggle the category
      category.classList.toggle("collapsed");

      if (category.classList.contains("collapsed")) {
        content.style.display = "none";
        toggleIcon.style.transform = "rotate(-90deg)";
      } else {
        content.style.display = "block";
        toggleIcon.style.transform = "rotate(0deg)";
      }

      // Analytics
      if (typeof Analytics !== "undefined") {
        Analytics.track("lesson_category_toggled", {
          category: category.dataset.category,
          action: category.classList.contains("collapsed")
            ? "collapsed"
            : "expanded",
        });
      }
    });
  });

  // Track lesson card interactions
  const lessonCards = document.querySelectorAll(".lesson-card");
  lessonCards.forEach((card) => {
    card.addEventListener("click", function () {
      const english = this.querySelector(".lesson-english").textContent;
      const kannada = this.querySelector(".lesson-kannada").textContent;

      // Add visual feedback
      this.style.transform = "scale(0.98)";
      setTimeout(() => {
        this.style.transform = "scale(1)";
      }, 150);

      // Track interaction
      if (typeof Progress !== "undefined") {
        Progress.incrementLessonsCompleted();
      }

      if (typeof Analytics !== "undefined") {
        Analytics.track("lesson_card_clicked", {
          english: english,
          kannada: kannada,
        });
      }
    });
  });

  // Initialize all categories as expanded by default
  const allCategories = document.querySelectorAll(".lesson-category");
  allCategories.forEach((category) => {
    const content = category.querySelector(".lesson-content");
    content.style.display = "block";
  });

  // Search functionality (placeholder)
  addSearchFunctionality();

  // Add keyboard navigation
  addKeyboardNavigation();
}

function addSearchFunctionality() {
  // Create search input
  const searchContainer = document.createElement("div");
  searchContainer.className = "search-container";
  searchContainer.innerHTML = `
        <div class="search-box">
            <input type="text" id="lesson-search" placeholder="Search lessons..." />
            <button id="clear-search">✕</button>
        </div>
    `;

  // Add CSS for search
  const searchStyles = document.createElement("style");
  searchStyles.textContent = `
        .search-container {
            margin-bottom: 2rem;
            max-width: 500px;
            margin-left: auto;
            margin-right: auto;
        }
        .search-box {
            position: relative;
            display: flex;
            align-items: center;
        }
        #lesson-search {
            width: 100%;
            padding: 12px 40px 12px 16px;
            border: 2px solid var(--border-color);
            border-radius: var(--border-radius);
            font-size: 1rem;
            transition: var(--transition);
        }
        #lesson-search:focus {
            outline: none;
            border-color: var(--primary-color);
            box-shadow: 0 0 0 3px rgba(255, 107, 53, 0.1);
        }
        #clear-search {
            position: absolute;
            right: 10px;
            background: none;
            border: none;
            font-size: 1.2rem;
            cursor: pointer;
            color: #999;
            padding: 5px;
            border-radius: 50%;
        }
        #clear-search:hover {
            background-color: #f0f0f0;
            color: var(--primary-color);
        }
        .lesson-card.hidden {
            display: none;
        }
        .lesson-category.no-results {
            opacity: 0.5;
        }
    `;
  document.head.appendChild(searchStyles);

  // Insert search before lessons container
  const lessonsContainer = document.querySelector(".lessons-container");
  lessonsContainer.parentNode.insertBefore(searchContainer, lessonsContainer);

  // Search functionality
  const searchInput = document.getElementById("lesson-search");
  const clearButton = document.getElementById("clear-search");

  searchInput.addEventListener("input", function () {
    const searchTerm = this.value.toLowerCase().trim();
    filterLessons(searchTerm);

    clearButton.style.display = searchTerm ? "block" : "none";
  });

  clearButton.addEventListener("click", function () {
    searchInput.value = "";
    filterLessons("");
    this.style.display = "none";
    searchInput.focus();
  });
}

function filterLessons(searchTerm) {
  const lessonCards = document.querySelectorAll(".lesson-card");
  const categories = document.querySelectorAll(".lesson-category");

  if (!searchTerm) {
    // Show all cards and categories
    lessonCards.forEach((card) => card.classList.remove("hidden"));
    categories.forEach((cat) => cat.classList.remove("no-results"));
    return;
  }

  categories.forEach((category) => {
    let hasVisibleCards = false;
    const cards = category.querySelectorAll(".lesson-card");

    cards.forEach((card) => {
      const english = card
        .querySelector(".lesson-english")
        .textContent.toLowerCase();
      const kannada = card
        .querySelector(".lesson-kannada")
        .textContent.toLowerCase();
      const transliteration = card
        .querySelector(".lesson-transliteration")
        .textContent.toLowerCase();

      const matches =
        english.includes(searchTerm) ||
        kannada.includes(searchTerm) ||
        transliteration.includes(searchTerm);

      if (matches) {
        card.classList.remove("hidden");
        hasVisibleCards = true;
      } else {
        card.classList.add("hidden");
      }
    });

    // Show/hide category based on whether it has visible cards
    if (hasVisibleCards) {
      category.classList.remove("no-results");
      // Expand category if it has search results
      const content = category.querySelector(".lesson-content");
      const toggleIcon = category.querySelector(".toggle-icon");
      category.classList.remove("collapsed");
      content.style.display = "block";
      toggleIcon.style.transform = "rotate(0deg)";
    } else {
      category.classList.add("no-results");
    }
  });

  // Analytics
  if (typeof Analytics !== "undefined") {
    Analytics.track("lesson_search", {
      searchTerm: searchTerm,
      resultsCount: document.querySelectorAll(".lesson-card:not(.hidden)")
        .length,
    });
  }
}

function addKeyboardNavigation() {
  document.addEventListener("keydown", function (e) {
    // Ctrl/Cmd + F to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === "f") {
      e.preventDefault();
      const searchInput = document.getElementById("lesson-search");
      if (searchInput) {
        searchInput.focus();
        searchInput.select();
      }
    }

    // Escape to clear search
    if (e.key === "Escape") {
      const searchInput = document.getElementById("lesson-search");
      if (searchInput && document.activeElement === searchInput) {
        searchInput.value = "";
        filterLessons("");
        searchInput.blur();
      }
    }
  });
}

// Export functions for testing
if (typeof module !== "undefined" && module.exports) {
  module.exports = { initializeLessons, filterLessons };
}
