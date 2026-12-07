#!/usr/bin/env bash
# AGENTS.md §6 gates 1-7 only, at the worktree HEAD, with UTC start/end, exit code and seconds per command.
# Same as claude-tester-shared/run-gates-ci-utc.sh minus the smoke: for #124 round 2 the local smoke is N/A under §6
# (docs-only PR, owner decision "B: ghi N/A theo §6"); the required CI run at the same head runs the smoke.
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
echo "UTC end: $(date -u +%FT%TZ)"
