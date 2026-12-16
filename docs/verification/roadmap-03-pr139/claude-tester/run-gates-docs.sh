#!/usr/bin/env bash
# ROADMAP-03 copy: AGENTS.md §6 gates 1-7 only (docs-only PR, smoke N/A, cited from CI) at the worktree HEAD, with UTC start/end, exit code and seconds for every command.
# Based on mansion-r4/claude-tester/run-gates-ci.sh (kept unchanged); adds per-command UTC times (Astra #122 round 2 P1, owner "A: test lại có giờ").
cd C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01 || exit 9
echo "UTC start: $(date -u +%FT%TZ)"
echo "HEAD: $(git rev-parse HEAD)  tree: $(git rev-parse HEAD^{tree})"
echo "status:"; git status --short; echo "(end status)"
run(){
  echo; echo "===== UTC start $(date -u +%FT%TZ) : $* ====="
  local s=$(date +%s); "$@"; local rc=$?
  echo "===== UTC end $(date -u +%FT%TZ)  exit=$rc  seconds=$(( $(date +%s)-s )) : $* ====="
  return 0
}
run git diff --check origin/main...HEAD
run npm run lint
run npm run typecheck
run npm run check:architecture
run npm run test:architecture
run npm test
run npm run build
echo "Smoke: N/A by AGENTS.md section 6 (docs-only PR: only docs/*.md changed); the README cites the required CI smoke at this same head."
echo "UTC end: $(date -u +%FT%TZ)"
