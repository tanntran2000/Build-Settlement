---
name: repo-visibility-temporary-public
description: Tân 2026-11-19: Build-Settlement repo is meant to be private; public only while GitHub CI minutes are exhausted
metadata:
  type: project
---

Tân, 2026-11-19, verbatim: "Repo của tôi sẽ là để Private nhưng vì hạn mực CI gate của Github đang hết nên tôi phải mở public để chờ reset sau khi xong tôi sẽ đưa về lại Private".

- The repo tanntran2000/Build-Settlement is public only temporarily, because the GitHub Actions minutes ran out (public repos get free minutes). He will switch it back to private after the reset.

**Why:** explains why public-repo caution matters now but is not the long-term state.

**How to apply:** while it is public, keep following [[public-docs-no-game-references]] and keep personal data and secrets out. Do not treat "it will be private later" as permission to commit content that would be a problem while public. Claude's own limit on explicit sexual text (no explicit genital or sex-act description, nothing youth-coded) applies whatever the repo visibility.

**2026-12-08: back to PRIVATE** (Tân: "đã chuyển repo qua Private"). Checked: visibility PRIVATE; branch protection API now returns 403 "Upgrade to GitHub Pro or make this repository public" — so main's protection (strict, required checks) is NOT enforced on the free plan. G5 now depends on dot/Tân checking CI green at the exact head by hand. Actions minutes are metered again (each CI run ~45+ min with smoke). Public-text caution can relax, but keep no secrets/personal data and Claude's explicit-text limit.
- 2026-12-08 Tân verbatim: "giữ gói miễn phí, kiểm tra tay khi G5" — no GitHub Pro; every G5 message to dot must ask for a manual check that required CI is green at the exact head and the branch is up to date with main.

- 2026-12-16: Tân asked whether CI minutes ran out (A1 audit fail). Estimate from run wall times since 12-08: Quality Gate 35 runs ~1,018 min + review ~36 min of 2,000/month; ~33 min per quality-gate run. gh token lacks `user` scope, so billing API is unreadable. Tân kept private ("Merge main vào nhánh A1, chạy lại kiểm tra").

**2026-12-21: PUBLIC again.** The main CI push run was blocked with "recent account payments have failed or your spending limit needs to be increased".
- Claude scanned all 1,321 commits for secrets and found none; the matches were scanner regexes.
- Claude warned that the owner's two emails are in 1,229 commits.
- Tân, verbatim: "Chuyển Public ngay". The cloud proxy refuses settings writes, so he switched the repository himself.
- He then created the ruleset "Protect Main" on `main` (id 30081109):
  - deletion and force-push are blocked;
  - a PR is required, with 0 approvals and the merge method only;
  - the `quality-gate` check is required, strict (up to date);
  - Repository admin bypasses for PRs only.
- Branch cleanup the same day (Tân: "tiến hành xóa các branches ko xài tới đi ưu tiên xóa tối đã chỉ đề các branches quan trọng thôi"): 81 → 6 branches. The 31 unmerged branches are kept as `archive/<branch>` tags. Script: `carry-over/branch-cleanup/`.
