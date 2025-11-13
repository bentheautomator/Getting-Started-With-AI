#!/bin/bash

echo "Fixing WASP 'P' definitions across all pages..."

# Standard definition we're using
STANDARD_P="Pattern - Describe how it should look and sound (length, tone, style)"

# Fix in all pages
for file in pages/*.html; do
  echo "Processing $(basename $file)..."
  
  # Replace various P definitions with standard one
  sed -i '' 's/Pattern - Show examples/Pattern - Describe how it should look and sound (length, tone, style)/g' "$file"
  sed -i '' 's/P<\/strong>attern - Show examples/P<\/strong>attern - Describe how it should look and sound (length, tone, style)/g' "$file"
  sed -i '' 's/Pattern (Examples\/Style)/Pattern (Style)/g' "$file"
  sed -i '' 's/Pattern (Format & Tone)/Pattern (Style)/g' "$file"
  
done

echo "✅ All WASP 'P' definitions standardized"
