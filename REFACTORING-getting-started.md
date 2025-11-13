# Refactoring Plan for getting-started.html

## Problems Identified:
1. **Lines 246-270**: First "AI Can/Cannot" section (incomplete, only shows CAN side)
2. **Lines 271-279**: Broken HTML with orphaned "CORRECTED VERSION" comment
3. **Lines 280-409**: Full duplicate "AI Capabilities 2025" section (more detailed)
4. **Lines 410-432**: Third duplicate section about "AI with Integrations" (too technical)
5. **Lines 433-454**: Duplicate "Big Changes" content mixed in

## Solution:
**DELETE lines 246-454** and replace with ONE clean section.

## New Section Structure:
```
<!-- What AI Can and Cannot Do (2025) -->
<section id="can-cannot">
  <h2>What AI Can and Cannot Do in 2025</h2>
  <intro paragraph>

  <grid-2>
    <card: AI CAN>
      - Core capabilities
      - 2025 new features clearly marked
    </card>

    <card: AI CANNOT>
      - Clear limitations
      - No technical jargon
    </card>
  </grid-2>

  <alert: Key principle>
</section>
```

## Facts to Verify:
✅ Web search: ChatGPT (free & paid), Claude (paid only as of March 2025)
✅ Memory: Both have it on paid tiers
✅ File uploads: Both support, limits vary (3/day free, 80/3hrs paid for ChatGPT)
✅ File size: ChatGPT 512MB max
⚠️ Need to verify: Claude file size limits
⚠️ Need to verify: Is Claude web search still paid-only or now free too?

## Simplifications:
- Remove MCP/API integration section (too advanced for beginners)
- Remove detailed platform comparison table (make it simpler)
- Focus on what pest control businesses need to know
- Use plain language throughout
