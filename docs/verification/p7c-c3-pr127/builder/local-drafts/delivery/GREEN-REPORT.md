# P7-C C3 GREEN report — PASS, pushed at 749ee1b2

Builder: gpt-6.1-sol / xhigh. Date: 2026-12-11. Branch: feat/p7c-c3-ui. Base: b4f9e6e5b5c7d46f6d765125cc9c9dd0325e2de0. Tested and pushed HEAD: 749ee1b2bc3a0b96199dd9fefc755bdc30234462. Tested tree: 1b40c12c54f461b688e6eb6b60b809ceddb79020. Remote equality was verified by the runner with git ls-remote after the normal push. Worktree was confirmed clean after commit, gates, smoke and at push. No force-push, stash, PR or merge operation occurred.

## HOLD 3 release and scope

Owner Tân, verbatim, 2026-12-11: “Thêm file thứ 19, sửa 2 dòng (Recommended)”. Claude added tests/e2e/character-life-navigation.spec.ts to the allowlist and confirmed that the two old-copy pins were missed in Step 0 B09. The Builder renamed runner/HOLD.txt to HOLD-3-c3-smoke-released.txt and changed exactly the two approved expected sentences. No product code, other assertion, threshold or timeout changed in this release.

Runner SHA-256 checked before phases: e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9. New 19-path config SHA-256: 1e4def52eb0a7b7fa72b9e5aa1137f55037bb44387aea11187542812ff6bb101. The runner and config were not edited by the Builder. Claude's old 18-path config remains p7c-c3-run-18paths-bff3925e.json. No phase label was reused.

Commit c3-1: 61ea18cccb20c7373b4638755a4193acbca46cf7, tree 72fafc362080c288de7d936377fc2671dd935ca3, feat(ui): npc actions panel, refusal and request cards (18 files, 652 additions / 73 removals).

Commit c3-2: 749ee1b2bc3a0b96199dd9fefc755bdc30234462, test(e2e): update player work copy pins (one file, 2 additions / 2 removals). The message includes the owner quote above. Overall C3 diff: 19 allowlisted files, 654 additions / 75 removals. No source or test edit occurred after c3-2.

## Exact two-line diff

```diff
@@ tests/e2e/character-life-navigation.spec.ts:513
-  await expect(work.locator('p')).toHaveText(['Leader of Haven.', 'Player work and interactions are not available yet.']);
+  await expect(work.locator('p')).toHaveText(['Leader of Haven.', 'Player work is not available yet.']);
@@ tests/e2e/character-life-navigation.spec.ts:1299
-      await expect(win.getByRole('tabpanel').locator('p')).toHaveText(['Leader of Haven.', 'Player work and interactions are not available yet.']);
+      await expect(win.getByRole('tabpanel').locator('p')).toHaveText(['Leader of Haven.', 'Player work is not available yet.']);
```

The full diff is retained in runner/c3-copy-diff.txt. Before SHA-256: c7ae3eb2b05696d0c206a0e78945814e47fdb2befe5ad65436abf31aa1122565. After: a92f71e49f973da0e721cdd143071d56fa6e9e4d7f39df1457fbedd20442f574. The file retains 1494 LF characters, zero CR characters and no UTF-8 BOM. Both complete expected arrays and all other assertions are retained.

## Phases at this release

Each full command, output, exit code and UTC time is retained in delivery/runner/<label>.txt. Tested-head.json names the tested HEAD/tree/base/branch above. The runner checks exact head and a clean worktree around gates and smoke, and checks the successful logs before push.

| Phase | Child exit | Runner exit | Result / duration |
|---|---:|---:|---|
| run:c3-nav-copy | 0 | 0 | 67/67 passed; Playwright 6.8 min |
| run:c3-copy-diff | 0 | 0 | Exactly the two approved lines |
| commit:c3-2 | 0,0 | 0 | git add and commit; one file; clean |
| quiet:c3-quiet-2 | 0 × 5 | 0 | Passed round 5; mean 1.4%, peak 4%, both ports free |
| gates:c3-gates-2 | 0 × 7 | 0 | All gates passed; phase 242.268 s |
| smoke:c3-smoke-2 | 0 | 0 | 499/499 passed; Playwright 42.8 min |
| push:c3-push-2 c3-gates-2 c3-smoke-2 | 0,0 | 0 | Normal push and ls-remote; remote equals tested HEAD |

