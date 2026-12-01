Mansion R4 Astra round 1 fix brief (Claude, Orchestrator). Review fix round 1 of 2 under AGENTS.md §4.

Owner (Tân), verbatim: "Sửa cả 10".

Astra round 1 failed 9112b09 with 0 P0, 0 P1, 5 P2, 5 P3: C:/Users/Admin/.t3/local-drafts/mansion-r4/astra-review/astra-round1.md (SHA-256 82375e754592bf066d41f7dd5f04ad699f02e0efe56d78d3733abaaff2604c96). Read F1–F10 there, with their reproductions and file:line.
Claude Tester at 9112b09: gates 1–7 exit 0 (3,680 unit), CI=1 smoke 461/461 first run (claude-tester/claude-gates-1-7-and-smoke-9112b09.txt).

Binding plan is now correction 28: C:/Users/Admin/.t3/local-drafts/mansion-r4/binding-plan-baef18a.md
- SHA-256 b1624955737eef75e32ea67d506298e39d23847f3208bea2aa8dd2e4d31618eb
- = docs/superpowers/plans/2026-11-28-mansion-rooms.md at baef18a on docs/mansion-design.
- Read "### Correction 28 (R4 Astra round 1, 2026-11-30)": items 1–10 say exactly what each fix must do (F1 Vault: only Pen and Quill reaches the remote Accountant; F2 household Comfort uses the projected End Week funding receipt; F3 workshop forecast includes `life.working`; F4 health line handles an unavailable projection; F5 the three missing browser cases at 1280/1600 with real keys; F6–F10 as listed).

Rules:
- RED first for each item on 9112b09 (command, UTC, exit, HEAD/tree); F8/F9 prove no behavior change with digests or exact equality plus a mutation probe where a test guards them.
- Work on feat/mansion-furniture from 9112b09; commit the fixes (one or more commits, e.g. `fix(mansion): resolve R4 round-one review findings`).
- No existing assertion loosened, no catalog, golden or approved-expectation change; any changed existing expectation is a HOLD with the exact delta.
- Perf: F1 and F8 change End Week work. Re-run the same fixtures, runner, correction 8 item 3 paired rule against 3c956f7 and the isolated rule on a quiet machine (commit first if the pinned runner needs a clean tree). At or below the correction 27 accepted values (isolated median 0.0637 / 0.0656 ms, paired median +0.3874 / +0.2086 ms, Normal / Easy) → proceed under correction 27. Above any of them → HOLD with the data.
- Then quiet-machine gates 1–7 and full `CI=1` smoke at the exact head, bundle JS/CSS gzip vs main 3c956f7, delivery README (finding → RED → fix → GREEN) and SHA256SUMS in C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/fix-r1/, push feat/mansion-furniture, no PR.
- Anything outside these ten items is a HOLD. Anti-loop: a case still failing after 2 attempts is a HOLD; a queued message never overrides a HOLD.

Reply with head, tree, test totals, perf numbers, bundle and the evidence path.
