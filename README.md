# Learn Kannada - Interactive Language Learning Website

A responsive and interactive website designed to help users learn the Kannada language from English. The website provides structured lessons, interactive flashcards, quizzes, and comprehensive learning resources.

## Features

### 🏠 Home Page

- Welcome message and introduction to Kannada
- Importance and benefits of learning Kannada
- Quick start guide with navigation to different sections
- Mobile-responsive design

### 📚 Lessons Page

- Structured lessons categorized by topics:
  - **Alphabets**: Basic Kannada letters with pronunciation
  - **Numbers**: Numbers 1-10 in Kannada script and transliteration
  - **Greetings**: Common greetings and polite expressions
  - **Common Phrases**: Everyday phrases for practical use
- Each lesson includes:
  - English word/phrase
  - Kannada script
  - Roman transliteration
  - Audio pronunciation placeholder
- Collapsible categories for easy navigation
- Search functionality to find specific words/phrases

### 🃏 Flashcards Page

- Interactive flip-style flashcards for vocabulary practice
- Features:
  - English on front, Kannada and pronunciation on back
  - Navigation between cards with progress tracking
  - Shuffle functionality for randomized practice
  - Difficulty rating system (Easy/Medium/Hard)
  - Statistics tracking (cards studied, accuracy, streak)
  - Keyboard shortcuts for efficient navigation
  - Progress persistence using localStorage

### 🧠 Quiz Page

- Multiple choice questions based on lesson content
- Four categories matching lesson topics
- Features:
  - Instant feedback with explanations
  - Score tracking and performance analysis
  - Progress bars and visual indicators
  - Detailed results with improvement suggestions
  - Quiz history and statistics
  - Keyboard navigation support

### ℹ️ About Page

- Information about Kannada language and culture
- Website features and learning methodology
- Additional resources and external links
- Technology stack information
- Future enhancement roadmap

## Technology Stack

- **HTML5**: Semantic structure and accessibility
- **CSS3**: Responsive design with Flexbox/Grid, CSS Variables, and smooth animations
- **Vanilla JavaScript**: Interactive functionality without external dependencies
- **LocalStorage**: Client-side progress tracking and data persistence
- **Google Fonts**: Custom typography (Poppins font family)

## Responsive Design

- Mobile-first approach with breakpoints for tablets and desktops
- Hamburger menu for mobile navigation
- Flexible grid layouts that adapt to screen size
- Touch-friendly interface elements
- Optimized content hierarchy for different screen sizes

## Installation and Setup

1. Clone or download the project files
2. Open `index.html` in a web browser
3. No additional setup required - runs entirely in the browser

## File Structure

```
learn-kannada/
├── index.html              # Home page
├── lessons.html            # Lessons page
├── flashcards.html         # Flashcards page
├── quiz.html              # Quiz page
├── about.html             # About page
├── styles/
│   └── main.css           # Main stylesheet with responsive design
├── scripts/
│   ├── main.js            # Common functionality and utilities
│   ├── lessons.js         # Lessons page functionality
│   ├── flashcards.js      # Flashcards functionality
│   └── quiz.js            # Quiz functionality
└── README.md              # This file
```

## Features in Detail

### Keyboard Shortcuts

**Flashcards Page:**

- `Space` or `Enter`: Flip card
- `←` `→`: Navigate between cards
- `1` `2` `3`: Rate difficulty (Easy/Medium/Hard)
- `S`: Shuffle cards
- `P`: Play audio (placeholder)

**Quiz Page:**

- `1` `2` `3` `4`: Select answer options
- `Enter` or `Space`: Next question (after answering)

**Lessons Page:**

- `Ctrl/Cmd + F`: Focus search box
- `Escape`: Clear search

### Data Persistence

The website uses localStorage to save:

- Flashcard progress and statistics
- Quiz history and scores
- User learning streaks
- Individual lesson completion status

### Content Structure

**Sample Kannada Content Included:**

- Basic vowels (ಅ, ಇ, ಉ, etc.)
- Common consonants (ಕ, ಮ, etc.)
- Numbers 1-5 (ಒಂದು, ಎರಡು, ಮೂರು, ನಾಲ್ಕು, ಐದು)
- Greetings (ನಮಸ್ಕಾರ, ಶುಭೋದಯ, ಧನ್ಯವಾದ)
- Useful phrases (ನನ್ನ ಹೆಸರು, ಕ್ಷಮಿಸಿ, etc.)

## Browser Compatibility

- Modern browsers supporting ES6+ features
- Chrome 60+, Firefox 55+, Safari 12+, Edge 79+
- Mobile browsers on iOS and Android

## Future Enhancements

- [ ] Audio pronunciation with native speaker recordings
- [ ] Advanced grammar lessons and sentence construction
- [ ] Personalized learning paths based on progress
- [ ] Spaced repetition algorithm for flashcards
- [ ] Community features and user-generated content
- [ ] Offline functionality with Service Workers
- [ ] Progress export/import functionality
- [ ] Additional Kannada language content (intermediate/advanced)
- [ ] Integration with external Kannada language APIs

## Customization

### Adding New Content

1. **Lessons**: Add new lesson items to the appropriate category in `lessons.html`
2. **Flashcards**: Extend the `flashcardsData` array in `scripts/flashcards.js`
3. **Quiz**: Add questions to the `quizData` object in `scripts/quiz.js`

### Styling

- Modify CSS variables in `:root` of `styles/main.css` for theme customization
- Update color scheme, fonts, and spacing by changing the CSS custom properties

### Analytics

The code includes placeholder analytics tracking that can be connected to services like Google Analytics by implementing the `Analytics.track()` function in `scripts/main.js`.

## Contributing

This project is designed to be educational and community-driven. Contributions are welcome for:

- Additional Kannada language content
- UI/UX improvements
- Accessibility enhancements
- Mobile experience optimization
- Bug fixes and performance improvements

## License

This project is open source and available under the MIT License.

## Acknowledgments

- Kannada language and cultural community
- Contributors to Kannada digital resources
- Open source web development community

---

**Note**: This is an educational project designed for Kannada language learning. Audio features are currently placeholder implementations and would require actual audio files or text-to-speech integration for full functionality.
