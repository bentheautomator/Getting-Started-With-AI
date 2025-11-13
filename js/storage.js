/* localStorage Management */
const Storage = {
  // Initialize storage
  init() {
    if (!localStorage.getItem('waspBaitProgress')) {
      localStorage.setItem('waspBaitProgress', JSON.stringify({
        sectionsVisited: [],
        promptsCreated: 0,
        templatesUsed: 0,
        startDate: new Date().toISOString(),
        favorites: [],
        savedPrompts: []
      }));
    }
  },

  // Get progress data
  getProgress() {
    try {
      return JSON.parse(localStorage.getItem('waspBaitProgress')) || {};
    } catch (e) {
      console.error('Error reading progress:', e);
      return {};
    }
  },

  // Update progress
  updateProgress(updates) {
    try {
      const current = this.getProgress();
      const updated = { ...current, ...updates };
      localStorage.setItem('waspBaitProgress', JSON.stringify(updated));
      return updated;
    } catch (e) {
      console.error('Error updating progress:', e);
      return null;
    }
  },

  // Mark section as visited
  markVisited(sectionId) {
    const progress = this.getProgress();
    if (!progress.sectionsVisited.includes(sectionId)) {
      progress.sectionsVisited.push(sectionId);
      this.updateProgress(progress);
      return true;
    }
    return false;
  },

  // Save a prompt
  savePrompt(prompt) {
    const progress = this.getProgress();
    const promptWithId = {
      ...prompt,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };
    progress.savedPrompts = progress.savedPrompts || [];
    progress.savedPrompts.push(promptWithId);
    progress.promptsCreated = (progress.promptsCreated || 0) + 1;
    this.updateProgress(progress);
    return promptWithId;
  },

  // Get saved prompts
  getSavedPrompts() {
    const progress = this.getProgress();
    return progress.savedPrompts || [];
  },

  // Delete a saved prompt
  deletePrompt(promptId) {
    const progress = this.getProgress();
    progress.savedPrompts = (progress.savedPrompts || []).filter(p => p.id !== promptId);
    this.updateProgress(progress);
  },

  // Toggle favorite
  toggleFavorite(itemId) {
    const progress = this.getProgress();
    progress.favorites = progress.favorites || [];
    const index = progress.favorites.indexOf(itemId);
    if (index > -1) {
      progress.favorites.splice(index, 1);
    } else {
      progress.favorites.push(itemId);
    }
    this.updateProgress(progress);
    return progress.favorites.includes(itemId);
  },

  // Check if favorited
  isFavorite(itemId) {
    const progress = this.getProgress();
    return (progress.favorites || []).includes(itemId);
  },

  // Get completion percentage
  getCompletionPercentage() {
    const progress = this.getProgress();
    const totalSections = 11; // home, getting-started, care-framework, wasp-framework, bait-checklist, examples, prompt-builder, use-cases, quick-reference, faq, resources

    // Valid section IDs
    const validSections = ['home', 'getting-started', 'care-framework', 'wasp-framework', 'bait-checklist', 'examples', 'prompt-builder', 'use-cases', 'quick-reference', 'faq', 'resources'];

    // Filter out any invalid or old section IDs (like 'pest-framework' from before rename)
    const validVisited = (progress.sectionsVisited || []).filter(id => validSections.includes(id));

    // Update storage if we filtered out invalid IDs
    if (validVisited.length !== (progress.sectionsVisited || []).length) {
      progress.sectionsVisited = validVisited;
      this.updateProgress(progress);
    }

    // Calculate percentage and cap at 100%
    const percentage = Math.round((validVisited.length / totalSections) * 100);
    return Math.min(percentage, 100);
  },

  // Export data
  exportData() {
    const progress = this.getProgress();
    const dataStr = JSON.stringify(progress, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'wasp-bait-progress.json';
    link.click();
    URL.revokeObjectURL(url);
  },

  // Clear all data
  clearData() {
    if (confirm('Are you sure you want to clear all progress? This cannot be undone.')) {
      localStorage.removeItem('waspBaitProgress');
      this.init();
      return true;
    }
    return false;
  }
};

// Initialize on load
Storage.init();
