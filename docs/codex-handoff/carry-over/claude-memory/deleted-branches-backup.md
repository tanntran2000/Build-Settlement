---
name: deleted-branches-backup
description: 2026-11-04 Tân approved deleting 27 merged GitHub branches; SHAs kept as local refs/backup/2026-11-04/* and in .claude/deleted-branches-2026-11-04.txt
metadata:
  node_type: memory
  type: reference
  originSessionId: e7d04773-dfa7-4a71-9bc5-09bb6a13d94b
  modified: 2026-11-17T13:55:35.039Z
---

On 2026-11-04 Tân approved ("Delete the 26" — the list actually held 27 names, all shown to him) deleting every GitHub branch whose content was already in main. Remaining remote branches: `main`, `feat/p8b1-crisis-week`, `docs/p8b1-tension-crisis-design`, `docs/p8a-city-order-design`, `docs/playtest-risk-register`.

Backup: names + SHAs in `D:\NghienCuuTiemNang\Build-Settlement\.claude\deleted-branches-2026-11-04.txt`, and local refs `refs/backup/2026-11-04/<name>` in the root checkout (keep them; they stop the objects being garbage-collected). Restore one with `git push origin refs/backup/2026-11-04/<name>:refs/heads/<name>`.

**Second cleanup (2026-11-17):** Tân chose "Delete 23 merged, keep 11 docs (Recommended)". Deleted 23 merged branches (all feat/* P8→P7-A, docs/agents-evidence-rule, docs/readme-vision). Backup in `.claude/deleted-branches-2026-11-17.txt` and `refs/backup/2026-11-17/<name>`. Kept 11 docs/* branches: they hold specs, plans and G5 evidence not on main (merged PR bodies link into them). Follow-up idea: one docs PR to bring old specs/evidence into main, then delete those docs branches.

`docs/society-design-decisions` was among them (merged via PR #58), so the decision file lives on main at `docs/design/CITY-SOCIETY-DECISIONS-02.md`. Related: [[society-design-decision-log]].
