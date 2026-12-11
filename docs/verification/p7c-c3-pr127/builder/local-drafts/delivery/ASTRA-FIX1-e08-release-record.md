# P7-C C3.3 Astra fix 1 — E08 HOLD released; validation in progress

Builder: gpt-6.1-sol / xhigh. Owner Tân, verbatim, 2026-12-11: “Sửa 2 assertion rồi đi tiếp (Recommended)”. The runner HOLD is preserved as runner/HOLD-astra1-e08-released.txt. Runner and 21-path config hashes were rechecked and match the binding brief. No retry or tool error occurred in this release.

Exactly two E08 assertions changed; all aria, keyboard-focus, description, value-preservation and complete-state assertions remain intact:

```diff
-await expect(blockedPart).toBeEnabled();
+expect(await blockedPart.evaluate(n => (n as HTMLSelectElement).disabled)).toBe(false);
-await expect(reportPart).toBeEnabled();
+expect(await reportPart.evaluate(n => (n as HTMLSelectElement).disabled)).toBe(false);
```

Updated npc-actions.spec.ts SHA-256: 559c8b58c0ff14443d709b962bb934c4a5414d30a29824361c5b825e7f0c0f9d. LF retained, CR=0. run:astra1-green-e2e-2 passed 24/24, child exit 0, runner exit 0, 2026-12-11T04:36:22.946Z → 04:39:15.147Z (172.201 s; Playwright 2.8 min). Passing screenshots and both viewport accessibility measurements are preserved under delivery/astra1-green-e2e-2/ with SHA256SUMS.txt. Remaining targeted suites, full unit, exact-head gates and smoke are pending. The following previous HOLD record is retained as history and is superseded by this release.

---
# P7-C C3.3 Astra fix 1 — HOLD 3 at astra1-green-e2e

Builder: gpt-6.1-sol / xhigh. Date: 2026-12-11. PR #127. Committed HEAD remains 749ee1b2bc3a0b96199dd9fefc755bdc30234462, tree 1b40c12c54f461b688e6eb6b60b809ceddb79020. The repair is uncommitted. No new commit, tested-head update or push occurred.

## 0. Required release — two incorrect native-enabled assertions

The browser run returned 22 passed / 2 failed, both E08 at 1280 and 1600. The first failing line is npc-actions.spec.ts:114:489, `await expect(blockedPart).toBeEnabled()`. The preceding exact aria-disabled=true assertion passed. The recorded DOM is `<select id="c3-part" aria-disabled="true" ... aria-describedby="c3-accept">`, with no native disabled attribute, yet Playwright reports disabled. In this runtime, toBeEnabled includes ARIA-disabled semantics. It cannot establish the intended distinction between native disabled and focusable aria-disabled.

This is a Builder-introduced test-oracle defect. The same incorrect assertion appears on reportPart at line 116. That second site was not reached because the planning case failed first. The error is a normal 5000 ms matcher failure, not a whole-test timeout.

Recommended narrow correction on release: replace only those two toBeEnabled assertions with exact native-disabled checks. Keep aria-disabled=true, the exact accessible description, keyboard Tab/focus assertions, blocked selection-value preservation and full serialized-state checks unchanged. No product, timeout or threshold change is proposed.

Proposed diff, NOT applied:
```diff
-await expect(blockedPart).toBeEnabled();
+expect(await blockedPart.evaluate(element => (element as HTMLSelectElement).disabled)).toBe(false);
-await expect(reportPart).toBeEnabled();
+expect(await reportPart.evaluate(element => (element as HTMLSelectElement).disabled)).toBe(false);
```

The Builder stopped immediately, as the brief requires “Any failing phase is a HOLD; no retry”. No source/test edit or runner phase followed the failure. Only plain-file diagnosis, artifact preservation and this report followed. Runner HOLD.txt remains active. The assertion was not weakened, deleted or patched without a release.

## Released budget HOLD

Owner Tân, verbatim, 2026-12-11: “Cho vượt: mức mới 200.250 B (Recommended)”. The cap is now 200250 B. First download passed 4/4 at 200123 B gzip, leaving 127 B. Exact annotation: `200123 B gzip: assets/index-D5RZr5EX.css, assets/index-N_fHLCs9.js` in runner/astra1-first-download-2.txt. Fresh pre-fix baseline was 199995 B; repair delta remains +128 B. The previous 123 B excess is owner-approved, not an active budget blocker.

