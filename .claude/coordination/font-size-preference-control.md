# Task Coordination: Site-Wide Font Size Preference Control

Date: 2025-11-13
Coordinator: agents-coordinator
Status: In Progress

## Task Overview
Implement a site-wide font size preference control in the top-right corner of the header, allowing users to choose between Small, Medium (default), and Large text sizes. The preference must persist across all 11 pages using localStorage.

## Task Classification
- Type: New Feature (Accessibility Enhancement)
- Complexity: Moderate
- Urgency: P2-Normal
- Scope: Multiple systems (CSS, JavaScript, HTML across 11 pages)
- User-facing: Yes

## Pages Affected (11 total)
1. index.html (homepage)
2. pages/getting-started.html
3. pages/care-framework.html
4. pages/wasp-framework.html
5. pages/bait-checklist.html
6. pages/examples.html
7. pages/prompt-builder.html
8. pages/use-cases.html
9. pages/quick-reference.html
10. pages/faq.html
11. pages/resources.html

## Agents Involved

1. **agents-ux-designer**
   - Design the font size toggle UI component
   - Define the three font size scales (S, M, L)
   - Ensure mobile responsiveness and accessibility
   - Create active/inactive state styling

2. **agents-python-backend** (N/A for this task - frontend only)

3. **agents-typescript-frontend** (acts as frontend developer)
   - Implement CSS for font size scales using CSS custom properties
   - Create JavaScript module (font-size-control.js)
   - Update HTML across all 11 pages
   - Integrate with existing localStorage system

4. **agents-qa-tester**
   - Test font size persistence across page navigation
   - Verify all three sizes display correctly
   - Test text scaling (headings, body, buttons, forms)
   - Verify no layout breaking at any size
   - Test mobile responsiveness at all three sizes
   - Validate localStorage functionality

5. **agents-accessibility-specialist** (using agents-adhd-ux-specialist)
   - Review accessibility of font size control
   - Ensure keyboard navigation works
   - Verify ARIA labels are appropriate
   - Test with screen readers
   - Validate WCAG 2.1 AA compliance

6. **agents-technical-writer**
   - Document the font size preference feature
   - Update user documentation if needed

## Technical Specifications

### UI Design Requirements
- **Location**: Top-right corner of header, before mobile menu toggle
- **Control Type**: Three-button toggle (S | M | L)
- **Active State**: Green background (var(--primary-green)), white text
- **Inactive State**: White background, dark text with border
- **Hover State**: Subtle green tint
- **Mobile**: Must work on screens as small as 320px

### Font Size Scales
- **Small (S)**: Base 14px
  - --heading-1: 28px
  - --heading-2: 22px
  - --heading-3: 19px
  - --heading-4: 16px
  - --body: 14px
  - --small: 12px
  - --tiny: 11px

- **Medium (M)** - DEFAULT: Base 16px (current)
  - --heading-1: 32px
  - --heading-2: 26px
  - --heading-3: 22px
  - --heading-4: 18px
  - --body: 16px
  - --small: 14px
  - --tiny: 12px

- **Large (L)**: Base 18px
  - --heading-1: 36px
  - --heading-2: 30px
  - --heading-3: 25px
  - --heading-4: 20px
  - --body: 18px
  - --small: 16px
  - --tiny: 14px

### CSS Implementation Strategy
1. Add font size scale CSS rules to variables.css
2. Create body classes: `.font-size-small`, `.font-size-medium`, `.font-size-large`
3. Use CSS custom properties for dynamic updates
4. Ensure all text scales proportionally using relative units

### JavaScript Implementation
**New file**: `js/font-size-control.js`

**Functions needed**:
- `FontSize.init()` - Initialize on page load
- `FontSize.setSize(size)` - Apply size class to body
- `FontSize.saveSize(size)` - Save to localStorage
- `FontSize.loadSize()` - Load from localStorage
- `FontSize.handleButtonClick(event)` - Handle button interactions

