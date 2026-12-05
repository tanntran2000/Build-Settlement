#!/usr/bin/env bash
# DEPS-03 Claude Tester at 55b1985 (owner: "Duyệt G1"; config-only change, no bundle comparison per WP step 5). 1) wait for a quiet machine (mean CPU <= 15 %,
# ports 4173/4174 free; up to 30 rounds of ~2 min), 2) gates 1-7 + full CI=1 smoke,
# 3) Windows power-event check over the whole run. Exit 5 = never quiet.
set -u
D=C:/Users/Admin/.t3/local-drafts/deps03-dependabot/claude-tester
WT=C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01
H=55b1985; OUT=$D/bundle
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
# 4) power events over the whole run (read-only, no message rendering)
END=$(date -u +%FT%TZ)
{
  echo "Claude Tester power-event check, head $(git rev-parse HEAD), window $START to $END"
  echo "Query: Get-WinEvent -FilterHashtable @{LogName='System'; StartTime; EndTime} filtered to Kernel-Power and Power-Troubleshooter providers, no message rendering."
  powershell -NoProfile -Command "\$s=[datetime]::Parse('$START').ToLocalTime(); \$e=[datetime]::Parse('$END').ToLocalTime(); \$ev=@(Get-WinEvent -FilterHashtable @{LogName='System'; StartTime=\$s; EndTime=\$e} -ErrorAction SilentlyContinue | Where-Object { \$_.ProviderName -in 'Microsoft-Windows-Kernel-Power','Microsoft-Windows-Power-Troubleshooter' }); 'power events: ' + \$ev.Count; \$ev | ForEach-Object { \$_.TimeCreated.ToUniversalTime().ToString('o') + ' ' + \$_.ProviderName + ' Id ' + \$_.Id }"
} > $D/sleep-check-$H.txt 2>&1
cat $D/sleep-check-$H.txt | tr -d '\r' | tail -4
