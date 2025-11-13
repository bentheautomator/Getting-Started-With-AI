# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

This is a **static website** teaching AI prompting to pest control professionals using the **WASP Framework** (Who, Action, Situation, Pattern) and **BAIT Checklist** (Be Specific, Add Context, Include Examples, Tone & Format).

The project is a production-ready, dependency-free static site built with vanilla HTML5, CSS3, and JavaScript (ES6+).

## Technology Stack

- **Pure static site** - No build process, no frameworks, no dependencies
- **HTML5** - Semantic markup with accessibility (WCAG 2.1 AA)
- **CSS3** - Modular CSS with CSS variables, Grid, and Flexbox
- **Vanilla JavaScript (ES6+)** - No libraries or frameworks
- **localStorage** - Client-side progress tracking and persistence
- **SVG assets** - 9 professional visual aids in root directory

## Development Commands

### Local Development Server
```bash
# Start local server (Python 3)
python3 -m http.server 8000

# Open in browser
open http://localhost:8000
```

No build process required. Edit files and refresh browser to see changes.

### Content Update Scripts

The repository includes bash scripts for batch updates:

```bash
# Add animations.css and modern-interactions.js to all pages
./update-all-pages.sh

# Add reading time estimates to all pages
./add-reading-times.sh

# Fix WASP component definitions
./fix-wasp-definitions.sh

# Apply all fixes at once
./apply-all-fixes.sh
```

These scripts use `sed` to modify HTML files in the `pages/` directory.

## Architecture & File Structure

### CSS Architecture (Modular Design System)

CSS is split into focused modules in order of loading:

1. **variables.css** - Design tokens (colors, spacing, typography, breakpoints)
2. **base.css** - Reset, base typography, accessibility features
3. **layout.css** - Site structure (header, navigation, footer, grid)
4. **components.css** - Reusable UI components (buttons, cards, forms, badges, accordions)
5. **animations.css** - Transitions, reveals, and animation utilities
6. **mobile-enhancements.css** - Mobile-specific improvements
7. **enhanced-examples.css** - Special styling for example cards with WASP breakdown
8. **print.css** - Print optimization (hidden nav, optimized layout)

**Design System Colors:**
- Primary Green: `#2D5016` (authority)
- Accent Gold: `#FFD700` (highlights)
- WASP component colors: Who (blue), Action (green), Situation (orange), Pattern (purple)

**Responsive Breakpoints:**
- Mobile: 320px+
- Tablet: 768px+
- Desktop: 1024px+
- Wide: 1440px+

### JavaScript Architecture (Modular & Dependency-Free)

JavaScript is organized into functional modules:

1. **storage.js** - localStorage management
   - `Storage.init()` - Initialize storage
   - `Storage.markVisited(sectionId)` - Track section completion
   - `Storage.savePrompt(prompt)` - Save user-created prompts
   - `Storage.toggleFavorite(itemId)` - Bookmark items
   - `Storage.getCompletionPercentage()` - Calculate progress (10 total sections)

2. **navigation.js** - Mobile menu, routing, active state management

3. **search.js** - Real-time search across content with live results

4. **progress.js** - Progress bar updates, completion tracking, milestone celebrations

5. **copy-clipboard.js** - One-click copy functionality with visual feedback

6. **modern-interactions.js** - Advanced UX (scroll reveals, loading states, toast notifications)

7. **main.js** - App initialization and coordination
   - Accordion functionality
   - Filter functionality
   - Character counters for textareas
   - Favorite button management
   - First-time user detection
   - Toast notifications

**Key JavaScript Patterns:**
- Each module exports a global object (e.g., `Storage`, `Progress`, `Search`)
- All modules initialized in `main.js` on `DOMContentLoaded`
- Progress tracking uses `Storage.markVisited()` at bottom of each page
- No external dependencies - pure vanilla JavaScript

### HTML Page Structure

