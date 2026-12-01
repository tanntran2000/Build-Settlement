#!/usr/bin/env bash
# DEPS-01 bundle comparison (Claude Tester). Owner: "Push, Claude so bundle".
# Same HEAD, two builds: (a) this head's lockfile (cross-spawn 7.1.2), (b) main's lockfile (7.0.6).
# Same HEAD means the same __BUILD_SHA__, so the outputs must be byte-identical.
# Rollback if interrupted: restore package-lock.json from HEAD, then npm ci
set -u
WT=C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01
OUT=C:/Users/Admin/.t3/local-drafts/deps-01/claude-tester/bundle
cd "$WT" || exit 9
mkdir -p "$OUT/dist-head" "$OUT/dist-main-lock"
echo "UTC start: $(date -u +%FT%TZ)"; echo "HEAD: $(git rev-parse HEAD)  tree: $(git rev-parse HEAD^{tree})"
test -z "$(git status --porcelain)" || { echo "dirty tree, stop"; exit 8; }
gz(){ local t=0; for f in "$1"/assets/*.js "$1"/assets/*.css; do n=$(gzip -9 -c "$f" | wc -c); echo "  $(basename "$f") gzip=$n"; t=$((t+n)); done; echo "  total gzip=$t"; }
step(){ echo; echo "===== $* ====="; "$@"; local rc=$?; echo "===== exit=$rc : $* ====="; return $rc; }
restore(){ git restore --source=HEAD -- package-lock.json; }
step npm run build || exit 1
cp -r packages/ui/dist/. "$OUT/dist-head/"
git show origin/main:package-lock.json > package-lock.json
grep -A1 '"node_modules/cross-spawn"' package-lock.json
step npm ci --ignore-scripts || { restore; exit 2; }
step npm run build; rcb=$?
cp -r packages/ui/dist/. "$OUT/dist-main-lock/" 2>/dev/null
restore
step npm ci || exit 3
echo; echo "status after restore:"; git status --short; echo "(end status)"
[ $rcb -eq 0 ] || exit 4
echo; echo "head build:"; gz "$OUT/dist-head"; echo "main-lockfile build:"; gz "$OUT/dist-main-lock"
echo; echo "===== diff -r dist-head dist-main-lock ====="; diff -r "$OUT/dist-head" "$OUT/dist-main-lock"; rc=$?; echo "===== exit=$rc (0 = byte-identical) ====="
(cd "$OUT" && find dist-head dist-main-lock -type f -print0 | sort -z | xargs -0 sha256sum)
echo "UTC end: $(date -u +%FT%TZ)"; exit $rc
