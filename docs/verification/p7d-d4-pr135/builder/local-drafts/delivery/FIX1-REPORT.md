# P7-D D4 — Astra round 1 fix, Correction 33

Builder: gpt-6.1-sol, xhigh. Date: 2026-12-14. Status: local verification passed and normal push verified. No PR opened or edited.

- Tested and pushed head: `85b049f55c3cc68173d146cf51a5facdcacf317d`.
- Tested tree: `26c89e150ab580dc79afe5e712d36bd4bf0d2559`.
- Fix parent: `d54da92a8365956b3d503bea112a2023dca45bef`, tree `62e9f0bf1e5bbb2257b69e176879898f64d4ab09`.
- D4 base: `f38a75ec7919ad41f7e4a8f1ee72dfe904dc123c`.
- Branch: `feat/p7d-d4-ui`; remote `origin/feat/p7d-d4-ui`.
- Commit: `fix(ui): keep departed npc names in the weekly report`.
- Binding: Correction 33 in `binding-plan-4ff1996.md`, SHA-256 `ff6e6ed23c7963621ff455b9bb80231afb323c6b2de3588eef7f2d4f4c8d7fe1`.
- Astra round 1: `astra-review/astra-round1.md`, SHA-256 `079a9f5a65cc3ef692973f7924d2a5d3d9d62335b17d0becc019a6042f2d281d`.
- Runner SHA-256 rechecked: `e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9`.
- Config SHA-256 rechecked: `c60a995d894e411f8049bda14d9b9608c3e7c985fde67e852799bf3ab74de3dd`; 14-path allowlist unchanged.

## 1. Owner decisions and released HOLD

Owner (Tân), verbatim:

> Fix it + add 1 test, C33 (Recommended)

> Buy 2 at Slave Market (Recommended)

The commit also preserves the six earlier D4 owner quotes from `commit-d4-1.txt`; exact UTF-8 text is in `commit-d4-f1.txt` and the commit body.

The Orchestrator corrected the brief's expected-failure command from `run:f1-red` to `red:f1-red`. Both RED commands use `-g departed`, which selects the same two E08c cases as `E08c|departed`: E08c is a source comment, and both titles contain `departed`. This avoids passing a pipe through the runner's Windows npm command construction. Distinct quiet/gates/smoke/push labels avoid the runner's label-only log collision.

First RED (`runner/f1-red.txt`): 2 failed / 0 passed. Both stopped at `npc-bonds.spec.ts:27:71`, called from :210:32, because `isCharacterLifeSessionState(s)` returned false. No product edit followed; the manual HOLD and report were written. The earlier report is preserved as `FIX1-REPORT-HOLD2.md`.

Claude identified the invariant: the original fixture NPC's departure was neither a taken current-week offer nor a matching earlier departure (`core/src/trial/acquisition-replay.ts:128–142`). The owner released the HOLD with the second quote above. `runner/HOLD.txt` was renamed to `runner/HOLD-2-f1-red-released.txt` with its content retained.

Only E08c setup and its direct consequences changed: buy slot 0 and slot 1 at the real Slave Market, both into `estate-1`; Talk then Release slot 0, Talk then Sell slot 1. Both purchases succeeded; no alternate home was needed. The fixture NPC stays, does no action, and its closing intent determines its exact report row. The real codec validates the post-departure input. Existing accepted test lines remain byte-identical.

## 2. Required RED and GREEN evidence

Second RED: `red:f1-red2`, at unchanged d54da92 product code. Both widths failed exactly at `tests/e2e/npc-bonds.spec.ts:221:62`:

```text
Error: expect(locator).toHaveText(expected) failed
Expected: ["Rhea", "Janna Barleyfold", "Bressa Willowfen"]
Received: ["Rhea", "Unknown NPC", "Unknown NPC"]
```

This is the required departed-name heading failure, not a setup failure. Child exit 1, expected-failure runner exit 0. Full output: `runner/f1-red2.txt`.

GREEN: view 36/36; typecheck zero errors and warnings; full unit 4,090/4,090 in 198 files; targeted browser 72/72 (48 NPC-bonds, including both E08c widths, and 24 NPC-actions). E08c checks exact heading names and sorted ids, each departed NPC's exact `Talk · Done` list (therefore no closing-intent line), the fixture NPC's exact closing-intent row, and full export equality with `NEXT_WEEK` on the ended session.

