#!/bin/sh
# Prints resume/resume.html to resume/Suman_Sourabh_Product_Designer_Resume.pdf
# with headless Chrome — the same renderer the PM résumé was made with.
set -e
DIR="$(cd "$(dirname "$0")" && pwd)"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$DIR/Suman_Sourabh_Product_Designer_Resume.pdf" \
  "file://$DIR/resume.html"
