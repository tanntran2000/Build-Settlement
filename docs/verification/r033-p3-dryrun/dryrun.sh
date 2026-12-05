#!/bin/bash
# R-033 P3 dry-run (Claude, rule A). Worktree is restored at the end.
set -u
P3="$1"; W=C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01
cd "$W" || exit 9
[ -z "$(git status --porcelain)" ] || { echo "worktree not clean"; exit 9; }
git switch --detach c3c8b1c3f2ef0e31e8bb09de2076f154cc4067a2 -q; echo "HEAD $(git rev-parse HEAD) tree $(git rev-parse HEAD^{tree})"
F=packages/ui/src/lazy-panel.ts; S=tests/e2e/first-download.spec.ts
run() { echo "=== $1"; shift; "$@" 2>&1 | sed 's/\x1b\[[0-9;]*m//g' | grep -v "^\s*$" | tail -40; echo "exit ${PIPESTATUS[0]}"; }
# 1. mutant: one failure recorded 10 times
node -e "const fs=require('fs');let t=fs.readFileSync('$F','utf8');const a=\"errorLog.record('RUNTIME', 'PANEL_LOAD_FAILED');\";if(t.split(a).length!==2)process.exit(3);fs.writeFileSync('$F',t.replace(a,()=>'for (let i = 0; i < 10; i++) '+a));" || { echo "mutant failed"; exit 9; }
git diff --stat
run "mutant build" npm run build
run "mutant + spec v4 (expect PASS: gap)" npx playwright test $S -g "fails to load" --reporter=list
cp "$P3/first-download.v5.spec.ts" $S
run "mutant + spec v5 (expect FAIL)" npx playwright test $S -g "fails to load" --reporter=list
# 2. real code + spec v5
git checkout -- $F; git diff --stat
run "build" npm run build
run "typecheck" npm run typecheck
run "lint" npm run lint
run "real + spec v5 (expect 4 PASS)" npx playwright test $S --reporter=list
# 3. restore
git checkout -- $S; git switch perf/r033-first-download -q; echo "restored HEAD $(git rev-parse HEAD) status: [$(git status --porcelain)]"