At the committed head: gates 1–7 all exit 0; unit 4,090/4,090; architecture 154/154; first-download 11/11; full CI=1 smoke 554/554. No existing assertion was changed; no timeout, threshold, skip or retry was introduced. The quiet phase's scheduled second sampling round is recorded below.

## 3. Product and test diff

Fix scope: 2 files, 32 insertions and 1 deletion. Product path: `packages/ui/src/TileManagement.svelte` only. Test path: `tests/e2e/npc-bonds.spec.ts`, one E08c block inside the existing two-width loop (27 inserted lines, no deletions). Reviewed exact diff: `runner/f1-review-diff.txt`.

TileManagement captures name-only entries from the opening city's acquisition departures only when the acquisition week matches the opening week. An id already in the closing or opening roster is skipped. Full closing/opening records remain available for intents and metadata. Still-unresolved ids keep the existing Unknown NPC fallback in the unchanged report helper. No business state is mutated.


```diff
diff --git a/packages/ui/src/TileManagement.svelte b/packages/ui/src/TileManagement.svelte
index 5cb7b6b1..bd5daa28 100644
--- a/packages/ui/src/TileManagement.svelte
+++ b/packages/ui/src/TileManagement.svelte
@@ -45,7 +45,7 @@
   let importRead = 0;
   let checkpointAction = 0;
   let report: Readonly<TileTrialReport> | null = null;
-  let reportNpcs: WorldNpc[] = [];
+  let reportNpcs: (WorldNpc | { character: { id: string; name: string } })[] = [];
   let reportOpened = false;
   let reportLoad: ReturnType<typeof SoloWeekReport.load> | undefined;
   const reportPanel: PanelLoader = {
@@ -109,6 +109,10 @@
     if (result.report) {
       report = result.report;
       reportNpcs = [...result.next.npcs, ...(npcs ?? []).filter(npc => !result.next.npcs.some(nextNpc => nextNpc.character.id === npc.character.id))];
+      const acquisition = state.society?.acquisition;
+      if (acquisition?.week === state.world.week) {
+        for (const { id, name } of acquisition.departures) if (!reportNpcs.some(npc => npc.character.id === id)) reportNpcs.push({ character: { id, name } });
+      }
     }
     if (result.robberyResolution) {
       const { week, ...robbery } = result.robberyResolution;
diff --git a/tests/e2e/npc-bonds.spec.ts b/tests/e2e/npc-bonds.spec.ts
index 7e4a5a35..1dea284d 100644
--- a/tests/e2e/npc-bonds.spec.ts
+++ b/tests/e2e/npc-bonds.spec.ts
@@ -197,6 +197,33 @@ for (const width of [1280, 1600]) test.describe('NPC bonds at ' + width + 'px',
     for (let i = 0; i < 4; i++) await expect(rows.nth(i).getByRole('listitem')).toHaveText([i < 3 ? 'Request made' : 'Wanted you; did not ask.', 'Wanted you: high Arousal, fond of you, longs for closeness.']);
     const planned = act(ended.next, 'NEXT_WEEK').next; await keyActivate(page, page.getByRole('button', { name: 'Plan next week', exact: true })); expect(await exportLife(page)).toStrictEqual(planned);
   });
+  test('keeps departed NPC names and action order after Release and Sell at ' + width + 'px', async ({ page }) => { // E08c
+    let input = act(fixture(), 'BUILD', { tileId: 'slum-1', typeId: 'slave-market' }).next;
+    const fixtureId = npc(input).character.id;
+    input = act(input, 'BUY_NPC', { source: 'slave-market', slot: 0, homeTileId: 'estate-1' }).next;
+    const firstBuy = input.npcs[input.npcs.length - 1];
+    const released = { id: firstBuy.character.id, name: firstBuy.character.name };
+    input = act(input, 'BUY_NPC', { source: 'slave-market', slot: 1, homeTileId: 'estate-1' }).next;
+    const bought = input.npcs[input.npcs.length - 1];
+    const sold = { id: bought.character.id, name: bought.character.name };
+    input = act(input, 'NPC_ACTION', { npcId: released.id, action: 'talk' }).next;
+    input = act(input, 'RELEASE_NPC', { npcId: released.id }).next;
+    input = act(input, 'NPC_ACTION', { npcId: sold.id, action: 'talk' }).next;
+    input = act(input, 'SELL_NPC', { npcId: sold.id }).next;
+    const s = await boot(page, imported(input)), ended = act(s, 'END_WEEK', { expectedWeek: s.city.world.week });
+    expect(ended.report!.interactions!.actions).toStrictEqual([{ npcId: released.id, action: 'talk', outcome: 'done' }, { npcId: sold.id, action: 'talk', outcome: 'done' }]);
+    expect(ended.next.npcs.map(n => n.character.id)).toStrictEqual([fixtureId]);
+    await keyActivate(page, page.getByTestId('life-end-week')); const region = page.getByRole('region', { name: 'Weekly city report', exact: true }); await expect(region.getByRole('heading', { name: /^Week .* report$/ })).toBeVisible();
+    const section = region.getByRole('region', { name: 'With your household', exact: true }), rows = section.locator('[data-npc-id]');
+    const departed = [released, sold].sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
+    const closing = ended.next.npcs.filter(n => n.intent?.week === ended.report!.week + 1);
+    const expectedRows = [...departed, ...closing.map(n => ({ id: n.character.id, name: n.character.name }))].sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
+    await expect(section.getByRole('heading', { level: 4 })).toHaveText(expectedRows.map(n => n.name));
+    expect(await rows.evaluateAll(nodes => nodes.map(node => node.getAttribute('data-npc-id')))).toStrictEqual(expectedRows.map(n => n.id));
+    for (const n of departed) await expect(section.locator('[data-npc-id="' + n.id + '"]').getByRole('listitem')).toHaveText(['Talk · Done']);
+    for (const n of closing) await expect(section.locator('[data-npc-id="' + n.character.id + '"]').getByRole('listitem')).toHaveText([intentLine(n)]);
+    const planned = act(ended.next, 'NEXT_WEEK').next; await keyActivate(page, page.getByRole('button', { name: 'Plan next week', exact: true })); expect(await exportLife(page)).toStrictEqual(planned);
+  });
   test('keeps every secret choice visible with measured keyboard contrast at ' + width + 'px', async ({ page }, info) => { // E09
     const input = sheetFixture(); npc(input).secret = { id: 'spy', sinceWeek: 1, revealed: true, answer: null }; const s = await open(page, imported(input)), card = secretCard(page); expect(await card.count()).toBe(1);
     await expect(card.getByRole('button')).toHaveText(['Accept', 'Punish', 'Use']); for (const effect of effects.spy) await expect(card.getByText(effect, { exact: true })).toBeVisible();
```

