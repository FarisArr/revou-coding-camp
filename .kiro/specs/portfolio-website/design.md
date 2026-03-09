# Design Document: Portfolio Website

## Overview

The portfolio website is a static, single-page application built with vanilla HTML, CSS, and JavaScript. It presents professional information, projects, skills, and contact details in a clean, simple design optimized for performance and accessibility.

The architecture follows a component-based approach where each section (Hero, About, Skills, Projects, Contact) is self-contained with its own styling and behavior. The system uses progressive enhancement principles, ensuring core content is accessible even without JavaScript, while JavaScript enhances the experience with smooth scrolling, form validation, and interactive navigation.

Key design principles:
- **Simplicity**: Minimal dependencies, vanilla JavaScript only
- **Performance**: Optimized assets, lazy loading where appropriate
- **Accessibility**: Semantic HTML, keyboard navigation, ARIA labels
- **Responsiveness**: Mobile-first approach with breakpoints at 768px and 1200px
- **Maintainability**: Modular CSS and JavaScript structure

## Architecture

### System Structure

The portfolio website follows a layered architecture:

```
┌─────────────────────────────────────────┐
│         Presentation Layer              │
│  (HTML Structure + CSS Styling)         │
└─────────────────────────────────────────┘
                  │
┌─────────────────────────────────────────┐
│         Interaction Layer               │
│  (JavaScript Event Handlers)            │
└─────────────────────────────────────────┘
                  │
┌─────────────────────────────────────────┐
│         Utility Layer                   │
│  (Helper Functions, Validators)         │
└─────────────────────────────────────────┘
```

### File Structure

```
portfolio-website/
├── index.html              # Main HTML structure
├── css/
│   ├── reset.css          # CSS reset/normalize
│   ├── variables.css      # CSS custom properties
│   ├── layout.css         # Grid and layout styles
│   ├── components.css     # Reusable component styles
│   └── responsive.css     # Media queries
├── js/
│   ├── navigation.js      # Navigation and smooth scroll
│   ├── form-validation.js # Contact form validation
│   └── utils.js           # Utility functions
└── assets/
    └── images/            # Optimized images
```

### Technology Stack

- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Custom properties, Flexbox, Grid, media queries
- **JavaScript (ES6+)**: Vanilla JS with modern features (no frameworks)
- **Image Formats**: WebP with JPG/PNG fallbacks

## Components and Interfaces

### 1. Navigation Component

**Purpose**: Provides site-wide navigation with smooth scrolling and active state tracking.

**HTML Structure**:
```html
<nav class="navigation" role="navigation" aria-label="Main navigation">
  <div class="nav-container">
    <button class="nav-toggle" aria-label="Toggle navigation menu">
      <span class="hamburger"></span>
    </button>
    <ul class="nav-menu">
      <li><a href="#home" class="nav-link">Home</a></li>
      <li><a href="#about" class="nav-link">About</a></li>
      <li><a href="#skills" class="nav-link">Skills</a></li>
      <li><a href="#projects" class="nav-link">Projects</a></li>
      <li><a href="#contact" class="nav-link">Contact</a></li>
    </ul>
  </div>
</nav>
```

**JavaScript Interface**:
```javascript
// navigation.js
const Navigation = {
  init() { /* Initialize navigation */ },
  handleSmoothScroll(targetId) { /* Scroll to section */ },
  updateActiveLink() { /* Highlight current section */ },
  toggleMobileMenu() { /* Toggle hamburger menu */ }
};
```

**Key Behaviors**:
- Smooth scroll to sections on link click
- Active link highlighting based on scroll position
- Mobile hamburger menu toggle
- Keyboard accessible (Tab, Enter, Escape)

### 2. Hero Section Component

**Purpose**: First impression section with name, title, and call-to-action.

**HTML Structure**:
```html
<section id="home" class="hero-section">
  <div class="hero-content">
    <img src="assets/images/profile.webp" alt="[Name] profile photo" class="hero-image">
    <h1 class="hero-name">[Portfolio Owner Name]</h1>
    <p class="hero-title">[Professional Title]</p>
    <p class="hero-intro">[Brief introduction, max 2 sentences]</p>
    <a href="#contact" class="cta-button">Get In Touch</a>
  </div>
</section>
```

**Styling Considerations**:
- Centered layout with flexbox
- Large, readable typography
- Prominent CTA button with hover effects
- Optional profile image with circular crop

### 3. About Section Component

