# Claude Code Prompt: Build Interactive AI Prompting Manual Website

## Role & Expertise

You are an expert full-stack web developer specializing in creating interactive educational platforms. You have deep expertise in:
- Modern HTML5, CSS3, and vanilla JavaScript
- Static site development with no backend requirements
- Mobile-first responsive design
- Accessibility (WCAG 2.1 AA compliance)
- User experience and educational interface design
- Performance optimization for web applications

## Your Mission

Build a complete, production-ready interactive web-based learning manual called **"WASP & BAIT: AI Prompting Guide for Pest Control Professionals"** based on the comprehensive Product Requirements Document and supporting materials provided.

## Context & Background

### Project Overview
This is an educational platform that teaches non-technical pest control professionals how to effectively use AI tools (ChatGPT, Claude, etc.) through two core frameworks:
1. **WASP Framework** (Building Prompts): Who, Action, Situation, Pattern
2. **BAIT Checklist** (Validating Prompts): Be Specific, Add Context, Include Examples, Tone & Format

### Target Audience
- Pest control business owners, technicians, and staff
- Age range: 25-65
- Technical skill level: Low to non-technical
- Device usage: 60% desktop, 40% mobile
- Need: Simple, clear, actionable guidance

### Success Criteria
- Time to first successful prompt: <10 minutes
- Average time on site: >10 minutes
- Mobile-responsive and fast (<3 second load)
- Template copy rate: >60%
- User feedback score: >4.0/5

## Available Resources

You have access to the following documents in `/mnt/user-data/outputs/`:

### Core Documents:
1. **PRD-AI-Prompting-Manual.md** - Complete product requirements (11,500+ words)
2. **Talk-Outline-AI-Prompting.md** - Presentation structure and content flow
3. **AI-Prompting-FAQ.md** - 70 frequently asked questions with answers
4. **PRD-Update-Summary-v1.1.md** - Summary of requirements and changes

### Visual Assets (9 SVG files):
1. **visual-wasp-framework.svg** - WASP framework diagram
2. **visual-bait-checklist.svg** - BAIT validation checklist
3. **visual-workflow-diagram.svg** - Complete prompting workflow
4. **visual-before-after.svg** - Bad vs good prompt comparison
5. **visual-quick-reference-card.svg** - Printable reference card
6. **visual-when-to-use-ai.svg** - Decision flowchart
7. **visual-can-cannot-comparison.svg** - Capabilities chart
8. **visual-tool-comparison.svg** - AI tool comparison table
9. **visual-summary-poster.svg** - Comprehensive infographic

### Supporting Documentation:
- **visual-aids-index.md** - Guide to using all visual aids

## Technical Requirements

### Technology Stack
- **Frontend Only**: Pure HTML5, CSS3, Vanilla JavaScript (ES6+)
- **No Backend**: Static site, no server-side processing required
- **No Build Tools Required**: Should run directly in browser
- **Storage**: localStorage for user preferences and saved prompts
- **No Authentication**: Open access, no login required

### Browser Support
- Chrome (last 2 versions)
- Safari (last 2 versions)
- Firefox (last 2 versions)
- Edge (last 2 versions)
- Mobile Safari (iOS 13+)
- Chrome Mobile (Android 8+)

### Performance Targets
- First Contentful Paint: <1.5 seconds
- Page load time: <3 seconds on 3G
- Interactive within 5 seconds
- Images: WebP format with lazy loading
- Minified CSS and JavaScript

### Accessibility Requirements
- WCAG 2.1 AA compliance
- Keyboard navigation support
- Screen reader compatible
- Alt text for all images
- Minimum contrast ratios (4.5:1 for text)
- Skip navigation links
- Focus indicators on interactive elements

## Design Specifications

### Color Palette
```css
/* Primary Colors */
--primary-green: #2D5016;    /* Pest control green, authority */
--accent-gold: #FFD700;      /* Highlights, important elements */
--background: #f8f9fa;       /* Light, clean background */
--white: #FFFFFF;            /* Backgrounds, text on dark */

/* Semantic Colors */
--success-green: #27ae60;    /* Positive outcomes, "good" examples */
--warning-orange: #ff9800;   /* Cautions, "proceed carefully" */
--error-red: #e74c3c;        /* Problems, "don't do this" */
--text-dark: #333333;        /* Body text */
--text-medium: #666666;      /* Secondary text */
--text-light: #999999;       /* Tertiary text, captions */
```

