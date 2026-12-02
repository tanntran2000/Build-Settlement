#!/usr/bin/env bash
# R4 Tester run 2 at 11f6813 (owner: "chạy tiếp đi"). Waits for mean CPU <= 15 % and ports 4173/4174 free
# (up to 30 rounds of ~2 min), then runs run-gates-ci.sh. Exit 5 = never quiet, no gate run.
D=C:/Users/Admin/.t3/local-drafts/mansion-r4/claude-tester
Q=$D/quiet-machine-before-11f6813-run2.txt
WT=C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01
{ echo "HEAD under test: $(git -C $WT rev-parse HEAD)"; echo "rule: mean <= 15 and ports=0"; } > $Q
for i in $(seq 1 30); do
  line=$(powershell -NoProfile -File $D/quiet-sample.ps1 | tr -d '\r')
  echo "round $i: $line" >> $Q
  mean=$(sed -n 's/.*mean=\([0-9.]*\).*/\1/p' <<< "$line"); ports=$(sed -n 's/.*ports=\([0-9]*\).*/\1/p' <<< "$line")
  if [ -n "$mean" ] && awk -v m="$mean" 'BEGIN{exit !(m<=15)}' && [ "$ports" = 0 ]; then
    echo "quiet reached" >> $Q
    powershell -NoProfile -Command "Get-Process | Sort-Object CPU -Descending | Select-Object -First 8 Name,Id,CPU | Format-Table | Out-String" >> $Q
    bash $D/run-gates-ci.sh > $D/gates-smoke-11f6813-run2.txt 2>&1
    grep -E '^===== exit=|passed|failed|UTC (start|end)' $D/gates-smoke-11f6813-run2.txt | tail -25
    exit 0
  fi
  sleep 30
done
echo "never quiet" >> $Q; exit 5
