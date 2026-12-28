#!/bin/bash
# Run once in a new chat, from inside a fresh clone: bash setup.sh
# Every script expects the repo at /home/claude/neon-roots and the working copy at /home/claude/courier
set -e
here="$(cd "$(dirname "$0")" && pwd)"; mkdir -p /home/claude
[ "$here" = /home/claude/neon-roots ] || ln -sfn "$here" /home/claude/neon-roots
[ -e /home/claude/courier/engine.src.html ] && { echo "Working copy already there, nothing changed"; exit 0; }
mkdir -p /home/claude/courier && cp -r "$here"/look/. /home/claude/courier/ && cp -r "$here"/three "$here"/server /home/claude/courier/
cd /home/claude/courier && python3 build.py && echo "Ready. Edit in /home/claude/courier, then: bash ship.sh \"what changed\""