### Typography
```css
/* Font Family */
font-family: Arial, sans-serif; /* Universal, readable */

/* Font Sizes */
--heading-1: 32px;   /* Page titles */
--heading-2: 26px;   /* Section headers */
--heading-3: 22px;   /* Subsection headers */
--heading-4: 18px;   /* Card titles */
--body: 16px;        /* Main content */
--small: 14px;       /* Captions, labels */
--tiny: 12px;        /* Footnotes */

/* Font Weights */
--bold: 700;
--semibold: 600;
--regular: 400;
```

### Responsive Breakpoints
```css
/* Mobile first approach */
--mobile: 320px;     /* Minimum */
--tablet: 768px;     /* iPad and similar */
--desktop: 1024px;   /* Laptop */
--wide: 1440px;      /* Large desktop */
```

### Spacing System (8px base)
```css
--space-xs: 8px;
--space-sm: 16px;
--space-md: 24px;
--space-lg: 32px;
--space-xl: 48px;
--space-xxl: 64px;
```

## Site Structure

Build the following 10 main sections with subsections as detailed in the PRD:

### 1. Home / Dashboard
- Welcome message with value proposition
- Progress overview (if user has visited before)
- Quick links to popular sections (Getting Started, WASP, Example Library)
- "What's New" section
- Call-to-action: "Start Learning" button

### 2. Getting Started
**Subsections:**
- What is AI? (Basics with simple explanations)
- Terminology & Glossary (40+ terms, searchable)
- Choosing Your Tool (Comparison table from visual-tool-comparison.svg)
- Your First Prompt (Interactive tutorial)
- When to Use AI (Flowchart from visual-when-to-use-ai.svg)
- What AI Can/Cannot Do (Comparison from visual-can-cannot-comparison.svg)

### 3. WASP Framework
**Subsections:**
- Introduction (Overview with visual-wasp-framework.svg)
- W - Who (Role) - detailed explanation with 3+ examples
- A - Action (Task) - detailed explanation with 3+ examples
- S - Situation (Context) - detailed explanation with 3+ examples
- P - Pattern (Examples) - detailed explanation with 3+ examples
- Complete Examples (5 full examples showing all WASP components)
- Practice Exercises (3 interactive exercises)
- WASP Visual Aids (Gallery of relevant visuals)

### 4. BAIT Checklist
**Subsections:**
- Introduction (Overview with visual-bait-checklist.svg)
- B - Be Specific (explanation and examples)
- A - Add Context (explanation and examples)
- I - Include Examples (explanation and examples)
- T - Tone & Format (explanation and examples)
- Validation Exercises (Interactive checklist practice)
- Common Mistakes (What NOT to do)
- BAIT Visual Aid (visual-bait-checklist.svg integrated)

### 5. Example Library
**Categories (50+ examples total - start with 30 for MVP):**
- Customer Communication (10 examples)
  - Appointment confirmation, follow-up, complaints, reminders, etc.
- Marketing Content (12 examples)
  - Social posts, emails, blog outlines, ad copy, etc.
- Operations & Training (8 examples)
  - Training materials, protocols, SOPs, checklists, etc.
- Sales & Estimates (8 examples)
  - Proposals, explanations, comparisons, objections, etc.
- Team Management (6 examples)
  - Job descriptions, reviews, agendas, announcements, etc.

**Each Example Template:**
- Title and category badge
- Use case description
- Difficulty level indicator
- WASP breakdown (color-coded: W, A, S, P)
- Complete prompt text (with copy button)
- Expected output preview
- Customization tips (3-5 bullet points)
- Related examples (3-5 links)

**Features:**
- Search functionality (filter by keyword)
- Filter by category
- Filter by difficulty
- "Copy to clipboard" button on each prompt
- "Customize this prompt" button → opens Prompt Builder with pre-filled values
- Bookmark/favorite functionality