**Purpose**: Detailed information about the portfolio owner.

**HTML Structure**:
```html
<section id="about" class="about-section">
  <div class="section-container">
    <h2 class="section-heading">About Me</h2>
    <div class="about-content">
      <div class="about-text">
        <p>[Paragraph 1]</p>
        <p>[Paragraph 2]</p>
        <p>[Paragraph 3]</p>
      </div>
    </div>
  </div>
</section>
```

**Styling Considerations**:
- Readable line length (max 65-75 characters)
- Appropriate line height (1.6-1.8)
- Optional two-column layout on desktop

### 4. Skills Section Component

**Purpose**: Display technical and non-technical skills organized by category.

**HTML Structure**:
```html
<section id="skills" class="skills-section">
  <div class="section-container">
    <h2 class="section-heading">Skills</h2>
    <div class="skills-grid">
      <div class="skill-category">
        <h3 class="category-name">Frontend</h3>
        <ul class="skill-list">
          <li class="skill-item">
            <span class="skill-icon" aria-hidden="true">⚡</span>
            <span class="skill-name">HTML/CSS</span>
          </li>
          <!-- More skills -->
        </ul>
      </div>
      <!-- More categories -->
    </div>
  </div>
</section>
```

**Styling Considerations**:
- Grid layout for categories (responsive)
- Visual indicators (icons or badges) for each skill
- Consistent spacing and alignment

### 5. Projects Section Component

**Purpose**: Showcase portfolio projects with descriptions and links.

**HTML Structure**:
```html
<section id="projects" class="projects-section">
  <div class="section-container">
    <h2 class="section-heading">Projects</h2>
    <div class="projects-grid">
      <article class="project-card">
        <img src="assets/images/project1.webp" alt="Project 1 screenshot" class="project-image">
        <div class="project-content">
          <h3 class="project-title">[Project Title]</h3>
          <p class="project-description">[Description, max 3 sentences]</p>
          <ul class="project-tech">
            <li class="tech-tag">HTML</li>
            <li class="tech-tag">CSS</li>
            <li class="tech-tag">JavaScript</li>
          </ul>
          <div class="project-links">
            <a href="[demo-url]" class="project-link" target="_blank" rel="noopener">Live Demo</a>
            <a href="[repo-url]" class="project-link" target="_blank" rel="noopener">Source Code</a>
          </div>
        </div>
      </article>
      <!-- More project cards -->
    </div>
  </div>
</section>
```

**Styling Considerations**:
- Responsive grid: 1 column (mobile), 2 columns (tablet), 3 columns (desktop)
- Card design with hover effects
- Consistent image aspect ratios
- Technology tags with distinct styling

### 6. Contact Section Component

**Purpose**: Provide contact information and form for visitor messages.

**HTML Structure**:
```html
<section id="contact" class="contact-section">
  <div class="section-container">
    <h2 class="section-heading">Contact</h2>
    <div class="contact-content">
      <div class="contact-info">
        <div class="contact-method">
          <span class="contact-icon" aria-hidden="true">📧</span>
          <a href="mailto:[email]">[email]</a>
        </div>
        <div class="contact-method">
          <span class="contact-icon" aria-hidden="true">📱</span>
          <a href="tel:[phone]">[phone]</a>
        </div>
      </div>
      <form class="contact-form" novalidate>
        <div class="form-group">
          <label for="name">Name</label>
          <input type="text" id="name" name="name" required aria-required="true">
          <span class="error-message" role="alert"></span>
        </div>
        <div class="form-group">
          <label for="email">Email</label>
          <input type="email" id="email" name="email" required aria-required="true">
          <span class="error-message" role="alert"></span>
        </div>
        <div class="form-group">
          <label for="message">Message</label>
          <textarea id="message" name="message" rows="5" required aria-required="true"></textarea>
          <span class="error-message" role="alert"></span>
        </div>
        <button type="submit" class="submit-button">Send Message</button>
      </form>
    </div>
  </div>
</section>
```

**JavaScript Interface**:
```javascript
// form-validation.js
const FormValidator = {
  validateField(field) { /* Validate single field */ },
  validateEmail(email) { /* Email format validation */ },
  showError(field, message) { /* Display error message */ },
  clearError(field) { /* Remove error message */ },
  handleSubmit(event) { /* Form submission handler */ }
};
```