Exact-head unit total: 3875 passed in 188 files, Vitest 111.73 s. Architecture tests: 154/154. Svelte typecheck: 0 errors / 0 warnings. Gates ran in order: diff --check origin/main...HEAD, lint, typecheck, check:architecture, test:architecture, npm test, npm run build. Every gate child exited 0.

Smoke ran with CI=1 through the runner. Child UTC start 2026-12-11T01:11:01.989Z; child end 2026-12-11T01:53:59.352Z; child duration 2577.363 s. Runner phase completed at 2026-12-11T01:53:59.602Z. All three former copy failures passed. All 24 actions cases, 16 navigation accessibility cases and four first-download cases passed within this exact-head smoke. No failing phase or test retry occurred in this release.

Push completed 2026-12-11T01:54:14.547Z. The verified remote head is 749ee1b2bc3a0b96199dd9fefc755bdc30234462 at refs/heads/feat/p7c-c3-ui. No PR has been opened by the Builder; Claude handles that step.

## First download and retained C3 implementation

Recorded first download: 199993 B gzip, 7 B under the unchanged 200000 B budget. Base was 198142 B; C3 before the counter style fix was 199990 B; reusing ledger-plaque added 3 B. The exact JSON annotation is retained in runner/green-first-download-size-2.txt: `199993 B gzip: assets/index-D5RZr5EX.css, assets/index-ZiMHdead.js`.

This is the previously recorded style-fix measurement, as requested in the release brief. The two-line test-only commit made no product or CSS change. The build at 749ee1b2 emitted assets/index-zz_SpeeK.js and the same CSS asset; all four first-download tests passed again in the exact-head full smoke. The list reporter does not print that run's exact annotation, so no new exact committed-head byte measurement is claimed. No budget work, additional lazy boundary or performance change occurred in this release.

C3 keeps the Actions component/view in the existing lazy NpcSheet chunk, retains the four sheet tabs, uses the shared read-only semantic guards and core chance rules, dispatches commands through the existing handlers, adds request/refusal cards and profile lines, and renders household interaction groups separately from the existing report letters. The two simulation edits only extract guards; their exact diff follows below. The counter continues to reuse the existing ledger-plaque class and global focus ring, with no added CSS rule. Earlier detailed implementation, E06/E07 owner corrections and all released-HOLD evidence are preserved in GREEN-REPORT-HOLD3-record.md and GREEN-REPORT-through-HOLD2.md. These are historical records, not current open HOLDs or decision requests.

Owner decisions retained in the C3 commit messages include “Ok bắt đầu C3 đi”, “Duyệt cả 5 theo A (Recommended)”, “Use run:red-typecheck (Recommended)”, “Rerun size test with JSON (Recommended)”, “Sửa A016 + viết lại report, rồi GREEN (Recommended)”, “Sửa 2 test rồi đi tiếp (Recommended)”, “Giữ C3, xử lý trước P7-D (Recommended)”, “Builder sửa style nút (Recommended)” and this release's “Thêm file thứ 19, sửa 2 dòng (Recommended)”.

## Quiet log and polling transport recovery

Quiet round 1: mean 15.2%, peak 39%; round 2: mean 15.6%, peak 29%; round 3: mean 23.4%, peak 54%; round 4: mean 49.2%, peak 85%. All ports were free; each sampling command exited 0. The same runner phase continued its configured wait and passed on round 5 with samples [0,1,4,2,0], mean 1.4%, peak 4%. No quiet phase was restarted.

During a read-only empty-input poll of the original runner session (write_stdin, yield 55000 ms), the tool transport returned `gRPC code-mode host timed out waiting for execution outcome response`. One shorter poll (yield 5000 ms) received the tool's runtime-replaced notice rather than an execution result. Following that notice, a plain-file read confirmed the existing quiet log at round 4 and no active runner HOLD. Polling resumed on the same original session using shorter waits, and it returned the successful round-5 completion. These were status-poll transport interruptions; no test, phase or command was re-launched and no file edit was caused by the polls. No REPL state was used or restored.