**localStorage key**: `fontSizePreference` (separate from waspBaitProgress)

### HTML Updates Required
All 11 pages need:
1. Font size toggle in header
2. Script tag for font-size-control.js
3. Different paths for homepage vs content pages

**Homepage (index.html)**:
```html
<div class="header-content">
  <a href="index.html" class="site-logo">🎯 CARE & BAIT</a>
  <div class="header-actions">
    <div class="font-size-toggle">
      <button class="font-size-btn" data-size="small" aria-label="Small text">S</button>
      <button class="font-size-btn active" data-size="medium" aria-label="Medium text">M</button>
      <button class="font-size-btn" data-size="large" aria-label="Large text">L</button>
    </div>
    <!-- existing search and mobile menu -->
  </div>
</div>
```

**Content pages (pages/*.html)**:
- Similar structure but with `../js/font-size-control.js` path

## Dependencies & Handoffs

### Phase 1: Design (agents-ux-designer)
**Deliverables**:
- Font size scale definitions
- UI component design specifications
- CSS class names and structure
- Accessibility requirements

**Handoff to**: agents-typescript-frontend

---

### Phase 2: Implementation (agents-typescript-frontend)
**Input from**: agents-ux-designer design specifications

**Deliverables**:
1. Updated `css/variables.css` with font size scales
2. New `css/font-size-control.css` with toggle styles
3. New `js/font-size-control.js` module
4. Updated header HTML in all 11 pages
5. Script tags added to all 11 pages

**Handoff to**: agents-qa-tester

---

### Phase 3: Accessibility Review (agents-adhd-ux-specialist)
**Runs parallel with Phase 2**

**Deliverables**:
- Accessibility audit report
- ARIA label recommendations
- Keyboard navigation verification
- Cognitive load assessment

**Handoff to**: agents-typescript-frontend (for fixes)

---

### Phase 4: Testing (agents-qa-tester)
**Input from**: agents-typescript-frontend implementation

**Test Cases**:
1. Font size persistence across page navigation
2. All three sizes render correctly
3. No layout breaking at any size
4. Text scales proportionally (all elements)
5. Mobile responsive (320px, 768px, 1024px)
6. localStorage saves/loads correctly
7. Default to Medium on first visit
8. Active state updates correctly
9. Works in Chrome, Safari, Firefox, Edge

**Deliverables**:
- QA test report
- List of bugs/issues (if any)

**Handoff to**: agents-typescript-frontend (for bug fixes)

---

### Phase 5: Documentation (agents-technical-writer)
**Input from**: Completed implementation

**Deliverables**:
- Feature documentation
- User guide update (if needed)

---

## Coordination Notes

### Key Design Decisions
- **Separate localStorage key**: Using `fontSizePreference` instead of adding to `waspBaitProgress` to keep concerns separated
- **Body class approach**: Using body classes (`.font-size-small`) instead of inline styles for better maintainability
- **CSS custom properties**: Leveraging existing CSS variable system for dynamic updates
- **Default to Medium**: If no preference saved, default to current size (Medium)

### Technical Constraints
- Must maintain existing CSS variable names for backward compatibility
- Cannot break existing layouts or components
- Must work with current localStorage system
- Must be pure vanilla JavaScript (no frameworks)

### Accessibility Considerations
- Keyboard navigable (Tab + Enter/Space)
- ARIA labels for screen readers
- Clear visual feedback for active state
- Meets WCAG 2.1 AA contrast requirements
- Works with browser zoom

### Mobile Considerations
- Toggle must fit in header on 320px screens
- Buttons must be touch-friendly (minimum 44x44px)
- May need to stack or reduce spacing on very small screens
- Mobile menu toggle should not be pushed off screen

### Testing Priorities
1. **Critical**: Font size persists across navigation
2. **Critical**: No layout breaking at any size
3. **High**: All text scales proportionally
4. **High**: Mobile responsive
5. **Medium**: Works across all browsers
6. **Medium**: Accessibility compliance

## Status Updates

**[2025-11-13 - Initial]** - agents-coordinator
- Task initiated
- Coordination file created
- Routing to agents-ux-designer for design phase

---

## Quality Gates

### Gate 1: Functional Requirements
- [ ] Three font sizes available (S, M, L)
- [ ] Preference persists in localStorage
- [ ] Works across all 11 pages
- [ ] Default to Medium on first visit
- [ ] Active state shows current selection
- [ ] Font size applies immediately on selection

### Gate 2: Testing
- [ ] Unit tests for JavaScript functions
- [ ] Manual testing across all 11 pages
- [ ] Tested on mobile (320px, 768px)
- [ ] Tested on desktop (1024px, 1440px)
- [ ] Cross-browser testing (Chrome, Safari, Firefox, Edge)
- [ ] No console errors

### Gate 3: User Experience
- [ ] UX review completed
- [ ] Toggle is intuitive and discoverable
- [ ] Visual feedback on interaction
- [ ] No jarring layout shifts
- [ ] Text remains readable at all sizes
- [ ] No horizontal scrolling on mobile

### Gate 4: Accessibility
- [ ] Accessibility review completed
- [ ] Keyboard navigation works (Tab, Enter, Space)
- [ ] ARIA labels present and correct
- [ ] Screen reader tested
- [ ] Color contrast meets WCAG 2.1 AA
- [ ] Focus indicators visible

### Gate 5: Documentation
- [ ] Code comments for complex logic
- [ ] Feature documented
- [ ] User guide updated (if needed)
- [ ] README updated (if needed)

### Gate 6: Code Quality
- [ ] Follows project conventions
- [ ] CSS uses existing variables where possible
- [ ] JavaScript module pattern consistent
- [ ] No duplicate code
- [ ] Clean, maintainable code

### Gate 7: Performance
- [ ] No performance degradation
- [ ] localStorage access optimized
- [ ] No excessive DOM manipulation
- [ ] Smooth transitions

---

## Decision Log

### Decision 1: Separate localStorage Key
**Options considered**:
1. Add to existing `waspBaitProgress` object
2. Create separate `fontSizePreference` key

**Decision**: Option 2 - Separate key

**Rationale**:
- Separates concerns (progress tracking vs user preferences)
- Easier to manage and debug
- Won't affect existing progress tracking logic
- More flexible for future preference additions

---

### Decision 2: CSS Implementation Approach
**Options considered**:
1. Inline style updates via JavaScript
2. Body class with CSS custom property overrides
3. Separate CSS files for each size

**Decision**: Option 2 - Body class approach

**Rationale**:
- Most maintainable and scalable
- Leverages existing CSS variable system
- Better performance (no inline style recalculation)
- Follows project's modular CSS pattern

---

### Decision 3: Button Labels
**Options considered**:
1. Full words: "Small", "Medium", "Large"
2. Single letters: "S", "M", "L"
3. Icons: "A-", "A", "A+"

**Decision**: Option 2 - Single letters (S, M, L)

**Rationale**:
- More compact for mobile
- Internationally recognizable
- Matches common UI patterns
- Saves space in header

---

## Next Steps

1. **agents-ux-designer**: Create design specifications and CSS structure
2. **agents-typescript-frontend**: Implement CSS, JavaScript, and HTML updates
3. **agents-adhd-ux-specialist**: Conduct accessibility review
4. **agents-qa-tester**: Execute comprehensive testing
5. **agents-technical-writer**: Document feature
6. **agents-coordinator**: Final review and approval

---

## Expected Timeline
- Design: 1-2 hours
- Implementation: 2-3 hours
- Accessibility review: 1 hour
- Testing: 2 hours
- Documentation: 30 minutes
- **Total**: 6-8 hours

---

## Success Criteria
- User can change font size with 1 click
- Preference persists across all pages and browser sessions
- All text scales proportionally without breaking layouts
- Works on all devices and browsers
- Meets WCAG 2.1 AA accessibility standards
- Zero console errors
- No performance impact