All pages follow this structure:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <!-- Meta tags -->
  <title>Page Title - WASP & BAIT Guide</title>

  <!-- CSS in specific order -->
  <link rel="stylesheet" href="../css/variables.css">
  <link rel="stylesheet" href="../css/base.css">
  <link rel="stylesheet" href="../css/layout.css">
  <link rel="stylesheet" href="../css/components.css">
  <link rel="stylesheet" href="../css/animations.css">
  <link rel="stylesheet" href="../css/mobile-enhancements.css">
  <link rel="stylesheet" href="../css/enhanced-examples.css">
  <link rel="stylesheet" href="../css/print.css">
</head>
<body>
  <a href="#main-content" class="skip-nav">Skip to main content</a>

  <div class="site-wrapper">
    <header class="site-header"><!-- Navigation --></header>
    <div class="progress-container"><!-- Progress bar --></div>

    <div class="main-layout">
      <aside class="sidebar"><!-- Side navigation --></aside>
      <main class="main-content" id="main-content">
        <!-- Page content -->
      </main>
    </div>

    <footer class="site-footer"><!-- Footer --></footer>
  </div>

  <div class="mobile-overlay" id="mobile-overlay"></div>

  <!-- JavaScript in dependency order -->
  <script src="../js/storage.js"></script>
  <script src="../js/navigation.js"></script>
  <script src="../js/search.js"></script>
  <script src="../js/progress.js"></script>
  <script src="../js/copy-clipboard.js"></script>
  <script src="../js/modern-interactions.js"></script>
  <script src="../js/main.js"></script>

  <!-- Mark page as visited -->
  <script>Storage.markVisited('page-id');</script>
</body>
</html>
```

**Important path differences:**
- **Homepage (index.html)**: Use `href="pages/page.html"`, `href="css/file.css"`, `src="js/file.js"`
- **Content pages (pages/*.html)**: Use `href="../index.html"`, `href="../css/file.css"`, `src="../js/file.js"`

## Content Pages

The site has 11 trackable sections for progress calculation:

1. **home** (index.html) - Homepage with quick start example
2. **getting-started** - AI basics, tool comparison, terminology
3. **care-framework** - CARE Framework explanation and examples (PRIMARY)
4. **wasp-framework** - WASP Framework explanation and examples (ALTERNATIVE)
5. **bait-checklist** - BAIT validation checklist (works with both frameworks)
6. **examples** - 30+ example prompts with framework breakdown
7. **prompt-builder** - Interactive form builder
8. **use-cases** - Industry-specific use cases
9. **quick-reference** - Printable reference materials
10. **faq** - 70 Q&As (content in AI-Prompting-FAQ.md)
11. **resources** - Downloads and external resources

Progress is calculated as `(sectionsVisited.length / 11) * 100` in storage.js:102.

## Key UI Components

### WASP Example Card Structure

Used for all prompt examples. Each WASP component has a specific color:

```html
<div class="example-card">
  <div class="example-header">
    <h3 class="example-title">Example Title</h3>
    <div class="example-meta">
      <span class="badge">Category</span>
      <span class="badge badge-beginner">Difficulty</span>
    </div>
  </div>
  <p class="example-use-case">When to use this...</p>

  <div class="example-wasp">
    <div class="wasp-box wasp-who">
      <div class="wasp-label">W - Who (Role)</div>
      <div>Content...</div>
    </div>
    <div class="wasp-box wasp-action">
      <div class="wasp-label">A - Action (Task)</div>
      <div>Content...</div>
    </div>
    <div class="wasp-box wasp-situation">
      <div class="wasp-label">S - Situation (Background)</div>
      <div>Content...</div>
    </div>
    <div class="wasp-box wasp-pattern">
      <div class="wasp-label">P - Pattern (Style)</div>
      <div>Content...</div>
    </div>
  </div>

  <div class="example-prompt">
    <strong>Full Prompt:</strong><br><br>
    Complete prompt text here...
    <button class="btn btn-copy" onclick="copyToClipboard(this.previousElementSibling.textContent)">📋 Copy</button>
  </div>
