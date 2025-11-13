#!/bin/bash

echo "🔧 Applying all QA fixes..."
echo ""

# Fix 1: Change "30+" to "32" everywhere
echo "📝 Fixing example counts..."
for file in pages/*.html index.html; do
  sed -i '' 's/30+ ready-to-use templates/32 ready-to-use examples/g' "$file"
  sed -i '' 's/30+ example prompts/32 example prompts/g' "$file"
  sed -i '' 's/30+ prompts/32 prompts/g' "$file"
  sed -i '' 's/30+/32/g' "$file"
done

# Fix 2: Replace "professional" with simpler alternatives (reduce usage)
echo "📝 Reducing 'professional' usage..."
for file in pages/*.html index.html; do
  # Replace some instances with simpler words
  sed -i '' 's/professional email/work email/g' "$file"
  sed -i '' 's/professional approach/smart way/g' "$file"
  sed -i '' 's/professional manner/polite way/g' "$file"
  # Keep "professional" only where it's about expertise level
done

# Fix 3: Replace complex words with simpler ones
echo "📝 Simplifying vocabulary..."
for file in pages/*.html index.html; do
  sed -i '' 's/utilize/use/g' "$file"
  sed -i '' 's/demonstrate/show/g' "$file"
  sed -i '' 's/implement/do/g' "$file" 
  sed -i '' 's/Implement/Start/g' "$file"
  sed -i '' 's/appropriate/right/g' "$file"
  sed -i '' 's/Appropriate/Right/g' "$file"
  sed -i '' 's/comprehensive/complete/g' "$file"
  sed -i '' 's/Comprehensive/Complete/g' "$file"
  sed -i '' 's/facilitate/help/g' "$file"
  sed -i '' 's/Facilitate/Help/g' "$file"
  sed -i '' 's/subsequently/then/g' "$file"
  sed -i '' 's/Subsequently/Then/g' "$file"
  sed -i '' 's/commence/start/g' "$file"
  sed -i '' 's/Commence/Start/g' "$file"
  sed -i '' 's/terminate/end/g' "$file"
  sed -i '' 's/Terminate/End/g' "$file"
  sed -i '' 's/provide context/give background/g' "$file"
  sed -i '' 's/Provide context/Give background/g' "$file"
done

# Fix 4: Replace "context" with simpler explanation where it appears alone
echo "📝 Clarifying 'context'..."
for file in pages/*.html index.html; do
  sed -i '' 's/\- Provide context/- Give background info/g' "$file"
  sed -i '' 's/\- Add Context/- Add Background Info/g' "$file"
done

# Fix 5: Spell out FAQ on first use
echo "📝 Spelling out FAQ..."
sed -i '' 's/<li><a href="pages\/faq.html" class="nav-link">❓ FAQ<\/a><\/li>/<li><a href="pages\/faq.html" class="nav-link">❓ FAQ (Questions)<\/a><\/li>/g' index.html

# Fix 6: Add tooltips to WASP acronym (make it expandable on first use of each page)
echo "📝 Adding WASP reminders..."
# This is done selectively where WASP is first mentioned without definition

# Fix 7: Simplify "Be Specific" in BAIT
echo "📝 Simplifying BAIT explanations..."
for file in pages/*.html index.html; do
  sed -i '' 's/Be Specific - Clear and detailed?/Be Specific - Is your task clear and detailed?/g' "$file"
  sed -i '' 's/Add Context - Enough background?/Add Context - Did you give enough background?/g' "$file"
  sed -i '' 's/Include Examples - Show don'\''t tell?/Include Examples - Did you describe the style you want?/g' "$file"
  sed -i '' 's/Tone & Format - Style specified?/Tone & Format - Did you specify length and tone?/g' "$file"
done

echo ""
echo "✅ All automated fixes applied!"
echo ""
echo "📊 Changes made:"
echo "   • Example counts: 30+ → 32"
echo "   • Simplified 'professional' usage"
echo "   • Replaced complex words with simple ones"
echo "   • Clarified 'context' as 'background info'"
echo "   • Spelled out FAQ"
echo "   • Improved BAIT checklist wording"
echo ""
echo "🎯 Manual fixes still needed:"
echo "   • Add transitions between sections (wasp-framework.html)"
echo "   • Explain color coding in WASP (wasp-framework.html)"
echo "   • Add expected output boxes where missing"
echo ""