The log's wall-clock phase spans 2026-12-10T22:58:20.319Z to 2026-12-11T01:06:38.754Z (7698.435 s, 128 min 18.435 s). There is a long timestamp gap between round 4's end and round 5's start; no cause is inferred from the log. This duration includes the gap and must not be read as continuous sampling time. Gates started only after the passing quiet result.

## Diff stat by file at the pushed head

| Path | Added | Removed |
|---|---:|---:|
| packages/simulation/src/household-week.ts | 22 | 11 |
| packages/simulation/src/npc-interaction-command.ts | 42 | 25 |
| packages/ui/src/CharacterLifeCharacters.svelte | 16 | 8 |
| packages/ui/src/CharacterLifeCity.svelte | 3 | 3 |
| packages/ui/src/CharacterLifeShell.svelte | 13 | 1 |
| packages/ui/src/CharacterProfile.svelte | 5 | 3 |
| packages/ui/src/HouseholdNotice.svelte | 25 | 13 |
| packages/ui/src/NpcSheet.svelte | 8 | 2 |
| packages/ui/src/SoloWeekReport.svelte | 7 | 1 |
| packages/ui/src/TileManagement.svelte | 3 | 3 |
| packages/ui/src/npc-sheet-view.ts | 4 | 2 |
| packages/ui/src/report-letters.ts | 16 | 0 |
| tests/e2e/character-life-navigation-accessibility.spec.ts | 1 | 1 |
| packages/ui/src/NpcActionsPanel.svelte | 78 | 0 |
| packages/ui/src/npc-actions-view.ts | 19 | 0 |
| packages/ui/src/npc-request-view.ts | 13 | 0 |
| packages/ui/src/__tests__/npc-actions-view.test.ts | 232 | 0 |
| tests/e2e/npc-actions.spec.ts | 145 | 0 |
| tests/e2e/character-life-navigation.spec.ts | 2 | 2 |
| Total | 654 | 75 |

All 19 paths are in Claude's updated allowlist. There are no unfulfilled implementation or verification steps in this Builder release. Claude's PR and independent review are subsequent work; no review or CI verdict for a new PR is claimed here.

## Guard-extraction diff retained from c3-1

The exact runner output for the two simulation files follows. These files did not change in c3-2; current hashes are listed below.

