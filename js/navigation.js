/* Navigation & Mobile Menu */
document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menu-toggle');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('mobile-overlay');

  // Toggle mobile menu
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      sidebar.classList.toggle('active');
      overlay.classList.toggle('active');

      // Update ARIA
      const isOpen = sidebar.classList.contains('active');
      menuToggle.setAttribute('aria-expanded', isOpen);
    });
  }

  // Close menu when overlay clicked
  if (overlay) {
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('active');
      overlay.classList.remove('active');
      if (menuToggle) {
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Close menu on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sidebar.classList.contains('active')) {
      sidebar.classList.remove('active');
      overlay.classList.remove('active');
      if (menuToggle) {
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.focus();
      }
    }
  });

  // Mark current page section as visited
  const currentPath = window.location.pathname;
  const sectionName = currentPath.split('/').pop().replace('.html', '') || 'home';
  Storage.markVisited(sectionName);

  // Update navigation checkmarks
  updateNavigationCheckmarks();

  // Close mobile menu when link clicked
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 1024) {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
        if (menuToggle) {
          menuToggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
        // Update URL without jumping
        history.pushState(null, null, href);
      }
    });
  });
});

// Update navigation checkmarks based on visited sections
function updateNavigationCheckmarks() {
  const progress = Storage.getProgress();
  const visited = progress.sectionsVisited || [];

  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    const sectionName = href.split('/').pop().replace('.html', '');

    // Remove existing checkmark
    const existingCheck = link.querySelector('.checkmark');
    if (existingCheck) {
      existingCheck.remove();
    }

    // Add checkmark if visited
    if (visited.includes(sectionName)) {
      const checkmark = document.createElement('span');
      checkmark.className = 'checkmark';
      checkmark.textContent = '✓';
      checkmark.setAttribute('aria-label', 'Completed');
      link.appendChild(checkmark);
    }
  });
}
