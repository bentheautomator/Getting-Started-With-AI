# Task Coordination: CARE Framework Integration
Date: 2025-11-13
Coordinator: agents-coordinator
Status: In Progress
Priority: P2-Normal

## Task Overview
Integrate CARE Framework as the PRIMARY framework while keeping WASP as a secondary option in the static website. CARE should be prominently featured throughout, with WASP available as an alternative approach.

## Framework Mapping
- **CARE Framework** (Primary/Featured):
  - C - Context (background/situation)
  - A - Action (task to perform)
  - R - Role (who AI should be)
  - E - End Format (output style/format)

- **WASP Framework** (Secondary/Alternative):
  - W - Who (role)
  - A - Action (task)
  - S - Situation (background)
  - P - Pattern (style)

## Agents Involved
1. **agents-product-manager** - Define integration strategy, user journey, feature prioritization
2. **agents-ux-designer** - Design dual-framework UI, framework toggle, visual hierarchy
3. **agents-typescript-frontend** - JavaScript modules for framework toggle, preference persistence
4. **agents-python-backend** - CSS architecture updates, component styles
5. **agents-qa-tester** - Test dual-framework functionality, user flows, edge cases
6. **agents-technical-writer** - Update documentation for both frameworks
7. **agents-support-specialist** - Prepare support materials for dual-framework approach
8. **agents-adhd-ux-specialist** - Ensure clarity when presenting two frameworks
9. **agents-marketing-strategist** - Position CARE as primary, messaging strategy

## Implementation Phases

### Phase 1: CSS Foundation (agents-python-backend)
- Add care-* component classes alongside wasp-* classes
- Define CARE component styling (colors already defined in variables.css)
- Add framework toggle styles
- Create dual-framework layout styles

### Phase 2: Homepage Update (agents-ux-designer + agents-typescript-frontend)
- Feature CARE framework prominently as primary
- Move WASP to secondary position
- Update quick start example to use CARE
- Add framework toggle/selector

### Phase 3: Content Pages (agents-technical-writer + agents-typescript-frontend)
- Create new pages/care-framework.html (primary framework page)
- Update getting-started.html to introduce CARE first
- Keep wasp-framework.html as secondary option
- Update examples.html with framework toggle
- Update prompt-builder.html with framework selector

### Phase 4: JavaScript Updates (agents-typescript-frontend)
- Add framework preference to localStorage schema
- Implement framework toggle functionality
- Update prompt builder for dual-framework support
- Track user framework preference

### Phase 5: Quality & Testing (agents-qa-tester)
- Test framework toggle on all pages
- Verify localStorage persistence
- Test both framework flows
- Ensure no broken WASP functionality

## Dependencies & Sequencing
1. CSS foundation must be complete BEFORE UI updates
2. Homepage should be updated FIRST to set the tone
3. care-framework.html page created BEFORE updating navigation
4. JavaScript framework toggle needed BEFORE examples.html update
5. All content updates complete BEFORE final QA testing

## Key Decisions Needed

### Decision 1: Framework Toggle UI Pattern
Options:
1. Tab interface (CARE | WASP tabs on example cards)
2. Toggle switch at page level
3. Dropdown selector
4. Both tabs AND page-level preference

### Decision 2: Default Framework
Options:
1. Always default to CARE (recommended)
2. Remember user's last choice
3. Show both side-by-side initially

### Decision 3: Migration Messaging
How to communicate the change:
1. Banner announcing CARE as new primary framework
2. Subtle positioning (no explicit announcement)
3. Tutorial showing both frameworks

## Success Criteria
- ✓ CARE prominently featured on homepage
- ✓ CARE framework page created and linked as primary
- ✓ All examples available in both CARE and WASP format
- ✓ Framework toggle works seamlessly
- ✓ User preference persists across sessions
- ✓ No regression in existing WASP functionality
- ✓ Clear visual hierarchy showing CARE as primary
- ✓ Documentation updated for both frameworks

## Coordination Notes
- CARE colors already defined in variables.css (lines 17-21)
- Site currently shows "WASP & BAIT" branding - needs update to "CARE & BAIT"
- 30+ examples need dual-framework support
- Navigation needs restructuring to show CARE as primary
- localStorage schema needs extension for framework preference

## Handoffs

### agents-coordinator → agents-product-manager
Define the user journey and integration strategy for dual-framework approach. Consider:
- How users discover CARE vs WASP
- Migration path for existing WASP users
- Positioning and messaging strategy
- Feature prioritization

### agents-product-manager → agents-ux-designer
Design the dual-framework UI with CARE as primary. Needed:
- Framework toggle/selector design
- Visual hierarchy showing CARE prominence
- Updated navigation structure
- Example card design supporting both frameworks

### agents-ux-designer → agents-python-backend
Implement CSS foundation for dual-framework support:
- Create care-* component classes
- Add framework toggle styles
- Update component styles for both frameworks
- Ensure visual consistency

### agents-python-backend → agents-typescript-frontend
Implement JavaScript functionality:
- Framework toggle/preference system
- localStorage integration
- Dynamic content switching
- Prompt builder dual-framework support

### agents-typescript-frontend → agents-technical-writer
Update all documentation and content:
- Create care-framework.html page
- Update existing pages to mention both frameworks
- Ensure CARE is positioned as primary throughout

### All agents → agents-qa-tester
Test comprehensive dual-framework functionality:
- Framework switching works correctly
- Preferences persist
- All examples work in both formats
- No broken functionality

### agents-qa-tester → agents-coordinator
Final review and approval for deployment

## Risk Assessment
- **Medium Risk**: User confusion from having two frameworks
  - Mitigation: Clear positioning of CARE as primary, WASP as alternative
- **Low Risk**: Breaking existing WASP functionality
  - Mitigation: Preserve all WASP code, add CARE alongside
- **Medium Risk**: Increased complexity in prompt builder
  - Mitigation: Clean UI design with clear framework selector

## Status Updates
[2025-11-13 10:00] - agents-coordinator - Task initiated, analyzed existing codebase
[2025-11-13 10:05] - agents-coordinator - Found CARE colors already in variables.css, site needs content updates
[2025-11-13 10:10] - agents-coordinator - Routing to 9 specialist agents for implementation