```text
HEAD: b4f9e6e5b5c7d46f6d765125cc9c9dd0325e2de0
Tree: aeabeef4fca59dca8658ced730deaa58feffe3e8
Base: b4f9e6e5b5c7d46f6d765125cc9c9dd0325e2de0
Branch: feat/p7c-c3-ui
Phase: green-guard-diff
UTC start: 2026-12-10T13:41:18.801Z

UTC start: 2026-12-10T13:41:18.803Z
Command: git diff -- packages/simulation/src/npc-interaction-command.ts packages/simulation/src/household-week.ts
STDOUT:
diff --git a/packages/simulation/src/household-week.ts b/packages/simulation/src/household-week.ts
index 864d47cc..d97d7e06 100644
--- a/packages/simulation/src/household-week.ts
+++ b/packages/simulation/src/household-week.ts
@@ -101,23 +101,34 @@ export function settleDepartingEquipment(session: CharacterLifeSessionState, ids
 
 const fail = (code: string, message: string): CharacterLifeCommandResult => ({ success: false, error: { code, message } });
 
+const unavailable = (code: string, message: string) => ({ code, message });
+
+export function requestAnswerAvailability(session: CharacterLifeSessionState, npcId: string, choice: string, part?: unknown, hasPart = part !== undefined): { code: string; message: string } | null {
+  if (session.city.phase !== 'planning') return unavailable('FORBIDDEN', 'Read the report, then choose Plan next week.');
+  const index = session.npcs.findIndex(npc => npc.character.id === npcId);
+  const notice = session.npcs[index]?.household.notice;
+  if (!notice) return unavailable('NOTICE_MISSING', 'That NPC has no pending notice.');
+  if (session.player.actions.pending && (session.player.actions.pending.npcId === npcId || (notice === 'request' && choice === 'accept')))
+    return unavailable('REFUSAL_OPEN', 'Answer the pending refusal first.');
+  if (notice !== 'request') return null;
+    if (choice !== 'accept' && choice !== 'decline') return unavailable('WRONG_NOTICE', 'Choose Accept or Decline for this request.');
+    if (choice === 'accept') {
+      if (session.npcs[index].interaction.consentLocked) return unavailable('NPC_LOCKED', 'She refuses you until the week ends');
+      if (actionPointsLeft(session) === 0) return unavailable('NO_ACTION_POINTS', 'No action points remain this week.');
+      if (!isInteractionPart(part)) return unavailable('BAD_PART', 'Choose a valid part only for Intimacy.');
+    } else if (hasPart) return unavailable('BAD_PART', 'Choose a valid part only for Intimacy.');
+  return null;
+}
+
 export function answerNotice(session: CharacterLifeSessionState, raw: unknown): CharacterLifeCommandResult {
   if (!raw || typeof raw !== 'object' || !hasWeeklyKeys(raw, ['type', 'npcId', 'choice', 'expectedRevision', ...(Object.hasOwn(raw, 'part') ? ['part'] : [])]) || typeof raw.npcId !== 'string' ||
       typeof raw.choice !== 'string') return fail('INVALID_COMMAND', 'Select an NPC and a notice response.');
   if (raw.expectedRevision !== session.city.revision) return fail('STALE_COMMAND', ACQUISITION_MESSAGES.STALE_COMMAND);
-  if (session.city.phase !== 'planning') return fail('FORBIDDEN', 'Read the report, then choose Plan next week.');
+  const refusal = requestAnswerAvailability(session, raw.npcId, raw.choice, raw.part, Object.hasOwn(raw, 'part'));
+  if (refusal) return { success: false, error: refusal };
   const index = session.npcs.findIndex(npc => npc.character.id === raw.npcId);
-  const notice = session.npcs[index]?.household.notice;
-  if (!notice) return fail('NOTICE_MISSING', 'That NPC has no pending notice.');
-  if (session.player.actions.pending && (session.player.actions.pending.npcId === raw.npcId || (notice === 'request' && raw.choice === 'accept')))
-    return fail('REFUSAL_OPEN', 'Answer the pending refusal first.');
+  const notice = session.npcs[index].household.notice;
   if (notice === 'request') {
-    if (raw.choice !== 'accept' && raw.choice !== 'decline') return fail('WRONG_NOTICE', 'Choose Accept or Decline for this request.');
-    if (raw.choice === 'accept') {
-      if (session.npcs[index].interaction.consentLocked) return fail('NPC_LOCKED', 'She refuses you until the week ends');
-      if (actionPointsLeft(session) === 0) return fail('NO_ACTION_POINTS', 'No action points remain this week.');
-      if (!isInteractionPart(raw.part)) return fail('BAD_PART', 'Choose a valid part only for Intimacy.');
-    } else if (Object.hasOwn(raw, 'part')) return fail('BAD_PART', 'Choose a valid part only for Intimacy.');
     try {
       const next = structuredClone(session), npc = next.npcs[index];
       if (raw.choice === 'accept') {
diff --git a/packages/simulation/src/npc-interaction-command.ts b/packages/simulation/src/npc-interaction-command.ts
index 8208bd0e..49d4512c 100644
--- a/packages/simulation/src/npc-interaction-command.ts
+++ b/packages/simulation/src/npc-interaction-command.ts
@@ -7,6 +7,8 @@ import type { CharacterLifeCommandResult } from './character-life-command.js';
 import { trialSafe } from './tile-trial-week.js';
 
 const fail = (code: string, message: string): CharacterLifeCommandResult => ({ success: false, error: { code, message } });
+export type InteractionUnavailable = { code: string; message: string };
+const unavailable = (code: string, message: string): InteractionUnavailable => ({ code, message });
 const clamp = (value: number) => Math.min(100, Math.max(0, Math.trunc(value)));
 
 export function isInteractionPart(part: unknown): part is SexPart {
@@ -68,20 +70,48 @@ export function acceptPendingRefusal(session: CharacterLifeSessionState): void {
   session.player.actions.pending = null;
 }
 
+export function refusalAnswerAvailability(state: CharacterLifeSessionState, choice: 'accept' | 'force'): InteractionUnavailable | null {
+  if (state.city.phase !== 'planning') return unavailable('FORBIDDEN', 'Read the report, then choose Plan next week.');
+  const pending = state.player.actions.pending;
+  if (!pending) return unavailable('NO_REFUSAL', 'There is no pending refusal.');
+  const source = state.npcs.find(npc => npc.character.id === pending.npcId);
+  if (choice === 'force') {
+    if (!source) return unavailable('UNKNOWN_NPC', 'Select a known NPC.');
+    if (source.interaction.consentLocked) return unavailable('NPC_LOCKED', 'She refuses you until the week ends');
+    if (pending.action === 'intimacy' && !isInteractionPart(pending.part)) return unavailable('BAD_PART', 'Choose a valid part only for Intimacy.');
+    if (!canForce(source)) return unavailable('CANNOT_FORCE', 'Only a Slave or Servant can be forced.');
+  }
+  return null;
+}
+
+export function npcActionAvailability(state: CharacterLifeSessionState, npcId: unknown, action: InteractionAction, itemId?: unknown): InteractionUnavailable | null {
+  if (state.city.phase !== 'planning') return unavailable('FORBIDDEN', 'Read the report, then choose Plan next week.');
+  if (state.player.actions.pending) return unavailable('REFUSAL_OPEN', 'Answer the pending refusal first.');
+  const index = state.npcs.findIndex(npc => npc.character.id === npcId);
+  if (index < 0) return unavailable('UNKNOWN_NPC', 'Select a known NPC.');
+  const source = state.npcs[index];
+  if ((action === 'date' || action === 'intimacy') && source.interaction.consentLocked)
+    return unavailable('NPC_LOCKED', 'She refuses you until the week ends');
+  if (actionPointsLeft(state) === 0) return unavailable('NO_ACTION_POINTS', 'No action points remain this week.');
+  if (action === 'date' && !state.city.tiles.some(tile => tile.building?.typeId === 'tavern' && tile.building.enabled &&
+      tile.building.workers === buildingWorkerCap('tavern', tile.building.level)))
+    return unavailable('NO_TAVERN', 'An operating Tavern is required for a Date.');
+  if (action === 'orderRest') {
+    if (source.interaction.orderedRest) return unavailable('REST_USED', 'This NPC is already resting this week.');
+    if (source.postTileId === null) return unavailable('NO_CITY_POST', 'This NPC has no city post.');
+  }
+  const storageIndex = action === 'gift' ? state.city.society!.items.storage.findIndex(row => row.item.id === itemId) : -1;
+  if (action === 'gift' && storageIndex < 0) return unavailable('NO_ITEM', 'Select an item in storage.');
+  return null;
+}
+
 export function answerRefusal(state: CharacterLifeSessionState, raw: Record<string, unknown>): CharacterLifeCommandResult {
   if (!hasWeeklyKeys(raw, ['type', 'expectedRevision', 'choice']) || !['accept', 'force'].includes(raw.choice as string))
     return fail('INVALID_COMMAND', 'Choose Accept or Force for the pending refusal.');
   if (raw.expectedRevision !== state.city.revision) return fail('STALE_COMMAND', 'The plan changed. Refresh the action before retrying.');
-  if (state.city.phase !== 'planning') return fail('FORBIDDEN', 'Read the report, then choose Plan next week.');
-  const pending = state.player.actions.pending;
-  if (!pending) return fail('NO_REFUSAL', 'There is no pending refusal.');
-  const source = state.npcs.find(npc => npc.character.id === pending.npcId);
-  if (raw.choice === 'force') {
-    if (!source) return fail('UNKNOWN_NPC', 'Select a known NPC.');
-    if (source.interaction.consentLocked) return fail('NPC_LOCKED', 'She refuses you until the week ends');
-    if (pending.action === 'intimacy' && !isInteractionPart(pending.part)) return fail('BAD_PART', 'Choose a valid part only for Intimacy.');
-    if (!canForce(source)) return fail('CANNOT_FORCE', 'Only a Slave or Servant can be forced.');
-  }
+  const refusal = refusalAnswerAvailability(state, raw.choice as 'accept' | 'force');
+  if (refusal) return { success: false, error: refusal };
+  const pending = state.player.actions.pending!;
   try {
     const next = structuredClone(state);
     if (raw.choice === 'accept') acceptPendingRefusal(next);
@@ -123,23 +153,10 @@ export function executeNpcInteractionCommand(state: CharacterLifeSessionState, r
   if (action === 'intimacy' ? !isInteractionPart(raw.part) : Object.hasOwn(raw, 'part'))
     return fail('BAD_PART', 'Choose a valid part only for Intimacy.');
   if (raw.expectedRevision !== state.city.revision) return fail('STALE_COMMAND', 'The plan changed. Refresh the action before retrying.');
-  if (state.city.phase !== 'planning') return fail('FORBIDDEN', 'Read the report, then choose Plan next week.');
-  if (state.player.actions.pending) return fail('REFUSAL_OPEN', 'Answer the pending refusal first.');
+  const refusal = npcActionAvailability(state, raw.npcId, action as InteractionAction, raw.itemId);
+  if (refusal) return { success: false, error: refusal };
   const index = state.npcs.findIndex(npc => npc.character.id === raw.npcId);
-  if (index < 0) return fail('UNKNOWN_NPC', 'Select a known NPC.');
-  const source = state.npcs[index];
-  if ((action === 'date' || action === 'intimacy') && source.interaction.consentLocked)
-    return fail('NPC_LOCKED', 'She refuses you until the week ends');
-  if (actionPointsLeft(state) === 0) return fail('NO_ACTION_POINTS', 'No action points remain this week.');
-  if (action === 'date' && !state.city.tiles.some(tile => tile.building?.typeId === 'tavern' && tile.building.enabled &&
-      tile.building.workers === buildingWorkerCap('tavern', tile.building.level)))
-    return fail('NO_TAVERN', 'An operating Tavern is required for a Date.');
-  if (action === 'orderRest') {
-    if (source.interaction.orderedRest) return fail('REST_USED', 'This NPC is already resting this week.');
-    if (source.postTileId === null) return fail('NO_CITY_POST', 'This NPC has no city post.');
-  }
   const storageIndex = action === 'gift' ? state.city.society!.items.storage.findIndex(row => row.item.id === raw.itemId) : -1;
-  if (action === 'gift' && storageIndex < 0) return fail('NO_ITEM', 'Select an item in storage.');
   try {
     const next = structuredClone(state), npc = next.npcs[index], relationship = npc.character.relationshipToPlayer;
     const rules = NPC_INTERACTION, kind = rules.traits.tenderness.kindMultiplier;

STDERR:
warning: in the working copy of 'packages/simulation/src/npc-interaction-command.ts', LF will be replaced by CRLF the next time Git touches it

Exit code: 0
UTC end: 2026-12-10T13:41:18.869Z

Phase completed: green-guard-diff
UTC end: 2026-12-10T13:41:18.870Z

```

