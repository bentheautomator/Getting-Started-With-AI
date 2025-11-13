# Handoff: agents-coordinator → agents-ux-designer

Date: 2025-11-13
Task: Font Size Preference Control - Design Phase

## Context
We need to implement a site-wide font size preference control that allows users to choose between Small, Medium (default), and Large text sizes. This is an accessibility enhancement for the WASP & BAIT Guide static website.

## What I Need From You

### 1. Font Size Scale Definitions
Define three font size scales based on the current design system:

**Current font sizes (Medium - default)**:
- --heading-1: 32px
- --heading-2: 26px
- --heading-3: 22px
- --heading-4: 18px
- --body: 16px
- --small: 14px
- --tiny: 12px

**Please define**:
- Small scale (suggested base: 14px, ~87.5% of current)
- Large scale (suggested base: 18px, ~112.5% of current)

### 2. UI Component Design
Design the font size toggle component for the header:

**Requirements**:
- Location: Top-right corner of header
- Three buttons: S, M, L
- Active state styling (one button highlighted at a time)
- Inactive state styling
- Hover state styling
- Must fit alongside existing search bar and mobile menu toggle

**Design constraints**:
- Must work on screens as small as 320px width
- Buttons should be touch-friendly (minimum 44x44px tap target)
- Should use existing design tokens from variables.css:
  - Primary green: `#2D5016`
  - Accent gold: `#FFD700`
  - Background: `#f8f9fa`
  - White: `#FFFFFF`

### 3. CSS Structure
Provide:
- CSS class names for the component
- Body classes for font size states (e.g., `.font-size-small`)
- CSS custom property approach for font size overrides
- Responsive behavior (mobile, tablet, desktop)

### 4. Accessibility Requirements
Define:
- ARIA labels for buttons
- Focus indicator styling
- Keyboard navigation behavior
- Screen reader announcements
- Color contrast requirements (WCAG 2.1 AA minimum)

## Files Involved

**Current header structure (index.html)**:
```html
<header class="site-header">
  <div class="header-content">
    <a href="index.html" class="site-logo">🎯 CARE & BAIT</a>
    <div class="header-actions" style="display: flex; align-items: center; gap: 16px;">
      <div class="search-container"><!-- Search input --></div>
      <button class="mobile-menu-toggle">☰</button>
    </div>
  </div>
</header>
```

**Current CSS files**:
- `/Users/automator/git/bentheautomator/talks/Getting-Started-With-AI/css/variables.css` - Design tokens
- `/Users/automator/git/bentheautomator/talks/Getting-Started-With-AI/css/components.css` - UI components
- Will need new: `css/font-size-control.css` - Font size toggle styles

## Additional Context

**Project design system**:
- 8px spacing system (--space-xs through --space-xxl)
- Border radius: 4px (sm), 8px (md), 12px (lg)
- Shadows available: sm, md, lg
- Existing button styles in components.css use `.btn` class
- Mobile-first responsive approach

**Header constraints**:
- Fixed height: 64px (--header-height)
- Sticky positioning
- Must accommodate: Logo, Search, Font Size Toggle, Mobile Menu
- Search bar collapses on mobile

**User context**:
- Primary audience: Pest control professionals
- May include users who need larger text for accessibility
- ADHD-friendly design considerations (clear, not overwhelming)

## Questions/Blockers

1. Should the font size toggle be visible on mobile, or hidden to save space?
2. Should we animate font size transitions, or apply instantly?
3. Any concerns about text scaling breaking existing layouts?

## Expected Deliverables

1. **Font size scale definitions** (Small, Medium, Large)
2. **UI component mockup/specification** (can be described in markdown)
3. **CSS structure and class names**
4. **Accessibility specifications**
5. **Responsive behavior guidelines**

## Next Steps After Your Work
Your design specifications will be handed off to **agents-typescript-frontend** for implementation. They will:
- Create the CSS for font size scales
- Build the JavaScript module
- Update all 11 HTML pages with the toggle

## Timeline
Estimated: 1-2 hours for design phase

---

**Please provide your design specifications in a reply or in a new file at:**
`.claude/planning/font-size-control-design.md`