The other fix approvals remain “Builder sửa P1 + 4 P2 (Recommended)” and “Thêm file thứ 20, chỉ thêm 1 block (Recommended)”. Standing budget rule: “nghiên cứu nếu vượt thì xem điều kiện nó mang lại. Nếu tốt cho gameplay thì có thể cho phép vượt”. The headroom WP before P7-D remains subsequent work; no such performance change was made here.

The runner SHA-256 matched e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9. The new 21-path config matched 5262f2e87edc7c4f0b1d11122d70e786f00ccc1b8678408e663af1f353210fa7 before phases. The runner/config were not edited. The old budget HOLD was renamed HOLD-astra1-budget-released.txt. There were no tool errors or retries in this release.

## Exact authorized budget diff

```diff
-const BUDGET = 200_000;
+const BUDGET = 200_250;
-test('the first download is under 200,000 B gzip', async () => {
+test('the first download is under 200,250 B gzip', async () => {
```

Only those two lines changed in first-download.spec.ts. The file remains 5010 bytes, 97 LF, zero CR and no BOM. Before SHA-256: 6b210462187cd62fedc5d9591292207f41feceadf7430b8f858798ef97660cd6. After SHA-256: 4006370e1daabd41a9200ee7631061d8c360ffb7beab6e54b6da853ea8467562. No other source or test changed in this budget-release turn.

## Current phase table

| Phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| run:astra1-first-download-2 | 0 | 0 | 4/4 passed; exact size 200123 B |
| run:astra1-green-consent | 0 | 0 | 46/46 passed, including the single new regression block |
| run:astra1-green-view | 0 | 0 | 32/32 passed |
| run:astra1-green-e2e | 1 | 1 | HOLD: 22 passed / 2 failed; E08 at both widths |
| Remaining targeted suites and typecheck | — | — | NOT RUN after HOLD |
| Full npm test | — | — | NOT RUN |
| Commit / quiet / gates / full smoke / push | — | — | NOT RUN |

All full command/output/UTC/exit records are retained in delivery/runner/<label>.txt. The browser child ran 2026-12-11T03:27:21.446Z → 2026-12-11T03:30:07.181Z, 165.735 s; Playwright reports 2.7 min. Runner HOLD UTC: 2026-12-11T03:30:07.185Z.

There is no new full-unit or smoke total for the repair. Targeted unit results are 46 consent and 32 view tests passed. Prior 749ee1b full totals (3875 unit in 188 files / 154 architecture / 499 smoke) are historical, not new validation of this working diff. New commit and pushed head: none. Last Builder-pushed head remains 749ee1b2bc3a0b96199dd9fefc755bdc30234462; it was not re-verified remotely in this turn. Tested-head.json was not updated.

## Finding status and retained diff

| Finding | Implemented change | Current evidence |
|---|---|---|
| P1 | Reuse captured target/item/part for actions and captured target/choice/part for notices; keep guard interface and error order | GREEN consent 46/46, all seven public-boundary Proxy scenarios passed; original 45 tests unchanged |
| P2a | Tavern adjacent to enabled Date, exact opener retained | E04 passed at 1280 and 1600 |
| P2b | Focusable aria-disabled request Part, exact reason linkage, blocked value restored without dispatch | aria-disabled assertion passed; E08 stops on the incorrect toBeEnabled oracle, so its later focus/blocked-value/full-state checks are not yet verified |
| P2c | Fixed mounted count 2/2/3, exact ids and uniqueness, full-state checks | E07 passed at both widths |
| P2d | Existing audit while Gift/Intimacy picker controls and request Part are focused | E12 passed at both widths with unchanged thresholds |
| P3 | Notes only | Untouched |

No product change is proposed for the new E08 HOLD. The public-boundary regression file still has exactly one appended it block; the original 42872-byte prefix is unchanged. The seven project paths in the working repair are the two simulation products, two UI components, consent test, NPC actions e2e test and the newly authorized first-download test. No new project file was created.

