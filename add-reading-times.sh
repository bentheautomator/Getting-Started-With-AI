#!/bin/bash

echo "📚 Adding reading times to all pages..."

# Function to add reading time badge
add_reading_time() {
  local file=$1
  local minutes=$2

  # Check if reading time already exists
  if grep -q "⏱️" "$file"; then
    echo "  ⏭️  $(basename $file) - already has reading time"
    return
  fi

  # Add reading time badge after <main class="main-content" id="main-content">
  # Different pattern for each page based on structure

  if [[ "$file" == *"bait-checklist.html"* ]]; then
    sed -i '' "/<h1>The BAIT Checklist<\/h1>/i\\
        <div style=\"display: inline-block; background: var(--background); padding: 6px 16px; border-radius: 20px; font-size: 14px; margin-bottom: 16px; color: var(--text-medium);\">\\
          ⏱️ ${minutes} min read\\
        </div>
" "$file"
  elif [[ "$file" == *"examples.html"* ]]; then
    sed -i '' "/<h1>Example Library<\/h1>/i\\
        <div style=\"display: inline-block; background: var(--background); padding: 6px 16px; border-radius: 20px; font-size: 14px; margin-bottom: 16px; color: var(--text-medium);\">\\
          ⏱️ ${minutes} min read\\
        </div>
" "$file"
  elif [[ "$file" == *"prompt-builder.html"* ]]; then
    sed -i '' "/<h1>Prompt Builder<\/h1>/i\\
        <div style=\"display: inline-block; background: var(--background); padding: 6px 16px; border-radius: 20px; font-size: 14px; margin-bottom: 16px; color: var(--text-medium);\">\\
          ⏱️ ${minutes} min read\\
        </div>
" "$file"
  elif [[ "$file" == *"use-cases.html"* ]]; then
    sed -i '' "/<h1>Use Cases<\/h1>/i\\
        <div style=\"display: inline-block; background: var(--background); padding: 6px 16px; border-radius: 20px; font-size: 14px; margin-bottom: 16px; color: var(--text-medium);\">\\
          ⏱️ ${minutes} min read\\
        </div>
" "$file"
  elif [[ "$file" == *"quick-reference.html"* ]]; then
    sed -i '' "/<h1>Quick Reference<\/h1>/i\\
        <div style=\"display: inline-block; background: var(--background); padding: 6px 16px; border-radius: 20px; font-size: 14px; margin-bottom: 16px; color: var(--text-medium);\">\\
          ⏱️ ${minutes} min read\\
        </div>
" "$file"
  elif [[ "$file" == *"faq.html"* ]]; then
    sed -i '' "/<h1>Frequently Asked Questions<\/h1>/i\\
        <div style=\"display: inline-block; background: var(--background); padding: 6px 16px; border-radius: 20px; font-size: 14px; margin-bottom: 16px; color: var(--text-medium);\">\\
          ⏱️ ${minutes} min read\\
        </div>
" "$file"
  elif [[ "$file" == *"resources.html"* ]]; then
    sed -i '' "/<h1>Resources & Downloads<\/h1>/i\\
        <div style=\"display: inline-block; background: var(--background); padding: 6px 16px; border-radius: 20px; font-size: 14px; margin-bottom: 16px; color: var(--text-medium);\">\\
          ⏱️ ${minutes} min read\\
        </div>
" "$file"
  fi

  echo "  ✅ $(basename $file) - added ${minutes} min read"
}

# Add reading times based on word counts
# Average reading speed: 200 words/minute

add_reading_time "pages/bait-checklist.html" "8"
add_reading_time "pages/examples.html" "15"
add_reading_time "pages/prompt-builder.html" "12"
add_reading_time "pages/use-cases.html" "6"
add_reading_time "pages/quick-reference.html" "3"
add_reading_time "pages/faq.html" "8"
add_reading_time "pages/resources.html" "3"

echo ""
echo "✅ Reading times added to all pages!"
