/* Search Functionality */
const Search = {
  index: [],
  currentResults: [],

  init() {
    this.buildIndex();
    this.attachListeners();
  },

  buildIndex() {
    // Index all content sections
    const sections = document.querySelectorAll('section, article, .example-card, .accordion');

    sections.forEach((section, idx) => {
      const title = section.querySelector('h1, h2, h3, h4')?.textContent || '';
      const content = section.textContent || '';
      const id = section.id || `section-${idx}`;

      this.index.push({
        id,
        title: title.trim(),
        content: content.trim(),
        url: window.location.pathname + (section.id ? `#${section.id}` : ''),
        type: section.dataset.type || 'content',
        element: section
      });
    });
  },

  attachListeners() {
    const searchInput = document.getElementById('global-search');
    const searchResults = document.getElementById('search-results');

    if (!searchInput || !searchResults) return;

    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.trim();

      if (query.length < 2) {
        searchResults.hidden = true;
        this.currentResults = [];
        return;
      }

      const results = this.search(query);
      this.displayResults(results, searchResults);
    });

    // Close results when clicking outside
    document.addEventListener('click', (e) => {
      if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
        searchResults.hidden = true;
      }
    });

    // Keyboard navigation
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        searchResults.hidden = true;
      }
    });
  },

  search(query) {
    const lowerQuery = query.toLowerCase();
    const words = lowerQuery.split(/\s+/);

    return this.index
      .map(item => {
        let score = 0;
        const lowerTitle = item.title.toLowerCase();
        const lowerContent = item.content.toLowerCase();

        // Title matches get higher score
        if (lowerTitle.includes(lowerQuery)) {
          score += 10;
        }

        // Each word match
        words.forEach(word => {
          if (lowerTitle.includes(word)) score += 5;
          if (lowerContent.includes(word)) score += 1;
        });

        return { ...item, score };
      })
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);
  },

  displayResults(results, container) {
    this.currentResults = results;

    if (results.length === 0) {
      container.innerHTML = '<div class="search-result">No results found</div>';
      container.hidden = false;
      return;
    }

    container.innerHTML = results.map(result => `
      <a href="${result.url}" class="search-result">
        <h4 style="margin: 0 0 4px 0; font-size: 16px; color: var(--primary-green);">
          ${this.highlightQuery(result.title, this.lastQuery)}
        </h4>
        <p style="margin: 0; font-size: 14px; color: var(--text-medium);">
          ${this.getExcerpt(result.content, this.lastQuery)}
        </p>
      </a>
    `).join('');

    container.hidden = false;
  },

  highlightQuery(text, query) {
    if (!query) return text;
    const regex = new RegExp(`(${this.escapeRegex(query)})`, 'gi');
    return text.replace(regex, '<mark style="background: var(--accent-gold);">$1</mark>');
  },

  getExcerpt(content, query, length = 150) {
    if (!query) return content.substring(0, length) + '...';

    const lowerContent = content.toLowerCase();
    const lowerQuery = query.toLowerCase();
    const index = lowerContent.indexOf(lowerQuery);

    if (index === -1) {
      return content.substring(0, length) + '...';
    }

    const start = Math.max(0, index - 50);
    const end = Math.min(content.length, index + length);
    const excerpt = content.substring(start, end);

    return (start > 0 ? '...' : '') + excerpt + (end < content.length ? '...' : '');
  },

  escapeRegex(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
};

// Store last query
Object.defineProperty(Search, 'lastQuery', {
  get() {
    return document.getElementById('global-search')?.value || '';
  }
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  Search.init();
});
