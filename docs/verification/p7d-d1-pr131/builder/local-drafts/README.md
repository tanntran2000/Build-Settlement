# P7-D D1 Step 0 preflight evidence

Status: **HOLD for the five grouped decisions in STEP0-HOLD.md §0.** This packet prepares RED; it does not authorize or claim implementation completion.

Builder: **gpt-6.1-sol / xhigh**, 2026-12-12. Assigned worktree: `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01`.

Base and final HEAD: `c0061fe55cccb49171a696103fa358d15d30fe69`.
Tree: `5eff3390c73319153171d5cdcb286860e9c56944`.
origin/main was the same commit. No fetch was needed to identify the pinned base.

| Verification | Command/method | Exit / result |
|---|---|---|
| Binding plan/spec | SHA-256 compared with brief; full reads | matched both |
| Assigned worktree | git status --short --branch | 0; detached, no changes |
| Final clean status | git status --porcelain | 0; empty output |
| Final tree and HEAD | git show -s --format='%H %T' HEAD | 0; exact values above |
| Final diff | git diff --stat | 0; empty output |
| Inventory JSON | literal Get-Content read, parsed in ephemeral tool orchestration | valid; 29 production paths, 45 existing test paths, 5 new test code files + 1 proposed baseline fixture |
| Exact Decision 1 object | EXPECTED-npc-bonds.json literal read/parse | valid; four types spy/debtor/noble/thief, sharePercent15 |
| HOLD text encoding and completeness | literal UTF-8 raw read | 0 internal CR characters; both Vietnamese approval/secret quotes intact; 40 named RED rows; all twelve sections present |
| Supplementary pins | literal UTF-8 raw read | 0 internal CR characters; source rule/hash text present |
| Product/tests/build/install/server/commits/push/PR/merge | not run or performed | Step 0 restriction |

The proposed final path set is 29 production paths (4 additions to the printed allowlist), 45 existing test paths, 5 new test files, 1 frozen generator baseline, 10 new society-v17 fixtures, and the golden plus new D1 path-diff tool/proof. The exact per-path inventory is in the JSON. No source file was changed.

Read these artifacts:

- `STEP0-HOLD.md`: all twelve requested inventories, load-path matrix, ordered generator draw audit, byte scope, five proposed owner decisions, exact names/assertions/predicted first failures for 40 RED blocks.
- `STEP0-byte-inventory.json`: machine-readable before/after recipes, file and line pins, allowed golden paths and preserved historical artifacts.
- `EXPECTED-npc-bonds.json`: full independent Decision1 data object for the future RED literal pin.
- `SOURCE-PINS.txt`: supplementary current source text from Git at origin/main. The main packet also cites the numbered git-show/sed source ranges.
- `SHA256SUMS.txt`: SHA-256 of every other file in this folder. `builder-step0-reply.txt` is the launcher's empty snapshot at the time of handoff; later launcher output changes that file. It is included, not silently excluded.

Runtime verification is deliberately deferred: no tests, generator sampling, codec measurement, fixture generation or golden regeneration ran. Estimates are labeled as estimates. Future hash literals for SOCIETY_TRIAL, the new golden and the proposed frozen generator baseline are not invented; their canonical input recipes and generation boundaries are fixed in the packet.

One read-only identity command had a PowerShell quoting error (unquoted HEAD^{tree}); the safe smaller retry succeeded and is recorded in the packet. One evidence append exceeded the approximate8 KB write-chunk guidance and is disclosed there. There was no failed edit, no patch retry and no product/test change.

This evidence stays outside the repository for Step 0. AGENTS.md §6 still requires exact-head execution evidence on the WP docs branch before a later G5 handoff; this local preflight packet does not replace that requirement. The assigned worktree is retained unchanged for the next authorized phase. Storage reclaimed: 0 bytes.
