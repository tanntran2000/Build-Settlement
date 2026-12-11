# P7-C C3.3 Astra fix 1 — HOLD 2: first-download budget

Builder: gpt-6.1-sol / xhigh. Date: 2026-12-11. PR #127. Committed HEAD remains 749ee1b2bc3a0b96199dd9fefc755bdc30234462, tree 1b40c12c54f461b688e6eb6b60b809ceddb79020. The six-file repair is uncommitted; that committed tree is not claimed as the patched working tree. No C3.3 commit or push occurred.

## 0. Owner budget decision required

Measured patched first download: 200123 B gzip. Existing limit: less than 200000 B. Overage: 123 B (0.0615% of the limit). Fresh 749ee1b baseline: 199995 B. Added first-download bytes: 128 B. The former 199993 B style-fix number was not the exact baseline at the reviewed head; the fresh baseline annotation is retained.

A (recommended): approve an explicit C3.3 cap of 200250 B, preserving all fixes. This is a proposed cap, not an applied change: 250 B above the former cap, leaving 127 B between the measured build and the proposed cap. It would also require adding the existing tests/e2e/first-download.spec.ts to scope for an owner-authorized budget constant/name update and a released rerun. No gate would be skipped.

What these bytes buy: the public command dispatcher reuses the checked NPC, storage item, notice choice and selected part instead of applying a different value or throwing after a notice target changes. Keyboard users can focus a blocked request Part selector, hear its exact reason and leave it without changing the selection or dispatching a command. Enabled Date shows its venue while retaining its exact action name; that venue markup is already in the lazy NpcSheet chunk.

B: retain the 200000 B cap and authorize a focused bundle change. The least disruptive structural alternative identified from the current import graph is to make the existing HouseholdNotice component lazy at its actual roster, sheet and Homes call sites. Both CharacterLifeCharacters.svelte:4 and CharacterLifeCity.svelte:11 import it eagerly; the sheet notice is supplied by the Characters snippet. Reusing LazyPanel would move the request selector/component code out of the first download without removing the fix. This requires a new lazy boundary, adding lazy-panel.ts and first-download.spec.ts to scope, and auditing notice focus/load failures. Its saving is unmeasured: no build or experiment after this HOLD is authorized. Merely moving the Date venue or sheet-only code cannot remove the eager roster/Homes selector code. The synchronous command safety fix must still be shipped for the command boundary.

Recommendation A avoids a new loading path and follow-up focus risk for a measured 123 B excess. No budget threshold, assertion, lazy boundary or extra path was changed by the Builder. The decision is required by the owner's rule: “nghiên cứu nếu vượt thì xem điều kiện nó mang lại. Nếu tốt cho gameplay thì có thể cho phép vượt”.

## Stop state and authorization

Owner: “Builder sửa P1 + 4 P2 (Recommended)”; scope release: “Thêm file thứ 20, chỉ thêm 1 block (Recommended)”. The original scope HOLD is preserved in ASTRA-FIX1-SCOPE-HOLD.md and is released. This new HOLD is solely the measured budget failure at run:astra1-first-download. Runner HOLD.txt remains active. No runner phase, test retry, source/test edit, commit or push followed the failure; only plain-file diagnosis and evidence preservation followed.

The full review SHA-256 matched 13cd1dc4534b5c92947c64a0a5401273ab0114d539186da1e7eb5530bfbb3e49. Runner hash matched e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9. The updated 20-path config matched cc75d37452a22af069a97311aaaeb620d0e0ad9c0c44f422aeda3dfcf6bd1771 before any phase. No runner/config/script was edited and no label was reused. There were no tool errors or own retries in this repair turn.

## Exact size evidence

Baseline annotation: `199995 B gzip: assets/index-D5RZr5EX.css, assets/index-zz_SpeeK.js` (runner/astra1-base-size.txt).

