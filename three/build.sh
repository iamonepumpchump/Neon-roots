#!/bin/bash
# three.js test page: main.js is the source, app.js is what the phone loads. uptown.json comes from: python3 export_map.py
set -e
here="$(cd "$(dirname "$0")" && pwd)"; mkdir -p /tmp/t3 && cp "$here/main.js" /tmp/t3/ && cd /tmp/t3
[ -d node_modules/three ] || npm i -s three esbuild
npx esbuild main.js --bundle --minify --format=iife --legal-comments=eof --outfile="$here/app.js"
