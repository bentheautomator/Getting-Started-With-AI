# Product Requirements Document: Interactive AI Prompting Manual for Pest Control Industry

**Document Version:** 1.1  
**Last Updated:** October 27, 2025  
**Status:** Updated with Terminology, Visual Aids, and WASP/BAIT frameworks  

## Version History

### Version 1.1 (October 27, 2025)
**Major Updates:**
- Added comprehensive Prompting Basics & Terminology section (2.0)
- Integrated 9 visual aids throughout manual
- Updated BAIT framework to Option 2 (Be Specific, Add Context, Include Examples, Tone & Format)
- Added Example Prompt Library with 50+ fully-formed examples
- Enhanced Learning Pathway & Onboarding flow
- Expanded site structure with 10 main sections
- Updated success metrics and MVP requirements

### Version 1.0 (October 26, 2025)
**Initial Release:**
- Core product vision and requirements
- WASP and BAIT frameworks defined
- Basic feature specifications
- Technical requirements outlined

---

## Quick Reference: Core Frameworks

### WASP Framework (Building Prompts)
**W - Who**: Give the AI a role/identity  
**A - Action**: Tell it exactly what to do  
**S - Situation**: Provide context and background  
**P - Pattern**: Show examples, style, format  

### BAIT Checklist (Validating Prompts)
**B - Be Specific**: Is my action clear and detailed?  
**A - Add Context**: Did I give enough background?  
**I - Include Examples**: Did I show format, tone, or style?  
**T - Tone & Format**: Length, style, and voice specified?  

**Usage:** Build with WASP → Check with BAIT → Send your prompt

---

## 1. Product Overview

### 1.1 Product Name
**"WASP & BAIT: AI Prompting Guide for Pest Control Professionals"**

### 1.2 Executive Summary
An interactive web-based learning manual that teaches pest control professionals how to effectively use AI tools (ChatGPT, Claude, etc.) through industry-specific examples and frameworks. The manual uses the WASP (Who, Action, Situation, Pattern) framework for prompt construction and BAIT (Be Specific, Add Context, Include Examples, Tone & Format) checklist for validation.

### 1.3 Target Audience
- Pest control business owners
- Technicians and field staff
- Office managers and customer service reps
- Marketing coordinators
- Technical skill level: Low to non-technical users
- Age range: 25-65
- Device usage: Desktop (60%), Mobile (40%)

### 1.4 Goals & Success Metrics
**Primary Goals:**
- Enable 80% of users to create effective AI prompts within first 30 minutes
- Provide reusable templates for 15+ common business scenarios
- Reduce time spent on routine writing tasks by 50%

**Success Metrics:**
- Time to first successful prompt: <10 minutes
- Template usage rate: >70%
- Return visits: >3 times per user in first month
- User satisfaction score: >4.2/5

## 2. Core Features & Requirements

### 2.0 Prompting Basics & Terminology

#### 2.0.1 Essential Terminology Section
**Requirements:**
- Glossary of key AI and prompting terms in plain English
- Visual aids for abstract concepts
- Examples using pest control context
- No jargon without explanation
- Searchable/filterable by term

**Terms to Define:**

**AI & Technology Terms:**
- **AI (Artificial Intelligence)**: Software that predicts text based on patterns learned from massive amounts of data
- **LLM (Large Language Model)**: The type of AI that powers ChatGPT, Claude, etc.
- **Prompt**: The instructions you give to AI
- **Response/Output**: What the AI generates based on your prompt
- **Conversation/Chat**: The back-and-forth exchange with AI
- **Context**: Information the AI remembers within a conversation
- **Token**: Unit of text (roughly ¾ of a word) used to measure usage
- **Knowledge Cutoff**: The date when the AI's training data ends (January 2025 for current models)
- **Hallucination**: When AI generates false information confidently
- **Temperature**: Setting that controls randomness in responses (technical, optional)

