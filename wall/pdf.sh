#!/bin/zsh
# pdf.sh person.json out.pdf shotsdir
set -e
T=${TMPDIR:-/tmp}/telugu-calendar; mkdir -p $T/prof $3
node wall/make.js $1 $T/c.html
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --user-data-dir=$T/prof --no-first-run --no-pdf-header-footer --virtual-time-budget=4000 --print-to-pdf="$2" "file://$T/c.html" 2>/dev/null
[ -x $T/shots ] || swiftc -O wall/shots.swift -o $T/shots
$T/shots "$2" $3; ls -l "$2"
