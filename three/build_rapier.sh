# Rapier for the fight page: rapier.js (code) + rapier.wasm, loaded after the street is up so it never delays the start
set -e
cd /tmp/t3
node -e '
const fs=require("fs"),p="node_modules/@dimforge/rapier3d-compat/dist/";let s=fs.readFileSync(p+"rapier.mjs","utf8");
const n=s.replace(/module_or_path:\s*[\w$]+\.toByteArray\("[A-Za-z0-9+\/=]+"\)(\.buffer)?/,"module_or_path:\x27rapier.wasm\x27");if(n===s)throw Error("wasm string not found");fs.writeFileSync("rapier_slim.mjs",n)'
printf "import R from'./rapier_slim.mjs';window.RAPIER=R;" > rap.js
npx esbuild rap.js --bundle --minify --format=iife --legal-comments=eof --log-level=error --outfile=/home/claude/courier/three/rapier.js
cp node_modules/@dimforge/rapier3d-compat/dist/rapier_wasm3d_bg.wasm /home/claude/courier/three/rapier.wasm