**Validation Rules**:
- Name: Required, non-empty
- Email: Required, valid email format (regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`)
- Message: Required, non-empty

## Data Models

### Project Data Structure

```javascript
const project = {
  id: String,              // Unique identifier
  title: String,           // Project name
  description: String,     // Max 3 sentences
  technologies: [String],  // Array of tech tags
  imageUrl: String,        // Path to project image (optional)
  demoUrl: String,         // Live demo URL (optional)
  sourceUrl: String        // Source code URL (optional)
};
```

### Skill Category Data Structure

```javascript
const skillCategory = {
  name: String,           // Category name (e.g., "Frontend")
  skills: [               // Array of skills
    {
      name: String,       // Skill name
      icon: String        // Icon character or class (optional)
    }
  ]
};
```

### Contact Form Data Structure

```javascript
const formData = {
  name: String,           // Sender's name
  email: String,          // Sender's email
  message: String         // Message content
};
```

### Validation Error Structure

```javascript
const validationError = {
  field: String,          // Field name
  message: String,        // Error message
  isValid: Boolean        // Validation state
};
```


## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property Reflection

After analyzing all acceptance criteria, I identified the following redundancies and consolidations:

- **Navigation scrolling (2.2)** and **smooth scroll animation (2.3)** can be tested together as smooth scroll is part of the scroll behavior
- **Project card content properties (6.3, 6.4, 6.5)** can be consolidated into a single comprehensive property about required card content
- **Conditional rendering properties (6.6, 6.7, 6.8)** for project cards can be consolidated into one property about optional content rendering
- **Form validation properties (7.8, 7.9)** overlap - empty field validation is part of overall required field validation
- **Responsive breakpoint tests (8.1, 8.2, 8.3)** are examples of the same responsive behavior pattern
- **Accessibility properties for interactive elements (11.2, 11.3)** can be combined into keyboard accessibility with focus indicators

The following properties provide unique validation value and will be included:

### Property 1: Navigation Link Scrolling

*For any* navigation link with a valid section target, clicking the link should scroll the viewport to display that section.

**Validates: Requirements 2.2**

### Property 2: Active Navigation Highlighting

*For any* section that is currently in the viewport, the corresponding navigation link should have an active state class applied.

**Validates: Requirements 2.4**

### Property 3: Mobile Menu Toggle

*For any* hamburger menu, clicking it should toggle the menu state, and clicking again should return to the original state (open -> closed -> open).

**Validates: Requirements 2.6**

### Property 4: Skill Category Minimum Content

*For any* skill category element, it should contain at least 3 skill items.

**Validates: Requirements 5.3**

### Property 5: Skill Visual Indicators

*For any* skill item element, it should contain a visual indicator (icon or badge element).

**Validates: Requirements 5.4**

### Property 6: Project Card Required Content

*For any* project card element, it should contain a title, description, and technology list.

**Validates: Requirements 6.3, 6.4, 6.5**

### Property 7: Project Card Description Length

*For any* project card description, it should contain at most 3 sentences.

**Validates: Requirements 6.4**

### Property 8: Project Card Conditional Rendering

*For any* project data object, if it has an imageUrl, demoUrl, or sourceUrl property, the rendered card should display the corresponding element (image, demo link, or source link).

**Validates: Requirements 6.6, 6.7, 6.8**

### Property 9: Form Required Field Validation

*For any* required form field that is empty when the form is submitted, the form should display an error message for that field and prevent submission.

**Validates: Requirements 7.8, 7.9**

### Property 10: Email Format Validation

*For any* string that does not match valid email format (pattern: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`), when entered in the email field and the form is submitted, the form should display an email format error message.

**Validates: Requirements 7.10**

### Property 11: Mobile Touch Target Size

*For any* interactive element (button, link, input) when the viewport width is less than 768 pixels, the element should have a minimum computed size of 44x44 pixels.

**Validates: Requirements 8.8**

### Property 12: Section Spacing Consistency

*For any* section element, the vertical spacing (margin or padding) between it and adjacent sections should be between 60px and 120px.

**Validates: Requirements 9.3**

### Property 13: Text Contrast Ratio

*For any* text element, the contrast ratio between the text color and its background color should be at least 4.5:1.

**Validates: Requirements 9.5**

### Property 14: Interactive Element Hover Feedback

*For any* interactive element (button, link, form input), hovering over it should trigger a visual change (color, scale, underline, or other CSS property change).

**Validates: Requirements 9.6**

### Property 15: Animation Duration Constraint

*For any* CSS transition or animation applied to elements, the duration should be at most 0.3 seconds.