Patched annotation: `200123 B gzip: assets/index-D5RZr5EX.css, assets/index-N_fHLCs9.js` (runner/astra1-first-download.txt). The unchanged budget assertion failed at first-download.spec.ts:58: expected < 200000, received 200123. The other three first-download tests passed. Raw error context and trace are preserved under delivery/astra1-budget-hold with SHA256SUMS.txt.

Vite's rounded gzip output changed eager JS 193.35 kB → 193.48 kB; eager CSS remained 6.64 kB and the CSS asset name stayed identical. Lazy NpcSheet gzip changed 6.16 kB → 6.19 kB. Exact per-feature gzip attribution was not measured; the 128 B first-download delta is the aggregate, including generated chunk-reference differences.

## Changes per finding — implemented, not GREEN-verified

| Finding | File and exact change | Verification available before HOLD |
|---|---|---|
| P1 action | npc-interaction-command.ts: capture selectedPart once before its existing check; capture npcId/itemId once after revision; reuse them in guard, index/item lookup and effects | New public-boundary regression is RED on base; patched build passed; GREEN regression not run |
| P1 notice | household-week.ts: separate shape/type checks without changing their codes/order; capture npcId/choice once with the original string short circuit, then part once after revision; reuse throughout request, renewal, lifelong and release branches | New regression covers wrong target, disappearing target, choice and part; patched build passed; GREEN not run |
| P2a | NpcActionsPanel.svelte: add `{#if button.action === 'date' && button.enabled}<p>Tavern</p>{/if}` beside the existing opener | E04 fails exact Tavern locator at both widths on base; opener unchanged |
| P2b | HouseholdNotice.svelte: replace native disabled/bind with value, aria-disabled and a guarded onchange; blocked changes restore the old local part and never call onanswer | E08 fails on base's native disabled selector; exact reason references retained; patched build passed |
| P2c | npc-actions.spec.ts E07: fixed expected groups `{ roster: 2, sheet: 2, homes: 3 }`; exact id count and uniqueness retained; full saved-state comparisons untouched | Both strengthened cases passed on base as controls |
| P2d | npc-actions.spec.ts E12: audit Gift select/confirm/cancel, Intimacy select/confirm/cancel, and focused request Part using the existing audit | Both strengthened cases passed on base as controls; all thresholds unchanged |
| P1 regression | npc-interaction-consent.test.ts: append exactly one it block with seven Proxy scenarios, full result comparisons, explicit no-throw and exact input bytes | 45 existing controls passed; one new block failed through eight explicit assertion failures |
| P3 | Notes only | No change, as instructed |

The product diff is retained verbatim in runner/astra1-product-diff.txt and included below. Exported guard signatures, math, streams, effects, error messages and save shape are unchanged. The notice capture preserves the former short circuit: a non-string npcId does not read choice. Action part validation still precedes revision; notice part is read after revision at the existing guard boundary. The guard and effect now receive the same captured values. These are source-diff observations, not a claimed GREEN functional result.

The only edited project paths are the four product files above and the two existing test files. No new project file was made. All six are in the approved 20-path config. Existing tests in the consent file are byte-identical: original length 42872 and original-prefix SHA-256 27d0dfb6d9cafd9a7a99f277575207aed8a14ca01c52a035ff687f09425a32f4 still match. The one appended it block is named “reuses checked action and notice fields through the public command boundary”.

## Phase table

| Phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| red:astra1-red-consent | 1 | 0 | Expected RED: 45 controls passed / 1 block failed |
| run:astra1-base-build | 0 | 0 | Baseline build passed |
| run:astra1-base-size | 0 | 0 | 1/1 budget test passed; 199995 B |
| red:astra1-red-e2e | 1 | 0 | Expected RED: 20 passed / 4 failed; E04/E08 only |
| run:astra1-product-diff | 0 | 0 | Four-file product diff recorded |
| run:astra1-green-build | 0 | 0 | Patched core/simulation compile and UI build passed |
| run:astra1-first-download | 1 | 1 | HOLD: 3 passed / 1 failed; 200123 B |
| GREEN targeted suites and typecheck | — | — | NOT RUN after budget HOLD |
| Full npm test | — | — | NOT RUN |
| Commit / quiet / gates / full smoke / push | — | — | NOT RUN |

