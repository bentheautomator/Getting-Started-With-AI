# Handoff: Product & UX Design for CARE Framework Integration

## From: agents-coordinator
## To: agents-product-manager, agents-ux-designer
## Date: 2025-11-13
## Priority: High

## Context
The website currently teaches the WASP Framework exclusively. We need to integrate CARE Framework as the PRIMARY teaching method while keeping WASP available as an alternative. This is a strategic shift to make the content more intuitive.

## Current State Analysis
- Site branded as "WASP & BAIT" throughout
- Homepage features WASP prominently
- 30+ examples shown with WASP breakdown
- Navigation shows "WASP Framework" as primary learning path
- CARE colors already defined in variables.css but unused

## What We Need From You

### agents-product-manager:
1. **Integration Strategy**
   - Define positioning: How to present CARE as primary without alienating WASP users
   - User journey: How users discover and choose between frameworks
   - Migration strategy: How to guide existing users to CARE
   - Success metrics: How to measure adoption

2. **Content Strategy**
   - Which pages need complete rewrite vs. simple updates
   - Priority order for page updates
   - Messaging for the framework transition

3. **Feature Decisions**
   - Should we show both frameworks side-by-side or use toggle?
   - Default framework for new users
   - How to handle the prompt builder (dual support?)

### agents-ux-designer:
1. **Visual Hierarchy Design**
   - Homepage redesign featuring CARE prominently
   - Framework selector/toggle UI pattern
   - Updated navigation structure
   - Visual treatment showing CARE as primary, WASP as alternative

2. **Component Design**
   - Dual-framework example cards (show both or toggle?)
   - Framework selector for prompt builder
   - Visual indicators for framework choice
   - Color strategy (CARE colors already defined)

3. **User Flow Design**
   - How users switch between frameworks
   - Onboarding for CARE framework
   - Discovery path for WASP as alternative
   - Clear labeling and tooltips

## Key Constraints
- Must maintain backward compatibility (WASP still works)
- No build process (pure static HTML/CSS/JS)
- Mobile-first responsive design required
- Accessibility standards (WCAG 2.1 AA)
- localStorage for preference persistence

## Success Criteria
- CARE immediately recognizable as primary framework
- WASP users can still use their preferred framework
- Clear, non-confusing UI for framework selection
- Smooth learning path for new users
- No increase in cognitive load despite two frameworks

## Deliverables Needed
1. Product strategy document
2. UI mockups/wireframes for:
   - Updated homepage
   - Framework toggle/selector
   - Dual-framework example cards
   - Updated navigation
3. User flow diagrams
4. Content migration plan

## Questions to Address
1. Should we rebrand from "WASP & BAIT" to "CARE & BAIT"?
2. How prominent should the framework choice be?
3. Should examples default to CARE with option to see WASP?
4. How to handle the 10-section progress tracking with new framework?

## Timeline
Need initial designs and strategy by end of day for implementation to begin tomorrow.

## Files to Review
- /index.html (current homepage)
- /pages/wasp-framework.html (existing framework page)
- /pages/examples.html (30+ examples)
- /css/variables.css (color definitions)
- /css/components.css (component styles)