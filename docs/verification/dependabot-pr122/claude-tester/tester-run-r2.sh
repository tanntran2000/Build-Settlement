#!/usr/bin/env bash
# Dependabot PR #122 Claude Tester at 3ea7050 (owner: "Duyệt #122"; WP DEPS-03 D5). Run only after the R-032 Builder finished.
# Re-run 2 (HOLD 2, owner "A: test lại có giờ"): same steps, gate runner with per-command UTC times, outputs suffixed -r2, original logs kept.
# 0) detach the shared worktree at the PR head, npm ci, install Playwright 1.65's Chromium (CI does the same),
# 1) wait for a quiet machine, 2) gates 1-7 + full CI=1 smoke, 3) bundle comparison main 73694fd vs head (compare-bundles.mjs),
# 4) Windows power-event check. Rollback: git switch --detach <previous HEAD>; npm ci. Exit 5 = never quiet, 7 = setup failed.
set -u
D=C:/Users/Admin/.t3/local-drafts/dependabot-pr122/claude-tester
WT=C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01
HEAD_SHA=3ea70509d04bb6b667bf7a6f7c5905cb1d368deb; MAIN_SHA=73694fdae8c08db7e19f4148131d658c7b248ebb; H=3ea7050-r2
cd "$WT" || exit 9
S=$D/setup-$H.txt
{
  echo "UTC start: $(date -u +%FT%TZ)"; echo "previous HEAD: $(git rev-parse HEAD) branch: $(git branch --show-current)"
  test -z "$(git status --porcelain)" || { echo "dirty tree, stop"; git status --short; exit 7; }
  git fetch origin && git switch --detach $HEAD_SHA && echo "HEAD now $(git rev-parse HEAD) tree $(git rev-parse HEAD^{tree})" || exit 7
  echo "===== npm ci ====="; npm ci; rc=$?; echo "===== exit=$rc ====="; [ $rc = 0 ] || exit 7
  echo "===== npx playwright install chromium ====="; npx playwright install chromium; rc=$?; echo "===== exit=$rc ====="; [ $rc = 0 ] || exit 7
  npx playwright --version
  echo "UTC end: $(date -u +%FT%TZ)"
} > $S 2>&1 || { tail -5 $S; exit 7; }
tail -3 $S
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
bash C:/Users/Admin/.t3/local-drafts/claude-tester-shared/run-gates-ci-utc.sh > $D/gates-smoke-$H.txt 2>&1
grep -E '^===== exit=|Tests  |passed \(|failed|UTC (start|end)' $D/gates-smoke-$H.txt | tail -16
B=$D/bundle-compare-$H.txt; OUT=$D/bundle-r2
{
  echo "UTC start: $(date -u +%FT%TZ)"; echo "HEAD: $(git rev-parse HEAD)  tree: $(git rev-parse HEAD^{tree})"
  test -z "$(git status --porcelain)" || { echo "dirty tree, stop"; exit 8; }
  rm -rf "$OUT"; mkdir -p "$OUT/dist-head" "$OUT/dist-main"
  cp -r packages/ui/dist/. "$OUT/dist-head/"
  git switch --detach $MAIN_SHA && echo "main HEAD $(git rev-parse HEAD)"
  echo "===== npm ci (main) ====="; npm ci; echo "===== exit=$? ====="
  echo "===== npm run build (main) ====="; npm run build; echo "===== exit=$? ====="
  cp -r packages/ui/dist/. "$OUT/dist-main/"
  node C:/Users/Admin/.t3/local-drafts/r033/claude-tester/compare-bundles.mjs "$OUT/dist-main" "$OUT/dist-head" $MAIN_SHA $HEAD_SHA "$(git rev-parse $HEAD_SHA^{tree})" $D/bundle-compare-$H.json
  echo "===== compare exit=$? ====="
  echo "status after:"; git status --short; echo "(end status; worktree left detached at main $MAIN_SHA)"
  echo "UTC end: $(date -u +%FT%TZ)"
} > $B 2>&1
grep -E 'exit=|dirty' $B; node -e 'const r=require(process.argv[1]);console.log("firstDownload main",r.main.firstDownload.gzipBytes,"head",r.head.firstDownload.gzipBytes,"delta",r.firstDownloadDeltaBytes,"budget",r.budgetBytes,"| total main",r.main.total.gzipBytes,"head",r.head.total.gzipBytes)' $D/bundle-compare-$H.json
END=$(date -u +%FT%TZ)
{
  echo "Claude Tester power-event check, head $HEAD_SHA, window $START to $END"
  echo "Query: Get-WinEvent -FilterHashtable @{LogName='System'; StartTime; EndTime} filtered to Kernel-Power and Power-Troubleshooter providers, no message rendering."
  powershell -NoProfile -Command "\$s=[datetime]::Parse('$START').ToLocalTime(); \$e=[datetime]::Parse('$END').ToLocalTime(); \$ev=@(Get-WinEvent -FilterHashtable @{LogName='System'; StartTime=\$s; EndTime=\$e} -ErrorAction SilentlyContinue | Where-Object { \$_.ProviderName -in 'Microsoft-Windows-Kernel-Power','Microsoft-Windows-Power-Troubleshooter' }); 'power events: ' + \$ev.Count; \$ev | ForEach-Object { \$_.TimeCreated.ToUniversalTime().ToString('o') + ' ' + \$_.ProviderName + ' Id ' + \$_.Id }"
} > $D/sleep-check-$H.txt 2>&1
tr -d '\r' < $D/sleep-check-$H.txt | tail -4
