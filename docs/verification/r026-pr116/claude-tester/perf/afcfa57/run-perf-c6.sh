#!/usr/bin/env bash
# R-026 predeclared perf run (WP D7 + Task 3; Claude Tester under correction 2, owner "Duyệt cách B").
# Correction 5 re-measure (owner "Duyệt cách A", HOLD 9): same predeclared scripts, new head 82baa78, new output paths.
# HOLD 10 release (owner "Duyệt cách A", 2026-12-04): owner closes busy apps; one re-run, new output paths; perf-c5 attempt kept (never quiet, exit 5).
# Correction 6 re-measure (owner "Duyệt cách A", HOLD 11): same predeclared scripts, head afcfa57, new output paths.
# 1) refuse if outputs exist or script SHAs differ from perf-predeclared.json,
# 2) wait for a quiet machine (5 samples, mean <= 10 %, ports 4173/4174 free; up to 30 rounds, 60 s apart),
# 3) run r026-measure.mjs once: base e2f4b78 vs the pushed Builder head; record exit code and UTC times.
set -u
D=C:/Users/Admin/.t3/local-drafts/r026/claude-tester
WT=C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01
BASE=e2f4b781cde09950458cf92067aad5e317656b64
HEAD=afcfa575c063930f110f1a918e04097bd1d7745d
FIX=C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/perf/fixtures
OUT=$D/perf-c6-out
LOG=$D/perf-c6-run.txt
Q=$D/quiet-before-perf-c6.txt
[ -e "$OUT" ] || [ -e "$LOG" ] && { echo "output exists, no rerun"; exit 7; }
for s in r026-rule.mjs r026-measure.mjs; do
  want=$(node -e "console.log(require('$D/perf-predeclared.json').sha256[process.argv[1]])" $s)
  have=$(sha256sum $D/$s | cut -c1-64)
  [ "$want" = "$have" ] || { echo "$s SHA $have != predeclared $want"; exit 6; }
done
[ "$(git -C $WT rev-parse $HEAD^{commit})" = $HEAD ] || { echo "head missing"; exit 8; }
echo "rule: mean <= 10 and ports=0" > $Q
quiet=0
for i in $(seq 1 30); do
  line=$(powershell -NoProfile -File C:/Users/Admin/.t3/local-drafts/mansion-r4/claude-tester/quiet-sample.ps1 | tr -d '\r')
  echo "round $i $(date -u +%FT%TZ): $line" >> $Q
  mean=$(sed -n 's/.*mean=\([0-9.]*\).*/\1/p' <<< "$line"); ports=$(sed -n 's/.*ports=\([0-9]*\).*/\1/p' <<< "$line")
  if [ -n "$mean" ] && awk -v m="$mean" 'BEGIN{exit !(m<=10)}' && [ "$ports" = 0 ]; then quiet=1; break; fi
  sleep 60
done
[ $quiet = 1 ] || { echo "never quiet" >> $Q; exit 5; }
echo "quiet reached" >> $Q
{
  echo "Base: $BASE"
  echo "Head: $HEAD (tree $(git -C $WT rev-parse $HEAD^{tree}))"
  echo "Sources read from git; worktree used only for git objects and the typescript package"
  echo "r026-rule.mjs SHA-256: $(sha256sum $D/r026-rule.mjs | cut -c1-64)"
  echo "r026-measure.mjs SHA-256: $(sha256sum $D/r026-measure.mjs | cut -c1-64)"
  echo "Node: $(node --version)"
  echo "UTC start: $(date -u +%FT%TZ)"
  echo "Command: node r026-measure.mjs $WT $BASE $HEAD <fixtures> $OUT"
  node $D/r026-measure.mjs "$WT" "$BASE" "$HEAD" "$FIX" "$OUT"
  echo "===== exit=$? ====="
  echo "UTC end: $(date -u +%FT%TZ)"
} > "$LOG" 2>&1
tail -5 "$LOG"
