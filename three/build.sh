#!/bin/bash
# three.js test page: main.js is the source, app.js is what the phone loads. uptown.json comes from: python3 export_map.py
set -e
here="$(cd "$(dirname "$0")" && pwd)"; mkdir -p /tmp/t3 && cp "$here"/*.js /tmp/t3/ && node "$here"/numbers.mjs "$here"/../look /tmp/t3/numbers.gen.js 2>/dev/null || node "$here"/numbers.mjs "$here"/.. /tmp/t3/numbers.gen.js
cd /tmp/t3
[ -d node_modules/three ] || npm i -s three esbuild
npx esbuild main.js --bundle --minify --format=iife --legal-comments=eof --outfile="$here/app.js"
npx esbuild cutter_entry.js --bundle --minify --format=iife --legal-comments=eof --outfile="$here/cutter_app.js"
npx esbuild fight_entry.js --bundle --minify --format=iife --legal-comments=eof --outfile="$here/fight_app.js"
npx esbuild play_entry.js --bundle --minify --format=iife --legal-comments=eof --outfile="$here/play_app.js"
npx esbuild corner_entry.js --bundle --minify --format=iife --legal-comments=eof --outfile="$here/corner_app.js"
