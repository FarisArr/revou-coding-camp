# JavaScript Documentation

## navigation.js

The navigation module provides smooth scrolling, active link highlighting, and mobile menu functionality for the portfolio website.

### Features

1. **Smooth Scrolling**
   - Clicking navigation links smoothly scrolls to the target section
   - Uses native `scrollIntoView({ behavior: 'smooth' })` API
   - Works with both navigation links and CTA buttons

2. **Active Link Highlighting**
   - Automatically highlights the navigation link corresponding to the current section in view
   - Updates as the user scrolls through the page
   - Handles edge cases (top of page, bottom of page)

3. **Mobile Menu Toggle**
   - Hamburger button toggles the mobile navigation menu
   - Prevents body scroll when menu is open
   - Automatically closes when a navigation link is clicked

4. **Keyboard Accessibility**
   - All navigation elements are keyboard accessible via Tab key
   - Enter key activates navigation links and toggle button
   - Space key also activates the toggle button
   - Escape key closes the mobile menu
   - Focus is trapped within the mobile menu when open

### Usage

Simply include the script in your HTML:

```html
<script src="js/navigation.js" defer></script>
```

The module automatically initializes when the DOM is ready.

### Requirements

- Navigation must have class `navigation`
- Navigation toggle button must have class `nav-toggle`
- Navigation menu must have class `nav-menu`
- Navigation links must have class `nav-link`
- Sections must have `id` attributes matching the navigation link `href` values

### Browser Support

- Modern browsers with ES6+ support
- Smooth scroll behavior supported in Chrome 61+, Firefox 36+, Safari 15.4+
- For older browsers, consider adding a smooth scroll polyfill