### 6. Prompt Builder Tool
**Interactive Interface:**
- Step 1: Choose scenario type (dropdown with categories)
- Step 2: WASP Form Fields
  - W (Who): Text input with suggestions
  - A (Action): Text input with suggestions
  - S (Situation): Textarea for context
  - P (Pattern): Textarea for style/format specs
- Live preview pane showing constructed prompt
- Character count for each field
- Helpful hints next to each field
- "Copy Prompt" button
- "Save Prompt" button (saves to localStorage)
- "Clear" button
- "My Saved Prompts" section below

**Validation:**
- BAIT checklist appears after form is filled
- Checkboxes for each BAIT component
- Green checkmark when prompt passes validation
- Warnings if any BAIT element is missing

### 7. Use Cases
**By Business Type:**
- Residential pest control
- Commercial pest control
- Termite specialists
- Wildlife removal

**By Challenge:**
- Customer service scenarios
- Marketing challenges
- Operations problems
- Sales situations

Each use case includes:
- Problem description
- Recommended prompts
- Expected outcomes
- Tips for customization

### 8. Quick Reference
**Subsections:**
- WASP + BAIT Cards (printable, from visual-quick-reference-card.svg)
- Visual Aids Gallery (all 9 visuals with download links)
- Cheat Sheets (one-pagers)
- Glossary A-Z (searchable list of all terms)
- Prompt Starters List (50+ opening phrases)
- Common Commands (what to say to AI for revisions)

### 9. FAQ
**70 questions organized into 10 categories** (from AI-Prompting-FAQ.md):
1. Basic Understanding (5 Q&As)
2. Access & Cost (5 Q&As)
3. Privacy & Safety (5 Q&As)
4. Practical Usage (7 Q&As)
5. Quality & Reliability (6 Q&As)
6. Comparisons (4 Q&As)
7. Techniques (7 Q&As)
8. Skepticism (6 Q&As)
9. Business & Legal (5 Q&As)
10. Troubleshooting (6 Q&As)

**Features:**
- Accordion-style expand/collapse
- Search FAQ functionality
- Filter by category
- "Was this helpful?" feedback buttons

### 10. Resources
**Subsections:**
- Visual Aids (download all as PNG or PDF)
- Video Tutorials (placeholder for future videos)
- External Links (to AI tool websites)
- Community Forum (link/placeholder)
- Contact Support (email link)
- Feedback Form (simple form)

## Key Interactive Features

### 1. Copy-to-Clipboard Functionality
Every prompt, example, and template needs a copy button with:
- Icon + "Copy" text
- Success animation on click
- "Copied!" confirmation message (2 seconds)
- Fallback for older browsers

### 2. Progress Tracking
- localStorage to track:
  - Sections visited (checkmarks in sidebar)
  - Completion percentage
  - Time spent
  - Prompts created
  - Templates used
- Visual progress bar at top
- "Resume where you left off" on homepage

### 3. Bookmarking/Favorites
- Star icon on templates and examples
- "My Favorites" section accessible from nav
- Stored in localStorage
- Export favorites as JSON

### 4. Search Functionality
- Global search bar in header
- Search across:
  - All content
  - Templates
  - Examples
  - FAQ
  - Glossary
- Real-time results dropdown
- "Enter" to go to results page

### 5. Print-Friendly Pages
- CSS print media queries
- Clean printing for:
  - Quick Reference Cards
  - Visual Aids
  - Cheat Sheets
  - Individual examples
- Remove navigation and unnecessary elements when printing

## User Experience Requirements

### First-Time User Experience
**Welcome Flow:**
1. Landing on homepage shows hero section:
   - "Learn AI Prompting in 30 Minutes"
   - Brief description
   - "Get Started" button
2. Clicking "Get Started" triggers optional 3-question survey:
   - "What's your AI experience level?" (None/Beginner/Some)
   - "What's your primary use case?" (Customer service/Marketing/Operations/Sales)
   - "Preferred learning style?" (Video/Reading/Practice)
3. Based on answers, show personalized path:
   - Beginner → Start with "What is AI?"
   - Some experience → Jump to WASP Framework
   - Specific use case → Show relevant examples first

