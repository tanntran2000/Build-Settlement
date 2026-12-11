# P7-C C3 GREEN report — HOLD 3 at c3-smoke

Builder: gpt-6.1-sol / xhigh. Date: 2026-12-10. Branch: feat/p7c-c3-ui. Base: b4f9e6e5b5c7d46f6d765125cc9c9dd0325e2de0. Current committed HEAD: 61ea18cccb20c7373b4638755a4193acbca46cf7. Tree: 72fafc362080c288de7d936377fc2671dd935ca3. Title: feat(ui): npc actions panel, refusal and request cards. The commit has 18 files, 652 additions and 73 removals, all inside the allowlist. The runner confirmed clean worktree after commit and at gates/smoke start. No source/test edit occurred after commit. No push, PR, merge or stash operation occurred.

## 0. Owner decision needed — inventory omission

A (recommended): add tests/e2e/character-life-navigation.spec.ts to the allowlist and update only the expected sentence at lines 513 and 1299, retaining the complete arrays and every other assertion. The second site runs at 1280 and 375 px, so these two lines account for all three failures. This needs a new release and commit, followed by exact-head gates and full smoke before push.

B: restore the old product sentence. Not recommended because Step 0 row B09 explicitly approves “Player work is not available yet.” and household interactions now exist.

The Builder's Step 0 B09 at line 176 incorrectly stated “No existing direct assertion of old sentence found.” The approved product change is implemented exactly; the two existing test pins were missed. No scope addition, expected-value edit, retry or product change has been made after this HOLD.

Concrete proposed expectation-only diff, not applied:
```diff
-['Leader of Haven.', 'Player work and interactions are not available yet.']
+['Leader of Haven.', 'Player work is not available yet.']
```
Apply at the two sites only if released; retain the full toHaveText assertion.

## Current result and stop state

HOLD 2 was released by owner Tân, 2026-12-10: “Builder sửa style nút (Recommended)”. The active runner stop is now runner/HOLD.txt, phase c3-smoke, UTC 2026-12-10T15:58:22.094Z. The Builder stopped immediately after that failing phase. Only plain-file diagnosis and evidence preservation followed; no retry or further runner command. Push was not attempted. Tested-head.json names the commit and tree above.

The style fix reuses the existing ledger-plaque class on the Actions counter. There is no new CSS rule, threshold, test change or unrelated edit in this release. Navigation then passed 16/16 and actions passed 24/24. All seven gates passed at the committed head. Full smoke returned 496 passed / 3 failed out of 499; all failures are the same Player Work sentence mismatch in the existing navigation file. No timeout failure occurred.

## First download and counter style

Base measurement: 198142 B gzip. Before counter style fix: 199990 B. After class reuse: 199993 B, +3 B for this fix, +1851 B from base, 7 B headroom below unchanged 200000 B budget. Exact JSON annotation is in runner/green-first-download-size-2.txt: `199993 B gzip: assets/index-D5RZr5EX.css, assets/index-ZiMHdead.js`.

That exact number was measured before commit. Gates rebuilt at 61ea18cc with main JS assets/index-CTvUOuJP.js; all four first-download cases passed again within the exact-head full smoke. The line reporter does not print that run's exact gzip annotation. No post-HOLD remeasurement was run. The 199993 B figure is not presented as a newly measured committed-head byte count.

Owner's accepted budget decision remains: “Giữ C3, xử lý trước P7-D (Recommended)”. No budget work was performed. The standing “Rerun size test with JSON (Recommended)” authorization was used for the one existing budget case to capture its annotation.

Exact counter change (changed line prefix; remainder byte-identical):
```diff
-      <button type="button" aria-describedby="life-actions-tip"
+      <button class="ledger-plaque" type="button" aria-describedby="life-actions-tip"
```
CharacterLifeShell.svelte retains CRLF/no BOM. Existing global focus ring and header plaque styling are reused. Its current SHA-256 is c2f52d97fab2cae5ae5542f8b81e814f93b7e84a584bfce418f26ea4ab162453.

## Runner phases and totals

All phases below used the unchanged shared runner e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9 and config bff3925e3e4411822c9df9713888cb94101f6772355e26e508cb967a79844f44. Full command/output/UTC/exit records are retained in delivery/runner/<label>.txt. Historical RED and released-HOLD phases remain in RED-REPORT.md and GREEN-REPORT-through-HOLD2.md.

| Phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| run:green-build-2 | 0 | 0 | PASS, build |
| run:green-first-download-2 | 0 | 0 | PASS, 4/4 |
| run:green-first-download-size-2 | 0 | 0 | PASS, existing budget case 1/1, JSON 199993 B |
| run:green-nav-2 | 0 | 0 | PASS, 16/16, 12.2 min |
| run:green-e2e-3 | 0 | 0 | PASS, 24/24, 2.9 min |
| run:green-sheet | 0 | 0 | PASS, 16/16, 51.1 s |
| run:green-household | 0 | 0 | PASS, 2/2, 29.0 s |
| run:green-ledger | 0 | 0 | PASS, 8/8, 1.1 min |
| run:green-consent | 0 | 0 | PASS, 45/45, Vitest 5.37 s |
| run:green-week | 0 | 0 | PASS, 33/33, Vitest 4.47 s |
| run:green-simple | 0 | 0 | PASS, 19/19, Vitest 42.32 s |
| run:green-household-week | 0 | 0 | PASS, 16/16, Vitest 2.15 s |
| run:green-typecheck | 0 | 0 | PASS, Svelte 0 errors / 0 warnings |
| run:unit-all | 0 | 0 | PASS, 3875/3875 in 188 files, Vitest 120.48 s |
| run:green-precommit-check | 0 | 0 | PASS, git diff --check |
| run:green-precommit-status | 0 | 0 | PASS, exactly 18 allowlisted paths |
| commit:c3-1 | 0,0 | 0 | PASS, git add and commit; clean worktree |
| quiet:c3-quiet | 0 | 0 | PASS first round, 9.645 s phase |
| gates:c3-gates | 0 × 7 | 0 | PASS all seven gates, 257.058 s phase |
| smoke:c3-smoke | 1 | 1 | HOLD, 496 passed / 3 failed, 47.0 min Playwright |
| push | — | — | NOT RUN after HOLD |

Earlier run:green-view passed 32/32 view-unit tests. The new full unit suite includes these tests. The exact-head gate run passed 3875 tests in 188 files, Vitest 115.97 s. Architecture tests passed 154/154. Gate order: diff --check origin/main...HEAD, lint, typecheck, check:architecture, test:architecture, npm test, npm run build. All seven child exits were 0. Quiet samples were [6,2,4,4,0], mean 3.2%, peak 6%, no port 4173/4174 listeners.

Full smoke child start 2026-12-10T15:11:14.680Z; child end 2026-12-10T15:58:22.062Z; child duration 2827.382 s. Runner HOLD UTC 2026-12-10T15:58:22.094Z. The full smoke includes passing 16/16 navigation accessibility cases, 24/24 new actions cases and 4/4 first-download cases. No push was attempted. Pushed remote head: none from C3.

## Full smoke failures

| Case | First assertion | Expected | Received |
|---|---|---|---|
| inventory shows equipment and player unavailable areas stay honest | character-life-navigation.spec.ts:513, toHaveText | ['Leader of Haven.', 'Player work and interactions are not available yet.'] | ['Leader of Haven.', 'Player work is not available yet.'] |
| player flows at 1280px / F2 manager assignment — keyboard | character-life-navigation.spec.ts:1299, toHaveText | same exact array | same exact array |
| player flows at 375px / F2 manager assignment — keyboard | character-life-navigation.spec.ts:1299, toHaveText | same exact array | same exact array |

All three fail through exact text assertions after the normal 5000 ms assertion wait. These are not whole-test timeout failures. The product line is CharacterProfile.svelte:90. The missed pins are in an out-of-allowlist file, which remains untouched. The six raw failed-case files (three error-context markdown files and three trace archives) are preserved under delivery/hold-3-c3-smoke with SHA256SUMS.txt. Full output is runner/c3-smoke.txt; active stop record is runner/HOLD.txt.

## Current commit diff stat — all paths allowlisted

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
| Total | 652 | 73 |

The E06/E07 exact test diff and HOLD 1 release are retained in GREEN-REPORT-through-HOLD2.md. Their current accepted file hash is listed below. No test or threshold changed in the HOLD 2 release; the only new product edit reused the existing header style. The commit message includes all Correction 10 and subsequent owner quotes, and is retained as delivery/commit-c3-1.txt.

## Guard-extraction diff (unchanged after capture)

The exact two-file runner output follows. The current source hashes below match the captured guard implementations. No math, roll, effect or saved-state change was added after the export extraction.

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

## Earlier authorized test corrections

## HOLD 1 release — E06/E07 test-only corrections

Owner (Tân),2026-12-10: “Sửa 2 test rồi đi tiếp (Recommended)”. Also: “Giữ C3, xử lý trước P7-D (Recommended)”. The199990 B working first download is accepted for C3; no budget work was performed. Earlier HOLD sections above are retained as historical evidence; this release supersedes their stop state.

