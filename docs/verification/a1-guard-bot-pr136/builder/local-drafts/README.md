# A1 Guard Bot Step 0 delivery

**Status: HOLD for the single owner-decision section at the top of STEP0-HOLD.md.** This is static preflight research at main 2878e4d, not an implementation, test pass, bug-fix approval or G5 evidence package.

Model: gpt-6.1-sol. Reasoning effort: xhigh. Date: 2026-12-15. Assigned worktree: C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01. Branch retained: feat/p7d-d4-ui. Inspected origin/main SHA 2878e4d486afef1f4e3367dc7b40839ae58ce6e6; tree bf8c0b47798228eb9ed49ed9ca0f6a7acf77ac8b. Retained worktree HEAD b992e1b3630fe3a45c537469210d536daa4740cc has the same tree.

| Artifact | Purpose |
|---|---|
| STEP0-HOLD.md | Single numbered decision section, recommendations/options D01–D06, all 12 requested preflight subjects, ownership/RNG/candidate findings and limits. |
| STEP0-COMMAND-INVENTORY.md | One row for each of 48 unique command types; required keys/value types, handlers, phases, inherited/per-command errors and state prerequisites. SET_TRAINING has two routes. |
| STEP0-RED-DESIGN.md | Exact S01–S11 and real-executor test design for Claude's dry run. Proposed complete diagnostics, command tapes, assertions and expected missing-module RED. No executable test created. |
| STEP0-SOURCE-PINS.txt | Current source from 78 tracked files, pinned with git show origin/main:file piped to sed -n, line labels, UTC and command exit codes; additional installed-Vitest/version excerpts identified separately. |
| STEP0-REPO-SCAN.txt | Broad tracked-source searches across all packages, tests/e2e and tools; no reliance on the A1 allowlist or stale graph for absence claims. Final branch/status/base checks. |
| STEP0-byte-inventory.json | SHA-256, Git blob id, byte length, UTF-8 BOM/line endings/EOF flags for 79 committed blobs. Hashes are original git bytes, independent of CRLF checkout. New allowlist paths are absent. |
| STEP0-ARTIFACT-CHECK.txt | Final artifact-only UTF-8/LF/owner-quote/inventory-count checks; no product/test execution. |
| SHA256SUMS.txt | Lowercase SHA-256 for **every file in this folder except itself**, including preexisting binding/brief/start inputs. LF. |

Preexisting inputs retained byte-for-byte: binding-plan-2e56275.md, binding-spec-242f3d3.md, brief-step0.md, builder-start.txt. The first two match their supplied SHA-256 hashes. No closed p7d-prD folder was changed.

| Requested item | Location |
|---|---|
| 1 command inventory | Separate command inventory, with exact current source pins. |
| 2 start/seed/default/week1/NPC entry | HOLD §3. |
| 3 save inputs/failures/stability/acceptance | HOLD §4 and decision D02. |
| 4 freeze/input writes | HOLD §5 and decisionD04. |
| 5 observation | HOLD §6. |
| 6 fallen city/helper | HOLD §7; RED S08. |
| 7 opt-in mode | HOLD §8; house-pattern recommendation. |
| 8 Vitest glob/default/long timeouts | HOLD §8; installed source/version pins. |
| 9 outside-allowlist files | HOLD §9; expected none, with direct-import detail. |
| 10 RNG | HOLD §10. |
| 11 bug predictions | HOLD §11; hypotheses separated from confirmed product bugs (none confirmed). |
| 12 exact RED assertions | RED design S01–S11 / real check; D06 resolves successful replay metadata. |

No product/test/config edit, branch/worktree creation/switch, dependency install, build, test, server, timing, commit, push, PR or merge occurred. Only git fetch changed repository refs. Task A1.0 timing item 4 was deferred per Claude's correction. No new wrapper/script/runner was written. Subsequent tests remain subject to the shared haven-run.cjs rule, exact-head evidence rules and no-edit-during-smoke rule. Storage reclaimed: 0 bytes; both existing checkouts retained for ongoing work. HOLD is not lifted by a queued message.