**Validates: Requirements 9.7**

### Property 16: Image File Size Optimization

*For any* image file in the assets directory, the file size should be at most 500KB.

**Validates: Requirements 10.2**

### Property 17: Image Format with Fallback

*For any* image displayed on the website, it should use WebP format with a fallback to JPG or PNG (using picture element or appropriate markup).

**Validates: Requirements 10.5**

### Property 18: Image Alternative Text

*For any* img element in the HTML, it should have a non-empty alt attribute.

**Validates: Requirements 11.1**

### Property 19: Keyboard Accessibility with Focus Indicators

*For any* interactive element, it should be keyboard focusable (via Tab key) and display a visible focus indicator when focused.

**Validates: Requirements 11.2, 11.3**

### Property 20: Form Label Association

*For any* form input element, it should have an associated label element (via for/id attributes or wrapping).

**Validates: Requirements 11.6**

## Error Handling

### Form Validation Errors

**Error Types**:
1. **Empty Required Field**: "This field is required"
2. **Invalid Email Format**: "Please enter a valid email address"
3. **Message Too Short**: "Message must be at least 10 characters" (optional enhancement)

**Error Display Strategy**:
- Inline error messages below each field
- Red border on invalid fields
- Error messages have `role="alert"` for screen readers
- Errors clear when user starts typing (real-time validation)

**Error Handling Flow**:
```javascript
function validateForm(formData) {
  const errors = [];
  
  if (!formData.name.trim()) {
    errors.push({ field: 'name', message: 'This field is required' });
  }
  
  if (!formData.email.trim()) {
    errors.push({ field: 'email', message: 'This field is required' });
  } else if (!isValidEmail(formData.email)) {
    errors.push({ field: 'email', message: 'Please enter a valid email address' });
  }
  
  if (!formData.message.trim()) {
    errors.push({ field: 'message', message: 'This field is required' });
  }
  
  return errors;
}
```

### Navigation Errors

**Broken Anchor Links**:
- If a navigation link targets a non-existent section, scroll to top gracefully
- Log warning to console for debugging

**Scroll Position Edge Cases**:
- Handle scroll position at page boundaries (top/bottom)
- Ensure active link highlighting works at page extremes

### Image Loading Errors

**Missing Images**:
- Use CSS background color as placeholder
- Provide meaningful alt text for screen readers
- Optional: Display fallback icon or text

**Format Support**:
- Detect WebP support via feature detection
- Automatically serve JPG/PNG fallback for unsupported browsers

### Responsive Layout Edge Cases

**Very Small Screens** (< 320px):
- Ensure content doesn't break
- Allow horizontal scroll if necessary
- Maintain minimum font size

**Very Large Screens** (> 1920px):
- Max-width container to prevent excessive line length
- Center content with appropriate margins

### Browser Compatibility Fallbacks

**CSS Grid Support**:
- Provide flexbox fallback for older browsers
- Use `@supports` queries for progressive enhancement

**Smooth Scroll**:
- Feature detect `scroll-behavior: smooth`
- Provide JavaScript polyfill if not supported

**CSS Custom Properties**:
- Provide fallback values for browsers without CSS variable support

## Testing Strategy

### Dual Testing Approach

This project requires both unit tests and property-based tests for comprehensive coverage:

- **Unit tests**: Verify specific examples, edge cases, and error conditions
- **Property-based tests**: Verify universal properties across all inputs

Both approaches are complementary and necessary. Unit tests catch concrete bugs and validate specific scenarios, while property tests verify general correctness across a wide range of inputs.

### Unit Testing

**Focus Areas**:
- Specific DOM structure examples (section order, required elements)
- Edge cases (empty form submission, invalid email formats)
- Integration points (navigation click handlers, form submission)
- Responsive breakpoint behavior at specific widths
- Accessibility features (skip link, semantic HTML, heading hierarchy)

**Testing Framework**: Jest with jsdom for DOM manipulation testing

**Example Unit Tests**:
```javascript
describe('Portfolio Website Structure', () => {
  test('Hero section is the first section', () => {
    const sections = document.querySelectorAll('section');
    expect(sections[0].id).toBe('home');
  });
  
  test('Navigation contains all required links', () => {
    const navLinks = document.querySelectorAll('.nav-link');
    const hrefs = Array.from(navLinks).map(link => link.getAttribute('href'));
    expect(hrefs).toEqual(['#home', '#about', '#skills', '#projects', '#contact']);
  });
  
  test('Contact form has all required fields', () => {
    expect(document.getElementById('name')).toBeTruthy();
    expect(document.getElementById('email')).toBeTruthy();
    expect(document.getElementById('message')).toBeTruthy();
  });
});
```

