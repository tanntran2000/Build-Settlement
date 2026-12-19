# P7-E E2b Step 0 — read-only handback

**Historical Step 0: all five option-A choices were approved by "Duyệt cả 5 theo A".** Packaging refreshed with E2b.1 RED. Step 0 only; Builder **gpt-6.1-sol / xhigh**, 2026-12-19, local Windows/T3 environment.

## Delivery

| File | Purpose |
|---|---|
| STEP0-HOLD.md | Five owner choices first; authority/base, all nine brief items, no-route contract and housekeeping |
| allowlist.json / p7e-e2b-run.json | Identical proposed 19-path union; exact requested future base/branch/worktree/delivery, unrun |
| BEFORE-AFTER.md | Changed/protected pins, exact proposed report expectations, command/load sweep, search inventory and 51 numbered committed-source blocks |
| DETERMINISM.md / LINE-ESTIMATE.md | Stream/draw ledger, 16 post mappings, no new save key; separate product/test/fixture estimate and proposed split |
| SHA256SUMS.txt | LF UTF-8 checksum manifest for every other delivered file; no blank EOF line |

Folder: `C:/Users/ADMIN/.t3/local-drafts/p7e-e2b/`. The orchestrator relays this folder to `docs/codex-handoff/carry-over/p7e-e2b-local/`; this Builder has not sent, committed or pushed it. The runner worktree `C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b` was not created.

## Performance assessment — item 6

Source pins: `npc-interaction-simple.test.ts:390–470` and `fixtures/p7e-e2-path-diff.ts:116–204`, embedded in BEFORE-AFTER.md.

| Evidence / estimate | S1 median ms | S12 median ms | Status |
|---|---:|---:|---|
| E2a on TUF, supplied by the binding 52b8217 brief | 22.674 | 29.208 | Historical cited measurement; not remeasured here |
| Headroom to 50 ms | 27.326 | 20.792 | Arithmetic only |
| E2b planning allowance | +1 to +6 | +1 to +6 | Unmeasured engineering estimate for 100 eligible NPCs |
| Indicative total, not acceptance | 23.674–28.674 | 30.208–35.208 | Does not establish PASS or predict cold/p95/max |

Cost is bounded by 100 NPCs, <=4 lanes, <=3 regulars and <=5 cards each. Build one current-roster/bond-neighbour index (<=250 existing bonds) for gossip rather than a new all-pairs scan. A step processes at most 400 lane entries, bounded view/card work and at most one due event per NPC. Existing repeated post-context readers have <=16 unique valid posted NPCs, not 100 simultaneous posts. The estimate includes an allowance for larger existing clone/validation/report payloads, but no measurement can establish that allowance until execution is released. Do not optimize outside scope or relax a limit on a failed result.

**across60 unchanged:** it already contains 100 active Hall NPCs (80/80 bond) and a separate old 30-Mansion/70-Hall control, each replayed twice with full final bytes/report equality. It assigns a post during each week, advances normal plans/outcomes and keeps the 600000 ms deadline. This will exercise E2b natural progression. It does not deliberately issue Peek/letGo (those commands are E3) or guarantee every tier/view/card-cap branch.

**measurePinnedMain unchanged:** it times the real full END_WEEK and verifies deterministic result hashes, input validity and 100 on-route NPCs at S1/S12. It can time ordinary E2b, but `MAIN/TREE`, `baseCommit` and mode labels still refer to e762c9d; the normal snapshots start with zero lanes and no assigned posts/Peek/letGo. Therefore it is not unchanged complete E2b-specific coverage. Owner decision 4 proposes narrow measurement-only changes with a separate comparison base and behavior-rich checkpoint while leaving the oracle constants/hash untouched.

After release, measure pinned d1265edd first, then exact committed candidate, on the same quiet/warmed fixtures. Record cold, all 32 warm-ups and 200 measured samples, median/p95/max; median must remain strictly below 50 ms. Keep every existing per-test deadline, guard 20s/10s fixed limits and deep 3600000 ms limit. First download remains <250000 B gzip; later report delta against d1265edd. No test, benchmark, build or size gate ran here.

## Read-only execution evidence

