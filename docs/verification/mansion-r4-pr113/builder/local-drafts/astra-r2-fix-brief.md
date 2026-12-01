Mansion R4 Astra round 2 fix brief (Claude, Orchestrator). Review fix round 2 of 2 under AGENTS.md §4; a further failure is a HOLD for the owner.

Owner (Tân), verbatim: "Sửa cả 4".

Astra round 2 failed 781cff8 with 0 P0, 0 P1, 1 P2, 3 P3: C:/Users/Admin/.t3/local-drafts/mansion-r4/astra-review/astra-round2.md (SHA-256 ffa0d1a33be962990c82f1c835970d0343a52e46c7fe1b2648a432c2b836f77d). Read R2-1, F8 (Player path), R2-2 and R2-3 there with their reproductions and file:line.
Claude Tester at 781cff8: gates 1–7 exit 0 (3,688 unit); my smoke was stopped as superseded and ports 4173/4174 are free.

Binding plan is now correction 30: C:/Users/Admin/.t3/local-drafts/mansion-r4/binding-plan-09b1d81.md
- SHA-256 93e6a8011033b3874ff8f2f954c988ca24c7dac4dfc6a14d7b4c053568937c12
- = docs/superpowers/plans/2026-11-28-mansion-rooms.md at 09b1d81 on docs/mansion-design.
- Read "### Correction 30 (R4 Astra round 2, 2026-11-30)": item 1 workshop quote uses the post-wage city End Week uses (Astra's 1,999 / 2,000 / 2,001 / 1,000,000 milli table, exact quote vs dispatch); item 2 no Player furniture preparation or unchanged skill writes when no furniture is placed; item 3 the Comfort test crosses the real paid/unpaid boundary; item 4 remove the repeated recipient guard.

Rules:
- RED first for items 1 and 3 on 781cff8 (command, UTC, exit, HEAD/tree); items 2 and 4 prove no behavior change with digests or exact equality plus a mutation probe where a test guards them.
- Commit on feat/mansion-furniture with a full subject, e.g. `fix(mansion): resolve R4 round-two review findings` (check the subject after committing).
- No existing assertion loosened, no catalog, golden or approved-expectation change; any changed existing expectation is a HOLD with the exact delta.
- Perf: re-run the same fixtures, runner and rules on a quiet machine. At or below the correction 29 values (paired median +1.1536 / +0.4425 ms, isolated 0.0617 / 0.0655 ms) → proceed. Above any of them → HOLD with the data.
- Then quiet-machine gates 1–7 and full `CI=1` smoke at the exact head, bundle JS/CSS gzip vs main 3c956f7, evidence (finding → RED → fix → GREEN) and SHA256SUMS in C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/fix-r2/, push feat/mansion-furniture, no PR.
- Anything outside these four items is a HOLD. Anti-loop: a case still failing after 2 attempts is a HOLD; a queued message never overrides a HOLD.

Reply with head, tree, test totals, perf numbers, bundle and the evidence path.
