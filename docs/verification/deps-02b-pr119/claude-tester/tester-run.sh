#!/usr/bin/env bash
# DEPS-02B Claude Tester at 1687631 (owner: "Duyệt chạy Tester"). 1) wait for a quiet machine (mean CPU <= 15 %,
# ports 4173/4174 free; up to 30 rounds of ~2 min), 2) gates 1-7 + full CI=1 smoke, 3) bundle comparison:
# same head built with this lockfile and with main's lockfile (rollback: git restore package-lock.json package.json; npm ci),
# 4) Windows power-event check over the whole run. Exit 5 = never quiet.
set -u
D=C:/Users/Admin/.t3/local-drafts/deps02b/claude-tester
WT=C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01
H=1687631; OUT=$D/bundle
cd "$WT" || exit 9
Q=$D/quiet-machine-before-$H.txt
{ echo "HEAD under test: $(git rev-parse HEAD)"; echo "rule: mean <= 15 and ports=0"; } > $Q
quiet=0
for i in $(seq 1 30); do
  line=$(powershell -NoProfile -File C:/Users/Admin/.t3/local-drafts/mansion-r4/claude-tester/quiet-sample.ps1 | tr -d '\r')
  echo "round $i: $line" >> $Q
  mean=$(sed -n 's/.*mean=\([0-9.]*\).*/\1/p' <<< "$line"); ports=$(sed -n 's/.*ports=\([0-9]*\).*/\1/p' <<< "$line")
  if [ -n "$mean" ] && awk -v m="$mean" 'BEGIN{exit !(m<=15)}' && [ "$ports" = 0 ]; then quiet=1; break; fi
  sleep 30
done
[ $quiet = 1 ] || { echo "never quiet" >> $Q; exit 5; }
echo "quiet reached" >> $Q
START=$(date -u +%FT%TZ)
# 2) gates 1-7 + smoke (same runner as Mansion R4)
bash C:/Users/Admin/.t3/local-drafts/mansion-r4/claude-tester/run-gates-ci.sh > $D/gates-smoke-$H.txt 2>&1
grep -E '^===== exit=|Tests  |passed \(|UTC (start|end)' $D/gates-smoke-$H.txt | tail -14
# 3) bundle comparison
B=$D/bundle-compare-$H.txt
{
  echo "UTC start: $(date -u +%FT%TZ)"; echo "HEAD: $(git rev-parse HEAD)  tree: $(git rev-parse HEAD^{tree})"
  test -z "$(git status --porcelain)" || { echo "dirty tree, stop"; exit 8; }
  mkdir -p "$OUT/dist-head" "$OUT/dist-main-lock"
  gz(){ local t=0; for f in "$1"/assets/*.js "$1"/assets/*.css; do n=$(gzip -9 -c "$f" | wc -c); echo "  $(basename "$f") gzip=$n"; t=$((t+n)); done; echo "  total gzip=$t"; }
  echo "===== npm run build (head lockfile) ====="; npm run build; echo "===== exit=$? ====="
  cp -r packages/ui/dist/. "$OUT/dist-head/"
  git show origin/main:package-lock.json > package-lock.json
  git show origin/main:package.json > package.json
  grep -A1 '"node_modules/minimatch"' package-lock.json; grep -A1 '"overrides"' package.json
  echo "===== npm ci --ignore-scripts (main lockfile) ====="; npm ci --ignore-scripts; echo "===== exit=$? ====="
  echo "===== npm run build (main lockfile) ====="; npm run build; rcb=$?; echo "===== exit=$rcb ====="
  cp -r packages/ui/dist/. "$OUT/dist-main-lock/"
  git restore --source=HEAD -- package-lock.json package.json
  echo "===== npm ci (restore) ====="; npm ci; echo "===== exit=$? ====="
  echo "status after restore:"; git status --short; echo "(end status)"
  echo "head build:"; gz "$OUT/dist-head"; echo "main-lockfile build:"; gz "$OUT/dist-main-lock"
  echo "===== diff -r dist-head dist-main-lock ====="; diff -r "$OUT/dist-head" "$OUT/dist-main-lock"; echo "===== exit=$? (0 = byte-identical) ====="
  (cd "$OUT" && find dist-head dist-main-lock -type f -print0 | sort -z | xargs -0 sha256sum)
  echo "UTC end: $(date -u +%FT%TZ)"
} > $B 2>&1
grep -E 'exit=|total gzip|dirty' $B
# 4) power events over the whole run (read-only, no message rendering)
END=$(date -u +%FT%TZ)
{
  echo "Claude Tester power-event check, head $(git rev-parse HEAD), window $START to $END"
  echo "Query: Get-WinEvent -FilterHashtable @{LogName='System'; StartTime; EndTime} filtered to Kernel-Power and Power-Troubleshooter providers, no message rendering."
  powershell -NoProfile -Command "\$s=[datetime]::Parse('$START').ToLocalTime(); \$e=[datetime]::Parse('$END').ToLocalTime(); \$ev=@(Get-WinEvent -FilterHashtable @{LogName='System'; StartTime=\$s; EndTime=\$e} -ErrorAction SilentlyContinue | Where-Object { \$_.ProviderName -in 'Microsoft-Windows-Kernel-Power','Microsoft-Windows-Power-Troubleshooter' }); 'power events: ' + \$ev.Count; \$ev | ForEach-Object { \$_.TimeCreated.ToUniversalTime().ToString('o') + ' ' + \$_.ProviderName + ' Id ' + \$_.Id }"
} > $D/sleep-check-$H.txt 2>&1
cat $D/sleep-check-$H.txt | tr -d '\r' | tail -4