| Command / inspection | Observed result |
|---|---|
| `git rev-parse origin/main` before/after permitted fetch | d1265edd102df4185ddf4a36d9517952ca05f367; exit 0 |
| `git fetch origin main docs/p7-npc-design docs/codex-handoff` | Exit 0; fetched missing docs design tracking ref, main unchanged |
| `git rev-parse 'origin/main^{tree}'` | f837c758c9c4b284ebe63e7e1d438ab4d3a4336f; exit 0 |
| Full binding Git reads and raw `git cat-file blob` hashes | Plan/spec blobs match the brief; plan hash c05a83e9…; spec hash bdfe6811…; exit 0 |
| `git show origin/main:<path>` source reads and scoped `git grep` | 51 pinned source blocks; broad bounded display 962 matches; exits 0. Search display limitations are stated below. |
| Raw oracle data audit, not runtime execution | Blob ae891b43371614e912e3f4bac7454bff5266feb3, 1642610 B, SHA-256 010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834; four scenarios with 8/7/7/6 results; exit 0 |
| `git status --porcelain` assigned checkout | Empty before draft writes; final status is recorded below |
| `git ls-remote --heads origin evidence/p7e-e2a-c15-tuf` | 8c213b080ea4ab4e620cbc90595d35e597af9bec; exit 0. No local branch of this name exists; remote evidence is preserved. |

Read-only tooling corrections: the initially missing design tracking ref was fetched successfully. One unquoted PowerShell `^{tree}` argument was corrected to a single-quoted argument and returned the expected tree. A broad assertion display was truncated; it was replaced by the bounded grouped 962-match inventory and direct full-file reads. A narrow staff search had no results (grep exit 1), then the actual staff definition was read in society-map/buildings. No failure prompted a product edit, dependency install, reset, clean, stash or test run.

Codebase-memory was applied, but its old retained-city index is not current-main evidence: generation 2026-10-28, missing NTR paths, excluded tests/e2e. Source fallback is the evidence. The verification-before-completion skill is used only to validate these draft artifacts and Git state; the brief explicitly prohibits running product gates now.

## Housekeeping — item 9

Refreshed under brief 66d4b46. These are the prior Step 0 cleanup facts, not another removal.

git worktree remove C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2a-c15-tuf exited **0**; git branch -d feat/p7e-e2a-ntr-week exited **0**. Status and origin/main..HEAD were empty; merge-base --is-ancestor HEAD origin/main exited **0**. Only reproducible ignored outputs, no nested repo or referencing process.

C: free bytes **316864188416 → 316994289664**, observed increase **130,101,248 B**. Regular files removed totalled 117865872 logical bytes; the disk-free delta is a shared-volume observation.

The checkout registration and .git pointer were removed. **Five dangling npm junctions** remain at p7e-e2a-c15-tuf/node_modules/@haven/{content,core,persistence,simulation,ui}, untouched; 0 regular files/0 logical file bytes. No force/manual cleanup.

Root checkout and unrelated city worktree retained unchanged. Remote evidence/p7e-e2a-c15-tuf verified at **8c213b080ea4ab4e620cbc90595d35e597af9bec**, not deleted. E2b.1 now uses its separately authorized worktree. Reclaimed this turn: **0 B**.

## Draft verification

Packaging refreshed under brief 66d4b46: config/allowlist JSON parse; factual cleanup section; real LF checksum manifest generated after these edits. The original Step 0 claims no implementation/test PASS. Later E2b.1 RED evidence is separate.

## Self-evaluation of this handback

Accuracy 4/5: committed blob/line pins and checksum checks support the static claims; behavior/performance are explicitly unexecuted. Completeness 4/5: all nine Step 0 items are mapped, with five unresolved owner choices; no exhaustive runtime correctness claim. Clarity 4/5: decisions are first, while the long source appendix is isolated for audit. Actionability 4/5: the exact config and proposed expectations are provided, with execution intentionally held. Conciseness 4/5: the brief requires a large pin inventory; the main review entry remains five choices. Overall 4.0/5; no critical issue. Improvement: use the five-choice entry rather than reading the 51-block appendix sequentially. Self-check: the user can review Step 0 and relay the folder without hunting through chat.

**Next action (under two minutes): open STEP0-HOLD.md and read the five decision headings.**