## 4. First download at the pushed head

Annotation from `f1-size-head.json`:

```json
{"type":"first-download","description":"198816 B gzip: assets/index-C6MY1ZRZ.js, assets/index-DoJjWli4.css"}
```

Base f38a75e: 197,880 B. Previous d54da92: 198,711 B. New 85b049f5: 198,816 B. Increase: 105 B over the previous head, 936 B over base. Headroom: 1,184 B under the unchanged 200,000 B cap. All 11 first-download tests pass. The small report-context addition is eager in the main JS chunk; no new panel, import graph split or cap change.

## 5. Corrected committed-byte inventory

The previous GREEN-REPORT.md rows for CharacterLifeCity, CharacterProfile, report-letters, SoloWeekReport and TileManagement were computed from the CRLF checkout while claiming zero CR bytes. Those rows are wrong and are superseded by this table. The original report is preserved unchanged.

Method: for each path, run `git cat-file blob 85b049f55c3cc68173d146cf51a5facdcacf317d:<path>`; read the child process's StandardOutput.BaseStream into a byte buffer without text decoding; compute SHA-256, size, CR count by an explicit byte loop, UTF-8 BOM and EOF bytes. The full inline command and raw JSON output are in `runner/f1-blob-bytes.txt`; no script or wrapper was written. These are committed LF blob bytes, not checkout bytes.