runner/HOLD.txt was renamed HOLD-1-green-e2e-released.txt. Runner/config hashes rechecked and unchanged. Only tests/e2e/npc-actions.spec.ts changed. Its SHA256 is now c1b9560a360652225ef1610d7c864cd196ea58f4974128bc133347d5c885ccbd; LF/no BOM retained. All other assertions and product code are unchanged.

Exact E06 diff:
```diff
-      const uninterrupted = act(s, 'ANSWER_REFUSAL', { choice: 'force' }).next, checkpoint = await exportLife(page); expect(checkpoint).toStrictEqual(s); await importLife(page, checkpoint); await selectPerson(page, npc(s).character.id); await selectArea(page, 'Description');
+      const checkpoint = await exportLife(page); expect(checkpoint).toStrictEqual(s); await importLife(page, checkpoint);
+      const reloaded = await exportLife(page); expect(reloaded).toStrictEqual({ ...s, city: { ...s.city, revision: s.city.revision + 1 } });
+      const uninterrupted = act(reloaded, 'ANSWER_REFUSAL', { choice: 'force' }).next, originalForce = act(s, 'ANSWER_REFUSAL', { choice: 'force' }).next;
+      expect(uninterrupted.player.actions.entries).toStrictEqual(originalForce.player.actions.entries); expect(uninterrupted.player.actions.pending).toStrictEqual(originalForce.player.actions.pending); expect(npc(uninterrupted)).toStrictEqual(npc(originalForce));
+      await selectPerson(page, npc(s).character.id); await selectArea(page, 'Description');
```

Exact E07 diff:
```diff
-        const ids = await page.locator('[data-household-notice] [id]').evaluateAll(nodes => nodes.map(n => n.id)); expect(ids.length).toBeGreaterThanOrEqual(3); expect(new Set(ids).size).toBe(ids.length);
+        const ids = await page.locator('[data-household-notice] [id]').evaluateAll(nodes => nodes.map(n => n.id)); const noticeGroups = page.locator('[data-household-notice]'), mountedCount = await noticeGroups.count(), idsPerNotice = await noticeGroups.first().locator('[id]').count(); expect(ids.length).toBe(mountedCount * idsPerNotice); expect(new Set(ids).size).toBe(ids.length);
```

run:green-e2e-2: child0/runner0,24/24 passed (2.9min). No other test rerun or product edit preceded that run. New1280 screenshots were preserved under screenshots-green-e2e-2; prior HOLD screenshots remain intact in screenshots. Remaining validation continues sequentially through the shared runner.



## Current file SHA-256 (working bytes retained after commit)

Git normalizes CRLF on add; these hashes identify the retained working files. No file was rewritten for this table. No new BOM or line-ending change was introduced.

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

## Three 1280px screenshots from exact-head smoke

All 24 NPC actions cases passed within smoke. These three files were copied before any subsequent test could replace test-results. Earlier screenshots remain in their existing folders.

| Path | SHA-256 |
|---|---|
| C:/Users/Admin/.t3/local-drafts/p7c-prC3/delivery/screenshots-c3-smoke/npc-actions-panel-1280.png | a545bf9ff4d4ffb5e645bce91719463736bea9d8fb3368bf5ed17c4881e506e7 |
| C:/Users/Admin/.t3/local-drafts/p7c-prC3/delivery/screenshots-c3-smoke/npc-actions-refusal-1280.png | b18758e7374e1430156ceb21b845acd810e8fe5973de42612f036fbcd557cb0a |
| C:/Users/Admin/.t3/local-drafts/p7c-prC3/delivery/screenshots-c3-smoke/npc-actions-request-1280.png | 163f694d76e89bf9adddebccdde283f732b4d7101461000b6ad93717e5a56aaa |

## Binding and retained environment

Plan: binding-plan-addc2c6.md, SHA-256 cfaf93161f54cec5233baa4de0f1d452949b34a9ceeae0f6e58f65d21288fb00; spec: binding-spec-75bee8f.md, SHA-256 385d59625d7e384cc9d880a9beb8618942f79f71d0e4f3f68b3f4e24115e2014. Correction 10 and the approved Step 0 packet remain binding. Current failure exposes the B09 test-pin inventory omission; it does not authorize any extra path or change.

The assigned checkout C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01 is retained on feat/p7c-c3-ui at 61ea18cc for Claude's review and a new release. No cleanup or additional worktree was made; no storage reclamation is claimed. GREEN-REPORT-through-HOLD2.md preserves the preceding report. Runner HOLD.txt remains active. There was no further runner command, retry, source/test edit or push after c3-smoke failed. The full task remains on HOLD.