Every executed phase is logged in delivery/runner/<label>.txt with command, full output, UTC times and exits. The budget child ran 2026-12-11T02:38:31.538Z → 2026-12-11T02:38:49.827Z. Runner HOLD UTC is 2026-12-11T02:38:49.836Z. No retry occurred.

There are no new full-unit or smoke totals for the repaired state. Prior 749ee1b evidence was 3875 unit in 188 files, 154 architecture and 499 smoke; those prior results do not validate this working diff. New committed/pushed head: none. Last Builder-pushed head remains 749ee1b2bc3a0b96199dd9fefc755bdc30234462, with no new remote verification in this turn. The runner's tested-head file was not changed.

## RED evidence retained

Full RED details are preserved in ASTRA-FIX1-RED-REPORT.md and the two runner RED logs. Raw browser RED artifacts are under delivery/astra1-red-e2e, including the four failure traces and passing picker audit JSONs. E07 and E12 are explicitly passing strengthened controls; they were not weakened or changed to force failure. E04 failed at npc-actions.spec.ts:76 (Tavern not found), and E08 at :114 (aria-disabled absent on native disabled selector), at both widths. The seven unit scenarios all executed with soft assertions. The disappearing-notice scenario produced an explicit no-throw assertion failure plus the corresponding undefined-result mismatch; it did not terminate the block through an unexplained import or setup failure. Every input-byte preservation assertion passed.

No further testing or code edit is authorized until this budget HOLD is released. The assigned worktree and uncommitted repair are retained for owner/Claude review. No cleanup or additional worktree was made. P3 remains notes only.

## Recorded product diff