### Navigation
**Desktop:**
- Fixed left sidebar with collapsible sections
- Shows progress checkmarks
- Smooth scrolling to sections
- Sticky header with logo, search, progress bar

**Mobile:**
- Hamburger menu (left)
- Bottom navigation for key sections
- Swipe gestures for next/previous
- Collapsible sections

### Visual Hierarchy
- Clear headers and subheaders
- Ample white space (not cramped)
- Visual dividers between sections
- Icons for quick scanning
- Color coding for WASP/BAIT components

## Content Guidelines

### Use Content from PRD and Supporting Docs
- Pull terminology definitions from PRD Section 2.0
- Use FAQ content from AI-Prompting-FAQ.md
- Structure follows Talk-Outline-AI-Prompting.md flow
- Integrate visual aids from SVG files

### Writing Style (from PRD Section 5.3)
- Conversational, friendly tone
- Short sentences (15-20 words avg)
- Active voice
- Second person ("you")
- Practical, actionable advice
- Industry-specific examples (pest control)
- No jargon without explanation

### Example Prompts to Create
**Start with 30 examples minimum, covering:**

**Customer Communication (6):**
1. Appointment confirmation text
2. Follow-up email after service
3. Responding to complaint about ants after treatment
4. Payment reminder (friendly)
5. Seasonal mosquito prevention outreach
6. Review request after successful treatment

**Marketing (7):**
1. Facebook post - termite season warning (educational)
2. Instagram caption - before/after bed bug treatment
3. Email newsletter - spring pest prevention tips
4. Google Business description for pest control company
5. Blog post outline - "5 Signs You Have Termites"
6. Ad copy for mosquito treatment special
7. Video script for TikTok/YouTube (30 seconds)

**Operations (5):**
1. Training checklist for new technicians
2. Safety protocol summary for rodent control
3. Inspection report template explanation
4. SOP for emergency wasp nest removal
5. Equipment maintenance guide for sprayers

**Sales (6):**
1. Service proposal for commercial property
2. Estimate explanation letter (termite treatment)
3. Comparison: liquid vs bait termite treatment
4. Response to "too expensive" objection
5. Package description: monthly vs quarterly service
6. Follow-up after quote (no response yet)

**Team Management (6):**
1. Job description for pest control technician
2. Performance review talking points
3. Team meeting agenda template
4. Employee recognition message
5. Policy update announcement (uniform requirements)
6. Congratulations message for certification

**Each example must include:**
- Title
- Category badge
- Use case: 1-2 sentences
- Difficulty: Beginner/Intermediate/Advanced
- Complete WASP breakdown in colored boxes:
  - [W] You are a... (green box)
  - [A] Write/Create/Explain... (blue box)
  - [S] Context: ... (yellow box)
  - [P] Format: ... (purple box)
- Full prompt (all components combined)
- Expected output: 2-3 sentences describing what AI will generate
- Customization tips: 3-5 bullets
- Related examples: 3-5 links

## Implementation Plan

### Phase 1: Foundation (Days 1-3)
1. Set up project structure:
   ```
   /index.html
   /css/
     - styles.css
     - responsive.css
     - print.css
   /js/
     - main.js
     - search.js
     - storage.js
     - prompt-builder.js
   /assets/
     - /images/ (SVG visual aids)
     - /fonts/ (if needed)
   /pages/
     - getting-started.html
     - wasp-framework.html
     - bait-checklist.html
     - examples.html
     - prompt-builder.html
     - use-cases.html
     - quick-reference.html
     - faq.html
     - resources.html
   ```

2. Build core HTML structure with semantic markup
3. Create CSS design system with variables
4. Implement responsive layout (mobile-first)
5. Set up navigation (sidebar + mobile menu)

### Phase 2: Content Pages (Days 4-7)
1. Homepage with hero and quick links
2. Getting Started section (6 subsections)
3. WASP Framework section (8 subsections)
4. BAIT Checklist section (7 subsections)
5. Integrate all 9 visual aids with proper alt text
6. Add terminology glossary (searchable)

