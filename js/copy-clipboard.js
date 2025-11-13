/* Copy to Clipboard Functionality */
function copyToClipboard(text, button) {
  // Remove button element if accidentally included
  const cleanText = typeof text === 'string' ? text.trim() : '';

  // Try modern clipboard API first
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(cleanText).then(() => {
      showCopySuccess(button);
      // Track usage
      const progress = Storage.getProgress();
      Storage.updateProgress({
        ...progress,
        templatesUsed: (progress.templatesUsed || 0) + 1
      });
    }).catch(err => {
      console.error('Clipboard error:', err);
      fallbackCopy(cleanText, button);
    });
  } else {
    fallbackCopy(cleanText, button);
  }
}

// Fallback for older browsers
function fallbackCopy(text, button) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand('copy');
    showCopySuccess(button);
  } catch (err) {
    console.error('Fallback copy failed:', err);
    alert('Copy failed. Please select and copy the text manually.');
  }

  document.body.removeChild(textarea);
}

// Show success feedback
function showCopySuccess(button) {
  if (!button) return;

  const originalText = button.textContent;
  const originalClass = button.className;

  button.textContent = '✓ Copied!';
  button.classList.add('success');
  button.disabled = true;

  setTimeout(() => {
    button.textContent = originalText;
    button.className = originalClass;
    button.disabled = false;
  }, 2000);
}

// Initialize copy buttons
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.btn-copy').forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      const target = button.dataset.target;
      let text = '';

      if (target) {
        const element = document.querySelector(target);
        text = element ? element.textContent : '';
      } else {
        // Try to find text in previous sibling or parent
        const parent = button.closest('.example-prompt, .card, .wasp-box');
        if (parent) {
          text = parent.textContent.replace(/Copy|📋/g, '').trim();
        }
      }

      if (text) {
        copyToClipboard(text, button);
      }
    });
  });
});
