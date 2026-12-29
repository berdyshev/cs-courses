#!/bin/bash
# Збирає DOCX з уроку й рахує сторінки (через LibreOffice). Ліміт — 2 сторінки.
# Використання: scripts/check-pages.sh tinkercad/lesson1/handout.md
set -e
md="$1"; out=${2:-$(mktemp -d)}
title=$(grep -m1 '^title:' "$md" | sed 's/^title: *"\(.*\)"/\1/')
{ echo "# $title"; echo; awk 'c>=2{print} /^---$/{c++}' "$md"; } > "$out/lesson.md"
pandoc --lua-filter="$(dirname "$0")/small-images.lua" --resource-path="$(dirname "$md")" "$out/lesson.md" -o "$out/lesson.docx"
soffice --headless --convert-to pdf --outdir "$out" "$out/lesson.docx" >/dev/null 2>&1
n=$(pdfinfo "$out/lesson.pdf" | awk '/Pages/{print $2}')
echo "$md: $n стор."
[ "$n" -le 2 ]