## Earlier authorized E06/E07 test corrections

Owner: “Sửa 2 test rồi đi tiếp (Recommended)”. These corrections remain in c3-1; no further change was made to npc-actions.spec.ts in this release. Its current SHA-256 is listed below.

```diff
-      const uninterrupted = act(s, 'ANSWER_REFUSAL', { choice: 'force' }).next, checkpoint = await exportLife(page); expect(checkpoint).toStrictEqual(s); await importLife(page, checkpoint); await selectPerson(page, npc(s).character.id); await selectArea(page, 'Description');
+      const checkpoint = await exportLife(page); expect(checkpoint).toStrictEqual(s); await importLife(page, checkpoint);
+      const reloaded = await exportLife(page); expect(reloaded).toStrictEqual({ ...s, city: { ...s.city, revision: s.city.revision + 1 } });
+      const uninterrupted = act(reloaded, 'ANSWER_REFUSAL', { choice: 'force' }).next, originalForce = act(s, 'ANSWER_REFUSAL', { choice: 'force' }).next;
+      expect(uninterrupted.player.actions.entries).toStrictEqual(originalForce.player.actions.entries); expect(uninterrupted.player.actions.pending).toStrictEqual(originalForce.player.actions.pending); expect(npc(uninterrupted)).toStrictEqual(npc(originalForce));
+      await selectPerson(page, npc(s).character.id); await selectArea(page, 'Description');
```

