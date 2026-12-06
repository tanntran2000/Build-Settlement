#!/usr/bin/env bash
# R-032 Claude Tester at c33984b (WP 8cbf8fd step 6; owner "Duyệt G1"). 0) detach the shared worktree at the PR head, npm ci,
# 1) wait for a quiet machine, 2) gates 1-7 + full CI=1 smoke, 3) Windows power-event check.
# Re-run at 9cb99e2 (owner "Duyệt test lại"): PR #123 branch updated to main 8d01c9e (PR #122 merge) by GitHub update-branch; same steps, gate runner with per-command UTC times, Playwright 1.65.1 Chromium install added (main now pins it).
# Rollback: git switch --detach <previous HEAD>; npm ci. Exit 5 = never quiet, 7 = setup failed.
set -u
D=C:/Users/Admin/.t3/local-drafts/r032/claude-tester
WT=C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01
HEAD_SHA=9cb99e2ca5a72f3eb702042d6cc39c4100ac1650; H=9cb99e2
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
END=$(date -u +%FT%TZ)
{
  echo "Claude Tester power-event check, head $HEAD_SHA, window $START to $END"
  echo "Query: Get-WinEvent -FilterHashtable @{LogName='System'; StartTime; EndTime} filtered to Kernel-Power and Power-Troubleshooter providers, no message rendering."
  powershell -NoProfile -Command "\$s=[datetime]::Parse('$START').ToLocalTime(); \$e=[datetime]::Parse('$END').ToLocalTime(); \$ev=@(Get-WinEvent -FilterHashtable @{LogName='System'; StartTime=\$s; EndTime=\$e} -ErrorAction SilentlyContinue | Where-Object { \$_.ProviderName -in 'Microsoft-Windows-Kernel-Power','Microsoft-Windows-Power-Troubleshooter' }); 'power events: ' + \$ev.Count; \$ev | ForEach-Object { \$_.TimeCreated.ToUniversalTime().ToString('o') + ' ' + \$_.ProviderName + ' Id ' + \$_.Id }"
} > $D/sleep-check-$H.txt 2>&1
tr -d '\r' < $D/sleep-check-$H.txt | tail -4