</div>
```

### Other Reusable Components

- **Accordion**: `.accordion` with `.accordion-header` and `.accordion-content`
- **Cards**: `.card` for content containers
- **Alerts**: `.alert`, `.alert-success`, `.alert-warning`, `.alert-error`
- **Badges**: `.badge`, `.badge-beginner`, `.badge-intermediate`, `.badge-advanced`
- **Buttons**: `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-copy`
- **Grid layouts**: `.grid`, `.grid-2`, `.grid-3`

See components.css for full component library.

## Content Source Files

All written content exists in markdown files in the root directory:

- **PRD-AI-Prompting-Manual.md** - Complete product requirements and specifications
- **AI-Prompting-FAQ.md** - 70 Q&As ready for FAQ page
- **Talk-Outline-AI-Prompting.md** - Presentation structure and examples
- **visual-aids-index.md** - Guide to using SVG visual aids

Visual assets (SVG files) are in root directory with `visual-*.svg` naming pattern. They should be moved to `assets/images/` for production.

## Development Workflow

### Adding New Content Pages

1. Copy existing page structure from `pages/getting-started.html` as template
2. Update paths (add `../` prefix for CSS/JS in pages/ directory)
3. Add content from source markdown files
4. Add `Storage.markVisited('page-id')` script at bottom
5. Test locally with `python3 -m http.server 8000`
6. Verify mobile responsiveness (test at 320px, 768px, 1024px)

### Modifying Styles

1. Identify correct CSS module (variables, components, layout, etc.)
2. Use existing CSS variables from variables.css when possible
3. Follow BEM-style naming for new components
4. Test print styles if modifying reference materials
5. Test across breakpoints

### JavaScript Changes

1. Modules are independent - changes to one shouldn't affect others
2. Always maintain backward compatibility with localStorage schema
3. Test features with and without localStorage support
4. Verify mobile menu functionality after navigation changes

## Deployment

This is a **pure static HTML site** with zero dependencies. It works on any hosting platform.

### Quick Deploy Options

**Netlify (Recommended - Easiest):**
1. Drag entire project folder to https://app.netlify.com
2. Site is live in ~30 seconds
3. No configuration needed - Netlify auto-detects HTML

**GitHub Pages (Free for Public Repos):**
1. Push to GitHub repository
2. Settings → Pages → Select branch `main`, folder `/` (root)
3. Site live at `username.github.io/repo-name`
4. No configuration needed

**Vercel (Alternative):**
```bash
npm install -g vercel
vercel
# Follow prompts - live in 30 seconds
```

**Any Static Host:**
Upload all files via FTP/SFTP. Works on:
- Apache servers
- Nginx servers
- AWS S3 + CloudFront
- Azure Static Web Apps
- Any web hosting with HTML support

### Pre-Deployment Checklist

- ✓ All 10 pages (1 homepage + 9 content pages) linked correctly
- ✓ Navigation shows both CARE and WASP frameworks
- ✓ All CTAs use consistent styling (margin-bottom: 48px, min-width: 250px)
- ✓ Page titles say "CARE & BAIT Guide" (not "WASP & BAIT Guide")
- ✓ Footers say "CARE & BAIT Guide" (not "WASP & BAIT Guide")
- ✓ Mobile menu functional
- ✓ Copy buttons working on all examples
- ✓ Progress tracking functioning (localStorage)
- ✓ No console errors
- ✓ Tested in Chrome, Safari, Firefox, Edge
- ✓ Print test for reference materials
- ✓ BAIT checklist works with both CARE and WASP

### Why No Build Process?

This site intentionally avoids build tools for:
- **Instant deployment** - Upload files, done
- **Easy editing** - Edit HTML directly, no compilation
- **Zero dependencies** - No npm, no Node.js required
- **Maximum compatibility** - Works on any host
- **Fast page loads** - No bundle overhead
- **Simple maintenance** - What you see is what deploys

## Testing

### Browser Compatibility

Tested and supported:
- Chrome (last 2 versions)
- Safari (last 2 versions)
- Firefox (last 2 versions)
- Edge (last 2 versions)
- Mobile Safari (iOS 13+)
- Chrome Mobile (Android 8+)

### Manual Testing Checklist

1. **Navigation**: Mobile menu, sidebar links, progress tracking
2. **Interactivity**: Accordions, filters, search, copy buttons
3. **Forms**: Prompt builder character counters, validation
4. **Storage**: Progress persistence, favorites, saved prompts
5. **Responsive**: Test at 320px, 768px, 1024px widths
6. **Print**: Reference materials, examples
7. **Accessibility**: Keyboard navigation, screen reader labels

### Performance Targets

- First Contentful Paint: <1.5s
- Page Load: <3s on 3G
- No external dependencies (zero network requests except assets)

## Important Notes

### localStorage Schema

Progress data stored at key `waspBaitProgress`:
```javascript
{
  sectionsVisited: [],      // Array of page IDs
  promptsCreated: 0,         // Count of prompts created
  templatesUsed: 0,          // Count of templates used
  startDate: "ISO date",     // First visit timestamp
  favorites: [],             // Array of favorited item IDs
  savedPrompts: []           // Array of saved prompt objects
}
```

Do not change this schema without migration code - users' progress would be lost.

### Accessibility Requirements

This site is WCAG 2.1 AA compliant. Maintain:
- Semantic HTML
- Skip navigation link
- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast ratio ≥4.5:1
- Alt text on all images
- Focus indicators

### Content Guidelines

- Examples should include all 4 WASP components
- Include copy button on all prompt examples
- Add difficulty badge (beginner/intermediate/advanced)
- Provide use case description for each example
- Show expected output where helpful
- Include 3-5 customization tips per example

## Common Tasks

### Add a new example to examples.html

1. Copy example-card HTML structure
2. Fill in title, category, difficulty badge
3. Complete all 4 WASP boxes with color classes
4. Write full prompt in example-prompt section
5. Add copy button
6. Include expected output (optional but recommended)

### Update tool comparison (getting-started.html)

Content is in getting-started.html:111-200. Update ChatGPT and Claude sections with:
- Current model names and versions
- Pricing (free tier and paid tier features)
- File upload limits
- New features (web search, memory, etc.)

### Modify progress tracking

Edit storage.js:100-105. Update `totalSections` constant if adding/removing trackable pages.

### Batch update all pages

Use provided bash scripts:
- `update-all-pages.sh` - Add new CSS/JS files
- `add-reading-times.sh` - Add reading time estimates
- `apply-all-fixes.sh` - Apply multiple fixes

All scripts modify files in `pages/` directory using `sed`.

### Maintaining Navigation/Header/Footer Across Pages

The site intentionally duplicates header/nav/footer HTML across all 10 pages for:
- **SEO** - All links visible to search engines in raw HTML
- **Performance** - No JavaScript fetch delays or FOUC
- **Accessibility** - Works perfectly without JavaScript
- **Reliability** - No component loading failures
- **Simplicity** - What you see is what you deploy

**To Update Navigation:**

**Option 1: Use Bash Scripts (Recommended)**
```bash
./update-all-pages.sh  # Updates all pages with consistent nav
```

**Option 2: Find & Replace in Editor**
- VS Code: `Cmd+Shift+F` (Find in Files)
- Search in: `pages/` directory
- Find: [old navigation HTML]
- Replace: [new navigation HTML]
- Replace All

**Option 3: Manual Update**
If changing just one link:
1. Open all 10 files (index.html + pages/*.html)
2. Make identical change in each
3. Takes ~5 minutes

**Maintenance Reality:**
- Navigation changes ~once every 2-3 months
- Takes 5 minutes with find/replace
- NOT a maintenance burden worth solving with components
- Duplication is intentional and beneficial

**Why Not Components?**
We evaluated JavaScript component loading but rejected it because:
- ❌ Degrades SEO (nav not in initial HTML)
- ❌ Breaks accessibility (requires JavaScript)
- ❌ Adds 1-2 second FOUC on page load
- ❌ Introduces fetch failures as failure mode
- ❌ 10x testing complexity
- ❌ Solves a non-problem (nav rarely changes)

Keep it simple. Embrace the static approach.
