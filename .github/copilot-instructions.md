<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Learn Kannada Website - Copilot Instructions

This is an interactive Kannada language learning website built with HTML, CSS, and JavaScript.

## Project Context

- **Purpose**: Educational website to help users learn Kannada language from English
- **Target Audience**: English speakers interested in learning Kannada
- **Technology**: Vanilla web technologies (HTML5, CSS3, JavaScript ES6+)
- **Design**: Mobile-first responsive design with modern UI/UX

## Code Style and Standards

### HTML

- Use semantic HTML5 elements
- Maintain proper accessibility attributes (ARIA labels, alt text, etc.)
- Use meaningful class names that reflect content purpose
- Keep consistent indentation (2 spaces)

### CSS

- Use CSS Custom Properties (CSS Variables) defined in `:root`
- Follow mobile-first responsive design approach
- Use logical property grouping and consistent naming conventions
- Utilize modern CSS features (Flexbox, Grid, transitions)
- Maintain consistent spacing using the established design system

### JavaScript

- Use ES6+ modern JavaScript features
- Follow functional programming principles where appropriate
- Implement proper error handling and fallbacks
- Use localStorage for data persistence
- Include accessibility features (keyboard navigation, screen reader support)
- Add analytics tracking placeholders for future implementation

## Key Design Patterns

1. **Modular JavaScript**: Each page has its own JS file with specific functionality
2. **CSS Variables**: Centralized theming system for easy customization
3. **Progressive Enhancement**: Core functionality works without JavaScript
4. **Responsive Design**: Mobile-first with breakpoints for larger screens
5. **Data Persistence**: Use localStorage for saving user progress

## Content Guidelines

### Kannada Language Content

- Always provide English, Kannada script, and Roman transliteration
- Use authentic Kannada words and phrases
- Include cultural context where appropriate
- Maintain consistency in transliteration style

### Educational Features

- Provide immediate feedback for user interactions
- Include progress tracking and statistics
- Implement spaced repetition concepts for effective learning
- Add explanations for quiz answers

## Performance Considerations

- Minimize external dependencies
- Use efficient DOM manipulation
- Implement lazy loading where beneficial
- Optimize images and assets
- Use CSS animations over JavaScript when possible

## Accessibility Requirements

- Maintain proper heading hierarchy
- Provide keyboard navigation for all interactive elements
- Use sufficient color contrast ratios
- Include focus indicators
- Add ARIA labels for complex UI components
- Support screen readers with appropriate markup

## Browser Support

Target modern browsers with ES6+ support:

- Chrome 60+, Firefox 55+, Safari 12+, Edge 79+
- Mobile browsers on iOS and Android

## Future Development Considerations

When suggesting enhancements, consider:

- Audio integration for pronunciation
- Advanced learning algorithms
- Offline functionality
- Progress synchronization
- Community features
- Gamification elements

## File Organization

- HTML files in root directory
- CSS in `styles/` directory
- JavaScript in `scripts/` directory
- Keep related functionality grouped together
- Use clear, descriptive file names

When making suggestions or modifications, prioritize:

1. Educational effectiveness
2. User experience and accessibility
3. Code maintainability
4. Performance optimization
5. Cultural authenticity for Kannada content