| Committed path | Bytes | SHA-256 | CR | BOM | Final LF | Blank EOF line |
| --- | ---: | --- | ---: | --- | --- | --- |
| packages/ui/src/CharacterLifeCity.svelte | 16602 | a8c8e4eb0ae1494af6274fe274bfb55b2925de3324f7c2d93713f945505f6e6e | 0 | No | Yes | No |
| packages/ui/src/CharacterProfile.svelte | 6943 | 2dbf8626ab6912373f9821c4c28b2bf8c2f578256dd1caacfbd3df64a101e4d6 | 0 | No | Yes | No |
| packages/ui/src/NpcBondsPanel.svelte | 1472 | 1d0ffec4d3805b79619ca3a99cb48404e3c9701b37815d486a0edf63e42aa1cf | 0 | No | Yes | No |
| packages/ui/src/NpcSecretCard.svelte | 1998 | a27f6582b55eddff822f98cc249036c7533f3d826b016393f21ad67917116632 | 0 | No | Yes | No |
| packages/ui/src/NpcSheet.svelte | 8284 | acc29ce7bd1521e0c0ed7d6f06ad51a539663d4ca574a57fceef16a64503bbdc | 0 | No | Yes | No |
| packages/ui/src/SoloWeekReport.svelte | 16925 | 58c71a920b24c5cc43d973cbdb3c3b159dc256721afb8950e20bc371a869cc57 | 0 | No | Yes | No |
| packages/ui/src/TileManagement.svelte | 25288 | 1884e94517a51ecadfd4ae5318dd8d1f51b285aa7999c1c4e9058ca4fc162081 | 0 | No | Yes | No |
| packages/ui/src/__tests__/npc-bonds-view.test.ts | 33371 | a083745cbea5d37f3e775716fb5d27c2426a6dd0909c138540426cbdc0910846 | 0 | No | Yes | No |
| packages/ui/src/lord-trait-view.ts | 1209 | 352daafb0469fa5e2577ee360c7c90053425bd5608b85426b8a728a4e619ecae | 0 | No | Yes | No |
| packages/ui/src/npc-bonds-view.ts | 4296 | b2aa27cf236be135f578e6a1edf680dea8842b15d334f4c4a733a4a186ca174d | 0 | No | Yes | No |
| packages/ui/src/report-letters.ts | 19635 | 616a2a30567b35d7eff8e2a39329b2ddc4c66d0c2b2c6d1cbb4faf033072617c | 0 | No | Yes | No |
| tests/e2e/npc-actions.spec.ts | 31955 | c5b086ce2deff767482f64692a9940643998aeaa44aa9e782b93cf50f1f0bf94 | 0 | No | Yes | No |
| tests/e2e/npc-bonds.spec.ts | 32936 | 2fac828bb3da6d22378a1b627d41214d14166e2a841e8264719a6d49b7fde418 | 0 | No | Yes | No |

New `npc-bonds.spec.ts` SHA-256: `2fac828bb3da6d22378a1b627d41214d14166e2a841e8264719a6d49b7fde418`. At d54da92 it was `c33df9d704f75bc31bc8cab4b9616dc87ac6992efe02ff912082d3d37e414a1b`; only E08c was added. The unit test file and npc-actions.spec.ts retain their accepted hashes above.

The TileManagement checkout kept its existing CRLF state during the edit: CR 387 → 391, corresponding exactly to four added lines; no BOM. Git's committed blob is LF as the table proves. The test checkout remained LF with no BOM. No touched committed file has an EOF blank line.

## 6. Diff scope against D4 base

`runner/f1-final-stat.txt` records the full base-to-head stat: 13 files, 800 insertions and 11 deletions. `runner/f1-protected.txt` proves npc-sheet-view.ts, lazy-panel.ts and first-download.spec.ts are byte-identical to f38a75e. Core, simulation, persistence, data, ruleset and dependencies were not changed.

```text
CharacterLifeCity.svelte             1 line changed
CharacterProfile.svelte              9
NpcBondsPanel.svelte                 32
NpcSecretCard.svelte                 44
NpcSheet.svelte                       2
SoloWeekReport.svelte                10
TileManagement.svelte                 8
__tests__/npc-bonds-view.test.ts     316
lord-trait-view.ts                   21
npc-bonds-view.ts                    70
report-letters.ts                    41
tests/e2e/npc-actions.spec.ts          4
tests/e2e/npc-bonds.spec.ts          253
```

