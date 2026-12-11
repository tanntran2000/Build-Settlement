# P7-C C3.3 — Astra round 1 repair

Status: pushed at the tested head; all seven gates and full CI=1 smoke passed; no active runner HOLD. Independent re-review is pending.

Builder: gpt-6.1-sol / xhigh. Date: 2026-12-11. PR: https://github.com/tanntran2000/Build-Settlement/pull/127. Branch: feat/p7c-c3-ui. Base: b4f9e6e5b5c7d46f6d765125cc9c9dd0325e2de0. Review starting head: 749ee1b2bc3a0b96199dd9fefc755bdc30234462, tree 1b40c12c54f461b688e6eb6b60b809ceddb79020. Repair commit and tested head: e0cfcd5f9de16131b82af63aa49c3ba90d79da8e; tree d24bf286f024008872f03b86c1832f5139171f2e. The runner committed seven allowlisted paths (74 insertions, 24 deletions), verified a clean worktree, and wrote tested-head.json. No merge or new PR was performed.

## Owner decisions and releases

Owner Tân, verbatim, 2026-12-11:

1. “Builder sửa P1 + 4 P2 (Recommended)” — fix the checked-selection defect and four P2s; P3 remains noted only.
2. “Thêm file thứ 20, chỉ thêm 1 block (Recommended)” — consent test added to scope; exactly one appended it block; no existing test line changed.
3. “Cho vượt: mức mới 200.250 B (Recommended)” — first-download.spec.ts added as path 21; only budget constant and title changed to 200250.
4. “Sửa 2 assertion rồi đi tiếp (Recommended)” — replace two E08 Playwright enabled checks with exact native disabled-property checks; all other assertions retained.

Standing budget rule, verbatim: “nghiên cứu nếu vượt thì xem điều kiện nó mang lại. Nếu tốt cho gameplay thì có thể cho phép vượt”. All four quotes and this rule are in delivery/commit-astra1.txt and the repair commit body. UTF-8 owner text survived readback.

The scope HOLD, budget HOLD and E08 HOLD were released explicitly. Records remain ASTRA-FIX1-SCOPE-HOLD.md, ASTRA-FIX1-BUDGET-HOLD.md, ASTRA-FIX1-e08-release-record.md, runner/HOLD-astra1-budget-released.txt and runner/HOLD-astra1-e08-released.txt. No failed phase was retried before its release. Runner/config were never edited by the Builder; no stash was used.

Review astra-review/astra-round1.md was read fully and matched SHA-256 13cd1dc4534b5c92947c64a0a5401273ab0114d539186da1e7eb5530bfbb3e49. Runner matched e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9. Current 21-path config matched 5262f2e87edc7c4f0b1d11122d70e786f00ccc1b8678408e663af1f353210fa7 before this release's phases.

## Finding-by-finding change

| Finding | Change | Evidence |
|---|---|---|
| P1 | npc-interaction-command.ts captures checked NPC id, item id and Intimacy part once; household-week.ts captures NPC id, choice and part once. Guards and effects reuse these values. Exported UI guards, diagnostics, precedence, math, rolls and effects remain unchanged. | One appended public-boundary regression with seven changing-getter scenarios; real-codec fixtures, full-result equality, explicit no-throw and original input bytes. Consent 46/46. |
| P2a | NpcActionsPanel.svelte shows `Tavern` next to enabled Date. Exact action opener remains unchanged. | E04 at 1280 and 1600, 24/24 actions suite. |
| P2b | HouseholdNotice.svelte request Part uses aria-disabled and exact described reason, stays keyboard-focusable, and rejects blocked selection changes. | E08 at both widths: aria, native property, description, Tab/focus, unchanged value and serialized state checks. |
| P2c | E07 fixes mounted notices to roster 2 / sheet 2 / homes 3, retains uniqueness and full-state checks. | Both viewport cases pass. |
| P2d | E12 applies unchanged contrast, focus, overflow and 44px audits while every inline picker control is focused. | 18 measurements per viewport, both pass; raw JSON and three 1280 screenshots hashed. |

The byte scope is seven existing files; no new product file. The consent file's first 42872 bytes retain SHA-256 27d0dfb6d9cafd9a7a99f277575207aed8a14ca01c52a035ff687f09425a32f4, equal to the original file. household-week.ts keeps its existing CRLF; every other touched file retains LF. BOMs remain absent. No unrelated formatting or threshold change was made.

## RED evidence at 749ee1b

| Check | Predicted boundary | Observed first failure / control |
|---|---|---|
| Action target | Apply only to checked NPC A | Talk applied to NPC B |
| Gift item | Consume checked instance 100 | Consumed 101 |
| Intimacy part | Use checked Hand | Used Mouth |
| Notice target | Answer checked NPC A | Answered B |
| Notice disappears after guard | No thrown exception | Explicit no-throw failed; full-result comparison received undefined |
| Notice choice | Apply checked Accept | Applied Decline |
| Notice part | Use checked Hand | Used Mouth |
| E04, both widths | Show Tavern | Exact Tavern locator absent |
| E08, both widths | Focusable aria-disabled Part | Native disabled select, aria-disabled absent |
| E07, both widths | Fixed 2/2/3 notice counts, unique ids | Strengthened control passed |
| E12, both widths | Audit each focused picker control | Strengthened control passed |