```diff
-        const ids = await page.locator('[data-household-notice] [id]').evaluateAll(nodes => nodes.map(n => n.id)); expect(ids.length).toBeGreaterThanOrEqual(3); expect(new Set(ids).size).toBe(ids.length);
+        const ids = await page.locator('[data-household-notice] [id]').evaluateAll(nodes => nodes.map(n => n.id)); const noticeGroups = page.locator('[data-household-notice]'), mountedCount = await noticeGroups.count(), idsPerNotice = await noticeGroups.first().locator('[id]').count(); expect(ids.length).toBe(mountedCount * idsPerNotice); expect(new Set(ids).size).toBe(ids.length);
```

## Evidence-append retry record

One evidence-only command failed with a PowerShell ParserError (Missing ')' in method call / unexpected token). The command placed curly double quotes inside a double-quoted PowerShell string while preparing the guard/E06/E07 append. PowerShell rejected the command before execution. A plain-file check confirmed that neither append header existed and the report still ended at the preceding diff-stat section; SHA-256 before retry was 5c25cf6024c82625f0b9d492ef7465ec7f97ed017f9869de7c9038efa372a8af. No file changed in the failed command.

Under the approved no-change retry rule, the append was retried once with literal here-strings, preparing all text before one append. It succeeded. No runner, source, test, config, script or phase was changed or re-run. This record is separate from the earlier polling transport interruption.