**Prompting Terms:**
- **System Prompt**: Initial instructions that set AI's behavior (advanced)
- **Few-Shot Prompting**: Giving multiple examples in your prompt
- **Zero-Shot Prompting**: Asking without examples
- **Chain-of-Thought**: Asking AI to explain its reasoning step-by-step
- **Iteration**: Refining prompts based on results
- **Persona/Role**: The identity you assign to the AI

**WASP Framework Terms:**
- **Who (Role)**: The expert identity you give the AI
- **Action**: The specific task you want completed
- **Situation (Context)**: Background information and constraints
- **Pattern**: Examples, style, format, or tone specifications

**BAIT Checklist Terms:**
- **Be Specific**: Clarity and detail in your action
- **Add Context**: Background and situational information
- **Include Examples**: Format, tone, or style demonstrations
- **Tone & Format**: Voice, length, and structure specifications

**Common Usage Terms:**
- **Template**: Pre-written prompt structure you can customize
- **Placeholder**: Text to be replaced (e.g., [Customer Name])
- **Copy/Paste**: How to use AI-generated content
- **Regenerate**: Asking AI to try again with same prompt
- **Revise/Refine**: Improving the prompt based on results

#### 2.0.2 Core Concepts Section
**Requirements:**
- Explanation of how AI actually works (simple analogy)
- What makes a good vs bad prompt
- How AI remembers context in conversations
- Why specificity matters
- The iterative nature of prompting

**Content Structure:**
1. **How AI Works (Simple Explanation)**
   - Pattern recognition, not thinking
   - "Very smart autocomplete" analogy
   - Trained on internet text
   - Predicts likely next words

2. **The Anatomy of a Good Prompt**
   - Clear action verb
   - Specific constraints
   - Relevant context
   - Desired format
   - Visual diagram showing components

3. **Conversational Context**
   - AI remembers earlier in the conversation
   - Each conversation is separate (usually)
   - You can build on previous responses
   - How to reference earlier parts

4. **Why Specificity Wins**
   - Vague = generic results
   - Specific = tailored results
   - Examples comparing vague vs specific
   - The "mind reading" myth

5. **The Iteration Loop**
   - First try rarely perfect
   - Refining is normal and expected
   - How to give feedback to AI
   - Building on good results

#### 2.0.3 Common Misconceptions Section
**Requirements:**
- Address frequent misunderstandings
- Correct false expectations
- Set realistic capabilities
- Prevent user frustration

**Misconceptions to Address:**
1. "AI thinks/understands"
   - Reality: Pattern matching, not consciousness
2. "AI knows everything"
   - Reality: Knowledge cutoff, can be wrong
3. "AI can access my files"
   - Reality: Only what you show it
4. "Prompts need perfect grammar"
   - Reality: Conversational works fine
5. "AI replaces human expertise"
   - Reality: Tool to augment, not replace
6. "One perfect prompt exists"
   - Reality: Multiple valid approaches
7. "AI generates identical results"
   - Reality: Intentional randomness
8. "It's too technical for me"
   - Reality: As easy as texting

### 2.1 Educational Content

#### 2.1.1 Getting Started Section
**Requirements:**
- Plain-English explanation of AI (no jargon)
- Step-by-step account setup for ChatGPT and Claude
- Embedded video: "Your First AI Conversation" (3-5 min)
- Quick win: Simple prompt that generates immediate value
- Estimated read time displayed at top of each section

#### 2.1.2 WASP Framework Training
**Requirements:**
- Interactive breakdown of each component
- 12+ pest control-specific examples showing WASP in action
- Color-coded visual representation of prompt components
- Progressive disclosure: Basic → Intermediate → Advanced
- Downloadable WASP cheat sheet (PDF)

#### 2.1.3 BAIT Checklist Training
**Requirements:**
- Interactive checklist tool users can use before sending prompts
- BAIT breakdown: Be Specific, Add Context, Include Examples, Tone & Format
- Side-by-side "Bad vs Good" prompt comparisons
- Common mistakes gallery with explanations
- Validation quiz with instant feedback

### 2.2 Interactive Learning Tools

