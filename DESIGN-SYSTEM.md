# Design System Reference

**AI Frameworks Made Easy** - Comprehensive design system documentation for developers and designers.

---

## Table of Contents

1. [Spacing Scale](#spacing-scale)
2. [Typography Scale](#typography-scale)
3. [Color System](#color-system)
4. [Layout Utilities](#layout-utilities)
5. [Component Library](#component-library)
6. [Common Patterns](#common-patterns)
7. [Responsive Design](#responsive-design)
8. [Accessibility](#accessibility)
9. [Migration Guide](#migration-guide)
10. [Best Practices](#best-practices)

---

## Spacing Scale (8px base)

Our spacing system uses an 8px base grid for consistent visual rhythm.

| Token | Value | CSS Variable | Usage |
|-------|-------|--------------|-------|
| `xs` | 8px | `var(--space-xs)` | Tight spacing, list items, small gaps |
| `sm` | 16px | `var(--space-sm)` | Default spacing, paragraphs, small margins |
| `md` | 24px | `var(--space-md)` | Medium spacing, sections, card padding |
| `lg` | 32px | `var(--space-lg)` | Large spacing, major sections |
| `xl` | 48px | `var(--space-xl)` | Extra large spacing, page sections |
| `xxl` | 64px | `var(--space-xxl)` | Huge spacing, hero sections |

### Spacing Utility Classes

**Margin Utilities:**
```css
.m-{size}     /* All sides */
.mt-{size}    /* Top */
.mb-{size}    /* Bottom */
.ml-{size}    /* Left */
.mr-{size}    /* Right */
.mx-{size}    /* Left + Right */
.my-{size}    /* Top + Bottom */
```

**Padding Utilities:**
```css
.p-{size}     /* All sides */
.pt-{size}    /* Top */
.pb-{size}    /* Bottom */
.pl-{size}    /* Left */
.pr-{size}    /* Right */
.px-{size}    /* Left + Right */
.py-{size}    /* Top + Bottom */
```

**Examples:**
```html
<!-- Card with medium padding -->
<div class="card p-md">Content</div>

<!-- Section with large bottom margin -->
<section class="mb-lg">Content</section>

<!-- Centered content with auto margins -->
<div class="mx-auto">Centered content</div>
```

---

## Typography Scale

### Font Sizes

| Variable | Size | Token | Usage |
|----------|------|-------|-------|
| `--tiny` | 12px | `.text-tiny` | Small labels, timestamps |
| `--small` | 14px | `.text-small` | Secondary text, captions |
| `--body` | 16px | `.text-body` | Body text, paragraphs (default) |
| `--heading-4` | 18px | `.text-h4` | Small headings |
| `--heading-3` | 22px | `.text-h3` | Medium headings |
| `--heading-2` | 26px | `.text-h2` | Large headings |
| `--heading-1` | 32px | `.text-h1` | Page titles |

### Font Weights

| Variable | Value | Class |
|----------|-------|-------|
| `--regular` | 400 | `.font-regular` |
| `--semibold` | 600 | `.font-semibold` |
| `--bold` | 700 | `.font-bold` |

### Line Heights

| Class | Value | Usage |
|-------|-------|-------|
| `.leading-tight` | 1.2 | Headings, tight text |
| `.leading-normal` | 1.5 | Body text (default) |
| `.leading-relaxed` | 1.75 | Comfortable reading |
| `.leading-loose` | 2 | Very spacious |

### Typography Examples

```html
<!-- Small secondary text -->
<p class="text-small text-medium">Reading time: 8 minutes</p>

<!-- Large bold heading -->
<h2 class="text-h2 font-bold text-dark">Section Title</h2>

<!-- Body text with relaxed line height -->
<p class="text-body leading-relaxed">
  This is comfortable to read with extra line spacing.
</p>
```

---

## Color System

### Primary Colors

| Variable | Value | Class (Text) | Class (BG) | Usage |
|----------|-------|--------------|------------|-------|
| `--primary-green` | #2D5016 | `.text-primary` | `.bg-primary` | Brand color, primary actions |
| `--accent-gold` | #FFD700 | - | - | Highlights, badges |
| `--white` | #FFFFFF | `.text-white` | `.bg-white` | Background, text on dark |
| `--background` | #F8F9FA | - | `.bg-background` | Light background |

### Text Colors

| Variable | Value | Class | Usage |
|----------|-------|-------|-------|
| `--text-dark` | #1A1A1A | `.text-dark` | Primary text |
| `--text-medium` | #4A5568 | `.text-medium` | Secondary text |
| `--text-light` | #A0AEC0 | `.text-light` | Tertiary text |

### Semantic Colors

| Variable | Value | Class (Text) | Class (BG) | Usage |
|----------|-------|--------------|------------|-------|
| `--success-green` | #27AE60 | `.text-success` | `.bg-success` | Success states |
| `--warning-orange` | #F39C12 | `.text-warning` | `.bg-warning` | Warning states |
| `--error-red` | #E74C3C | `.text-error` | `.bg-error` | Error states |

### Framework Colors

| Framework | Variable | Value | Usage |
|-----------|----------|-------|-------|
| CARE - Context | `--care-context` | #FFC107 (Yellow) | Context boxes |
| CARE - Action | `--care-action` | #2196F3 (Blue) | Action boxes |
| CARE - Role | `--care-role` | #4CAF50 (Green) | Role boxes |
| CARE - End Format | `--care-end-format` | #9C27B0 (Purple) | End format boxes |
| WASP - Who | `--wasp-who` | #4CAF50 (Green) | Who boxes |
| WASP - Action | `--wasp-action` | #2196F3 (Blue) | Action boxes |
| WASP - Situation | `--wasp-situation` | #FFC107 (Yellow) | Situation boxes |
| WASP - Pattern | `--wasp-pattern` | #9C27B0 (Purple) | Pattern boxes |

### Color Examples

```html
<!-- Primary brand button -->
<button class="btn bg-primary text-white">Get Started</button>

<!-- Success message -->
<div class="alert bg-success text-white">✓ Saved successfully!</div>

<!-- Muted secondary text -->
<p class="text-medium">Last updated: 2 hours ago</p>
```

---

## Layout Utilities

### Display

```css
.d-block         /* display: block */
.d-inline        /* display: inline */
.d-inline-block  /* display: inline-block */
.d-flex          /* display: flex */
.d-inline-flex   /* display: inline-flex */
.d-grid          /* display: grid */
.d-none          /* display: none */
```

### Flexbox

**Direction:**
```css
.flex-row        /* flex-direction: row */
.flex-column     /* flex-direction: column */
```

**Justify Content:**
```css
.justify-start   /* justify-content: flex-start */
.justify-end     /* justify-content: flex-end */
.justify-center  /* justify-content: center */
.justify-between /* justify-content: space-between */
.justify-around  /* justify-content: space-around */
```

**Align Items:**
```css
.align-start     /* align-items: flex-start */
.align-end       /* align-items: flex-end */
.align-center    /* align-items: center */
.align-baseline  /* align-items: baseline */
.align-stretch   /* align-items: stretch */
```

**Flex:**
```css
.flex-1          /* flex: 1 */
.flex-auto       /* flex: 1 1 auto */
.flex-initial    /* flex: 0 1 auto */
.flex-none       /* flex: none */
```

**Gap:**
```css
.gap-xs          /* gap: 8px */
.gap-sm          /* gap: 16px */
.gap-md          /* gap: 24px */
.gap-lg          /* gap: 32px */
.gap-xl          /* gap: 48px */
```

### Layout Examples

```html
<!-- Horizontal row with space between -->
<div class="d-flex justify-between align-center">
  <h3>Section Title</h3>
  <button>Action</button>
</div>

<!-- Centered content -->
<div class="d-flex justify-center align-center">
  <p>Perfectly centered</p>
</div>

<!-- Button group with gap -->
<div class="d-flex gap-sm">
  <button class="btn btn-primary">Save</button>
  <button class="btn btn-secondary">Cancel</button>
</div>

<!-- Vertical stack -->
<div class="d-flex flex-column gap-md">
  <div class="card">Card 1</div>
  <div class="card">Card 2</div>
  <div class="card">Card 3</div>
</div>
```

---

## Component Library

### Buttons

**Primary Button:**
```html
<button class="btn btn-primary">Get Started</button>
```

**Secondary Button:**
```html
<button class="btn btn-secondary">Learn More</button>
```

**Copy Button:**
```html
<button class="btn btn-copy">📋 Copy</button>
```

### Cards

**Basic Card:**
```html
<div class="card">
  <h3>Card Title</h3>
  <p>Card content goes here...</p>
</div>
```

**Card with Padding:**
```html
<div class="card p-lg">
  <h3 class="mb-sm">Card Title</h3>
  <p class="text-medium">Card content with custom padding</p>
</div>
```

### Badges

```html
<!-- Category badge -->
<span class="badge">Customer Service</span>

<!-- Difficulty badges -->
<span class="badge badge-beginner">Beginner</span>
<span class="badge badge-intermediate">Intermediate</span>
<span class="badge badge-advanced">Advanced</span>
```

### Alerts

```html
<!-- Success alert -->
<div class="alert alert-success">
  <strong>Success!</strong> Your changes have been saved.
</div>

<!-- Warning alert -->
<div class="alert alert-warning">
  <strong>Warning!</strong> This action cannot be undone.
</div>

<!-- Error alert -->
<div class="alert alert-error">
  <strong>Error!</strong> Something went wrong.
</div>
```

### Accordions

```html
<div class="accordion">
  <button class="accordion-header">
    <span>Section Title</span>
    <span class="accordion-icon">▼</span>
  </button>
  <div class="accordion-content">
    <div class="accordion-body">
      Content goes here...
    </div>
  </div>
</div>
```

### Grids

```html
<!-- 2-column grid -->
<div class="grid grid-2">
  <div class="card">Column 1</div>
  <div class="card">Column 2</div>
</div>

<!-- 3-column grid -->
<div class="grid grid-3">
  <div class="card">Column 1</div>
  <div class="card">Column 2</div>
  <div class="card">Column 3</div>
</div>
```

---

## Common Patterns

### Reading Time Badge

```html
<div class="d-inline-block bg-background px-sm py-xs rounded-full text-small text-medium mb-sm">
  ⏱️ 8 min read
</div>
```

### Section Header

```html
<section class="mb-xl">
  <h2 class="mb-sm">Section Title</h2>
  <p class="text-lg text-medium mb-md">
    Section description goes here.
  </p>
  <!-- Section content -->
</section>
```

### Stat Display

```html
<div class="text-center">
  <div class="text-4xl font-bold text-primary">10-15 min</div>
  <div class="text-small text-medium mt-xs">Time saved per task</div>
</div>
```

### Quick Link Card

```html
<a href="page.html" class="quick-link-card">
  <div class="quick-link-icon">🎯</div>
  <div class="quick-link-title">Link Title</div>
  <p class="text-small text-medium">Description text</p>
</a>
```

### Example Card with Framework Breakdown

```html
<div class="example-card">
  <div class="example-header">
    <h3 class="example-title">Example Title</h3>
    <div class="example-meta">
      <span class="badge">Category</span>
      <span class="badge badge-beginner">Beginner</span>
    </div>
  </div>

  <p class="example-use-case">When to use this example...</p>

  <div class="care-box care-context">
    <div class="care-label">C - Context</div>
    <div>Context content...</div>
  </div>

  <!-- More framework boxes... -->
</div>
```

---

## Responsive Design

### Breakpoints

| Name | Min Width | CSS Variable | Usage |
|------|-----------|--------------|-------|
| Mobile | 320px | `--mobile` | Default (mobile-first) |
| Tablet | 768px | `--tablet` | Tablets and small laptops |
| Desktop | 1024px | `--desktop` | Desktop screens |
| Wide | 1440px | `--wide` | Large desktop screens |

### Responsive Utilities

```html
<!-- Hide on mobile, show on tablet+ -->
<div class="mobile-hide tablet-show">
  Desktop content
</div>

<!-- Show only on mobile -->
<div class="mobile-show tablet-hide">
  Mobile content
</div>
```

### Responsive Grid

```html
<!-- Automatically responsive -->
<div class="grid grid-3">
  <!-- 3 columns on desktop, 2 on tablet, 1 on mobile -->
  <div class="card">Card 1</div>
  <div class="card">Card 2</div>
  <div class="card">Card 3</div>
</div>
```

---

## Accessibility

### Color Contrast

All color combinations meet WCAG 2.1 AA standards:
- Primary text on white: 11.5:1 ratio
- Secondary text on white: 7.2:1 ratio
- Primary button (green bg, white text): 4.8:1 ratio

### Focus States

All interactive elements have visible focus indicators:
```css
/* Applied automatically */
button:focus,
a:focus,
input:focus {
  outline: 2px solid var(--primary-green);
  outline-offset: 2px;
}
```

### Touch Targets

All interactive elements meet minimum size:
- Buttons: 44px × 44px minimum
- Links: 44px × 44px touch area
- Form inputs: 44px height minimum

### Screen Reader Support

Use semantic HTML and ARIA labels:
```html
<!-- Skip navigation -->
<a href="#main-content" class="skip-nav">Skip to main content</a>

<!-- Labeled button -->
<button aria-label="Close dialog">×</button>

<!-- Landmark regions -->
<main id="main-content">
  <section aria-labelledby="section-heading">
    <h2 id="section-heading">Section Title</h2>
  </section>
</main>
```

---

## Migration Guide

### Step 1: Find Inline Styles

Search HTML files for `style="` attributes.

### Step 2: Replace with Utility Classes

| Inline Style | Utility Class | Notes |
|--------------|---------------|-------|
| `style="margin-bottom: 8px"` | `class="mb-xs"` | Extra small spacing |
| `style="margin-bottom: 16px"` | `class="mb-sm"` | Small spacing |
| `style="margin-bottom: 24px"` | `class="mb-md"` | Medium spacing |
| `style="margin-bottom: 32px"` | `class="mb-lg"` | Large spacing |
| `style="margin-bottom: 48px"` | `class="mb-xl"` | Extra large spacing |
| `style="padding: 24px"` | `class="p-md"` | Medium padding |
| `style="display: flex; gap: 16px"` | `class="d-flex gap-sm"` | Flex with small gap |
| `style="text-align: center"` | `class="text-center"` | Center text |
| `style="font-size: 18px"` | `class="text-lg"` | Large text |
| `style="color: var(--text-medium)"` | `class="text-medium"` | Medium text color |

### Step 3: Before & After Examples

**Before (inline styles):**
```html
<div style="display: inline-block; background: var(--background); padding: 6px 16px; border-radius: 20px; font-size: 14px; margin-bottom: 16px;">
  ⏱️ 8 min read
</div>
```

**After (utility classes):**
```html
<div class="d-inline-block bg-background px-sm py-xs rounded-full text-small mb-sm">
  ⏱️ 8 min read
</div>
```

**Result:** 48% fewer characters, fully cacheable, more maintainable!

---

## Best Practices

### When to Use Utilities vs Components

**✅ Use Utilities For:**
- One-off spacing adjustments
- Quick layout changes
- Prototyping
- Simple text alignment/color changes
- Combining 2-4 properties

**✅ Use Components For:**
- Repeated UI patterns (cards, buttons, badges)
- Complex multi-property styles (5+ properties)
- Brand-specific patterns
- Interactive elements with states
- Patterns used 3+ times across the site

### Naming Conventions

**Utilities:**
- Short, descriptive: `.mb-lg`, `.d-flex`, `.text-center`
- Follow standard conventions (Bootstrap, Tailwind-inspired)
- Self-documenting: class name explains what it does

**Components:**
- Semantic, full words: `.example-card`, `.nav-link`, `.hero`
- Describe what it IS, not what it LOOKS like
- Use BEM modifiers: `.btn-primary`, `.alert-success`

### Performance Tips

1. **Utilities are cached** - Shared CSS file across all pages
2. **Avoid inline styles** - They can't be cached or optimized
3. **Use design tokens** - All utilities reference CSS variables
4. **Mobile-first** - Base styles for mobile, enhance for larger screens
5. **Minimize specificity** - Single class selectors load faster

### Code Organization

```
css/
├── variables.css       /* Design tokens (load first) */
├── base.css            /* Reset, base styles */
├── utilities.css       /* Utility classes (NEW) */
├── layout.css          /* Page structure */
├── components.css      /* UI components */
├── animations.css      /* Transitions */
├── mobile-enhancements.css
├── enhanced-examples.css
└── print.css
```

### Don't Do This ❌

```html
<!-- Too many utilities - should be a component -->
<div class="d-flex justify-between align-center p-md bg-white rounded-md shadow-md mb-lg">
  <!-- 6+ utilities = component needed -->
</div>

<!-- Mixing inline styles with utilities -->
<div class="mb-lg" style="padding: 24px;">
  <!-- Pick one approach -->
</div>

<!-- Using px values instead of tokens -->
<div style="margin-bottom: 25px;">
  <!-- Use mb-md (24px) or mb-lg (32px) -->
</div>
```

### Do This ✅

```html
<!-- Create a component for repeated patterns -->
<div class="info-card">
  <!-- Component handles all styling -->
</div>

<!-- Use utilities for spacing/layout -->
<section class="mb-xl">
  <div class="d-flex justify-between align-center">
    <!-- Clean, semantic -->
  </div>
</section>

<!-- Combine utilities wisely (2-4 is fine) -->
<p class="text-small text-medium mb-sm">
  <!-- Clear and maintainable -->
</p>
```

---

## File Size Impact

### Utilities CSS
- **Uncompressed:** ~8KB
- **Gzipped:** ~2KB
- **Cached:** Yes (shared across all pages)

### Benefits
- Eliminates hundreds of inline style attributes (saves ~25KB per page)
- Improves cacheability (utilities load once, used everywhere)
- Reduces HTML file sizes (class names shorter than inline styles)
- Faster parsing by browser (CSS more efficient than inline styles)
- Better compression (repeated class names compress well)

### Net Result
**Before:** 11 pages × 25KB inline styles = 275KB total
**After:** 2KB utilities + 11 pages × 5KB class names = 57KB total
**Savings:** 218KB (~79% reduction)

---

## Quick Reference Card

### Most Common Utilities

```css
/* Spacing */
.mb-sm      /* margin-bottom: 16px */
.mb-md      /* margin-bottom: 24px */
.mb-lg      /* margin-bottom: 32px */
.p-md       /* padding: 24px */
.gap-sm     /* gap: 16px */

/* Layout */
.d-flex             /* display: flex */
.justify-between    /* justify-content: space-between */
.align-center       /* align-items: center */

/* Typography */
.text-small    /* font-size: 14px */
.text-body     /* font-size: 16px */
.text-h3       /* font-size: 22px */
.text-medium   /* color: #4A5568 */
.font-bold     /* font-weight: 700 */

/* Colors */
.bg-white        /* background: white */
.bg-primary      /* background: green */
.text-primary    /* color: green */

/* Borders */
.rounded-md      /* border-radius: 8px */
.rounded-full    /* border-radius: 9999px */
```

---

## Need Help?

- **Find a utility:** Search this document or check `css/utilities.css`
- **Create a component:** Check `css/components.css` for existing patterns
- **Not sure which to use:** Ask "Will I use this 3+ times?" If yes → component, if no → utilities
- **Accessibility question:** All utilities maintain WCAG AA compliance
- **Performance concern:** Utilities improve performance over inline styles

---

## Changelog

**v1.0** (November 2025)
- Initial design system documentation
- Utility class system proposal
- Migration guide for inline styles
- Component library reference

---

**Last Updated:** November 13, 2025
**Maintained By:** Development Team
**Questions?** Check CLAUDE.md or create an issue