## 7. Runner phases and durations


All logs are in `delivery/runner/<label>.txt`; each names the head, tree, exact command, UTC times, full output and child exit. Runner exits were observed from tool completions; all completed with exit 0. The initial RED mismatch was a manual semantic HOLD despite the expected-failure runner accepting child exit 1.

| Phase label | Child exit(s) | Runner exit | Wall duration | Result |
| --- | --- | ---: | ---: | --- |
| f1-status0 | 0 | 0 | 0.085 s | PASS |
| f1-test-diff | 0 | 0 | 0.068 s | PASS |
| f1-byte-method | 0 | 0 | 0.563 s | PASS |
| f1-red | 1 | 0 | 15.288 s | Setup mismatch; HOLD released |
| f1-release-status | 0 | 0 | 0.071 s | PASS |
| f1-red2 | 1 | 0 | 29.017 s | Expected heading failure |
| f1-context-edit | 0 | 0 | 1.113 s | PASS |
| f1-view | 0 | 0 | 9.521 s | PASS |
| f1-typecheck | 0 | 0 | 40.399 s | PASS |
| f1-unit | 0 | 0 | 132.506 s | PASS |
| f1-build | 0 | 0 | 30.608 s | PASS |
| f1-e2e | 0 | 0 | 318.710 s | PASS |
| f1-review-diff | 0 | 0 | 0.070 s | PASS |
| d4-f1 | 0, 0 | 0 | 0.568 s | PASS |
| d4-f1-quiet | 0, 0 | 0 | 320.414 s | PASS |
| d4-f1-gates | 0, 0, 0, 0, 0, 0, 0 | 0 | 268.160 s | PASS |
| f1-size-head | 0 | 0 | 41.083 s | PASS |
| d4-f1-smoke | 0 | 0 | 2950.670 s | PASS |
| d4-f1-push | 0, 0 | 0 | 5.282 s | PASS |
| f1-blob-bytes | 0 | 0 | 2.472 s | PASS |
| f1-final-stat | 0 | 0 | 0.083 s | PASS |
| f1-protected | 0 | 0 | 0.059 s | PASS |

Exact-head gates:

| Gate | Command | Exit | Duration |
| --- | --- | ---: | ---: |
| 1 | git diff --check origin/main...HEAD | 0 | 0.068 s |
| 2 | npm run lint | 0 | 13.357 s |
| 3 | npm run typecheck | 0 | 40.194 s |
| 4 | npm run check:architecture | 0 | 8.605 s |
| 5 | npm run test:architecture | 0 | 42.771 s |
| 6 | npm test | 0 | 132.059 s |
| 7 | npm run build | 0 | 30.619 s |

Quiet: round 1 mean 12.6%, peak 24%, ports free; scheduled round 2 mean 2.2%, peak 9%, ports free, PASS. These were two scheduled sampling rounds within one quiet phase.

Smoke: `npm run test:smoke` with CI=1 from the runner, 554/554 passed, Playwright duration 49.0 minutes. Phase UTC `2026-12-14T15:16:25.015Z` → `2026-12-14T16:05:35.685Z`. No file was edited while it ran. Existing build chunk-size and NO_COLOR/FORCE_COLOR warnings remained non-blocking; no warning threshold changed.

## 8. Push and final state

Normal push at `2026-12-14T16:05:43.562Z` → `2026-12-14T16:05:46.637Z`: `d54da92a..85b049f5`, branch `feat/p7d-d4-ui`, no force. `git ls-remote --heads origin feat/p7d-d4-ui` returned `85b049f55c3cc68173d146cf51a5facdcacf317d` at `2026-12-14T16:05:48.596Z`. The runner verified the remote equals the tested head and the worktree was clean.

Post-smoke listener check in `f1-blob-bytes.txt`: no listener on 4173 or 4174. No preview server was started outside the runner. No PR was opened or edited. The P3 focus-ring coverage note remains unchanged, as instructed.