### Property-Based Testing

**Testing Library**: fast-check (JavaScript property-based testing library)

**Configuration**:
- Minimum 100 iterations per property test
- Each test tagged with feature name and property number
- Tag format: `Feature: portfolio-website, Property {number}: {property_text}`

**Focus Areas**:
- Form validation across random inputs
- Project card rendering with various data combinations
- Interactive element behavior (hover, focus, click)
- Responsive sizing constraints
- Accessibility properties (contrast, alt text, labels)

**Example Property Tests**:
```javascript
const fc = require('fast-check');

describe('Property Tests', () => {
  // Feature: portfolio-website, Property 9: Form Required Field Validation
  test('Empty required fields show error messages', () => {
    fc.assert(
      fc.property(
        fc.record({
          name: fc.string(),
          email: fc.string(),
          message: fc.string()
        }),
        (formData) => {
          const errors = validateForm(formData);
          
          if (formData.name.trim() === '') {
            expect(errors.some(e => e.field === 'name')).toBe(true);
          }
          if (formData.email.trim() === '') {
            expect(errors.some(e => e.field === 'email')).toBe(true);
          }
          if (formData.message.trim() === '') {
            expect(errors.some(e => e.field === 'message')).toBe(true);
          }
        }
      ),
      { numRuns: 100 }
    );
  });
  
  // Feature: portfolio-website, Property 10: Email Format Validation
  test('Invalid email formats trigger validation error', () => {
    fc.assert(
      fc.property(
        fc.string().filter(s => !isValidEmail(s)),
        (invalidEmail) => {
          const formData = { name: 'Test', email: invalidEmail, message: 'Test' };
          const errors = validateForm(formData);
          expect(errors.some(e => e.field === 'email')).toBe(true);
        }
      ),
      { numRuns: 100 }
    );
  });
  
  // Feature: portfolio-website, Property 18: Image Alternative Text
  test('All images have non-empty alt attributes', () => {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
      expect(img.getAttribute('alt')).toBeTruthy();
      expect(img.getAttribute('alt').trim().length).toBeGreaterThan(0);
    });
  });
  
  // Feature: portfolio-website, Property 6: Project Card Required Content
  test('Project cards contain required content elements', () => {
    fc.assert(
      fc.property(
        fc.record({
          id: fc.string(),
          title: fc.string(),
          description: fc.string(),
          technologies: fc.array(fc.string(), { minLength: 1 })
        }),
        (project) => {
          const card = renderProjectCard(project);
          expect(card.querySelector('.project-title')).toBeTruthy();
          expect(card.querySelector('.project-description')).toBeTruthy();
          expect(card.querySelector('.project-tech')).toBeTruthy();
        }
      ),
      { numRuns: 100 }
    );
  });
});
```

### Integration Testing

**Focus Areas**:
- Full page load and rendering
- Navigation flow between sections
- Form submission workflow
- Responsive behavior across breakpoints

**Tools**: Playwright or Cypress for end-to-end testing

### Accessibility Testing

**Automated Tools**:
- axe-core for automated accessibility checks
- Lighthouse CI for performance and accessibility audits

**Manual Testing**:
- Keyboard navigation testing
- Screen reader testing (NVDA, JAWS, VoiceOver)
- Color contrast verification

### Performance Testing

**Metrics to Track**:
- First Contentful Paint (FCP) < 1.5s
- Largest Contentful Paint (LCP) < 2.5s
- Total Blocking Time (TBT) < 300ms
- Cumulative Layout Shift (CLS) < 0.1

**Tools**:
- Lighthouse for performance audits
- WebPageTest for detailed performance analysis
- Chrome DevTools for profiling

### Cross-Browser Testing

**Manual Testing Required**:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Automated Testing**:
- BrowserStack or Sauce Labs for automated cross-browser testing
- Focus on critical user flows (navigation, form submission)

### Test Coverage Goals

- **Unit Test Coverage**: 80%+ for JavaScript functions
- **Property Test Coverage**: All 20 correctness properties implemented
- **Accessibility**: 100% WCAG 2.1 Level AA compliance
- **Performance**: All Core Web Vitals in "Good" range
- **Browser Compatibility**: 100% functionality in target browsers