#### 2.2.0 Example Prompt Library
**Requirements:**
- Minimum 50 fully-formed example prompts
- Each example shows complete WASP breakdown
- Color-coded annotations showing which part is W, A, S, P
- "Copy this prompt" button
- "Customize this prompt" interactive version
- Before/after results shown

**Example Prompt Categories:**
1. **Customer Communication (10 examples)**
   - Appointment confirmations
   - Follow-up after service
   - Handling complaints
   - Payment reminders
   - Seasonal outreach
   - Review requests
   - Emergency response
   - Service explanations
   - Upsell opportunities
   - Thank you messages

2. **Marketing Content (12 examples)**
   - Facebook posts (seasonal, educational, promotional)
   - Instagram captions
   - Email newsletters
   - Blog post outlines
   - Google Business descriptions
   - Before/after stories
   - Service page content
   - Ad copy
   - Video scripts
   - Landing page text

3. **Operations & Training (8 examples)**
   - Training materials
   - Safety protocols
   - Inspection report summaries
   - Standard operating procedures
   - Quality checklists
   - Equipment guides
   - Troubleshooting docs
   - Client handouts

4. **Sales & Estimates (8 examples)**
   - Service proposals
   - Estimate explanations
   - Competitive comparisons
   - Value justifications
   - Package descriptions
   - Contract summaries
   - Follow-up after quote
   - Objection responses

5. **Team Management (6 examples)**
   - Job descriptions
   - Performance reviews
   - Meeting agendas
   - Team announcements
   - Recognition messages
   - Policy updates

**Example Prompt Template:**
```
[Category Badge] [Difficulty Level] [Est. Time]

PROMPT TITLE
Use case: [Brief description]

--- WASP BREAKDOWN ---
W (Who): [Role assignment]
A (Action): [Specific task]
S (Situation): [Context provided]
P (Pattern): [Style/format specs]

--- FULL PROMPT ---
[Complete prompt text with color coding]

--- EXPECTED OUTPUT ---
[Preview of result]

--- CUSTOMIZATION TIPS ---
• [Tip 1]
• [Tip 2]

--- RELATED PROMPTS ---
[3-5 similar prompts]

[Copy Button] [Customize Button] [Save Button]
```

#### 2.2.1 Prompt Builder Tool
**Requirements:**
- Form-based interface (Mad Libs style)
- Four input fields corresponding to WASP components
- Real-time preview of constructed prompt
- "Copy to Clipboard" button
- Option to save custom prompts (browser localStorage)
- Mobile-responsive design

**User Flow:**
1. User selects scenario type (Customer Email, Social Media, etc.)
2. Form pre-populates with example content
3. User customizes each WASP component
4. Preview updates in real-time
5. User copies final prompt or saves it

#### 2.2.2 Template Library
**Requirements:**
- Minimum 50 ready-to-use prompt templates
- Organized by category (8-10 categories)
- Search functionality with keyword filtering
- Tag system for quick navigation
- One-click copy button on each template
- Personalization variables ({{company_name}}, {{service_area}}, etc.)
- Mark favorites/bookmark feature
- Most popular templates highlighted

**Categories:**
1. Customer Communication (10 templates)
2. Marketing & Social Media (12 templates)
3. Operations & Training (8 templates)
4. Team Management (6 templates)
5. Sales & Estimates (8 templates)
6. Emergency Response (4 templates)
7. Seasonal Campaigns (6 templates)
8. Review & Reputation Management (4 templates)

#### 2.2.3 Practice Exercises
**Requirements:**
- 20 progressive exercises (beginner → advanced)
- Interactive quiz format with multiple-choice and fill-in-blank
- Instant feedback on answers
- Example solutions provided
- Progress tracking (completion percentage)
- Certificate of completion (shareable PDF)

#### 2.2.4 "Fix This Prompt" Game
**Requirements:**
- 10 broken prompts presented to user
- Users identify what's missing using BAIT checklist
- Drag-and-drop interface to add missing components
- Scoring system with explanations
- Leaderboard (optional, anonymous)

### 2.3 Reference Materials

