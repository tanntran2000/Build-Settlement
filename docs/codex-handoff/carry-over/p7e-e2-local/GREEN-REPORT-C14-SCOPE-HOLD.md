# P7-E E2a Correction 14 — Step 0 scope HOLD

## 1. Decision: include the v18 load recovery path

**A — Recommended:** add exactly `packages/persistence/src/character-life-save.ts` to C14, solely to recover an otherwise valid v18 save whose planned part is incompatible with its event kind. Recovery drops `planned` and `choice` on the decoded copy before strict validation; it creates no body act and leaves malformed unrelated data rejected. The raw input text and rejected saves remain unchanged. With the three C14 additions listed below, the cumulative allowlist becomes **18 paths**. No command-dispatcher path is requested: successful load recovery produces valid input for the unchanged dispatcher.

**B:** keep the stated C14 paths and HOLD item 4. Tightening the validator without a load recovery entry point rejects the previously accepted save; recovery inside the NTR step cannot be reached through the real load/dispatcher path. That does not fulfill C14's load-then-END_WEEK requirement.

Owner Tân, 2026-12-18, verbatim: **"Sửa cả 5, Astra lần 2 (Recommended)"**. This approves all five fixes. The separate scope instruction says **"Builder lists the exact paths before editing; any further path is a HOLD"** and the turn brief says **"If any path is outside C14's description, HOLD before editing."** The persistence path is outside the two named product additions and regression-test additions. This report is that pre-edit HOLD; no implementation or assertion change has been made.

## Exact C14 additions and touched paths

C14's stated scope supports these three new paths, taking the cumulative allowlist from 14 to **17**:

1. `packages/simulation/src/household-week.ts` — item 1, clear pending NTR plan/choice after a successful request decline closes the gate.
2. `packages/core/src/ntr/invariants.ts` — item 4, reject an event part not present in that event kind's catalog.
3. `packages/simulation/src/__tests__/npc-ntr-c14.test.ts` — new file containing all five regression groups, including public dispatch, codec recovery, threshold and legacy stream checks. No existing RED assertion needs to be changed.

Existing approved paths needed again are `packages/core/src/ntr/rules.ts` (shared pure skip predicate, exported by the existing wildcard export) and `packages/simulation/src/npc-ntr-week.ts` (two passes, scheduled absence mirror, defensive incompatible-event handling). No core index change is needed.

The one additional required product path is **`packages/persistence/src/character-life-save.ts`**. Proposed touched set is therefore exactly six files: the three additions, the two existing product files, and this loader. No fixture, golden, catalog, timeout, dependency, UI, guard-bot or other product path is proposed. The runner config remains unchanged at 14 paths until this scope HOLD is released.

## Why item 4 cannot recover through the listed product paths alone

All source references below are pinned to head **1018fdfba6c8beb37ebc1d03a5410bc9bf44fd1c**; [verbatim committed source](C14-SCOPE-SOURCE.txt).

- `packages/core/src/ntr/invariants.ts:35–40` currently accepts any key of `NPC_NTR.body.parts`, including `hand` for harassment. C14 correctly requires checking the event-specific catalog instead.
- `packages/persistence/src/character-life-save.ts:47–52` handles current v18 saves without a migration/normalization step. Line 51 is exactly `if (!isCharacterLifeSessionState(state)) return fail('INVALID_SAVE_STATE', INVALID_STATE);`, then line 52 returns the state. After the new invariant rejects the incompatible part, the decoder returns failure before End Week can run.
- `packages/simulation/src/character-life-command.ts:28` computes `const live = isLiveCharacterLifeSessionState(session);`; line 70 rejects invalid input before command execution. An NTR-step-only repair also cannot rescue a directly supplied invalid state through the dispatcher.

A validator that rejects this plan must remain a pure check. Mutating the save inside validation to bypass the loader would mix validation and recovery and would not satisfy the requirement to reject incompatible plans. A narrow decoder recovery step is the appropriate boundary; its successful result can pass strict validation and then END_WEEK normally. This is a source-based finding, not a test execution result.

## Five regression groups prepared for the next released turn

| C14 item | Regression target and expected old-head result | Fix location |
|---|---|---|
|1|Valid Hall request at affection/attraction 40/40 with pending plan/choice: decline must succeed, apply its normal affection loss, clear both fields and preserve input; old head returns EXECUTION_ERROR.|household-week.ts|
|2|Two ordinal NPCs: later Dark encounter changes Corruption 0 to 1, earlier NPC's 10.05% planning roll must succeed against final 10.1%; old head omits the earlier warning.|npc-ntr-week.ts|
|3|Corrupted 25% and let-go 35% skip edges from draw 1 of ntr-skip, harassment-plan mirroring, event-free evaluation with planned null; old head lacks the pure skip predicate and mirror.|ntr/rules.ts and npc-ntr-week.ts|
|4|Reject harassment/hand in the pure invariant; recover a previously accepted v18 save through decode then END_WEEK with no invented body act and no source mutation. Old head accepts the invalid part, then its outcome fails.|ntr/invariants.ts and the requested loader path; defensive NTR step handling|
|5|Pin representative real-dispatcher legacy calls and outputs to e762c9d constants during an active event, retain the existing NTR-salt assertion, and prove the pin detects a deliberate test-local legacy-stream mutation. Candidate and expected values must not be derived from the same candidate implementation.|new C14 regression file only|

These are proposed tests, not written or run. No RED, mutation experiment, GREEN, candidate timing, gates, smoke, size run or push was started for C14. Expected RED failures are not claimed as observed.

## Verified starting state and preserved evidence

Builder **gpt-6.1-sol / xhigh**. Branch **feat/p7e-e2a-ntr-week**, head **1018fdfba6c8beb37ebc1d03a5410bc9bf44fd1c**, tree **981cf1f33d2ae9ba404ed39847e19560427469d7**, base **e762c9d0ca3025347f17b38caba02ae9addec0d8**. PR **https://github.com/tanntran2000/Build-Settlement/pull/142** is linked to this thread; the Orchestrator reports pushing 1018fdf and opening it. This turn has made no PR edits or push.

The approved 14 filesystem hashes still match [SOURCE-SNAPSHOT-C13.json](SOURCE-SNAPSHOT-C13.json), including the once-captured frozen oracle **010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834**. Both `git diff --quiet` and `git diff --cached --quiet` exited **0**. PowerShell used native exit codes and did not treat the ordinary CRLF warnings as failures. The same 11 stat-only paths are retained; no index refresh, checkout, reset, stash, clean or source normalization was attempted.

Binding plan commit is **738b17a62d6013281a4849b236f491a9b520bc27**. Its raw committed blob was copied to `binding-plan-c14.md`; the SHA-256 is in [C14-SCOPE-HOLD.json](C14-SCOPE-HOLD.json). Correction 14 and the complete Astra findings were read. The graph index is dated 2026-12-08, stale/not tracking the new NTR files, and excludes tests; current source reads were used for those gaps. No reindex or new agent was started.

The previous gates 1–7, 4501 unit tests, 154 architecture tests and 554 full-smoke tests remain historical passes at 1018fdf. Captured head/base gzip sizes remain 205963/203470 B, +2493 B under 250000 B. Those results do not verify the unimplemented C14 changes. Earlier index/preflight HOLDs and diagnostics are retained as history. The current blocker is this C14 scope decision. Assigned worktree retained; storage reclaimed **0 B**.