## Current file SHA-256

These identify the retained working bytes after the successful push. Git normalizes line endings in the index; no file was rewritten for this inventory. Existing line endings and BOM status were preserved.

| File | SHA-256 | UTF-8 BOM |
|---|---|---|
| packages/ui/src/NpcActionsPanel.svelte | c14163306d86af917e7a46608da862e144b865c683a2d4bae9349044bb8377f4 | False |
| packages/ui/src/npc-actions-view.ts | b096c5bbb93a8de065f1116fa557931c45122e742d71ea4adbe8dab6d2f96b20 | False |
| packages/ui/src/NpcSheet.svelte | c62129e604d916cb93d08b051c34134b85670c7186f6e6b39159ad9692152985 | False |
| packages/ui/src/npc-sheet-view.ts | 0480c853cdfe4410850936af671a1512aa414695e75250434b2b085d84be8785 | False |
| packages/ui/src/HouseholdNotice.svelte | b47a4c3ee328f68942511439102a6e63fed6b2f0c462229b9ac076ec50ddb87a | False |
| packages/ui/src/CharacterLifeShell.svelte | c2f52d97fab2cae5ae5542f8b81e814f93b7e84a584bfce418f26ea4ab162453 | False |
| packages/ui/src/report-letters.ts | 98cda0341bde9ffcb4bf9ba41a8bf920bf4383ada1ab289c41e28d28f0d83c9d | False |
| packages/ui/src/SoloWeekReport.svelte | 79fc653cff46b8297dbf909a7e63f8d7f84fccfe720e9982aeccfab9b17a5a3e | False |
| packages/ui/src/CharacterLifeCharacters.svelte | 01cd5c33b786f4adfd65f8cca221418d6bccfa30b1f91c5a91a6e0d9a28b9157 | False |
| packages/ui/src/CharacterProfile.svelte | 4f809f6e523db87b7b82bba94d24883fd5672e3f8639ffb87b4d850dd93340ec | False |
| packages/ui/src/CharacterLifeCity.svelte | 0e44412374365849fcd181c902e8c07ac0063edf434cc29607898cd379c94439 | False |
| packages/ui/src/TileManagement.svelte | 73cbdb09ac858afe4e66fb6c1f9c0a351359d5db5fa213a5cfbe448a22942865 | False |
| packages/ui/src/npc-request-view.ts | df0bf00dace8d138179e10d12d4dab7cbe67871372b3a6660e880f7d4b646959 | False |
| packages/simulation/src/npc-interaction-command.ts | 8e1038756193d82ebf06a37601cbb92861ac56867863e7c5a717f4a462f32365 | False |
| packages/simulation/src/household-week.ts | 9f1c93b4d9a39cf88c363164cbafb8326f33afb68abf8688b6c8f6e6cc0000f6 | False |
| packages/ui/src/__tests__/npc-actions-view.test.ts | 486ad8ac145e45fb330c58609fb01022415ad474bc9c7f04bedf895472fd9c87 | False |
| tests/e2e/npc-actions.spec.ts | c1b9560a360652225ef1610d7c864cd196ea58f4974128bc133347d5c885ccbd | False |
| tests/e2e/character-life-navigation-accessibility.spec.ts | f7f65a4abf83e2974b62e128ddfc703ac96422e6210f9f20e35f3d6ce843bebd | False |
| tests/e2e/character-life-navigation.spec.ts | a92f71e49f973da0e721cdd143071d56fa6e9e4d7f39df1457fbedd20442f574 | False |