#### 2.3.1 Visual Aids Library
**Requirements:**
- 9 core visual aids integrated throughout manual
- High-resolution SVG format for scalability
- Consistent branding (green #2D5016, gold #FFD700)
- Alt text for accessibility
- Downloadable/printable versions

**Visual Assets:**
1. **WASP Framework Diagram**: Horizontal flow showing all 4 components with icons and examples
2. **BAIT Checklist**: Clipboard-style validation checklist 
3. **Workflow Diagram**: Complete process flowchart (Build → Check → Send)
4. **Before & After Comparison**: Bad vs good prompt side-by-side
5. **Quick Reference Card**: One-page printable with both frameworks
6. **When to Use AI Flowchart**: Decision tree for appropriate use cases
7. **Can vs Cannot Comparison**: Capabilities and limitations chart
8. **AI Tool Comparison Table**: ChatGPT, Claude, Copilot, Gemini comparison
9. **Summary Poster**: Comprehensive infographic combining all concepts

**Usage Requirements:**
- Each visual linked in relevant sections
- Preview images with click-to-enlarge
- Print-optimized PDF versions available
- Proper attribution and version control
- Mobile-responsive display

#### 2.3.2 Quick Reference Cards
**Requirements:**
- WASP framework one-pager (printable)
- BAIT checklist card (printable)
- Common pest control AI terminology guide
- AI terms glossary
- Prompt starters list (50+ opening phrases)
- All printable in standard letter size
- High-contrast design for easy reading

#### 2.3.2 Troubleshooting Guide
**Requirements:**
- Decision tree: "AI gave me a weird answer"
- Common problems with solutions
- When NOT to use AI (clear guidelines)
- Privacy and data security best practices
- Fact-checking checklist

### 2.4 User Interface Requirements

#### 2.4.1 Navigation
**Requirements:**
- Fixed sidebar navigation (desktop)
- Hamburger menu (mobile)
- Progress indicator showing section completion
- Breadcrumb trail
- "Quick Jump" menu for rapid section access
- Search functionality across all content

**Site Structure & Navigation:**

**Level 1: Main Sections (Left Sidebar)**
1. 🏠 Home / Dashboard
2. 🎓 Getting Started
3. 🐝 WASP Framework
4. ✓ BAIT Checklist
5. 📚 Example Library
6. 🛠️ Prompt Builder
7. 💼 Use Cases
8. 📖 Quick Reference
9. ❓ FAQ
10. 📊 Resources

**Level 2: Subsections (Expandable)**

**1. Home / Dashboard**
- Welcome message
- Progress overview
- Quick links to popular sections
- Recent activity
- What's new

**2. Getting Started**
- What is AI? (Basics)
- Terminology & Glossary
- Choosing Your Tool (Comparison)
- Your First Prompt (Tutorial)
- When to Use AI (Flowchart)
- What AI Can/Cannot Do

**3. WASP Framework**
- Introduction
- W - Who (Role)
- A - Action (Task)
- S - Situation (Context)
- P - Pattern (Examples)
- Complete Examples
- Practice Exercises
- WASP Visual Aids

**4. BAIT Checklist**
- Introduction
- B - Be Specific
- A - Add Context
- I - Include Examples
- T - Tone & Format
- Validation Exercises
- Common Mistakes
- BAIT Visual Aid

**5. Example Library**
- Browse All (50+ examples)
- Customer Communication (10)
- Marketing Content (12)
- Operations & Training (8)
- Sales & Estimates (8)
- Team Management (6)
- Filter by: Difficulty, Use Case, Time
- Search examples

**6. Prompt Builder**
- Interactive Tool
- Step-by-step wizard
- WASP form fields
- Live preview
- Save & export
- My saved prompts

**7. Use Cases**
- By Business Type
  - Residential pest control
  - Commercial pest control
  - Termite specialists
  - Wildlife removal
- By Challenge
  - Customer service
  - Marketing
  - Operations
  - Sales

**8. Quick Reference**
- WASP + BAIT Cards (printable)
- Visual Aids Gallery
- Cheat Sheets
- Glossary (A-Z)
- Prompt Starters List
- Common Commands

**9. FAQ**
- Basic Understanding (5)
- Access & Cost (5)
- Privacy & Safety (5)
- Practical Usage (7)
- Quality & Reliability (6)
- Comparisons (4)
- Techniques (7)
- Skepticism (6)
- Business & Legal (5)
- Troubleshooting (6)
- Search FAQ

**10. Resources**
- Visual Aids (download)
- Video Tutorials
- External Links
- Community Forum
- Contact Support
- Feedback Form

**Top Navigation Bar:**
- Logo / Home
- Search (global)
- Progress (X% complete)
- Account / Settings
- Mobile: Menu burger

**Footer Navigation:**
- About this guide
- Privacy policy
- Terms of use
- Contact
- Social links
- Version number

#### 2.4.2 Design System
**Requirements:**
- Pest control themed but professional
- Primary colors: 
  - Green (#2D5016) - primary actions
  - Yellow (#FFD700) - highlights/cautions
  - Black (#1A1A1A) - text
  - White (#FFFFFF) - backgrounds
- Typography: Sans-serif, minimum 16px body text
- High contrast ratios (WCAG AA compliant)
- Consistent spacing system (8px base unit)
- Icon set for each section

#### 2.4.3 Responsive Design
**Requirements:**
- Mobile-first design approach
- Breakpoints: 320px, 768px, 1024px, 1440px
- Touch-friendly buttons (minimum 44x44px)
- Readable without zooming on all devices
- Optimized images for mobile bandwidth

#### 2.4.4 Accessibility
**Requirements:**
- WCAG 2.1 AA compliance
- Keyboard navigation support
- Screen reader compatible
- Alt text for all images
- Skip navigation links
- Focus indicators on interactive elements

### 2.5 Technical Requirements

#### 2.5.0 Learning Pathway & Onboarding
**Requirements:**
- Guided learning path for first-time users
- Progressive skill building (beginner → intermediate → advanced)
- Estimated time for each section
- Skill checkpoints and quizzes
- "Start here" button for new users

**First-Run Experience:**
1. **Welcome Screen**
   - Brief intro (30 seconds read)
   - Value proposition
   - Time investment: "30 minutes to proficiency"
   - "Let's Get Started" button

2. **Quick Survey (Optional, 3 questions)**
   - Current AI experience level?
   - Primary use case?
   - Preferred learning style?
   - Uses responses to customize experience

3. **Interactive Tutorial (10 min)**
   - Watch: 2-min video overview
   - Try: Guided first prompt with WASP
   - Success: See your first AI result
   - Next steps shown

**Recommended Learning Sequence:**
1. **Start Here (15 min)**
   - What is AI? (5 min)
   - Terminology quick reference
   - Which tool to choose (3 min)
   - Your first prompt (7 min)

2. **Core Skills (30 min)**
   - WASP Framework (15 min)
   - BAIT Checklist (10 min)
   - Practice exercise (5 min)
   - Visual aids review

3. **Apply It (20 min)**
   - Browse example library
   - Choose your use case
   - Customize a template
   - Test and refine

4. **Level Up (ongoing)**
   - Advanced techniques
   - Industry scenarios
   - Build personal prompt library
   - Share successes

**Progress Indicators:**
- Visual progress bar (0-100%)
- Completed sections checkmark
- Estimated time remaining
- "Resume where you left off"
- Achievement badges (optional)
  - First prompt created
  - 5 templates used
  - 10 prompts saved
  - Completed all tutorials
  - Shared feedback

**Re-engagement Features:**
- Email reminder after 3 days inactive
- "Quick wins" section on return
- "New templates this week" highlight
- Community success stories

#### 2.5.1 Platform
**Technology Stack:**
- Frontend: HTML5, CSS3, JavaScript (vanilla or React)
- No backend required (static site)
- localStorage for user preferences and saved prompts
- No user accounts/authentication needed

#### 2.5.2 Performance
**Requirements:**
- Page load time: <3 seconds on 3G connection
- First Contentful Paint: <1.5 seconds
- Interactive within 5 seconds
- Images optimized (WebP format, lazy loading)
- Minified CSS and JavaScript
- CDN delivery for static assets

#### 2.5.3 Browser Support
**Requirements:**
- Chrome (last 2 versions)
- Safari (last 2 versions)
- Firefox (last 2 versions)
- Edge (last 2 versions)
- Mobile Safari (iOS 13+)
- Chrome Mobile (Android 8+)

#### 2.5.4 Hosting & Deployment
**Requirements:**
- Static site hosting (Netlify, Vercel, or GitHub Pages)
- HTTPS required
- Custom domain support
- Automatic deployments from Git repository
- CDN for global content delivery

### 2.6 Content Management

#### 2.6.1 Update Strategy
**Requirements:**
- Monthly prompt template additions
- Quarterly content reviews and updates
- Version tracking for major updates
- "What's New" section on homepage
- Email notifications for major updates (optional)

#### 2.6.2 Analytics
**Requirements:**
- Privacy-focused analytics (Plausible or Simple Analytics)
- Track: Page views, time on page, template copies, exercise completions
- No personal data collection
- No cookies required
- Dashboard for content performance

## 3. User Stories

### 3.1 Primary User Stories

**Story 1: Quick Template Access**
- **As a** busy pest control business owner
- **I want to** quickly find and copy a customer email template
- **So that** I can respond to customers professionally in under 2 minutes

**Story 2: Learning the Basics**
- **As a** technician with no AI experience
- **I want to** understand how to create basic prompts
- **So that** I can write better service reports and customer communications

**Story 3: Mobile Field Use**
- **As a** field technician
- **I want to** access prompt templates on my phone while in my truck
- **So that** I can quickly generate customer follow-ups between jobs

**Story 4: Custom Prompt Creation**
- **As a** marketing coordinator
- **I want to** build custom prompts for our specific services
- **So that** I can create consistent branded content across channels

**Story 5: Team Training**
- **As a** business owner
- **I want to** share specific sections with my team
- **So that** everyone can learn at their own pace

### 3.2 Secondary User Stories

**Story 6: Progress Tracking**
- **As a** motivated learner
- **I want to** see my progress through the manual
- **So that** I feel accomplished and know what's left to learn

**Story 7: Reference Material**
- **As a** frequent AI user
- **I want to** print quick reference cards
- **So that** I can have them next to my computer for easy reference

**Story 8: Practice and Validation**
- **As a** hands-on learner
- **I want to** practice with real exercises
- **So that** I can build confidence before using AI for actual work

## 4. Feature Prioritization

### 4.1 MVP (Phase 1)
**Must-Have for Launch:**
1. Prompting Basics & Terminology (Section 2.0)
2. Educational content (Sections 1-3: Getting Started, WASP, BAIT)
3. Example Prompt Library (minimum 30 fully-formed examples with WASP breakdown)
4. Template Library (minimum 30 customizable templates)
5. Prompt Builder Tool
6. Visual Aids Library (all 9 core visuals integrated)
7. Quick Reference Cards
8. Basic navigation and search
9. Mobile responsive design
10. Copy-to-clipboard functionality

**Timeline:** 2-3 weeks

### 4.2 Phase 2
**Launch Within 1 Month:**
1. Practice Exercises (15 exercises)
2. Advanced Techniques section
3. Industry-Specific Scenarios
4. Troubleshooting Guide
5. Progress tracking
6. Bookmark/favorites feature
7. Enhanced search with filters

**Timeline:** +2 weeks

### 4.3 Phase 3
**Future Enhancements:**
1. "Fix This Prompt" interactive game
2. Video tutorials embedded
3. Community forum integration
4. Advanced personalization
5. Completion certificates
6. Expanded template library (50+ templates)
7. Multi-language support (Spanish)

**Timeline:** +1 month

## 5. Content Specifications

### 5.0 Terminology & Basics Format
Each term or concept must include:
- Term name in bold
- Plain-English definition (no jargon)
- Pest control industry example where applicable
- Related terms cross-referenced
- Visual aid if concept is abstract
- "Why this matters" context

**Writing Guidelines for Definitions:**
- Maximum 2 sentences for basic definitions
- Use analogies for complex concepts
- Avoid circular definitions
- Provide context, not just technical accuracy
- Test readability with non-technical reviewers

### 5.1 Template Format
Each prompt template must include:
- Template title
- Category tag
- Difficulty level (Beginner/Intermediate/Advanced)
- Use case description
- Full WASP breakdown
- Example output
- Customization tips
- Related templates (3-5)

### 5.2 Exercise Format
Each practice exercise must include:
- Exercise number and title
- Learning objective
- Difficulty indicator
- The prompt scenario
- Multiple choice or fill-in-blank format
- Correct answer with explanation
- "Why this matters" context
- Estimated completion time

### 5.3 Writing Style Guidelines
- Conversational, friendly tone
- Short sentences (avg 15-20 words)
- Active voice
- Industry terminology with explanations
- Second person ("you") addressing the reader
- Practical, actionable advice
- No AI jargon without explanation
- Pest control metaphors where appropriate

### 5.4 Terminology Consistency Guidelines

**Critical Rules:**
1. **Always use WASP and BAIT acronyms consistently**
   - WASP = Who, Action, Situation, Pattern (never vary)
   - BAIT = Be Specific, Add Context, Include Examples, Tone & Format (never vary)

2. **Term standardization across all content:**
   - "AI" not "artificial intelligence" after first mention
   - "Prompt" not "query" or "request"
   - "Response" or "output" not "answer" (be consistent)
   - "Template" not "example" when referring to reusable prompts
   - "Context" not "background" in WASP framework
   - "Pattern" not "format" or "style" in WASP framework

3. **Capitalization rules:**
   - WASP (all caps when referring to framework)
   - BAIT (all caps when referring to checklist)
   - Who, Action, Situation, Pattern (capitalize when explaining)
   - ChatGPT, Claude (respect brand capitalization)

4. **Avoid these terms:**
   - "Machine learning" (too technical)
   - "Training data" (use "what AI learned from")
   - "Natural language processing" (unnecessary)
   - "Algorithm" (use "AI" or "system")
   - "Parameters" (use "settings" if needed)

5. **Preferred phrasings:**
   - "AI generates" not "AI creates" or "AI writes"
   - "Give the AI a role" not "assign a persona"
   - "Check your prompt" not "validate your input"
   - "Customize this template" not "modify this example"

6. **Consistency in examples:**
   - Always use pest control industry examples
   - Maintain realistic scenarios
   - Keep customer names generic ([Customer Name])
   - Use consistent business names in examples

**Quality Control:**
- Run terminology audit before publishing
- Create glossary index for reference
- Link terms to definitions on first use per page
- Highlight WASP/BAIT letters consistently (color coding)

## 6. Design Specifications

### 6.1 Component Library

#### 6.1.1 Buttons
- Primary: Green background, white text, rounded corners (8px)
- Secondary: White background, green border, green text
- Copy Button: Icon + "Copy" text, success state animation
- Sizes: Small (32px), Medium (44px), Large (56px)

#### 6.1.2 Cards
- Template cards: White background, subtle shadow, hover effect
- Category cards: Colored background based on category
- Exercise cards: Border with completion checkmark
- Padding: 16px mobile, 24px desktop

#### 6.1.3 Forms
- Input fields: Border, focus state, error states
- Labels: Above inputs, bold weight
- Help text: Below inputs, smaller font
- Validation: Inline, real-time

#### 6.1.4 Navigation
- Sidebar: Fixed position, collapsible sections
- Mobile menu: Slide-in from left
- Breadcrumbs: Top of content area
- Progress bar: Top of page or sidebar

### 6.2 Layout Patterns

#### 6.2.1 Content Page Layout
```
[Header with logo and search]
[Breadcrumbs]
[Sidebar Nav] | [Main Content Area] | [Related Links]
[Footer]
```

#### 6.2.2 Template Library Layout
```
[Search and Filters]
[Category Pills]
[Grid of Template Cards - 3 columns desktop, 1 column mobile]
[Load More Button]
```

#### 6.2.3 Prompt Builder Layout
```
[Tool Title]
[Scenario Selector]
[WASP Form Fields - vertical stack]
[Live Preview Box]
[Copy and Save Buttons]
```

## 7. Success Criteria

### 7.1 Launch Criteria
- [ ] All Phase 1 features complete and tested
- [ ] 30+ prompt templates published
- [ ] Mobile responsive on iOS and Android
- [ ] Load time <3 seconds
- [ ] Zero critical accessibility issues
- [ ] Content proofread and approved
- [ ] Analytics installed and tested

### 7.2 Post-Launch Metrics (First 30 Days)
- 500+ unique visitors
- Average time on site: >10 minutes
- Template copy rate: >60%
- Return visitor rate: >30%
- Mobile usage: 35-45%
- Exercise completion rate: >40%
- User feedback score: >4.0/5
- Terminology section views: >70% of users
- Example prompt usage: >50% of users
- Visual aid downloads: >200
- Prompt builder tool usage: >40% of users
- Average prompts created per user: >3

### 7.3 Quality Criteria
- No broken links
- All images load correctly
- Copy button works on all major browsers
- Search returns relevant results
- Printable PDFs format correctly
- Forms validate properly
- No console errors

## 8. Constraints & Assumptions

### 8.1 Constraints
- Budget: No backend development costs
- Timeline: Launch-ready in 3-5 weeks
- No user authentication system
- No dynamic content updates (static site)
- No server-side processing

### 8.2 Assumptions
- Users have internet access (online-only, no offline mode)
- Users have basic computer/smartphone literacy
- Users have access to ChatGPT or Claude (free tier acceptable)
- Users are English-speaking (Phase 1)
- Content updates managed manually

## 9. Risks & Mitigations

### 9.1 Risk: Users don't understand WASP framework
**Mitigation:** 
- Include video explanation
- Provide 15+ clear examples
- Interactive builder tool with tooltips
- Simple language, no jargon

### 9.2 Risk: Templates feel too generic
**Mitigation:**
- Include personalization variables
- Provide customization tips for each template
- Show multiple variations
- Industry-specific examples

### 9.3 Risk: Mobile experience is poor
**Mitigation:**
- Mobile-first design approach
- Test on actual devices
- Touch-friendly interface
- Simplified mobile navigation

### 9.4 Risk: Content becomes outdated
**Mitigation:**
- Monthly review schedule
- Version dating on all content
- Easy update process (static site generator)
- Community feedback mechanism

## 10. Future Considerations

### 10.1 Potential Enhancements
- Video course integration
- Community prompt sharing
- AI-powered prompt suggestions
- Integration with pest control software
- Custom branding for companies
- Team collaboration features
- Advanced analytics dashboard
- Mobile app version
- API for prompt generation
- Slack/Teams bot integration

### 10.2 Scalability
- Content architecture supports 200+ templates
- Modular design allows easy feature additions
- Static site scales to 100K+ users without infrastructure changes
- Search can be upgraded to Algolia or similar if needed

## 11. Appendix

### 11.1 Glossary
- **AI**: Artificial Intelligence
- **Prompt**: Instructions given to an AI tool
- **Template**: Pre-written prompt structure
- **WASP**: Who, Action, Situation, Pattern framework
- **BAIT**: Be Specific, Add Context, Include Examples, Tone & Format checklist
- **LLM**: Large Language Model (e.g., ChatGPT, Claude)

### 11.2 References
- WCAG 2.1 Guidelines: https://www.w3.org/WAI/WCAG21/quickref/
- Mobile-First Design Principles
- Plain Language Guidelines: https://www.plainlanguage.gov/

### 11.3 Approval & Sign-off
- Product Owner: _______________
- Technical Lead: _______________
- Content Lead: _______________
- Date: _______________

---

**Document Version:** 1.1  
**Last Updated:** October 27, 2025  
**Major Changes:** Added terminology section, visual aids library, example prompts, enhanced onboarding  
**Next Review:** Post-Phase 1 launch feedback