RED consent: 45 controls passed / one appended block failed, eight explicit assertion failures; input-preservation checks passed. RED browser: 20 passed / four failed (E04/E08 at each width). No compile/import/setup failure. Product was unchanged through both RED runs. Full record: ASTRA-FIX1-RED-REPORT.md and runner/astra1-red-consent.txt, runner/astra1-red-e2e.txt. Raw artifacts: delivery/astra1-red-e2e/ with SHA256SUMS.txt.

## Budget measurements and approved test diff

| Measurement | Gzip bytes | Cap | Headroom | Source |
|---|---:|---:|---:|---|
| Fresh baseline at 749ee1b | 199995 | 200000 | 5 | run:astra1-base-size |
| Working repair, old cap | 200123 | 200000 | -123 | run:astra1-first-download; owner-released HOLD |
| Working repair, approved cap | 200123 | 200250 | 127 | run:astra1-first-download-2; 4/4 passed |
| Final rebuilt e0cfcd5f | 200126 | 200250 | 124 | run:astra1-head-size; exact JSON annotation |

Final annotation: `200126 B gzip: assets/index-BFozmssh.js, assets/index-D5RZr5EX.css`. Final delta from freshly rebuilt baseline: +131 B; +3 B from the earlier working repair measurement follows rebuilt commit metadata. Bytes preserve checked command selections and make blocked request selectors keyboard-discoverable with their reasons. The owner approved the cap; the later headroom WP remains separate.

```diff
-const BUDGET = 200_000;
+const BUDGET = 200_250;
-test('the first download is under 200,000 B gzip', async () => {
+test('the first download is under 200,250 B gzip', async () => {
```

These are the only budget-test edits. Reversing them restores original SHA-256 6b210462187cd62fedc5d9591292207f41feceadf7430b8f858798ef97660cd6. No other threshold changed.

The E08 release changed only these two assertions:

```diff
-await expect(blockedPart).toBeEnabled();
+expect(await blockedPart.evaluate(n => (n as HTMLSelectElement).disabled)).toBe(false);
-await expect(reportPart).toBeEnabled();
+expect(await reportPart.evaluate(n => (n as HTMLSelectElement).disabled)).toBe(false);
```

Playwright toBeEnabled includes aria-disabled semantics. The exact native-property checks establish the intended focusable select without contradicting aria-disabled=true. All other checks were retained. The first run was 22 passed / two failed on that oracle defect; the owner-released correction passed 24/24. Raw failed-run artifacts remain delivery/astra1-green-e2e-hold/.

## Phase results

Every command, complete output, UTC timestamps, tested HEAD/tree and child exit is in delivery/runner/<label>.txt. Runner exits below were observed directly. An expected red: child failure returns runner 0. Any unexpected failing phase caused an immediate HOLD until its explicit owner release.

| Phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| red:astra1-red-consent | 1 | 0 | Predicted RED: 45 passed / 1 failed |
| run:astra1-base-build | 0 | 0 | Fresh baseline build |
| run:astra1-base-size | 0 | 0 | Baseline size case passed, 199995 B |
| red:astra1-red-e2e | 1 | 0 | Predicted RED: 20 passed / 4 failed |
| run:astra1-product-diff | 0 | 0 | Product diff recorded |
| run:astra1-green-build | 0 | 0 | Working repair build |
| run:astra1-first-download | 1 | 1 | Budget HOLD: 3 passed / 1 failed, 200123 B > 200000 B; released |
| run:astra1-first-download-2 | 0 | 0 | 4/4 passed, approved cap |
| run:astra1-green-consent | 0 | 0 | 46/46 |
| run:astra1-green-view | 0 | 0 | 32/32 |
| run:astra1-green-e2e | 1 | 1 | E08 oracle HOLD: 22 passed / 2 failed; released |
| run:astra1-green-e2e-2 | 0 | 0 | 24/24; 172.201 s |
| run:astra1-green-nav | 0 | 0 | 67/67; 416.817 s |
| run:astra1-green-nav-a11y | 0 | 0 | 16/16; 666.449 s |
| run:astra1-green-week | 0 | 0 | 33/33 |
| run:astra1-green-simple | 0 | 0 | 19/19; Vitest 34.58 s |
| run:astra1-green-household | 0 | 0 | 16/16 |
| run:astra1-typecheck | 0 | 0 | All packages; Svelte 0 errors, 0 warnings |
| run:astra1-unit-all | 0 | 0 | 3876 tests / 188 files; Vitest 110.06 s |
| run:astra1-precommit-status | 0 | 0 | Seven modified allowlisted paths |
| run:astra1-precommit-check | 0 | 0 | No whitespace errors |
| run:astra1-precommit-diff | 0 | 0 | Complete seven-file diff |
| run:astra1-precommit-stat | 0 | 0 | 74 insertions, 24 deletions |
| commit:astra1-fix | 0 | 0 | e0cfcd5f; clean after commit |
| quiet:astra1-quiet | 0 | 0 | Round 1, mean 2.2%, peak 6%, no test-port listener |
| gates:astra1-gates | 0 each | 0 | All seven gates; 239.446 s |
| run:astra1-head-size | 0 | 0 | Actual broader selection 132/132; 528.125 s; 200126 B annotation |
| smoke:astra1-smoke | 0 | 0 | 499/499; Playwright 43.8 min; runner 2637.229 s |
| push:astra1-push | 0 each | 0 | Fast-forward push and ls-remote verification; 6.635 s |