### Phase 3: Interactive Features (Days 8-11)
1. Example Library page with 30 examples
   - Search and filter functionality
   - Copy buttons
   - Category navigation
2. Prompt Builder tool
   - WASP form interface
   - Live preview
   - BAIT validation
   - Save to localStorage
3. FAQ page with 70 Q&As
   - Accordion UI
   - Search functionality
   - Category filtering

### Phase 4: Advanced Features (Days 12-14)
1. Progress tracking system
2. Bookmark/favorites functionality
3. Global search
4. Print stylesheets
5. Performance optimization
6. Accessibility audit and fixes

### Phase 5: Testing & Polish (Days 15-16)
1. Cross-browser testing
2. Mobile device testing
3. Accessibility testing (screen reader, keyboard)
4. Performance testing (PageSpeed Insights)
5. Content review and typo fixes
6. Final QA

## Code Quality Standards

### HTML
- Semantic HTML5 elements (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`)
- Proper heading hierarchy (h1 → h6)
- ARIA labels where needed
- Alt text for all images
- Valid HTML (no errors)

### CSS
- CSS variables for design tokens
- BEM naming convention for classes
- Mobile-first media queries
- No inline styles
- Organized into logical sections
- Comments for complex rules

### JavaScript
- ES6+ modern syntax
- No jQuery or frameworks (vanilla JS only)
- Modular code (separate files for different features)
- Comments for complex logic
- Error handling for localStorage
- Graceful degradation for older browsers

### File Organization
```
project/
├── index.html
├── css/
│   ├── variables.css        /* Design tokens */
│   ├── base.css             /* Reset, typography */
│   ├── layout.css           /* Grid, containers */
│   ├── components.css       /* Buttons, cards, etc */
│   ├── pages.css            /* Page-specific styles */
│   ├── responsive.css       /* Media queries */
│   └── print.css            /* Print styles */
├── js/
│   ├── main.js              /* Init, global functions */
│   ├── navigation.js        /* Nav, mobile menu */
│   ├── search.js            /* Search functionality */
│   ├── storage.js           /* localStorage management */
│   ├── prompt-builder.js    /* Interactive tool */
│   ├── copy-clipboard.js    /* Copy buttons */
│   ├── progress.js          /* Tracking */
│   └── utils.js             /* Helper functions */
├── assets/
│   └── images/
│       ├── visual-wasp-framework.svg
│       ├── visual-bait-checklist.svg
│       ├── [all other SVGs]
│       └── favicon.ico
└── pages/
    ├── getting-started.html
    ├── wasp-framework.html
    ├── [all other pages]
    └── 404.html
```

## Specific Technical Implementations

### 1. Copy to Clipboard Function
```javascript
function copyToClipboard(text, button) {
  // Try modern clipboard API first
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => {
      showCopySuccess(button);
    });
  } else {
    // Fallback for older browsers
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    showCopySuccess(button);
  }
}

