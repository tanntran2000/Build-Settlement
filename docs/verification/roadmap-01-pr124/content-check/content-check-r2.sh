#!/usr/bin/env bash
# Round 2 content check of PR #124 (read-only). Usage: content-check-r2.sh <out-dir>
# The other-game name list is read from a local file (not committed: public-text rule); only match counts are printed.
set -u
cd D:/NghienCuuTiemNang/Build-Settlement || exit 9
export MSYS_NO_PATHCONV=1
NEW=33b7fb3cf022a25b7ebb0a60a6c2b294682eed90; OLD=8e36b6dcedb519025c2816f64aed190ef1488c50; UPD=43ce2a03abcac4e9117a173aff9e8a8e9f192bdd
NAMES=C:/Users/Admin/.t3/local-drafts/roadmap-01-pr124/build/other-game-names.txt
OUT=$1
git fetch -q origin main docs/roadmap-2026-12
echo "Content check of PR #124 at $NEW (read-only), Claude $(date -u +%FT%TZ)"
echo; echo "0) Commits since round 1 ($OLD)"
git log --format='%H %P %s' $OLD..$NEW
echo; echo "1) PR diff against main at the new head (merge base $(git merge-base origin/main $NEW))"
echo "\$ git diff --stat origin/main...$NEW"; git diff --stat origin/main...$NEW
echo; echo "2) Update-branch commit $UPD brings in only main's changes: diff of ($OLD..$UPD) equals diff of (merge base of round 1..main merge 1bfab41)"
A=$(git diff $OLD $UPD | git patch-id --stable | cut -d' ' -f1); B=$(git diff 091750849c986650548a43d12299bedd58baaae5 1bfab4188f90bc538bab8fab77e1cf8af8d6731e | git patch-id --stable | cut -d' ' -f1)
echo "patch-id $OLD..$UPD = $A"; echo "patch-id 0917508..1bfab41 = $B"; [ "$A" = "$B" ] && echo "equal: yes" || echo "equal: NO"
git diff --stat $OLD $UPD
echo; echo "3) Round 2 fix commit: full diff $UPD..$NEW"
git diff $UPD $NEW
echo; echo "4) Tracker unchanged since round 1"
echo "round 1 blob: $(git rev-parse $OLD:docs/INTERNAL_PROGRESS_TRACKER.md)"; echo "round 2 blob: $(git rev-parse $NEW:docs/INTERNAL_PROGRESS_TRACKER.md)"
echo; echo "5) New section at the new head, written to new-section-33b7fb3.md; diff against round 1's new-section.md"
git show $NEW:docs/MASTER_ROADMAP.md | awk '/^## Current roadmap \(2026-12-07\)/{p=1} /^## Historical release — bounded G6/{p=0} p' > "$OUT/new-section-33b7fb3.md"
diff "$OUT/new-section.md" "$OUT/new-section-33b7fb3.md"; echo "(diff exit $?)"
echo; echo "6) No other game names in the PR files (match count per name, names not printed)"
for f in docs/MASTER_ROADMAP.md docs/INTERNAL_PROGRESS_TRACKER.md; do
  while IFS= read -r n; do [ -n "$n" ] && echo "$f: $(git show $NEW:$f | grep -c -i -F -- "$n")"; done < $NAMES
done
