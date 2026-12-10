#!/usr/bin/env bash
# Owner-ordered full smoke re-run (Tân, 2026-12-10, "Hãy thử lại") at the same head; no file changed.
cd C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01 || exit 9
echo "UTC start: $(date -u +%FT%TZ)"
echo "HEAD: $(git rev-parse HEAD)  tree: $(git rev-parse HEAD^{tree})"
echo "status:"; git status --short; echo "(end status)"
export CI=1
echo "CI=$CI"
s=$(date +%s); npm run test:smoke; rc=$?
echo "===== UTC end $(date -u +%FT%TZ)  exit=$rc  seconds=$(( $(date +%s)-s )) : npm run test:smoke ====="
