/**
 * Component Loader for Static HTML Site
 * Loads reusable components (header, nav, footer) from _includes directory
 */

const Components = {
  /**
   * Load a component from _includes directory
   * @param {string} componentName - Name of component file (without .html)
   * @param {string} targetSelector - CSS selector for where to insert component
   * @param {string} position - Position to insert ('beforebegin', 'afterbegin', 'beforeend', 'afterend')
   */
  async load(componentName, targetSelector, position = 'beforeend') {
    try {
      const response = await fetch(`../_includes/${componentName}.html`);
      if (!response.ok) {
        throw new Error(`Failed to load component: ${componentName}`);
      }
      const html = await response.text();
      const target = document.querySelector(targetSelector);
      if (target) {
        target.insertAdjacentHTML(position, html);
        return true;
      } else {
        console.error(`Target selector not found: ${targetSelector}`);
        return false;
      }
    } catch (error) {
      console.error(`Error loading component ${componentName}:`, error);
      return false;
    }
  },

  /**
   * Load all standard page components
   * Call this on DOMContentLoaded to load header, nav, footer
   */
  async loadAll() {
    // Load components in order
    const siteWrapper = document.querySelector('.site-wrapper');
    if (!siteWrapper) {
      console.error('No .site-wrapper found');
      return;
    }

    // Load header at beginning of site-wrapper
    await this.load('header', '.site-wrapper', 'afterbegin');

    // Load navigation (will be inside main-layout)
    const mainLayout = document.querySelector('.main-layout');
    if (mainLayout) {
      await this.load('navigation', '.main-layout', 'afterbegin');
    }

    // Load footer at end of site-wrapper
    await this.load('footer', '.site-wrapper', 'beforeend');

    // After loading, set active nav link
    this.setActiveNavLink();
  },

  /**
   * Set active class on current page's nav link
   */
  setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
      const linkPage = link.getAttribute('href').split('/').pop();
      if (linkPage === currentPage ||
          (currentPage === '' && linkPage === 'index.html') ||
          (currentPage === '../index.html' && linkPage === 'index.html')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  },

  /**
   * For homepage - use different paths
   */
  async loadAllForHomepage() {
    const siteWrapper = document.querySelector('.site-wrapper');
    if (!siteWrapper) return;

    // For homepage, components are loaded from same directory
    const header = await fetch('_includes/header.html');
    const nav = await fetch('_includes/navigation.html');
    const footer = await fetch('_includes/footer.html');

    if (header.ok) {
      document.querySelector('.site-wrapper').insertAdjacentHTML('afterbegin', await header.text());
    }

    const mainLayout = document.querySelector('.main-layout');
    if (mainLayout && nav.ok) {
      mainLayout.insertAdjacentHTML('afterbegin', await nav.text());
    }

    if (footer.ok) {
      document.querySelector('.site-wrapper').insertAdjacentHTML('beforeend', await footer.text());
    }

    this.setActiveNavLink();
  }
};

// Make available globally
window.Components = Components;
