/* Progress Tracking */
const Progress = {
  init() {
    this.updateProgressBar();
    this.updateCompletionDisplay();
    this.updateWelcomeMessage();
  },

  updateProgressBar() {
    const percentage = Storage.getCompletionPercentage();
    const progressBar = document.getElementById('progress-bar');

    if (progressBar) {
      progressBar.style.width = percentage + '%';
      progressBar.setAttribute('aria-valuenow', percentage);
    }
  },

  updateCompletionDisplay() {
    const percentage = Storage.getCompletionPercentage();
    const percentageElement = document.getElementById('completion-percentage');
    const fillElement = document.getElementById('progress-fill');

    if (percentageElement) {
      percentageElement.textContent = percentage + '%';
    }

    if (fillElement) {
      fillElement.style.width = percentage + '%';
    }
  },

  updateWelcomeMessage() {
    const progress = Storage.getProgress();
    const isNewUser = !progress.sectionsVisited || progress.sectionsVisited.length === 0;

    // Update welcome message based on progress
    const heroTitle = document.querySelector('.hero h1');
    const heroDesc = document.querySelector('.hero p');

    if (isNewUser && heroTitle) {
      heroTitle.textContent = 'Learn AI Prompting in 30 Minutes';
    } else if (heroTitle) {
      heroTitle.textContent = 'Welcome Back!';
    }
  },

  getStats() {
    const progress = Storage.getProgress();
    return {
      sectionsCompleted: (progress.sectionsVisited || []).length,
      totalSections: 10,
      promptsCreated: progress.promptsCreated || 0,
      templatesUsed: progress.templatesUsed || 0,
      favorites: (progress.favorites || []).length,
      daysActive: this.getDaysActive(progress.startDate)
    };
  },

  getDaysActive(startDate) {
    if (!startDate) return 0;
    const start = new Date(startDate);
    const now = new Date();
    const diff = now - start;
    return Math.floor(diff / (1000 * 60 * 60 * 24));
  },

  markSectionComplete(sectionId) {
    Storage.markVisited(sectionId);
    this.updateProgressBar();
    this.updateCompletionDisplay();
    updateNavigationCheckmarks();

    // Show celebration for milestones
    const percentage = Storage.getCompletionPercentage();
    if (percentage === 25 || percentage === 50 || percentage === 75 || percentage === 100) {
      this.showMilestone(percentage);
    }
  },

  showMilestone(percentage) {
    const messages = {
      25: "Great start! You're 25% through the guide.",
      50: "Halfway there! Keep up the great work!",
      75: "Almost done! You're crushing it!",
      100: "🎉 Congratulations! You've completed the guide!"
    };

    const message = messages[percentage];
    if (message) {
      this.showNotification(message, 'success');
    }
  },

  showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type}`;
    notification.textContent = message;
    notification.style.position = 'fixed';
    notification.style.top = '80px';
    notification.style.right = '20px';
    notification.style.zIndex = '1000';
    notification.style.minWidth = '300px';
    notification.style.animation = 'slideIn 0.3s ease';

    document.body.appendChild(notification);

    setTimeout(() => {
      notification.style.animation = 'slideOut 0.3s ease';
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 4000);
  }
};

// CSS for notifications
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  Progress.init();
});