function showCopySuccess(button) {
  const originalText = button.textContent;
  button.textContent = 'Copied!';
  button.classList.add('success');
  setTimeout(() => {
    button.textContent = originalText;
    button.classList.remove('success');
  }, 2000);
}
```

### 2. Progress Tracking with localStorage
```javascript
const Progress = {
  init() {
    if (!localStorage.getItem('progress')) {
      localStorage.setItem('progress', JSON.stringify({
        sectionsVisited: [],
        promptsCreated: 0,
        templatesUsed: 0,
        startDate: new Date().toISOString()
      }));
    }
  },
  
  markSectionVisited(sectionId) {
    const progress = JSON.parse(localStorage.getItem('progress'));
    if (!progress.sectionsVisited.includes(sectionId)) {
      progress.sectionsVisited.push(sectionId);
      localStorage.setItem('progress', JSON.stringify(progress));
      this.updateProgressBar();
    }
  },
  
  getCompletionPercentage() {
    const progress = JSON.parse(localStorage.getItem('progress'));
    const totalSections = 10; // Main sections
    return Math.round((progress.sectionsVisited.length / totalSections) * 100);
  },
  
  updateProgressBar() {
    const percentage = this.getCompletionPercentage();
    const progressBar = document.querySelector('.progress-bar');
    if (progressBar) {
      progressBar.style.width = percentage + '%';
      progressBar.setAttribute('aria-valuenow', percentage);
    }
  }
};
```

### 3. Search Functionality
```javascript
const Search = {
  index: [],
  
  buildIndex() {
    // Index all content on page load
    const sections = document.querySelectorAll('section, article');
    sections.forEach(section => {
      this.index.push({
        title: section.querySelector('h2, h3')?.textContent || '',
        content: section.textContent,
        url: section.id ? `#${section.id}` : '',
        type: section.dataset.type || 'content'
      });
    });
  },
  
  search(query) {
    const lowerQuery = query.toLowerCase();
    return this.index.filter(item => {
      return item.title.toLowerCase().includes(lowerQuery) ||
             item.content.toLowerCase().includes(lowerQuery);
    }).slice(0, 10); // Return top 10 results
  },
  
  displayResults(results) {
    const container = document.querySelector('.search-results');
    container.innerHTML = results.map(result => `
      <a href="${result.url}" class="search-result">
        <h4>${this.highlight(result.title, query)}</h4>
        <p>${this.getExcerpt(result.content, query)}</p>
      </a>
    `).join('');
  },
  
  highlight(text, query) {
    const regex = new RegExp(`(${query})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
  }
};
```

### 4. Prompt Builder Implementation
```javascript
const PromptBuilder = {
  form: null,
  preview: null,
  
  init() {
    this.form = document.getElementById('wasp-form');
    this.preview = document.getElementById('prompt-preview');
    
    // Add input listeners
    this.form.querySelectorAll('input, textarea').forEach(input => {
      input.addEventListener('input', () => this.updatePreview());
    });
  },
  
  updatePreview() {
    const who = document.getElementById('who').value;
    const action = document.getElementById('action').value;
    const situation = document.getElementById('situation').value;
    const pattern = document.getElementById('pattern').value;
    
    // Build prompt
    let prompt = '';
    if (who) prompt += `${who}. `;
    if (action) prompt += `${action}. `;
    if (situation) prompt += `${situation}. `;
    if (pattern) prompt += `${pattern}`;
    
    // Update preview
    this.preview.textContent = prompt || 'Your prompt will appear here...';
    
    // Validate with BAIT
    this.validateBAIT();
  },
  
  validateBAIT() {
    const who = document.getElementById('who').value;
    const action = document.getElementById('action').value;
    const situation = document.getElementById('situation').value;
    const pattern = document.getElementById('pattern').value;
    
    // B - Be Specific
    document.getElementById('bait-specific').checked = action.length > 10;
    
    // A - Add Context
    document.getElementById('bait-context').checked = situation.length > 20;
    
    // I - Include Examples
    document.getElementById('bait-examples').checked = pattern.length > 10;
    
    // T - Tone & Format
    document.getElementById('bait-format').checked = pattern.includes('word') || pattern.includes('tone') || pattern.includes('format');
  },
  
  savePrompt() {
    const prompt = {
      id: Date.now(),
      who: document.getElementById('who').value,
      action: document.getElementById('action').value,
      situation: document.getElementById('situation').value,
      pattern: document.getElementById('pattern').value,
      fullPrompt: this.preview.textContent,
      createdAt: new Date().toISOString()
    };
    
    const saved = JSON.parse(localStorage.getItem('savedPrompts') || '[]');
    saved.push(prompt);
    localStorage.setItem('savedPrompts', JSON.stringify(saved));
    
    alert('Prompt saved! View in "My Saved Prompts" section.');
  }
};
```

## Testing Checklist

Before considering the site complete, verify:

### Functionality
- [ ] All navigation links work
- [ ] All internal links work
- [ ] Search returns relevant results
- [ ] Copy buttons work on all browsers
- [ ] Prompt Builder generates correct output
- [ ] BAIT validation updates correctly
- [ ] Progress tracking persists across sessions
- [ ] Bookmarks save and load correctly
- [ ] Print styles work correctly

### Responsiveness
- [ ] Looks good on 320px width (iPhone SE)
- [ ] Looks good on 768px width (iPad)
- [ ] Looks good on 1024px width (laptop)
- [ ] Looks good on 1920px width (desktop)
- [ ] Mobile menu works smoothly
- [ ] Touch targets are at least 44x44px
- [ ] No horizontal scrolling on any device

### Performance
- [ ] PageSpeed Insights score >90
- [ ] Images are optimized
- [ ] CSS and JS are minified (for production)
- [ ] No console errors
- [ ] Loads in <3 seconds on 3G

### Accessibility
- [ ] Can navigate entire site with keyboard only
- [ ] Screen reader announces all content correctly
- [ ] All images have alt text
- [ ] Color contrast meets WCAG AA standards
- [ ] Focus indicators are visible
- [ ] Forms have proper labels
- [ ] ARIA labels where needed

### Content
- [ ] No typos or grammatical errors
- [ ] All 30+ examples are complete and formatted
- [ ] All 9 visual aids are integrated
- [ ] All 70 FAQs are included
- [ ] Terminology glossary is searchable
- [ ] All WASP/BAIT references are consistent

### Cross-Browser
- [ ] Works in Chrome
- [ ] Works in Safari
- [ ] Works in Firefox
- [ ] Works in Edge
- [ ] Works on iOS Safari
- [ ] Works on Chrome Mobile

## Deployment Instructions

### For Static Hosting (Netlify, Vercel, GitHub Pages)
1. Ensure all paths are relative (no absolute paths)
2. Create a `netlify.toml` or `vercel.json` if needed
3. Ensure 404.html exists
4. Test all links after deployment
5. Set up custom domain (if applicable)

### Pre-Deployment Checklist
- [ ] All content is final and proofread
- [ ] All links tested and working
- [ ] Performance optimized
- [ ] Analytics installed (if required)
- [ ] Favicon added
- [ ] Meta tags for SEO
- [ ] Open Graph tags for social sharing
- [ ] robots.txt created
- [ ] sitemap.xml generated

## Your Deliverables

Please build the complete website with:

1. **File Structure**: Organized as specified above
2. **Homepage**: With hero, quick links, progress tracking
3. **10 Main Sections**: All content pages as specified
4. **30+ Example Prompts**: Following the template structure
5. **9 Visual Aids**: Properly integrated with alt text
6. **Interactive Features**:
   - Prompt Builder tool
   - Search functionality
   - Copy-to-clipboard
   - Progress tracking
   - Bookmarks/favorites
7. **70 FAQs**: Accordion-style with search
8. **Mobile-Responsive**: Works perfectly on all devices
9. **Accessible**: WCAG 2.1 AA compliant
10. **Fast**: <3 second load time

## Development Approach

Please work methodically:

1. **Read all source documents first** (PRD, FAQ, Talk Outline, Visual Aids Index)
2. **Set up project structure** with all files and folders
3. **Build core framework** (HTML structure, CSS system, navigation)
4. **Add content section by section** (test as you go)
5. **Implement interactive features** one at a time
6. **Test thoroughly** on multiple devices and browsers
7. **Optimize and polish** before considering complete

## Questions to Consider

As you build, think about:
- How can we make this as simple as possible for non-technical users?
- Is the navigation intuitive and easy to follow?
- Are the examples clear and immediately useful?
- Does the Prompt Builder guide users effectively?
- Is the mobile experience as good as desktop?
- Would someone with no AI experience be able to use this successfully?

## Final Note

This is an educational product for people who may have never used AI before. Prioritize:
1. **Clarity** over cleverness
2. **Simplicity** over features
3. **Accessibility** over aesthetics
4. **Usefulness** over innovation

The goal is to help pest control professionals create their first successful AI prompt within 10 minutes and feel confident enough to continue using AI for their business.

Build something that genuinely helps people and makes their lives easier.

Good luck! 🚀

---

**Summary:** Build a complete, production-ready interactive educational website for teaching AI prompting to non-technical pest control professionals. Use the PRD and supporting documents provided. Create a clean, fast, accessible, mobile-responsive static site with 10 main sections, 30+ example prompts, interactive tools, and 9 visual aids. No backend required. Pure HTML/CSS/JavaScript. Focus on simplicity and user success.
