#!/bin/bash

# Script to add modern CSS and JS to all HTML pages

echo "Updating all HTML pages with modern interactions..."

# Array of all HTML files in pages/
pages=(
  "pages/getting-started.html"
  "pages/wasp-framework.html"
  "pages/bait-checklist.html"
  "pages/examples.html"
  "pages/prompt-builder.html"
  "pages/use-cases.html"
  "pages/quick-reference.html"
  "pages/faq.html"
  "pages/resources.html"
)

# Function to add animations.css if not present
add_animations_css() {
  file=$1
  if ! grep -q "animations.css" "$file"; then
    # Find the line with components.css and add animations.css after it
    sed -i.bak '/components\.css/a\
  <link rel="stylesheet" href="../css/animations.css">' "$file"
    echo "  ✓ Added animations.css to $(basename $file)"
  else
    echo "  - animations.css already in $(basename $file)"
  fi
}

# Function to add modern-interactions.js if not present
add_modern_js() {
  file=$1
  if ! grep -q "modern-interactions.js" "$file"; then
    # Find the line with copy-clipboard.js and add modern-interactions.js after it
    sed -i.bak '/copy-clipboard\.js/a\
  <script src="../js/modern-interactions.js"></script>' "$file"
    echo "  ✓ Added modern-interactions.js to $(basename $file)"
  else
    echo "  - modern-interactions.js already in $(basename $file)"
  fi
}

# Update each page
for page in "${pages[@]}"; do
  if [ -f "$page" ]; then
    echo "\nProcessing $page..."
    add_animations_css "$page"
    add_modern_js "$page"
  fi
done

# Clean up backup files
rm -f pages/*.bak

echo "\n✅ All pages updated successfully!"
echo "\nNew features added:"
echo "  • Smooth page load animations"
echo "  • Scroll reveal effects"
echo "  • Enhanced button interactions"
echo "  • Modern toast notifications"
echo "  • Loading states and skeletons"
echo "  • Improved mobile experience"