The original RED results remain valid and retained: 45 consent controls passed / one new regression block failed through eight explicit assertions, and browser RED returned 20 passed / four failed at E04/E08. E07/E12 were strengthened controls. The original RED code, byte-prefix evidence and exact per-scenario boundaries are preserved in ASTRA-FIX1-RED-REPORT.md and the RED runner logs. The previous budget decision packet, full product diff and per-finding rationale are preserved as ASTRA-FIX1-BUDGET-HOLD.md. These are closed historical HOLDs; only astra1-green-e2e is currently active.

Raw current browser artifacts are preserved under delivery/astra1-green-e2e-hold/test-results, with 15 files including the two failure traces and the passing E12 audit artifacts. SHA256SUMS.txt is beside that directory. The trace/log DOM explicitly shows aria-disabled=true and no native disabled attribute. No test timeout or threshold was changed, and no failing phase was retried.

The assigned checkout and uncommitted repair are retained for Claude's confirmation and a new release. The next requested change is limited to the two native-disabled test oracles above. The budget test is already green under the approved cap. No cleanup, additional worktree or storage reclamation occurred.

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
| tests/e2e/first-download.spec.ts | 4006370e1daabd41a9200ee7631061d8c360ffb7beab6e54b6da853ea8467562 | 0 / 97 | False |

Reversing only the approved budget constant and title restores original first-download.spec.ts SHA-256: 6b210462187cd62fedc5d9591292207f41feceadf7430b8f858798ef97660cd6.

## Repair committed; exact-head validation pending

Commit e0cfcd5f9de16131b82af63aa49c3ba90d79da8e, tree d24bf286f024008872f03b86c1832f5139171f2e. Title: `fix(simulation,ui): reuse checked ids; Astra r1 P2`. The runner committed all seven allowlisted paths and verified a clean worktree. tested-head.json was written by the runner. Commit message preserves all four owner quotes and the standing budget rule in UTF-8.

| Phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| run:astra1-green-e2e-2 | 0 | 0 | 24/24; 172.201 s |
| run:astra1-green-nav | 0 | 0 | 67/67; 416.817 s |
| run:astra1-green-nav-a11y | 0 | 0 | 16/16; 666.449 s |
| run:astra1-green-week | 0 | 0 | 33/33 |
| run:astra1-green-simple | 0 | 0 | 19/19; Vitest 34.58 s |
| run:astra1-green-household | 0 | 0 | 16/16 |
| run:astra1-typecheck | 0 | 0 | All packages; Svelte 0 errors / 0 warnings |
| run:astra1-unit-all | 0 | 0 | 3876 tests in 188 files; Vitest 110.06 s |
| run:astra1-precommit-status | 0 | 0 | Exactly seven modified allowlisted paths |
| run:astra1-precommit-check | 0 | 0 | No whitespace errors |
| run:astra1-precommit-diff | 0 | 0 | Full seven-file diff retained |
| run:astra1-precommit-stat | 0 | 0 | Seven files, 74 insertions / 24 deletions |
| commit:astra1-fix | 0 | 0 | e0cfcd5f; clean after commit |

Consent 46/46 and view 32/32 were already green before the narrow E08 assertion correction. No product changed after those runs. Quiet, seven gates, full CI=1 smoke and normal push are next; no exact-head smoke or pushed result is claimed yet.

## Exact-head gates and extra size measurement

quiet:astra1-quiet passed on round 1 (CPU samples 0, 0, 6, 5, 0; mean 2.2%, peak 6%; no listeners on 4173/4174), child/runner exit 0/0. gates:astra1-gates passed all seven commands, each child exit 0, runner exit 0, 2026-12-11T05:03:28.887Z → 05:07:28.333Z (239.446 s). Unit: 3876/3876 in 188 files, Vitest 106.51 s. Architecture: 154/154. Build passed and the worktree remained clean at e0cfcd5f.

An additional run:astra1-head-size was intended to select one size test. The shared runner joins npm arguments without preserving quoting of the multiword -g value; the saved Playwright argv shows grep `the` and the remaining words as file filters. The actual selection was 132 tests, all passed, zero skipped/unexpected/flaky; child/runner exit 0/0, 2026-12-11T05:07:44.580Z → 05:16:32.705Z (528.125 s). This accidental extra selection is disclosed here and is not counted as the required full smoke. No runner or config edit or retry was made. Full JSON and budget annotation remain in runner/astra1-head-size.txt.