The extra run:astra1-head-size intended a single budget case. The runner's unchanged Windows npm handling joins args, losing quotes around the multiword -g value; JSON argv shows grep `the` plus remaining words as file filters. Actual selection: 132 tests, all expected, zero skipped/unexpected/flaky. This command-selection mistake is disclosed; it did not change project files or fail. It is not counted as full smoke, and no retry or runner change followed it. The size annotation is still from the exact final head/build.

Exact-head gates ran 2026-12-11T05:03:28.887Z → 05:07:28.333Z. Each command exited 0, in required order: git diff --check origin/main...HEAD; npm run lint; npm run typecheck; npm run check:architecture; npm run test:architecture (154/154); npm test (3876/3876 in 188 files, Vitest 106.51 s); npm run build. Clean worktree and tested head were verified before and after. Full smoke started 2026-12-11T05:16:53.355Z, child 05:16:53.592Z; completion and push are recorded below.

## Retained bytes and artifacts

| Path | SHA-256 | Bytes | CR / LF | BOM |
|---|---|---:|---|---|
| packages/simulation/src/__tests__/npc-interaction-consent.test.ts | ccc4cceb9ccd5f483fb4d240901da4991062bfc1ef3834b876744a4ad4ff7d4a | 45102 | 0 / 322 | absent |
| packages/simulation/src/household-week.ts | 16f220141bf3e9bcf2ca3f3f19aa3cbad5f085271c438916bac7356084ed9ea7 | 10690 | 176 / 176 | absent |
| packages/simulation/src/npc-interaction-command.ts | 4a87d07dd426728ca89b79f27c3b09a2a1e6b7d61fbc3ec588936cab0c82e867 | 14294 | 0 / 204 | absent |
| packages/ui/src/HouseholdNotice.svelte | 37b66b94df8501bce96bb52b523ae3f1cb42259d04d8e4aaa5f796739e1fbcc7 | 3879 | 0 / 59 | absent |
| packages/ui/src/NpcActionsPanel.svelte | 93a51e3777b9888267eaf6e851333f119e5ba08031d7951893cc9aaae0183d00 | 5709 | 0 / 79 | absent |
| tests/e2e/first-download.spec.ts | 4006370e1daabd41a9200ee7631061d8c360ffb7beab6e54b6da853ea8467562 | 5010 | 0 / 97 | absent |
| tests/e2e/npc-actions.spec.ts | 559c8b58c0ff14443d709b962bb934c4a5414d30a29824361c5b825e7f0c0f9d | 31611 | 0 / 151 | absent |

Passing action-suite artifacts are in `delivery/astra1-green-e2e-2/`, including SHA256SUMS.txt for all eleven raw files. These measurements are raw observations from the passing 24/24 run at the repair's identical product bytes before commit. The final full smoke passed 499/499 at the exact head, and matching exact-head artifacts are preserved below.

Three 1280px screenshots, under `astra1-green-e2e-2/npc-actions-NPC-actions-at-4f2c3-e-action-surfaces-at-1280px-chromium/`:

| File | SHA-256 |
|---|---|
| npc-actions-panel-1280.png | dcc7d18b4711caeafc93b0d362208175a2a746bb5df067e386000322d0c1f708 |
| npc-actions-refusal-1280.png | b18758e7374e1430156ceb21b845acd810e8fe5973de42612f036fbcd557cb0a |
| npc-actions-request-1280.png | 163f694d76e89bf9adddebccdde283f732b4d7101461000b6ad93717e5a56aaa |

Raw accessibility measurements:

- 1280: `astra1-green-e2e-2/npc-actions-NPC-actions-at-4f2c3-e-action-surfaces-at-1280px-chromium/npc-actions-accessibility-1280.json`, SHA-256 d5f7855a31a3e1c7885fe5cbc918aab17334e84ef1910876b1ef756ce4f01e8c.
- 1600: `astra1-green-e2e-2/npc-actions-NPC-actions-at-35cc6-e-action-surfaces-at-1600px-chromium/npc-actions-accessibility-1600.json`, SHA-256 a9cb2e8891ae4bc48938c147dfe6b866e4786537fbd51d1c6d4e8cc45a78bf0e.

