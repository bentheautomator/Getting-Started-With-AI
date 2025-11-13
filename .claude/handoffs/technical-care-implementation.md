# Handoff: Technical Implementation for CARE Framework

## From: agents-coordinator
## To: agents-python-backend, agents-typescript-frontend
## Date: 2025-11-13
## Priority: High

## Context
Implementing dual-framework support with CARE as primary, WASP as secondary. The site is pure static HTML/CSS/JS with no build process.

## Current Technical State
- Pure vanilla JavaScript (ES6+)
- Modular CSS architecture
- localStorage for persistence
- No external dependencies
- CARE colors defined in variables.css (lines 17-21)
- WASP colors mapped to CARE colors (lines 24-27)

## Implementation Requirements

### CSS Updates (agents-python-backend handles CSS in this static site)

1. **Create CARE Component Classes**
```css
/* Add to enhanced-examples.css */
.care-box { /* Base styling matching wasp-box */ }
.care-context { /* Orange - var(--care-context) */ }
.care-action { /* Blue - var(--care-action) */ }
.care-role { /* Green - var(--care-role) */ }
.care-end-format { /* Purple - var(--care-end-format) */ }
.care-label { /* Label styling */ }

/* Framework toggle styles */
.framework-toggle { /* Toggle container */ }
.framework-toggle-btn { /* Individual toggle button */ }
.framework-toggle-btn.active { /* Active state */ }
```

2. **Update Component Styles**
- Add `.example-care` class for CARE examples
- Style framework selector/toggle
- Add transition animations for framework switching
- Ensure print styles work for both frameworks

### JavaScript Implementation (agents-typescript-frontend)

1. **Extend localStorage Schema**
```javascript
// Add to existing schema in storage.js
{
  ...existing,
  frameworkPreference: 'care', // 'care' or 'wasp'
  frameworkUsage: {
    care: 0,
    wasp: 0
  }
}
```

2. **Create Framework Module** (new file: js/framework.js)
```javascript
const Framework = {
  current: 'care', // default

  init() {
    // Load preference from storage
    // Set up event listeners
    // Update UI
  },

  toggle() {
    // Switch between CARE and WASP
    // Update UI
    // Save preference
  },

  getCurrent() {
    return this.current;
  },

  updateExamples() {
    // Show/hide CARE vs WASP examples
  },

  updatePromptBuilder() {
    // Switch prompt builder fields
  }
};
```

3. **Update Existing Modules**
- main.js: Initialize framework module
- prompt-builder: Support both frameworks
- examples: Dynamic framework display

## HTML Structure Updates

### Dual-Framework Example Card
```html
<!-- Framework toggle at card level -->
<div class="example-card" data-frameworks="both">
  <div class="framework-toggle">
    <button class="framework-toggle-btn active" data-framework="care">CARE</button>
    <button class="framework-toggle-btn" data-framework="wasp">WASP</button>
  </div>

  <!-- CARE version (shown by default) -->
  <div class="example-care" data-framework="care">
    <div class="care-box care-context">
      <div class="care-label">C - Context</div>
      <div>Background information...</div>
    </div>
    <!-- Other CARE components -->
  </div>

  <!-- WASP version (hidden by default) -->
  <div class="example-wasp" data-framework="wasp" style="display: none;">
    <div class="wasp-box wasp-who">
      <div class="wasp-label">W - Who</div>
      <div>Role definition...</div>
    </div>
    <!-- Other WASP components -->
  </div>
</div>
```

### Global Framework Selector
```html
<!-- Add to page header -->
<div class="framework-selector">
  <label>Framework:</label>
  <select id="global-framework">
    <option value="care" selected>CARE (Recommended)</option>
    <option value="wasp">WASP (Alternative)</option>
  </select>
</div>
```

## Implementation Steps

1. **Create CSS classes** for CARE components
2. **Implement framework.js** module
3. **Update storage.js** with new schema
4. **Modify main.js** to initialize framework
5. **Update example cards** to support both frameworks
6. **Add framework toggle** to relevant pages
7. **Update prompt builder** for dual support
8. **Test framework switching** and persistence

## Testing Requirements
- Framework toggle works on all pages
- Preference persists across sessions
- No JavaScript errors
- Smooth transitions between frameworks
- Print styles work for both
- Mobile responsive
- Keyboard accessible

## Files to Modify
- /css/enhanced-examples.css (add CARE styles)
- /css/components.css (framework toggle styles)
- /js/storage.js (extend schema)
- /js/framework.js (NEW FILE)
- /js/main.js (initialize framework)
- /pages/examples.html (dual examples)
- /pages/prompt-builder.html (dual builder)

## Performance Considerations
- Lazy load framework-specific content
- Minimize DOM manipulation on toggle
- Cache framework preference
- Smooth CSS transitions
- No layout shift on toggle

## Deliverables
1. Working framework toggle
2. CARE component styles
3. Updated examples with both frameworks
4. Prompt builder supporting both
5. Preference persistence
6. Documentation of new functions