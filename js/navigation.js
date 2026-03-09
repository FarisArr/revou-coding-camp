/**
 * Navigation Module
 * Handles smooth scrolling, active link highlighting, and mobile menu toggle
 */

(function() {
  'use strict';

  // DOM elements
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  /**
   * Initialize navigation functionality
   */
  function init() {
    setupSmoothScroll();
    setupMobileMenu();
    setupScrollSpy();
    setupKeyboardAccessibility();
  }

  /**
   * Set up smooth scroll behavior for navigation links
   */
  function setupSmoothScroll() {
    navLinks.forEach(link => {
      link.addEventListener('click', handleSmoothScroll);
    });

    // Also handle CTA button in hero section
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
      ctaButton.addEventListener('click', handleSmoothScroll);
    }
  }

  /**
   * Handle smooth scroll to target section
   * @param {Event} event - Click event
   */
  function handleSmoothScroll(event) {
    event.preventDefault();
    
    const targetId = event.currentTarget.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });

      // Close mobile menu if open
      if (navMenu.classList.contains('active')) {
        closeMobileMenu();
      }

      // Update focus for accessibility
      targetSection.setAttribute('tabindex', '-1');
      targetSection.focus();
    }
  }

  /**
   * Set up mobile menu toggle functionality
   */
  function setupMobileMenu() {
    if (navToggle) {
      navToggle.addEventListener('click', toggleMobileMenu);
    }
  }

  /**
   * Toggle mobile menu open/closed
   */
  function toggleMobileMenu() {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
    
    navToggle.setAttribute('aria-expanded', !isExpanded);
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
    
    // Prevent body scroll when menu is open
    document.body.style.overflow = isExpanded ? '' : 'hidden';
  }

  /**
   * Close mobile menu
   */
  function closeMobileMenu() {
    navToggle.setAttribute('aria-expanded', 'false');
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
    document.body.style.overflow = '';
  }

  /**
   * Set up scroll spy for active link highlighting
   */
  function setupScrollSpy() {
    window.addEventListener('scroll', updateActiveLink);
    // Initial call to set active link on page load
    updateActiveLink();
  }

  /**
   * Update active navigation link based on scroll position
   */
  function updateActiveLink() {
    let currentSection = '';
    const scrollPosition = window.scrollY + 100; // Offset for better UX

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    // Handle edge case: if at very top of page, highlight home
    if (window.scrollY < 50) {
      currentSection = 'home';
    }

    // Handle edge case: if at bottom of page, highlight last section
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 10) {
      currentSection = sections[sections.length - 1].getAttribute('id');
    }

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  }

  /**
   * Set up keyboard accessibility
   */
  function setupKeyboardAccessibility() {
    // Handle Escape key to close mobile menu
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navMenu.classList.contains('active')) {
        closeMobileMenu();
        navToggle.focus();
      }
    });

    // Handle Enter key on navigation toggle
    navToggle.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggleMobileMenu();
      }
    });

    // Handle Enter key on navigation links
    navLinks.forEach(link => {
      link.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
          event.preventDefault();
          handleSmoothScroll(event);
        }
      });
    });

    // Trap focus within mobile menu when open
    navMenu.addEventListener('keydown', (event) => {
      if (!navMenu.classList.contains('active')) return;

      const focusableElements = navMenu.querySelectorAll('a[href]');
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.key === 'Tab') {
        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    });
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
