#!/bin/bash
# DEPS-02 approach B dry-run (Claude, rule A). Worktree and node_modules are restored at the end.
set -u
DB="$1"; W=C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01
cd "$W" || exit 9
[ -z "$(git status --porcelain)" ] || { echo "worktree not clean"; exit 9; }
B=$(git branch --show-current); echo "start branch $B"
git switch --detach a00a1a0db5e7d2fb26997731831687e0905a039e -q; echo "HEAD $(git rev-parse HEAD) tree $(git rev-parse HEAD^{tree})"
run() { echo "=== $1 ($(date -u +%H:%M:%SZ))"; shift; "$@" 2>&1 | sed 's/\x1b\[[0-9;]*m//g' | grep -v "^\s*$" | tail -25; echo "exit ${PIPESTATUS[0]}"; }
run "audit at main" npm audit --audit-level=moderate
node -e "const fs=require('fs');const p=JSON.parse(fs.readFileSync('package.json','utf8'));if(p.devDependencies.eslint!=='10.12.0'||p.devDependencies['@typescript-eslint/parser']!=='8.71.2'||p.overrides.minimatch!=='11.0.10')process.exit(3);p.devDependencies.eslint='10.16.0';p.devDependencies['@typescript-eslint/parser']='8.74.0';delete p.overrides;fs.writeFileSync('package.json',JSON.stringify(p,null,2)+'\n');" || { echo "package.json edit failed"; exit 9; }
run "lockfile" npm install --package-lock-only --no-fund --no-audit
git diff --stat; git diff package.json
git diff package.json package-lock.json > "$DB/b.patch"; sha256sum "$DB/b.patch"
grep -c $'\r' package-lock.json package.json || true
run "npm ci" npm ci --no-fund --no-audit
run "minimatch tree" npm ls minimatch --all
run "eslint versions" npm ls eslint @typescript-eslint/parser
run "audit" npm audit --audit-level=moderate
run "lint" npm run lint
run "typecheck" npm run typecheck
run "check:architecture" npm run check:architecture
run "test:architecture" npm run test:architecture
run "unit" npm test
run "build" npm run build
# restore
git checkout -- package.json package-lock.json
run "restore npm ci" npm ci --no-fund --no-audit
git switch "$B" -q; echo "restored HEAD $(git rev-parse HEAD) branch $(git branch --show-current) status: [$(git status --porcelain)]"
run "restored minimatch" npm ls minimatch --all