## Three 1280px screenshots from exact-head smoke

All 24 NPC actions cases passed at 749ee1b2. The required three screenshots were preserved before any later run could replace test-results. Prior screenshots and failure artifacts remain in their existing folders.

| Path | SHA-256 |
|---|---|
| [npc-actions-panel-1280.png](C:/Users/Admin/.t3/local-drafts/p7c-prC3/delivery/screenshots-c3-smoke-2/npc-actions-panel-1280.png) | a545bf9ff4d4ffb5e645bce91719463736bea9d8fb3368bf5ed17c4881e506e7 |
| [npc-actions-refusal-1280.png](C:/Users/Admin/.t3/local-drafts/p7c-prC3/delivery/screenshots-c3-smoke-2/npc-actions-refusal-1280.png) | b18758e7374e1430156ceb21b845acd810e8fe5973de42612f036fbcd557cb0a |
| [npc-actions-request-1280.png](C:/Users/Admin/.t3/local-drafts/p7c-prC3/delivery/screenshots-c3-smoke-2/npc-actions-request-1280.png) | 163f694d76e89bf9adddebccdde283f732b4d7101461000b6ad93717e5a56aaa |

The 32 raw navigation measurement/artifact files from exact-head full smoke are preserved under delivery/navigation-c3-smoke-2. Their manifest is SHA256SUMS.txt in that folder. Manifest SHA-256:
61818886446519eb736142b5e62d658c786a849bac71f84e1ebd8d0a3c383fed

## Retained records and environment

Binding plan: binding-plan-addc2c6.md, SHA-256 cfaf93161f54cec5233baa4de0f1d452949b34a9ceeae0f6e58f65d21288fb00. Spec: binding-spec-75bee8f.md, SHA-256 385d59625d7e384cc9d880a9beb8618942f79f71d0e4f3f68b3f4e24115e2014. The owner release extends the C3 scope to the nineteenth file; no other plan or game rule changed.

GREEN-REPORT-HOLD3-record.md preserves the preceding report, including the original 496/499 smoke, the B09 inventory omission, the released counter-style HOLD and all prior artifacts. GREEN-REPORT-through-HOLD2.md and RED-REPORT.md remain intact. runner/HOLD-3-c3-smoke-released.txt is retained as evidence; no active runner HOLD remains.

The assigned checkout C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01 is retained on feat/p7c-c3-ui at the pushed head for Claude's PR and review work. No extra worktree, cleanup or storage reclamation occurred. The Builder's released implementation, verification and normal push are finished; subsequent PR, independent review and merge belong to the assigned roles.
