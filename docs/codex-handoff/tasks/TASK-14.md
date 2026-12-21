# TASK-14 · review · PR #148 · P7-E E3a commands and let go

- Kind: review (official independent G4 review, protocol v1.6). A review task never authorises a merge.
- PR: https://github.com/tanntran2000/Build-Settlement/pull/148, branch `feat/p7e-e3a-ntr-commands`
- Commit to inspect: `32946978d08775abaab7c7f78ecbf21d258c4e71` · tree `94f8968bf71bfd3d7ce5ca95e748078d98d964fa` (pushed PR head; one commit on `main` `618a0e93`, 18 paths, +585 / −18)
- Base: `main` `618a0e9372e9496bcb6b5d7858adf40031d12794` (0 behind)
- Binding:
  - plan `docs/superpowers/plans/2026-12-17-p7e-ntr-route.md` at `50ff8de5` on `origin/docs/p7-npc-design`: Decisions 3, 4, 8, 9, 10, Correction 1 (Peek) and **Correction 18** (E3 Step 0 release, split E3a/E3b);
  - spec v0.10 (`f4cb4d43`) §7, §9.2, §9.3, §10, §14;
  - Builder E3 Step 0 under `docs/codex-handoff/carry-over/p7e-e3-local/` at `ef814393` (`BEFORE-AFTER.md` §1–§4 with routes R01–R08, `DETERMINISM.md`);
  - E3a allowlist (18 paths) and RED/GREEN delivery under `carry-over/p7e-e3a-local/` (RED `03aae81e`, delivery `9f041849`).
- Thread: a new Codex Cloud thread for PR #148 (one thread per PR).
- Time budget: 90 min
- Output: `docs/codex-handoff/reports/TASK-14.md`

## Context

- **E3a scope.**
  - The four Decision 8 commands: `NTR_CHOOSE` (intervene | peek), `NTR_CONFRONT`, `NTR_BOUNDARY`, `NTR_LET_GO`.
  - The `ntrChoose` action-log entry that pays the one action point.
  - The complete let-go behaviour: weekly attention, request, neglect, jealousy and arc filters, and the imported Force and request guards.
  - Routes R01–R04, R07 and R08.
  - Guard-bot command generation.
  - The timing helper base moved to `618a0e93`.
  - Consent terms, the Corrupted refusal, the Player body record and the Brothel date are E3b, not here.
- **RED** (`03aae81e`): 137 focused tests, 91 intended failures and 46 controls. Claude reproduced it in the cloud: 137 / 91 / 46, typecheck 0, lint 0.
- **Test edits after RED:**
  - Exactly one, released as GREEN r1 (`41862c03`) under the owner's standing approval. In `npc-ntr-command.test.ts`, the `E3A_RF2_R08 SELL_NPC` case first builds a Slave Market at `slum-1` through `BUILD`. The fixture had none, so `SELL_NPC` returned `NO_BUILDING` before reaching any E3a code.
  - No assertion or expected value changed.
  - Claude checked that every other test file at the head is byte-identical to the accepted RED.
- **GREEN r2/r3** cleared an EOL-only git status after the timing switch. No file content changed (owner, verbatim: "Duyệt gửi r3").
- **Builder results at `32946978`** (TUF shared runner):
  - focused 137 / 137;
  - gates 1–7 exit 0, with architecture 154 / 154 and unit 4,724 / 4,724 in 212 files;
  - `CI=1` smoke 554 / 554;
  - first download 209,134 B gzip (cap 250,000).
- **Timing** (base `618a0e93`, identical inputs, cold, 32 warm-ups and 200 samples). Warmed medians, base → candidate:
  - S1 20.736 → 20.231 ms;
  - S12 25.996 → 26.197 ms;
  - B 25.016 → 24.460 ms.

  The oracle hash is unchanged. The S1/S12 results are identical; B differs only through the approved let-go filters.

Owner decisions (Tân), verbatim:
- "Duyệt plan, giao E1 (Recommended)" (plan approval);
- "tiếp tục làm và xây đi" (2026-12-21, start E3);
- "Duyệt theo A" (Correction 18);
- "Duyệt gửi r3";
- standing approval (mailbox v1.6): "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy".

## Checks

1. **Scope.**
   - `git diff --name-only 618a0e93 32946978` is exactly the 18-path E3a allowlist, all inside the Correction 18 24-path union.
   - No E3b work: no consent term, Corrupted refusal draw, body write, Brothel venue or pending `venue`.
   - No persistence, UI component, CI, dependency, `.github`, timeout or threshold change.
   - The ruleset stays `tile-society-18`.
2. **Commands.** Check every Decision 8 effect and error code, with the Correction 1 names:
   - `expectedRevision` → `STALE_COMMAND`;
   - every refusal leaves the state byte-identical (LAW-04);
   - Intervene and Peek cost 1 point, recorded as one `ntrChoose` entry (outcome `done`), and resolve only through the existing E2 resolver at End Week;
   - pleas −10, −7, −5, −3, −3, never below Core;
   - Allow sets the cell, and approved events raise Sharing only;
   - Let her go only from Live ≥ 75 (`NOT_CORRUPTED`, `ALREADY_LET_GO`), and it clears confrontations and choice.
3. **Routes** (Correction 18 item 2):
   - R01: `NTR_CHOOSE` returns `REFUSAL_OPEN` while a P7-C refusal is open;
   - R02: `NTR_LET_GO` returns `PENDING` with that NPC's pending refusal; Force and imported request acceptance return `LET_GO`;
   - R03: Allow shares the grid's `PENDING` guard;
   - R04: let go clears a request without its expiry penalty, and imported residual requests can be neither accepted nor penalised;
   - R07: a let-go NPC is excluded from attention in both directions, her neglect and arc are frozen, and she is excluded from Player-jealousy rivalry;
   - R08: on sale or release after a paid choice, the entry is kept and not refunded, no report row is written, and nothing of hers resolves later.
4. **Save and schema.**
   - `ntrChoose` is accepted by `isPlayerActionLog` only with outcome `done` and a non-null `npcId`.
   - It is rejected in `lastActionWeek`.
   - Old logs still load.
   - JSON and store reloads keep the paid choice, pleas, boundaries and the next resolution.
5. **Determinism.** No new salt or draw. P7-C and E2a/E2b streams are unchanged. Reloading between commands gives the same next result.
6. **R-038.** Every command and weekly filter copies each NPC record before writing, including aliased `ntr` and `body` objects.
7. **Guard bot.** Four applicable generated NTR commands. Invariants are checked after every command. The 48 → 52 command list.
8. **Timing.** The helper names `618a0e93` / `a1132ace` with identical inputs. The relayed medians are all under 50 ms. The `across60` timeout and the oracle hash are unchanged.
9. **Test edits after RED.** Only the r1 SELL fixture setup, with no assertion weakened.

The review is read-only on code. You may run unit tests, typecheck and lint in the cloud; do not run the full smoke. Report P1/P2/P3 findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.
