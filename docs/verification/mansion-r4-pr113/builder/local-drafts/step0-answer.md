Mansion R4 Step 0 answer (Claude, Orchestrator). HOLD released. Proceed with Tasks R4.1–R4.4.

Owner (Tân), verbatim: "Duyệt cả 7". These are your HOLD §1 decisions 1–7, all as you recommended except item 4, which is the orchestrator's version (read it exactly).

Binding plan is now correction 20: C:/Users/Admin/.t3/local-drafts/mansion-r4/binding-plan-87d9582.md
- SHA-256 19efd2986f88d3ededac84dbfe77b7fc847cc57e329b25f20bf5e5b0e420774f
- = docs/superpowers/plans/2026-11-28-mansion-rooms.md at 87d9582 on docs/mansion-design.
- Read "### Correction 20 (R4 Step 0, 2026-11-30)"; it is binding. Item 4 differs from your 4A: a Mansion resident or the Player keeps training until changed, cleared or she leaves; only a Retainers' Hall NPC trains one closing week and then resumes her saved post. Item 2 adds: Dungeon furniture NPC effects reach the same NPCs the Dungeon room effects reach today (active Fucktoy, Concubine, Wife).

Scope: the PR R4 allowlist plus exactly what correction 20 item 6 approves from your STEP0-byte-inventory.json (SHA-256 f692c76c…): 8 upkeep arrays, 16 furniture rows, 46 `existingByteChanges`, the `furnitureStatCap` scalar, the 26 `outsideAllowlist` files; the 2 conditional files only after you state the concrete need in your delivery before editing. The 27 unchanged pins keep their bytes. Any other existing test, pin, digest, golden or fixture change → HOLD with the exact delta. The new calibration JSON (replacing 40859627…) comes from the run, with row-level output and full hashes; any other generated-artifact change → bounded HOLD (old/new bytes, semantic path diff, replay attribution).

Binding numbers (no retune): correction 19 values; calibration Good Normal ≥ +2.0 and Good Easy ≥ +6.0 Gold a week, Average and Bad in their ranges, affordability report-only per correction 20 item 7; perf correction 8 item 3 paired rule against base 3c956f7, predeclared in the script before the run, plus isolated `runMansionWeek` median ≤ 0.05 ms per difficulty. A miss on any of these is a HOLD for the owner, never a new threshold.

Execution:
- Work on a new branch `feat/mansion-furniture` from 3c956f7 in this worktree.
- RED first per task, recording the RED output (command, UTC, exit, HEAD/tree) on 3c956f7 or the previous task head. Controls that already pass are labelled controls and proved diagnostic with a mutation probe.
- Exact assertions only (no string-argument toThrow, stringContaining, partial matchers on known values). Codec-valid imported states (pending renewal with weeksLeft > 0, over-limit trainees, beds over the limit, pieces beyond the slot count) go through the real portable codec.
- Any UI quote uses the same rules and inputs as End Week, boundaries included.
- Commit per task with the plan's messages.
- Quiet-machine gates 1–7 and full `CI=1 npm run test:smoke` at the exact head (ports 4173/4174 free, CPU and top processes recorded, keep-awake on).
- Evidence, calibration tables, raw perf runs and logs go in C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/ with README (task → RED → commit → GREEN, every changed existing expectation with its diff) and SHA256SUMS.txt.
- Push the branch. No PR and no merge.

Reply with head, tree, test totals, calibration and perf summary, and the evidence path. Anti-loop: anything still failing after 2 attempts is a HOLD; a queued message never overrides a HOLD.