```text
HEAD: 749ee1b2bc3a0b96199dd9fefc755bdc30234462
Tree: 1b40c12c54f461b688e6eb6b60b809ceddb79020
Base: b4f9e6e5b5c7d46f6d765125cc9c9dd0325e2de0
Branch: feat/p7c-c3-ui
Phase: astra1-product-diff
UTC start: 2026-12-11T02:37:34.836Z

UTC start: 2026-12-11T02:37:34.839Z
Command: git diff -- packages/simulation/src/npc-interaction-command.ts packages/simulation/src/household-week.ts packages/ui/src/NpcActionsPanel.svelte packages/ui/src/HouseholdNotice.svelte
STDOUT:
diff --git a/packages/simulation/src/household-week.ts b/packages/simulation/src/household-week.ts
index d97d7e06..9c3c2835 100644
--- a/packages/simulation/src/household-week.ts
+++ b/packages/simulation/src/household-week.ts
@@ -121,19 +121,22 @@ export function requestAnswerAvailability(session: CharacterLifeSessionState, np
 }
 
 export function answerNotice(session: CharacterLifeSessionState, raw: unknown): CharacterLifeCommandResult {
-  if (!raw || typeof raw !== 'object' || !hasWeeklyKeys(raw, ['type', 'npcId', 'choice', 'expectedRevision', ...(Object.hasOwn(raw, 'part') ? ['part'] : [])]) || typeof raw.npcId !== 'string' ||
-      typeof raw.choice !== 'string') return fail('INVALID_COMMAND', 'Select an NPC and a notice response.');
+  if (!raw || typeof raw !== 'object' || !hasWeeklyKeys(raw, ['type', 'npcId', 'choice', 'expectedRevision', ...(Object.hasOwn(raw, 'part') ? ['part'] : [])]))
+    return fail('INVALID_COMMAND', 'Select an NPC and a notice response.');
+  const npcId = raw.npcId, choice = typeof npcId === 'string' ? raw.choice : undefined;
+  if (typeof npcId !== 'string' || typeof choice !== 'string') return fail('INVALID_COMMAND', 'Select an NPC and a notice response.');
   if (raw.expectedRevision !== session.city.revision) return fail('STALE_COMMAND', ACQUISITION_MESSAGES.STALE_COMMAND);
-  const refusal = requestAnswerAvailability(session, raw.npcId, raw.choice, raw.part, Object.hasOwn(raw, 'part'));
+  const part = raw.part;
+  const refusal = requestAnswerAvailability(session, npcId, choice, part, Object.hasOwn(raw, 'part'));
   if (refusal) return { success: false, error: refusal };
-  const index = session.npcs.findIndex(npc => npc.character.id === raw.npcId);
+  const index = session.npcs.findIndex(npc => npc.character.id === npcId);
   const notice = session.npcs[index].household.notice;
   if (notice === 'request') {
     try {
       const next = structuredClone(session), npc = next.npcs[index];
-      if (raw.choice === 'accept') {
+      if (choice === 'accept') {
         const seq = next.player.actions.entries.length;
-        completeConsentAction(next, npc, 'intimacy', raw.part as Parameters<typeof completeConsentAction>[3], seq);
+        completeConsentAction(next, npc, 'intimacy', part as Parameters<typeof completeConsentAction>[3], seq);
         next.player.actions.entries.push({ seq, action: 'request', npcId: npc.character.id, outcome: 'done' });
       } else {
         const delta = interactionDelta(npc, NPC_INTERACTION.requests.refuseAffection, [['impatient', NPC_INTERACTION.traits.impatient.requestMultiplier]]);
@@ -147,20 +150,20 @@ export function answerNotice(session: CharacterLifeSessionState, raw: unknown):
   }
   if (Object.hasOwn(raw, 'part')) return fail('BAD_PART', 'Choose a valid part only for Intimacy.');
   const allowed = notice === 'renewal' ? ['renew', 'release'] : ['accept', 'decline'];
-  if (!allowed.includes(raw.choice)) return fail('NOTICE_CHOICE', 'Choose a response for this notice.');
-  if (raw.choice === 'release') return executeAcquisitionCommand(session, 'RELEASE_NPC',
-    { type: 'RELEASE_NPC', npcId: raw.npcId, expectedRevision: raw.expectedRevision });
+  if (!allowed.includes(choice)) return fail('NOTICE_CHOICE', 'Choose a response for this notice.');
+  if (choice === 'release') return executeAcquisitionCommand(session, 'RELEASE_NPC',
+    { type: 'RELEASE_NPC', npcId: npcId, expectedRevision: raw.expectedRevision });
   try {
     const next = structuredClone(session), household = next.npcs[index].household;
     household.role = mansionResidentRole(household);
     if (roleContractEnded(household)) household.training = null;
     household.notice = null;
-    if (raw.choice === 'renew') {
+    if (choice === 'renew') {
       const step = rules.renewalWageStepMilli;
       const wageMilli = trialSafe(Math.ceil(household.contract!.wageMilli * rules.renewalWageMultiplier / step) * step);
       household.contract = { weeksLeft: P7B_TRIAL.contractWeeks, wageMilli, unpaidWeeks: 0, stressHits: 0 };
       next.npcs[index].interaction.forcedThisTerm = 0;
-    } else if (raw.choice === 'accept') {
+    } else if (choice === 'accept') {
       household.status = 'lifelong';
       household.contract = null;
     } else {
diff --git a/packages/simulation/src/npc-interaction-command.ts b/packages/simulation/src/npc-interaction-command.ts
index 49d4512c..6fe8cd4a 100644
--- a/packages/simulation/src/npc-interaction-command.ts
+++ b/packages/simulation/src/npc-interaction-command.ts
@@ -150,20 +150,22 @@ export function executeNpcInteractionCommand(state: CharacterLifeSessionState, r
   const keys = ['type', 'expectedRevision', 'npcId', 'action', ...(action === 'gift' ? ['itemId'] : []), ...(Object.hasOwn(raw, 'part') ? ['part'] : [])];
   if (typeof action !== 'string' || !(INTERACTION_ACTIONS as readonly string[]).includes(action) || !hasWeeklyKeys(raw, keys))
     return fail('INVALID_COMMAND', 'Choose a supported NPC action and its fields.');
-  if (action === 'intimacy' ? !isInteractionPart(raw.part) : Object.hasOwn(raw, 'part'))
+  const selectedPart = action === 'intimacy' ? raw.part : undefined;
+  if (action === 'intimacy' ? !isInteractionPart(selectedPart) : Object.hasOwn(raw, 'part'))
     return fail('BAD_PART', 'Choose a valid part only for Intimacy.');
   if (raw.expectedRevision !== state.city.revision) return fail('STALE_COMMAND', 'The plan changed. Refresh the action before retrying.');
-  const refusal = npcActionAvailability(state, raw.npcId, action as InteractionAction, raw.itemId);
+  const { npcId, itemId } = raw;
+  const refusal = npcActionAvailability(state, npcId, action as InteractionAction, itemId);
   if (refusal) return { success: false, error: refusal };
-  const index = state.npcs.findIndex(npc => npc.character.id === raw.npcId);
-  const storageIndex = action === 'gift' ? state.city.society!.items.storage.findIndex(row => row.item.id === raw.itemId) : -1;
+  const index = state.npcs.findIndex(npc => npc.character.id === npcId);
+  const storageIndex = action === 'gift' ? state.city.society!.items.storage.findIndex(row => row.item.id === itemId) : -1;
   try {
     const next = structuredClone(state), npc = next.npcs[index], relationship = npc.character.relationshipToPlayer;
     const rules = NPC_INTERACTION, kind = rules.traits.tenderness.kindMultiplier;
     const scale = (delta: number, effects: readonly (readonly [string, number])[]) => interactionDelta(npc, delta, effects);
     const seq = next.player.actions.entries.length, week = next.player.actions.week;
     if (action === 'date' || action === 'intimacy') {
-      const part = action === 'intimacy' ? raw.part as SexPart : null;
+      const part = action === 'intimacy' ? selectedPart as SexPart : null;
       const success = actionRoll(next.city.world.worldMetadata.worldSeed, week, seq, 'consent') < consentChance(next, npc, action).percent;
       next.player.actions.entries.push({ seq, action, npcId: npc.character.id, outcome: success ? 'done' : 'refused' });
       if (success) completeConsentAction(next, npc, action, part, seq);
diff --git a/packages/ui/src/HouseholdNotice.svelte b/packages/ui/src/HouseholdNotice.svelte
index 2e276b02..041647e7 100644
--- a/packages/ui/src/HouseholdNotice.svelte
+++ b/packages/ui/src/HouseholdNotice.svelte
@@ -31,7 +31,7 @@
   <div role="group" aria-label={'Notice for ' + npc.character.name} class="notice" data-household-notice={notice}>
     <p><strong>{notice === 'request' ? 'Request notice' : notice === 'renewal' ? 'Renewal notice' : 'Lifelong service offer'}</strong></p>
     {#if notice === 'request'}
-      <label for={id + '-part'}>Part</label><select id={id + '-part'} bind:value={part} disabled={!!acceptReason} aria-describedby={acceptReason ? id + '-accept' : undefined}>{#each request.parts as entry}<option value={entry.id}>{entry.label}</option>{/each}</select>
+      <label for={id + '-part'}>Part</label><select id={id + '-part'} value={part} aria-disabled={!!acceptReason} aria-describedby={acceptReason ? id + '-accept' : undefined} onchange={event => { if (!acceptReason) part = event.currentTarget.value as SexPart; event.currentTarget.value = part; }}>{#each request.parts as entry}<option value={entry.id}>{entry.label}</option>{/each}</select>
       <button type="button" aria-disabled={!!acceptReason} aria-describedby={acceptReason ? id + '-accept' : undefined} onclick={() => answer('accept', acceptReason, part)}>Accept (1 action)</button>
       {#if acceptReason}<p id={id + '-accept'}>{acceptReason}</p>{/if}
       <button type="button" aria-disabled={!!declineReason} aria-describedby={declineReason ? id + '-decline' : undefined} onclick={() => answer('decline', declineReason)}>Refuse</button>
diff --git a/packages/ui/src/NpcActionsPanel.svelte b/packages/ui/src/NpcActionsPanel.svelte
index 1d114e04..fa350fc0 100644
--- a/packages/ui/src/NpcActionsPanel.svelte
+++ b/packages/ui/src/NpcActionsPanel.svelte
@@ -36,6 +36,7 @@
         <button type="button" data-npc-action={button.action} aria-disabled={!button.enabled}
           aria-describedby={button.reason ? 'action-' + npc.character.id + '-' + button.action : undefined}
           onclick={() => start(button.action)}>{INTERACTION_LABELS[button.action]} (1 action)</button>
+        {#if button.action === 'date' && button.enabled}<p>Tavern</p>{/if}
         {#if button.reason}<p id={'action-' + npc.character.id + '-' + button.action}>{button.reason}</p>{/if}
         {#if button.band}<p data-consent-band>{button.band}</p><ul data-consent-factors>{#each button.factors ?? [] as factor}<li>{factor}</li>{/each}</ul>{/if}
       </div>

STDERR:
warning: in the working copy of 'packages/simulation/src/npc-interaction-command.ts', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'packages/ui/src/HouseholdNotice.svelte', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'packages/ui/src/NpcActionsPanel.svelte', LF will be replaced by CRLF the next time Git touches it

Exit code: 0
UTC end: 2026-12-11T02:37:34.915Z

Phase completed: astra1-product-diff
UTC end: 2026-12-11T02:37:34.916Z

```