Each contains 18 focused-control audits. Thresholds remain text contrast >=4.5, ring width >=3 and contrast >=3, controls >=44x44, no overflow, focused element visible/in viewport. RED and released-HOLD artifacts remain separately hashed under astra1-red-e2e/, astra1-budget-hold/ and astra1-green-e2e-hold/.

## Complete reviewed seven-file diff

The following runner record is the complete uncommitted diff reviewed immediately before commit e0cfcd5f; the runner committed exactly these seven paths. It includes the P1 guard/effect reuse changes and all strengthened test assertions.

```text
HEAD: 749ee1b2bc3a0b96199dd9fefc755bdc30234462
Tree: 1b40c12c54f461b688e6eb6b60b809ceddb79020
Base: b4f9e6e5b5c7d46f6d765125cc9c9dd0325e2de0
Branch: feat/p7c-c3-ui
Phase: astra1-precommit-diff
UTC start: 2026-12-11T05:02:17.077Z

UTC start: 2026-12-11T05:02:17.080Z
Command: git diff -- packages/simulation/src/__tests__/npc-interaction-consent.test.ts packages/simulation/src/household-week.ts packages/simulation/src/npc-interaction-command.ts packages/ui/src/HouseholdNotice.svelte packages/ui/src/NpcActionsPanel.svelte tests/e2e/first-download.spec.ts tests/e2e/npc-actions.spec.ts
STDOUT:
diff --git a/packages/simulation/src/__tests__/npc-interaction-consent.test.ts b/packages/simulation/src/__tests__/npc-interaction-consent.test.ts
index 52f5e67b..9232cbe6 100644
--- a/packages/simulation/src/__tests__/npc-interaction-consent.test.ts
+++ b/packages/simulation/src/__tests__/npc-interaction-consent.test.ts
@@ -282,3 +282,41 @@ it('imported fractional force stats become clamped integers',()=>{ // C042
 it('observation advertises refusal only while pending in Planning',()=>{ // C043
   const s=fixture(),P=['BUILD','REPLACE','UPGRADE','SET_WORKERS','SET_ENABLED','END_WEEK','ASSIGN_NPC','UNASSIGN_NPC','EXTEND_WALL','SET_TRAINING','SET_LEVY','DONATE_MONEY','RELEASE_NPC','NPC_ACTION'];expect(observeCharacterLife(s,null).actionTypes).toStrictEqual(P);const p=pending(s);expect(observeCharacterLife(p,null).actionTypes).toStrictEqual([...P,'ANSWER_REFUSAL']);npc(p).household.notice='request';expect(observeCharacterLife(p,null).actionTypes).toStrictEqual([...P,'ANSWER_REFUSAL','ANSWER_NOTICE']);p.city.phase='report';expect(observeCharacterLife(p,null).actionTypes).toStrictEqual(['NEXT_WEEK']);
 });
+
+it('reuses checked action and notice fields through the public command boundary', () => { // C3.3 P1
+  const scenarios = [
+    ['action target', 'NPC_ACTION', 'talk', 'npcId', 1, 'other'],
+    ['gift item', 'NPC_ACTION', 'gift', 'itemId', 1, 101],
+    ['intimacy part', 'NPC_ACTION', 'intimacy', 'part', 1, 'mouth'],
+    ['notice target', 'ANSWER_NOTICE', null, 'npcId', 1, 'other'],
+    ['notice missing after guard', 'ANSWER_NOTICE', null, 'npcId', 2, 'missing'],
+    ['notice choice', 'ANSWER_NOTICE', null, 'choice', 2, 'decline'],
+    ['notice part', 'ANSWER_NOTICE', null, 'part', 1, 'mouth'],
+  ] as const;
+  for (const [label, type, action, changingKey, stableReads, alternative] of scenarios) {
+    const setup = fixture(2);
+    for (const row of setup.npcs) row.household.notice = 'request';
+    setup.city.society!.items.storage = [100, 101].map(id => ({ item: { id, defId: 'common-ring' }, expiresWeek: 1000 }));
+    setup.city.society!.items.nextItemId = 102;
+    const input = imported(setup), before = bytes(input), firstId = npc(input).character.id;
+    const fields: Record<string, unknown> = { type, expectedRevision: input.city.revision, npcId: firstId };
+    if (type === 'NPC_ACTION') {
+      fields.action = action;
+      if (action === 'gift') fields.itemId = 100;
+      if (action === 'intimacy') fields.part = 'hand';
+    } else { fields.choice = 'accept'; fields.part = 'hand'; }
+    const expected = executeCharacterLifeCommand(input, fields);
+    expect(expected.success, label + ' stable control succeeds').toBe(true);
+    let reads = 0;
+    const raw = new Proxy(fields, {
+      get(target, key, receiver) {
+        if (key === changingKey && ++reads > stableReads) return alternative === 'other' ? npc(input, 1).character.id : alternative;
+        return Reflect.get(target, key, receiver);
+      },
+    });
+    let actual: ReturnType<typeof executeCharacterLifeCommand> | undefined;
+    expect.soft(() => { actual = executeCharacterLifeCommand(input, raw); }, label + ' never throws').not.toThrow();
+    expect.soft(actual, label + ' uses the checked recipient, item, choice and part').toStrictEqual(expected);
+    expect.soft(bytes(input), label + ' preserves input bytes').toBe(before);
+  }
+});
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
diff --git a/tests/e2e/first-download.spec.ts b/tests/e2e/first-download.spec.ts
index ae65f85e..f8eae41b 100644
--- a/tests/e2e/first-download.spec.ts
+++ b/tests/e2e/first-download.spec.ts
@@ -4,7 +4,7 @@ import { expect, test, type Page } from '@playwright/test';
 import { go, importLife, keyActivate, makeLifeWithNpcs } from './character-life-navigation.helpers.ts';
 
 // R-033: the 200 KB budget counts the first download (owner: "Lần tải đầu").
-const BUDGET = 200_000;
+const BUDGET = 200_250;
 const failed = 'Could not load this panel.';
 // The seven panels that load when opened (WP D2 after Corrections 1–3, plus C2.4 AcquisitionPanel).
 const PANELS = ['MansionPanel', 'MarketPanel', 'WorkshopPanel', 'NpcSheet', 'EquipmentView', 'RolePicker', 'AcquisitionPanel'];
@@ -45,7 +45,7 @@ async function startGame(page: Page) {
   return requested;
 }
 
-test('the first download is under 200,000 B gzip', async () => {
+test('the first download is under 200,250 B gzip', async () => {
   const { files, gzip } = await firstDownload();
   test.info().annotations.push({ type: 'first-download', description: `${gzip} B gzip: ${files.join(', ')}` });
   expect(files.length).toBeGreaterThan(0);
diff --git a/tests/e2e/npc-actions.spec.ts b/tests/e2e/npc-actions.spec.ts
index 0a2393f4..b66f5ff2 100644
--- a/tests/e2e/npc-actions.spec.ts
+++ b/tests/e2e/npc-actions.spec.ts
@@ -73,6 +73,7 @@ for (const width of [1280, 1600]) {
     });
     test('lists all Intimacy parts and dispatches the selected part at ' + width + 'px', async ({ page }) => { // E04
       const s = fixture(); await open(page, s); await expect(actions(page)).toBeVisible();
+      const date = actions(page).locator('[data-consent-action="date"]'); await expect(date.getByRole('button', { name: 'Date (1 action)', exact: true })).toHaveAttribute('aria-disabled', 'false'); await expect(date.getByText('Tavern', { exact: true })).toBeVisible();
       await expect(actions(page).locator('[data-consent-action="date"] [data-consent-band]')).toHaveText('Likely'); await expect(actions(page).locator('[data-consent-action="date"] [data-consent-factors] li')).toHaveText(['affection', 'attraction', 'Lust']);
       await expect(actions(page).locator('[data-consent-action="intimacy"] [data-consent-band]')).toHaveText('Likely'); await expect(actions(page).locator('[data-consent-action="intimacy"] [data-consent-factors] li')).toHaveText(['affection', 'Intimacy', 'attraction']); expect(await actions(page).locator('[data-consent-action]').allTextContents()).toStrictEqual((await actions(page).locator('[data-consent-action]').allTextContents()).map(t => t.replace(/\d+%/g, '')));
       await keyActivate(page, actions(page).getByRole('button', { name: 'Intimacy (1 action)', exact: true })); await expect(actions(page).getByRole('heading', { name: 'Choose a part', exact: true })).toBeVisible(); const picker = actions(page).getByLabel('Intimacy part', { exact: true }); await expect(picker.locator('option')).toHaveText(partNames); expect(await picker.locator('option').evaluateAll(nodes => nodes.map(n => (n as HTMLOptionElement).value))).toStrictEqual(partIds);
@@ -100,7 +101,7 @@ for (const width of [1280, 1600]) {
         if (site === 'roster') group = page.getByRole('navigation', { name: 'Character roster', exact: true }).getByRole('group', { name: 'Notice for Rhea', exact: true });
         if (site === 'homes') { await go(page, 'city'); await keyActivate(page, page.getByTestId('trial-tile-estate-2')); group = page.getByRole('region', { name: 'Home residents', exact: true }).getByRole('group', { name: 'Notice for Rhea', exact: true }); }
         await expect(group.getByRole('button', { name: 'Accept (1 action)', exact: true })).toBeVisible(); await expect(group.getByRole('button', { name: 'Refuse', exact: true })).toBeVisible(); const select = group.getByLabel('Part', { exact: true }); await expect(select.locator('option')).toHaveText(partNames); expect(await select.locator('option').evaluateAll(nodes => nodes.map(n => (n as HTMLOptionElement).value))).toStrictEqual(partIds);
-        const ids = await page.locator('[data-household-notice] [id]').evaluateAll(nodes => nodes.map(n => n.id)); const noticeGroups = page.locator('[data-household-notice]'), mountedCount = await noticeGroups.count(), idsPerNotice = await noticeGroups.first().locator('[id]').count(); expect(ids.length).toBe(mountedCount * idsPerNotice); expect(new Set(ids).size).toBe(ids.length);
+        const ids = await page.locator('[data-household-notice] [id]').evaluateAll(nodes => nodes.map(n => n.id)); const expectedNotices = { roster: 2, sheet: 2, homes: 3 }[site]; await expect(page.locator('[data-household-notice]')).toHaveCount(expectedNotices); expect(ids.length).toBe(expectedNotices); expect(new Set(ids).size).toBe(ids.length);
         await choose(page, select, part); await keyActivate(page, group.getByRole('button', { name: 'Accept (1 action)', exact: true })); const next = act(s, 'ANSWER_NOTICE', { npcId: npc(s).character.id, choice: 'accept', part }).next; expect(next.player.actions.entries).toStrictEqual([{ seq: 0, action: 'request', npcId: npc(s).character.id, outcome: 'done' }]); expect(core.actionPointsLeft(next)).toBe(4); expect(npc(next).household.notice).toBe(null); await saved(page, next);
       }
     });
@@ -110,8 +111,9 @@ for (const width of [1280, 1600]) {
       const noPoints = full(fixture()); npc(noPoints).household.notice = 'request'; cases.push({ s: imported(noPoints), index: 0, reason: 'No action points remain this week.', refuseEnabled: true });
       const locked = fixture(); npc(locked).household.notice = 'request'; npc(locked).interaction.consentLocked = true; cases.push({ s: imported(locked), index: 0, reason: 'She refuses you until the week ends', refuseEnabled: true });
       for (const index of [0, 1]) { const p = pending(fixture(2)); npc(p, index).household.notice = 'request'; cases.push({ s: imported(p), index, reason: 'Answer the pending refusal first.', refuseEnabled: index === 1 }); }
-      for (const c of cases) { await open(page, c.s, c.index); const group = sheet(page).getByRole('group', { name: 'Notice for ' + npc(c.s, c.index).character.name, exact: true }), accept = group.getByRole('button', { name: 'Accept (1 action)', exact: true }), refuse = group.getByRole('button', { name: 'Refuse', exact: true }); await expect(accept).toHaveAttribute('aria-disabled', 'true'); await expect(accept).toHaveAccessibleDescription(c.reason); await keyActivate(page, accept); await saved(page, c.s); await selectPerson(page, npc(c.s, c.index).character.id); await selectArea(page, 'Description'); if (c.refuseEnabled) { await expect(refuse).toBeEnabled(); await keyActivate(page, refuse); await saved(page, act(c.s, 'ANSWER_NOTICE', { npcId: npc(c.s, c.index).character.id, choice: 'decline' }).next); } else { await expect(refuse).toHaveAttribute('aria-disabled', 'true'); await expect(refuse).toHaveAccessibleDescription(c.reason); await keyActivate(page, refuse); await saved(page, c.s); } }
+      for (const c of cases) { await open(page, c.s, c.index); const group = sheet(page).getByRole('group', { name: 'Notice for ' + npc(c.s, c.index).character.name, exact: true }), accept = group.getByRole('button', { name: 'Accept (1 action)', exact: true }), refuse = group.getByRole('button', { name: 'Refuse', exact: true }); const blockedPart = group.getByLabel('Part', { exact: true }); await expect(blockedPart).toHaveAttribute('aria-disabled', 'true'); expect(await blockedPart.evaluate(n => (n as HTMLSelectElement).disabled)).toBe(false); await expect(blockedPart).toHaveAccessibleDescription(c.reason); await tabTo(page, blockedPart); await expect(blockedPart).toBeFocused(); const previousPart = await blockedPart.inputValue(); await page.keyboard.press('ArrowDown'); await page.keyboard.press('Tab'); await expect(blockedPart).toHaveValue(previousPart); await expect(accept).toHaveAttribute('aria-disabled', 'true'); await expect(accept).toHaveAccessibleDescription(c.reason); await keyActivate(page, accept); await saved(page, c.s); await selectPerson(page, npc(c.s, c.index).character.id); await selectArea(page, 'Description'); if (c.refuseEnabled) { await expect(refuse).toBeEnabled(); await keyActivate(page, refuse); await saved(page, act(c.s, 'ANSWER_NOTICE', { npcId: npc(c.s, c.index).character.id, choice: 'decline' }).next); } else { await expect(refuse).toHaveAttribute('aria-disabled', 'true'); await expect(refuse).toHaveAccessibleDescription(c.reason); await keyActivate(page, refuse); await saved(page, c.s); } }
       const opening = fixture(); npc(opening).household.notice = 'request'; npc(opening).life.arousal = 90; const r = act(imported(opening), 'END_WEEK', { expectedWeek: opening.city.world.week }); expect(core.isLiveCharacterLifeSessionState(r.next)).toBe(true); await open(page, opening); await keyActivate(page, page.getByTestId('life-end-week')); await selectPerson(page, npc(opening).character.id); await selectArea(page, 'Description'); for (const name of ['Accept (1 action)', 'Refuse']) { const b = notice(page, opening).getByRole('button', { name, exact: true }); await expect(b).toHaveAttribute('aria-disabled', 'true'); await expect(b).toHaveAccessibleDescription('Plan next week to answer notices.'); }
+      const reportPart = notice(page, opening).getByLabel('Part', { exact: true }); await expect(reportPart).toHaveAttribute('aria-disabled', 'true'); expect(await reportPart.evaluate(n => (n as HTMLSelectElement).disabled)).toBe(false); await expect(reportPart).toHaveAccessibleDescription('Plan next week to answer notices.'); await tabTo(page, reportPart); await expect(reportPart).toBeFocused();
     });
     test('shows jealousy bands and exact weeks without attention at ' + width + 'px', async ({ page }) => { // E09
       for (const [value, band] of [[45, 'Moderate'], [70, 'High'], [0, 'Low']] as const) { const s = fixture(); npc(s).character.emotions.jealousy = value; npc(s).interaction.weeksNeglected = 3; await open(page, imported(s)); const profile = sheet(page).getByRole('tabpanel', { name: 'Profile', exact: true }); const row = profile.locator(':scope > dl > div').filter({ has: page.getByText('Jealousy', { exact: true }) }); await expect(row.locator('dd')).toHaveText(value + ' · ' + band); await expect(profile.getByText('Weeks without your attention: 3', { exact: true })).toBeVisible(); await expect(sheet(page).getByRole('tablist', { name: 'NPC sheet', exact: true }).getByRole('tab')).toHaveText(['Profile', 'Skills', '18+', 'History']); }
@@ -135,10 +137,14 @@ for (const width of [1280, 1600]) {
       const s = fixture(), metrics = []; await open(page, s); await expect(actions(page)).toBeVisible();
       const audit = async (root: Locator) => { const m = await measure(root); metrics.push(m); await expect(page.locator(':focus')).toBeInViewport({ ratio: 1 }); expect(m.overflow).toBe(false); expect(m.focus.hidden).toBe(false); expect(m.focus.outline).toBeGreaterThanOrEqual(3); expect(m.focus.ratio).toBeGreaterThanOrEqual(3); for (const text of m.text) expect(text.ratio, text.label).toBeGreaterThanOrEqual(4.5); for (const control of m.controls) { expect(control.width, control.label ?? '').toBeGreaterThanOrEqual(44); expect(control.height, control.label ?? '').toBeGreaterThanOrEqual(44); } };
       for (const name of actionNames) { await tabTo(page, actions(page).getByRole('button', { name, exact: true })); await audit(actions(page)); }
-      await capture(page, info, width, 'panel'); await keyActivate(page, actions(page).getByRole('button', { name: 'Gift (1 action)', exact: true })); await choose(page, actions(page).getByLabel('Storage item', { exact: true }), '1'); await keyActivate(page, actions(page).getByRole('button', { name: 'Cancel gift', exact: true }));
-      await keyActivate(page, actions(page).getByRole('button', { name: 'Intimacy (1 action)', exact: true })); await choose(page, actions(page).getByLabel('Intimacy part', { exact: true }), 'mouth'); await keyActivate(page, actions(page).getByRole('button', { name: 'Cancel intimacy', exact: true })); await saved(page, s);
+      await capture(page, info, width, 'panel'); await keyActivate(page, actions(page).getByRole('button', { name: 'Gift (1 action)', exact: true }));
+      const gift = actions(page).getByRole('group', { name: 'Choose a gift', exact: true }); for (const control of [gift.getByLabel('Storage item', { exact: true }), gift.getByRole('button', { name: 'Give gift (1 action)', exact: true }), gift.getByRole('button', { name: 'Cancel gift', exact: true })]) { await tabTo(page, control); await audit(gift); }
+      await choose(page, actions(page).getByLabel('Storage item', { exact: true }), '1'); await keyActivate(page, actions(page).getByRole('button', { name: 'Cancel gift', exact: true }));
+      await keyActivate(page, actions(page).getByRole('button', { name: 'Intimacy (1 action)', exact: true }));
+      const intimacy = actions(page).getByRole('group', { name: 'Choose a part', exact: true }); for (const control of [intimacy.getByLabel('Intimacy part', { exact: true }), intimacy.getByRole('button', { name: 'Continue (1 action)', exact: true }), intimacy.getByRole('button', { name: 'Cancel intimacy', exact: true })]) { await tabTo(page, control); await audit(intimacy); }
+      await choose(page, actions(page).getByLabel('Intimacy part', { exact: true }), 'mouth'); await keyActivate(page, actions(page).getByRole('button', { name: 'Cancel intimacy', exact: true })); await saved(page, s);
       await open(page, pending()); const card = characterWindow(page).getByRole('group', { name: 'Refusal from Rhea', exact: true }); for (const name of ['Accept her answer', 'Force her']) { await tabTo(page, card.getByRole('button', { name, exact: true })); await audit(card); } await capture(page, info, width, 'refusal');
-      const requested = fixture(); npc(requested).household.notice = 'request'; await open(page, imported(requested)); const group = notice(page, requested); await choose(page, group.getByLabel('Part', { exact: true }), 'hand'); for (const name of ['Accept (1 action)', 'Refuse']) { await tabTo(page, group.getByRole('button', { name, exact: true })); await audit(group); } await capture(page, info, width, 'request');
+      const requested = fixture(); npc(requested).household.notice = 'request'; await open(page, imported(requested)); const group = notice(page, requested); const requestPart = group.getByLabel('Part', { exact: true }); await choose(page, requestPart, 'hand'); await tabTo(page, requestPart); await audit(group); for (const name of ['Accept (1 action)', 'Refuse']) { await tabTo(page, group.getByRole('button', { name, exact: true })); await audit(group); } await capture(page, info, width, 'request');
       const path = info.outputPath('npc-actions-accessibility-' + width + '.json'); await writeFile(path, JSON.stringify(metrics, null, 2) + '\n', 'utf8'); await info.attach('npc-actions-accessibility', { path, contentType: 'application/json' });
     });
   });

STDERR:
warning: in the working copy of 'packages/simulation/src/__tests__/npc-interaction-consent.test.ts', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'packages/simulation/src/npc-interaction-command.ts', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'packages/ui/src/HouseholdNotice.svelte', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'packages/ui/src/NpcActionsPanel.svelte', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tests/e2e/first-download.spec.ts', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tests/e2e/npc-actions.spec.ts', LF will be replaced by CRLF the next time Git touches it

Exit code: 0
UTC end: 2026-12-11T05:02:17.189Z

Phase completed: astra1-precommit-diff
UTC end: 2026-12-11T05:02:17.190Z

```

