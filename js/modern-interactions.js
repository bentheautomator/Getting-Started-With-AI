/**
 * Modern Interactions & Loading States
 * Handles page load animations, scroll reveals, and interactive elements
 */

const ModernUI = {
  
  // Initialize all modern UI features
  init() {
    this.setupPageLoad();
    this.setupScrollReveal();
    this.setupScrollHeader();
    this.setupSmoothScroll();
    this.setupLazyLoading();
    this.setupStaggerAnimations();
    this.setupEnhancedButtons();
    this.setupSkeletonLoaders();
  },

  // Page load animations
  setupPageLoad() {
    // Add page-enter class to main content
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
      mainContent.classList.add('page-enter');
    }

    // Remove loading overlay if exists
    const loadingOverlay = document.getElementById('loading-overlay');
    if (loadingOverlay) {
      setTimeout(() => {
        loadingOverlay.classList.add('hidden');
        setTimeout(() => loadingOverlay.remove(), 400);
      }, 500);
    }
  },

  // Scroll reveal for elements
  setupScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    
    if (revealElements.length === 0) return;

    const revealOnScroll = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          revealOnScroll.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealOnScroll.observe(el));
  },

  // Header shadow on scroll
  setupScrollHeader() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    let lastScroll = 0;

    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;

      if (currentScroll > 100) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }

      lastScroll = currentScroll;
    }, { passive: true });
  },

  // Smooth scroll for anchor links
  setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Skip if it's just "#"
        if (href === '#') return;
        
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const offsetTop = target.offsetTop - 80; // Account for fixed header
          
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });

          // Update URL without jumping
          history.pushState(null, null, href);
        }
      });
    });
  },

  // Lazy loading for images
  setupLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    if (images.length === 0) return;

    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.add('loaded');
          img.classList.remove('loading');
          imageObserver.unobserve(img);
        }
      });
    });

    images.forEach(img => {
      img.classList.add('loading');
      imageObserver.observe(img);
    });
  },

  // Stagger animations for lists
  setupStaggerAnimations() {
    // Cards on examples page
    const cards = document.querySelectorAll('.example-card');
    cards.forEach((card, index) => {
      if (index < 6) { // Only first 6 for performance
        card.classList.add('stagger-item');
      }
    });

    // FAQ items
    const faqItems = document.querySelectorAll('.accordion');
    faqItems.forEach((item, index) => {
      if (index < 5) {
        item.classList.add('stagger-item');
      }
    });
  },

  // Enhanced button interactions
  setupEnhancedButtons() {
    // Ripple effect on buttons
    document.querySelectorAll('.btn').forEach(button => {
      button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
      });
    });

    // Enhanced copy button feedback
    document.querySelectorAll('.btn-copy').forEach(button => {
      button.addEventListener('click', function() {
        const originalText = this.textContent;
        this.classList.add('copied');
        
        setTimeout(() => {
          this.classList.remove('copied');
          this.textContent = originalText;
        }, 2000);
      });
    });
  },

  // Skeleton loader system
  setupSkeletonLoaders() {
    const containers = document.querySelectorAll('[data-skeleton]');
    
    containers.forEach(container => {
      const count = parseInt(container.dataset.skeleton) || 3;
      const type = container.dataset.skeletonType || 'card';
      
      // Show skeleton while loading
      container.innerHTML = this.createSkeletonHTML(type, count);
      
      // Simulate loading (replace with actual data loading)
      setTimeout(() => {
        container.classList.add('loaded');
        // Remove skeleton and show real content
        // This would be replaced by actual content loading
      }, 1000);
    });
  },

  createSkeletonHTML(type, count) {
    let html = '';
    
    for (let i = 0; i < count; i++) {
      if (type === 'card') {
        html += `
          <div class="skeleton skeleton-card"></div>
        `;
      } else if (type === 'text') {
        html += `
          <div class="skeleton skeleton-title"></div>
          <div class="skeleton skeleton-text"></div>
          <div class="skeleton skeleton-text"></div>
          <div class="skeleton skeleton-text" style="width: 60%;"></div>
        `;
      }
    }
    
    return html;
  },

  // Enhanced toast notifications with auto-dismiss
  showToast(message, type = 'success', duration = 3000) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    const icons = {
      success: '✓',
      error: '✗',
      warning: '⚠',
      info: 'ℹ'
    };
    
    toast.innerHTML = `
      <span class="toast-icon">${icons[type]}</span>
      <span class="toast-content">${message}</span>
    `;
    
    document.body.appendChild(toast);
    
    // Auto-dismiss
    setTimeout(() => {
      toast.classList.add('hiding');
      setTimeout(() => toast.remove(), 400);
    }, duration);
    
    // Click to dismiss
    toast.addEventListener('click', () => {
      toast.classList.add('hiding');
      setTimeout(() => toast.remove(), 400);
    });
  },

  // Animated number counter
  animateNumber(element, start, end, duration = 1000) {
    const range = end - start;
    const increment = range / (duration / 16); // 60fps
    let current = start;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        element.textContent = Math.round(end);
        clearInterval(timer);
      } else {
        element.textContent = Math.round(current);
      }
    }, 16);
  },

  // Progress bar animation
  animateProgressBar(percentage) {
    const progressBar = document.getElementById('progress-bar');
    if (!progressBar) return;

    progressBar.style.width = percentage + '%';
    
    // Add milestone effect at 25%, 50%, 75%, 100%
    if ([25, 50, 75, 100].includes(percentage)) {
      progressBar.classList.add('milestone');
      setTimeout(() => progressBar.classList.remove('milestone'), 1000);
    }
  },

  // Parallax scroll effect (subtle)
  setupParallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    if (parallaxElements.length === 0) return;

    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      
      parallaxElements.forEach(el => {
        const speed = parseFloat(el.dataset.parallax) || 0.5;
        const yPos = -(scrolled * speed);
        el.style.transform = `translateY(${yPos}px)`;
      });
    }, { passive: true });
  },

  // Card flip animation
  setupCardFlip() {
    document.querySelectorAll('[data-flip]').forEach(card => {
      card.addEventListener('click', function() {
        this.classList.toggle('flipped');
      });
    });
  },

  // Enhanced search with debounce
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  // Loading state helper
  showLoading(element, message = 'Loading...') {
    const loadingHTML = `
      <div class="loading-state" style="text-align: center; padding: 48px 20px;">
        <div class="loading-spinner" style="margin: 0 auto 16px;"></div>
        <p style="color: var(--text-medium); font-size: 14px;">${message}</p>
      </div>
    `;
    element.innerHTML = loadingHTML;
  },

  // Empty state helper
  showEmptyState(element, message, icon = '📭') {
    const emptyHTML = `
      <div class="empty-state" style="text-align: center; padding: 64px 20px;">
        <div style="font-size: 64px; margin-bottom: 16px;">${icon}</div>
        <p style="color: var(--text-medium); font-size: 16px;">${message}</p>
      </div>
    `;
    element.innerHTML = emptyHTML;
  },

  // Confetti effect for milestones
  showConfetti() {
    // Simple confetti implementation (could use a library for more advanced effects)
    const colors = ['#2D5016', '#FFD700', '#4CAF50', '#2196F3'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
      const confetti = document.createElement('div');
      confetti.style.position = 'fixed';
      confetti.style.width = '10px';
      confetti.style.height = '10px';
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.left = Math.random() * window.innerWidth + 'px';
      confetti.style.top = '-10px';
      confetti.style.opacity = '1';
      confetti.style.transform = 'rotate(' + (Math.random() * 360) + 'deg)';
      confetti.style.transition = 'all 3s ease-out';
      confetti.style.zIndex = '9999';
      confetti.style.borderRadius = '50%';
      
      document.body.appendChild(confetti);
      
      // Animate
      setTimeout(() => {
        confetti.style.top = window.innerHeight + 'px';
        confetti.style.opacity = '0';
        confetti.style.transform = 'rotate(' + (Math.random() * 720) + 'deg)';
      }, 50);
      
      // Remove after animation
      setTimeout(() => confetti.remove(), 3050);
    }
  }
};

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => ModernUI.init());
} else {
  ModernUI.init();
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ModernUI;
}
