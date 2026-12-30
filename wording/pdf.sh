#!/bin/sh
# wording/*.html -> PDFs. Usage: sh wording/pdf.sh sheet telugu-wording-sheet.pdf
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --user-data-dir="$(mktemp -d)" --no-first-run --virtual-time-budget=8000 --no-pdf-header-footer --generate-pdf-document-outline --print-to-pdf="$PWD/$2" "file://$PWD/wording/$1.html" 2>/dev/null
