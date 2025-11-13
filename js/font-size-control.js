/**
 * Font Size Control Module
 * Manages user preference for font size across the site
 */

const FontSizeControl = (function() {
  const STORAGE_KEY = 'fontSizePreference';
  const DEFAULT_SIZE = 'medium';
  const VALID_SIZES = ['small', 'medium', 'large'];

  /**
   * Apply font size class to body element
   * @param {string} size - One of: small, medium, large
   */
  function setSize(size) {
    if (!VALID_SIZES.includes(size)) {
      console.warn(`Invalid font size: ${size}. Using default.`);
      size = DEFAULT_SIZE;
    }

    // Remove all font size classes
    document.body.classList.remove('font-size-small', 'font-size-medium', 'font-size-large');

    // Add the selected font size class
    document.body.classList.add(`font-size-${size}`);

    // Update active button state
    updateButtonStates(size);
  }

  /**
   * Save font size preference to localStorage
   * @param {string} size - One of: small, medium, large
   */
  function saveSize(size) {
    if (!VALID_SIZES.includes(size)) {
      console.warn(`Cannot save invalid font size: ${size}`);
      return;
    }

    try {
      localStorage.setItem(STORAGE_KEY, size);
    } catch (error) {
      console.error('Failed to save font size preference:', error);
    }
  }

  /**
   * Load font size preference from localStorage
   * @returns {string} The saved size or default if not found
   */
  function loadSize() {
    try {
      const savedSize = localStorage.getItem(STORAGE_KEY);
      return VALID_SIZES.includes(savedSize) ? savedSize : DEFAULT_SIZE;
    } catch (error) {
      console.error('Failed to load font size preference:', error);
      return DEFAULT_SIZE;
    }
  }

  /**
   * Update active state of font size buttons
   * @param {string} activeSize - The currently active size
   */
  function updateButtonStates(activeSize) {
    const buttons = document.querySelectorAll('.font-size-btn');
    buttons.forEach(button => {
      const buttonSize = button.getAttribute('data-size');
      if (buttonSize === activeSize) {
        button.classList.add('active');
      } else {
        button.classList.remove('active');
      }
    });
  }

  /**
   * Handle font size button click
   * @param {Event} event - Click event
   */
  function handleButtonClick(event) {
    const button = event.target.closest('.font-size-btn');
    if (!button) return;

    const size = button.getAttribute('data-size');
    if (!size || !VALID_SIZES.includes(size)) {
      console.warn('Button missing valid data-size attribute');
      return;
    }

    setSize(size);
    saveSize(size);
  }

  /**
   * Initialize font size control
   * - Load saved preference
   * - Apply to body
   * - Set up event listeners
   */
  function init() {
    // Load and apply saved preference immediately
    const savedSize = loadSize();
    setSize(savedSize);

    // Set up event listeners on buttons
    const buttons = document.querySelectorAll('.font-size-btn');
    buttons.forEach(button => {
      button.addEventListener('click', handleButtonClick);
    });
  }

  // Public API
  return {
    init,
    setSize,
    saveSize,
    loadSize
  };
})();

// Initialize immediately when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', FontSizeControl.init);
} else {
  // DOM already loaded
  FontSizeControl.init();
}

// Make available globally for potential external use
window.FontSizeControl = FontSizeControl;
