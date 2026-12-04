#!/bin/sh
# Regenerates the one-page data sheet PDF from docs/datasheet/datasheet.html with headless Chrome (Letter, no header/footer).
# The HTML lists the modules by hand; when the module list changes, update docs/datasheet/datasheet.html, then run this.
set -e
cd "$(dirname "$0")/.."
CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
"$CH" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="$PWD/docs/datasheet/field-guide-datasheet.pdf" "file://$PWD/docs/datasheet/datasheet.html" >/dev/null 2>&1
pages=$(mdls -raw -name kMDItemNumberOfPages docs/datasheet/field-guide-datasheet.pdf 2>/dev/null || echo "?")
echo "docs/datasheet/field-guide-datasheet.pdf — $pages page(s)"
[ "$pages" = "1" ] || { echo "Expected one page; trim docs/datasheet/datasheet.html"; exit 1; }