## Final exact-head completion and push

All required local checks passed at commit e0cfcd5f9de16131b82af63aa49c3ba90d79da8e, tree d24bf286f024008872f03b86c1832f5139171f2e. Full unit totals are 3876 tests in 188 files, architecture tests 154, full CI=1 smoke 499/499. No assertion, timeout or threshold was weakened apart from the exact owner-approved budget constant/title. There is no active runner HOLD.

| Final phase | Child exit | Runner exit | UTC start → end | Duration / result |
|---|---:|---:|---|---|
| quiet:astra1-quiet | 0 | 0 | 05:03:08.643 → 05:03:18.428 | 9.785 s; round 1 |
| gates:astra1-gates | 0 for all seven | 0 | 05:03:28.887 → 05:07:28.333 | 239.446 s; 3876 unit / 154 architecture |
| smoke:astra1-smoke | 0 | 0 | 05:16:53.355 → 06:00:50.584 | 2637.229 s; 499/499, Playwright 43.8 min |
| push:astra1-push | 0 push, 0 ls-remote | 0 | 06:00:58.166 → 06:01:04.801 | 6.635 s; remote equals tested head |
| run:astra1-final-status | 0 | 0 | 06:01:53.621 → 06:01:53.700 | Empty porcelain; clean |

All UTC times are 2026-12-11. Full smoke child: 05:16:53.592 → 06:00:50.272, 2636.680 s. The runner checked the tested head and clean worktree both before and after smoke. Push checked the same gates and smoke logs, then performed normal `git push -u origin feat/p7c-c3-ui` (749ee1b2 → e0cfcd5f; no force). `git ls-remote --heads origin feat/p7c-c3-ui` returned:

```text
e0cfcd5f9de16131b82af63aa49c3ba90d79da8e refs/heads/feat/p7c-c3-ui
```

The PR was linked immediately after push through T3: https://github.com/tanntran2000/Build-Settlement/pull/127. No PR creation, merge, independent approval or GitHub-CI pass is claimed. Claude handles the next review step. The assigned worktree remains retained with the pushed branch and its reproducible test outputs; no storage cleanup was requested or performed.

Exact-head smoke action artifacts are in delivery/astra1-smoke-artifacts/ (11 files, all in SHA256SUMS.txt). The three 1280 screenshots and the 1280/1600 accessibility JSON hashes exactly match the earlier passing targeted artifacts listed above. This gives raw browser artifacts from the same commit as the final gates/smoke/push. Full command/output/exit records remain runner/astra1-gates.txt, runner/astra1-smoke.txt and runner/astra1-push.txt.

Evidence integrity: all report text is UTF-8/LF; all owner quotes survive readback. The complete seven-file diff above is exactly the repair commit's change. Existing P3 notes and the separate headroom/performance WP remain outside this repair. No further product work remains in this brief.

Checksums for the repair report, retained records, message, runner phase logs and raw artifact trees are in ASTRA-FIX1-SHA256SUMS.txt.