## Retained working-file hashes

| File | SHA-256 | CR / LF | BOM |
|---|---|---|---|
| packages/simulation/src/__tests__/npc-interaction-consent.test.ts | ccc4cceb9ccd5f483fb4d240901da4991062bfc1ef3834b876744a4ad4ff7d4a | 0 / 322 | False |
| tests/e2e/npc-actions.spec.ts | 20e228f1b49a0cbedff5b10d94d3edf3c5760a8a3df993b439b89598d2c0c38b | 0 / 151 | False |
| packages/simulation/src/npc-interaction-command.ts | 4a87d07dd426728ca89b79f27c3b09a2a1e6b7d61fbc3ec588936cab0c82e867 | 0 / 204 | False |
| packages/simulation/src/household-week.ts | 16f220141bf3e9bcf2ca3f3f19aa3cbad5f085271c438916bac7356084ed9ea7 | 176 / 176 | False |
| packages/ui/src/NpcActionsPanel.svelte | 93a51e3777b9888267eaf6e851333f119e5ba08031d7951893cc9aaae0183d00 | 0 / 79 | False |
| packages/ui/src/HouseholdNotice.svelte | 37b66b94df8501bce96bb52b523ae3f1cb42259d04d8e4aaa5f796739e1fbcc7 | 0 / 59 | False |

## Built assets at the budget HOLD

The current build is retained in the assigned checkout. These raw-size hashes identify its assets; the exact gzip sum comes from the existing first-download test, not these raw sizes. A later build may replace them.

| Path | Raw bytes | SHA-256 |
|---|---:|---|
| packages/ui/dist/index.html | 708 | 84bdb13ef631914ef7f8bd739e490dafe2f13d0807c5aec05abc7d43340d9fe2 |
| packages/ui/dist/assets/index-D5RZr5EX.css | 32599 | 52970926c399d978bfbfdbc49c4ff7217d591fc00a51ae399133e494de5258ce |
| packages/ui/dist/assets/index-N_fHLCs9.js | 605234 | d37a134116f4da731d2997b40ba482d8cc8b3ea6d37f30aa30d2662d56dcc60e |
