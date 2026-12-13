P7-D PR D2 independent review, round 2 (Astra). You are the independent Reviewer for Haven (tanntran2000/Build-Settlement), PR #132 (branch feat/p7d-d2-intents-bonds). Follow AGENTS.md. Read-only: do not edit, commit, push, install, build or run tests or scripts. Use git object commands only (git fetch, git show / git diff / git grep / git cat-file on commits) plus file reads; the working tree is in use by the Tester. Read-only `gh` GETs on this repository are allowed. Do not comment on any PR, change any setting, run WMI/process queries or read skills.

New head: e3766f9cf8cd89ca873e9ba844ccdf90e484243f (tree 6408c6d764d3832606cb2e4e60f6780f28018029). Reviewed parent from round 1: 71937da7fb932fc69acb00afd790616ff6e4612a. Base main e74dc8f7f7536ffe18bacd183664d4e6b359028c. Run `git fetch origin` first. One new commit: "fix(simulation): own npc drive records and order report ids; Astra r1", 5 files, +111/−0.

Your round 1 verdict (FAIL): C:/Users/Admin/.t3/local-drafts/p7d-prD2/astra-review/astra-round1.md (SHA-256 325451bf18510fcb5f69c7b64e9fbb6f4d0976a63579a63e3986126406ff10b3).
Binding: plan docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md on docs/p7-npc-design at 8696f8804e3bd95a2586766ec022537377215f2d — read Correction 20 (binding for this round); Corrections 17–19 still apply.
Owner (Tân), verbatim, on round 1: "Sửa P1 + P2 (1)(3) (Recommended)". So P2 (2) (meeting pairs by group) is deferred unless the 50 ms tick budget misses, and the P3 notes are not fixed. Do not re-raise those as blockers; you may confirm they are unchanged.
Builder report: C:/Users/Admin/.t3/local-drafts/p7d-prD2/delivery/ASTRA-FIX1-REPORT.md (RED 4 fail + 1 control pass at the parent; diff in delivery/runner/fix1-diff.txt).

Check and report:
1. P1 fixed: End Week detaches needs/emotions for every NPC right after the roster clone and before expiry, drives and intents (character-life-command.ts); the decline path detaches only the answered NPC before the sadness write (household-week.ts). Live result equals the JSON round-trip result for shared needs, shared emotions and the decline case. Look for any other in-place write to a record that the clone could still share (e.g. other nested objects written in END_WEEK or the request paths in this PR's diff).
2. P2 (1) fixed: npcLife.exhausted and npcLife.recovered are in ordinal id order; the roster order is not changed; the report stays frozen.
3. P2 (3) fixed: the new Authority test after E15 fails if opening and closing Authority are swapped; E15 is byte-identical.
4. The new tests are strong (Correction 20 items 1(a), 1(b), 1(c), 2, 3) and the fix commit touches only the paths Correction 20 allows. No existing assertion weakened; no BOM/line-ending change; no .github/, package.json, lockfile or dependency change.
5. Anything in the new commit that breaks determinism (LAW-03), invariants (LAW-04) or all-or-nothing commands.

Context (not for you to re-run): Builder at e3766f9: gates 1–7 exit 0, unit 3,991/3,991, CI=1 smoke 506/506. Claude tick measurement at e3766f9 (100 NPCs, 200 runs after 32 warm-ups): head End Week median 35.12 ms at week 1 and 40.69 ms after 11 weeks with 250 bonds; base 34.77 ms; budget 50 ms met. Claude Tester re-run of gates and smoke is in progress.

Write the verdict to C:/Users/Admin/.t3/local-drafts/p7d-prD2/astra-review/astra-round2.md: first line `VERDICT: PASS` or `VERDICT: FAIL`, then findings by severity (P1 blocks merge / P2 should fix / P3 note) with file:line evidence and the commands you ran. Reply with the verdict and the file's SHA-256.
