/* Main Application Initialization */
document.addEventListener('DOMContentLoaded', () => {
  console.log('WASP & BAIT Guide initialized');

  // Initialize all modules
  if (typeof Storage !== 'undefined') Storage.init();
  if (typeof Progress !== 'undefined') Progress.init();
  if (typeof Search !== 'undefined') Search.init();

  // Accordion functionality
  initializeAccordions();

  // Filter functionality (skip if page has custom filter logic)
  if (!window.skipFilterInit) {
    initializeFilters();
  }

  // Form character counters
  initializeCharCounters();

  // Favorite buttons
  initializeFavorites();

  // Welcome survey (first-time users only)
  checkFirstTimeUser();

  // Analytics placeholder (add your analytics code here)
  trackPageView();
});

// Accordion functionality
function initializeAccordions() {
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const content = header.nextElementSibling;
      const isActive = header.classList.contains('active');

      // Close all other accordions (optional - remove if you want multiple open)
      // document.querySelectorAll('.accordion-header').forEach(h => {
      //   if (h !== header) {
      //     h.classList.remove('active');
      //     h.nextElementSibling.classList.remove('active');
      //   }
      // });

      // Toggle current accordion
      header.classList.toggle('active');
      content.classList.toggle('active');

      // Update ARIA
      header.setAttribute('aria-expanded', !isActive);
    });
  });
}

// Filter functionality
function initializeFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const filterableItems = document.querySelectorAll('[data-category]');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;

      // Update active state
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      // Filter items
      filterableItems.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.style.display = '';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}

// Character counters for textareas
function initializeCharCounters() {
  document.querySelectorAll('textarea[data-max-length]').forEach(textarea => {
    const maxLength = parseInt(textarea.dataset.maxLength);
    const counter = document.createElement('div');
    counter.className = 'char-count';
    textarea.parentNode.appendChild(counter);

    const updateCount = () => {
      const length = textarea.value.length;
      counter.textContent = `${length} / ${maxLength} characters`;
      counter.style.color = length > maxLength ? 'var(--error-red)' : 'var(--text-light)';
    };

    textarea.addEventListener('input', updateCount);
    updateCount();
  });
}

// Favorite functionality
function initializeFavorites() {
  document.querySelectorAll('.favorite-btn').forEach(button => {
    const itemId = button.dataset.itemId;

    // Set initial state
    if (Storage.isFavorite(itemId)) {
      button.classList.add('active');
      button.textContent = '★';
      button.setAttribute('aria-label', 'Remove from favorites');
    } else {
      button.textContent = '☆';
      button.setAttribute('aria-label', 'Add to favorites');
    }

    // Toggle on click
    button.addEventListener('click', (e) => {
      e.preventDefault();
      const isFavorite = Storage.toggleFavorite(itemId);

      if (isFavorite) {
        button.classList.add('active');
        button.textContent = '★';
        button.setAttribute('aria-label', 'Remove from favorites');
        showToast('Added to favorites');
      } else {
        button.classList.remove('active');
        button.textContent = '☆';
        button.setAttribute('aria-label', 'Add to favorites');
        showToast('Removed from favorites');
      }
    });
  });
}

// First-time user welcome
function checkFirstTimeUser() {
  const progress = Storage.getProgress();
  const isFirstTime = !progress.sectionsVisited || progress.sectionsVisited.length === 0;

  if (isFirstTime && window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
    // Show welcome message or tutorial
    // You could add a modal or guided tour here
    console.log('Welcome, first-time user!');
  }
}

// Simple toast notification
function showToast(message, duration = 2000) {
  const toast = document.createElement('div');
  toast.className = 'alert alert-success';
  toast.textContent = message;
  toast.style.position = 'fixed';
  toast.style.bottom = '20px';
  toast.style.right = '20px';
  toast.style.zIndex = '1000';
  toast.style.minWidth = '200px';
  toast.style.animation = 'slideIn 0.3s ease';

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => {
      if (toast.parentNode) {
        document.body.removeChild(toast);
      }
    }, 300);
  }, duration);
}

// Analytics tracking (placeholder)
function trackPageView() {
  const page = window.location.pathname;
  console.log('Page view:', page);
  // Add your analytics tracking code here
  // Example: gtag('config', 'GA_MEASUREMENT_ID', { 'page_path': page });
}

// Utility: Debounce function
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Export utilities globally
window.AppUtils = {
  showToast,
  debounce,
  copyToClipboard
};
