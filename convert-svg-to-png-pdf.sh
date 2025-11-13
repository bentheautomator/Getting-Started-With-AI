#!/bin/bash

# SVG to PNG/PDF Batch Converter
# Converts all visual-*.svg files to PNG (1920px width) and PDF (300 DPI)

set -e  # Exit on error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}  SVG to PNG/PDF Batch Converter${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""

# Check if we're in the right directory
if [ ! -d "assets/images" ]; then
  echo -e "${RED}Error: assets/images directory not found${NC}"
  echo "Please run this script from the project root directory"
  exit 1
fi

# Count SVG files
SVG_COUNT=$(ls assets/images/visual-*.svg 2>/dev/null | wc -l)
if [ "$SVG_COUNT" -eq 0 ]; then
  echo -e "${RED}Error: No SVG files found in assets/images/${NC}"
  exit 1
fi

echo -e "${GREEN}Found $SVG_COUNT SVG files to convert${NC}"
echo ""

# Check for Inkscape
if command -v inkscape &> /dev/null; then
  CONVERTER="inkscape"
  echo -e "${GREEN}Using Inkscape for conversion${NC}"
elif command -v convert &> /dev/null; then
  CONVERTER="imagemagick"
  echo -e "${GREEN}Using ImageMagick for conversion${NC}"
else
  echo -e "${RED}Error: Neither Inkscape nor ImageMagick found${NC}"
  echo ""
  echo "Please install one of the following:"
  echo "  - Inkscape: brew install inkscape"
  echo "  - ImageMagick: brew install imagemagick"
  echo ""
  echo "Or use the online conversion method:"
  echo "  See SVG-CONVERSION-GUIDE.md for details"
  exit 1
fi

echo ""
echo -e "${BLUE}Starting conversion...${NC}"
echo ""

# Change to images directory
cd assets/images/

# Counter for progress
CURRENT=0
TOTAL=$((SVG_COUNT * 2))  # 2 formats per SVG

# Convert each SVG file
for svg_file in visual-*.svg; do
  if [ ! -f "$svg_file" ]; then
    continue
  fi

  base_name="${svg_file%.svg}"
  png_file="${base_name}.png"
  pdf_file="${base_name}.pdf"

  # Convert to PNG
  CURRENT=$((CURRENT + 1))
  echo -e "${YELLOW}[$CURRENT/$TOTAL]${NC} Converting ${BLUE}$svg_file${NC} to PNG..."

  if [ "$CONVERTER" = "inkscape" ]; then
    inkscape "$svg_file" \
      --export-type=png \
      --export-filename="$png_file" \
      --export-width=1920 \
      2>/dev/null
  else
    convert "$svg_file" \
      -resize 1920x \
      -quality 95 \
      "$png_file"
  fi

  if [ -f "$png_file" ]; then
    FILE_SIZE=$(ls -lh "$png_file" | awk '{print $5}')
    echo -e "  ${GREEN}✓${NC} Created $png_file (${FILE_SIZE})"
  else
    echo -e "  ${RED}✗${NC} Failed to create $png_file"
  fi

  # Convert to PDF
  CURRENT=$((CURRENT + 1))
  echo -e "${YELLOW}[$CURRENT/$TOTAL]${NC} Converting ${BLUE}$svg_file${NC} to PDF..."

  if [ "$CONVERTER" = "inkscape" ]; then
    inkscape "$svg_file" \
      --export-type=pdf \
      --export-filename="$pdf_file" \
      --export-dpi=300 \
      2>/dev/null
  else
    convert "$svg_file" \
      -density 300 \
      -quality 100 \
      "$pdf_file"
  fi

  if [ -f "$pdf_file" ]; then
    FILE_SIZE=$(ls -lh "$pdf_file" | awk '{print $5}')
    echo -e "  ${GREEN}✓${NC} Created $pdf_file (${FILE_SIZE})"
  else
    echo -e "  ${RED}✗${NC} Failed to create $pdf_file"
  fi

  echo ""
done

# Return to project root
cd ../..

# Count results
PNG_COUNT=$(ls assets/images/visual-*.png 2>/dev/null | wc -l)
PDF_COUNT=$(ls assets/images/visual-*.pdf 2>/dev/null | wc -l)

echo ""
echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}  Conversion Complete${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""
echo -e "${GREEN}Created $PNG_COUNT PNG files${NC}"
echo -e "${GREEN}Created $PDF_COUNT PDF files${NC}"
echo ""

# Verify quality
echo -e "${YELLOW}Verification checklist:${NC}"
echo "  [ ] Open a PNG file - should be 1920px wide"
echo "  [ ] Check PNG file size - should be under 500KB"
echo "  [ ] Open a PDF file - should be high quality"
echo "  [ ] Test downloads on website"
echo ""
echo "To test the website:"
echo "  python3 -m http.server 8000"
echo "  Open: http://localhost:8000/pages/quick-reference.html"
echo ""

# Optional: Optimize PNG files if pngquant is available
if command -v pngquant &> /dev/null; then
  echo -e "${YELLOW}pngquant detected - would you like to optimize PNG files? (y/n)${NC}"
  read -r OPTIMIZE
  if [ "$OPTIMIZE" = "y" ] || [ "$OPTIMIZE" = "Y" ]; then
    echo ""
    echo -e "${BLUE}Optimizing PNG files...${NC}"
    cd assets/images/
    for png_file in visual-*.png; do
      if [ -f "$png_file" ]; then
        echo -e "  Optimizing ${BLUE}$png_file${NC}..."
        pngquant --quality=80-95 --ext .png --force "$png_file" 2>/dev/null
        FILE_SIZE=$(ls -lh "$png_file" | awk '{print $5}')
        echo -e "  ${GREEN}✓${NC} Optimized to ${FILE_SIZE}"
      fi
    done
    cd ../..
    echo ""
    echo -e "${GREEN}PNG optimization complete${NC}"
  fi
fi

echo -e "${GREEN}All done! 🎉${NC}"
echo ""
