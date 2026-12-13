# P7-D D1 GREEN execution record

Current status: Correction 13 complete. The full smoke passed 506/506, and
origin/feat/p7d-d1-bonds-state was verified at the tested HEAD
92b91f9ed01d91c5f57fbc91aebcbb37259e459f, tree
8511d496aac89d06a44725b546b3615f405635af. All seven gates passed at this head:
unit 3,929/3,929; architecture 154/154. No source change in this release.
The earlier HOLD records below are retained as history; no PR was opened.

Builder: gpt-6.1-sol, xhigh. Base c0061fe55cccb49171a696103fa358d15d30fe69,
tree 5eff3390c73319153171d5cdcb286860e9c56944; branch feat/p7d-d1-bonds-state.
Binding plan 2d7e10e, SHA-256 3f96ad1864bfaa81566fb4c3eeaa30ce96642c2a4d0428bc90d776c99fb148b6.
Runner and 93-path config hashes matched before editing. Corrections 1–2 read fully.

Owner authority, verbatim:
- "Duyệt plan, giao D1"
- "Duyệt cả 5 theo A (Recommended)"
- "Use run: for passing checks (Recommended)"
- "Defer those fixture/hash edits to GREEN (Recommended)"
- "Approve the 49→101 pin correction (Recommended)"
- "Preserve the historical input shape (Recommended)"

## D1.1 complete

Commit 428159d84a799cae35279477a6c95c8773ecf552; tree bd1751661cc0ae8a87348af570ae9f96cedb9815.
Message: feat(core): npc bonds data and validator.
Production paths: data/npc-bonds.json, data/validate.ts, bonds/catalog.ts,
bonds/types.ts and core/index.ts. The shared commit runner stages all changed
allowlisted paths, so this commit also contains the previously accepted RED tests,
generator fixture and 41 existing-test expectation edits. No test was changed
after RED acceptance; the owner-approved RED corrections were already present.

The data is the complete EXPECTED-npc-bonds.json object. Validation is closed,
descriptor-safe and reports exact npc-bonds.json#path diagnostics. Venue and hobby
ids read the shipped catalogs. NPC_BONDS is recursively frozen. State type
declarations are included with the catalog type; state behavior follows in D1.2.

| Phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| run:green-start | 0 | 0 | 47 accepted RED paths, base HEAD |
| run:green-data-imports | 0 | 0 | imports added; CRLF/BOM preserved |
| run:green-data-validator-1 through -6 | 0 each | 0 each | validator appended in small parts; CRLF/BOM preserved |
| run:green-data-exports | 0 | 0 | public exports added; CRLF/BOM preserved |
| run:green-data | 0 | 0 | 15/15 passed, including D015 diagnostic/value mutation probes |
| run:green-baseline-d1-1 | 0 | 0 | frozen generator SHA-256 unchanged |
| commit:d1-1 | git add 0; git commit 0 | 0 | 52 paths allowed; clean after commit |

Frozen generator SHA-256: 259bacf455ae0ea82bff710f40edcf9381826d380e59c7680e78e84e60672ebe.
No historical fixture, golden, generation draw, ruleset literal or simulation
behavior changed in D1.1. Remaining state/upgrade RED files are intentionally
not yet GREEN. No runner failure or patch retry has occurred in this GREEN turn.

## D1.2 in progress

Implemented inside the approved paths: current NPC intent/arc/secret fields;
lastRefusedWeek; bonds and Player road; structural and saved-week invariants;
isolated secretFor; ruleset 17; upgrade-v16; the genuine v15→v16→v17 finish;
world:bonds persistence; portable and UI load routing; and lossless command
projection plumbing. InteractionReport has the optional Decision 9 type fields;
none is emitted by D1. The original upgrade-v14 source is unchanged.

The four fully deferred existing tests and the other deferred fixture roots were
updated only after generation. The historical “v16 missing city” input in
v14-load.test.ts still reads society-v16; its current backups read society-v17.
All original test assertions and timeouts remain unchanged. The measured new
SOCIETY_TRIAL digest is 5969a25d359236baf5da3429dbca49c5ca478976b5c8dd3872c8df614e366291.

## HOLD 1 — run:green-ui

The shared runner wrote delivery/runner/HOLD.txt at 2026-12-12T14:57:06.298Z.
Stopped immediately: no retry, further product edit, test change or command.
Only this evidence addendum was written after the failure. D1.2 is uncommitted;
HEAD remains 428159d84a799cae35279477a6c95c8773ecf552, tree
bd1751661cc0ae8a87348af570ae9f96cedb9815 (D1.1). No push was made.

| Block | Exact test name | Result / first failure |
|---|---|---|
| L001 | prepares occupied v14 v15 and v16 life loads at the saved week | FAIL at v16-load.test.ts:62:20, whole-result toStrictEqual; “Compared values have no visual difference.” |
| L002 | prepares occupied v16 NPC World and plain World with exact shapes | FAIL at :74:15, whole-result toStrictEqual; same diagnostic |
| L003 | reads supported historical local rows and backups without rewriting them | PASS |
| L004 | rejects damaged v17 loads and preserves the previous checkpoint | FAIL at :98:20, positive whole-result toStrictEqual; same diagnostic |

Source-level diagnostic lead, not yet confirmed by a probe: captureSaveData's
object-copy branch builds Object.create(null). The existing prepareWorldSessionLoad
returns captured.outside directly; the new expected values are normal objects
from JSON/structuredClone. A prototype difference would explain strict equality
failing with no printed value difference in all three cases. No test-oracle or
product diagnosis is claimed as proven. Claude/owner review is required before
choosing any fix; no assertion has been weakened.

## D1.2 phase results so far

Every label below is new. Full commands, CR-byte/BOM checks, timestamps and output
are retained in delivery/runner/<label>.txt. All 56 phases before the five final
file runs succeeded; green-ui is the only failing phase. Total GREEN-turn phases
so far: 61 (60 runner exit 0, one runner exit 1).

| Phase(s) | Child exit | Runner exit | Result |
|---|---:|---:|---|
| green-core-interaction-types, -interaction-invariants, -interaction-default | 0 each | 0 each | current interaction state |
| green-core-player-type, -player-default, -player-validation | 0 each | 0 each | road state/default/validation |
| green-core-npc-type, -npc-current-fields, -npc-world-shape | 0 each | 0 each | current NPC and bonds shape |
| green-core-life-validation, -generator, -state-exports | 0 each | 0 each | context bounds, new defaults, exports |
| green-v15-imports, -original-shape, -chain | 0 each | 0 each | genuine v16 intermediate and onward migration |
| green-load-ruleset, -tuning, -catalog-ruleset | 0 each | 0 each | current id 17 |
| green-load-life-save, -world-save, -persistence-exports | 0 each | 0 each | v16 portable support |
| green-load-ui-world, -ui-npc-world, -ui-life | 0 each | 0 each | supported load routing and bond carry |
| green-records-imports, -versions, -write-bonds, -original-records, -read-bonds | 0 each | 0 each | versioned table storage |
| green-plumbing-life-projection, -world-command, -world-apply | 0 each | 0 each | command projections carry bonds |
| green-report-types, green-world-context-type | 0 each | 0 each | optional report types; explicit context typing |
| green-generate | 0 | 0 | ten fixtures, golden once, path proof |
| green-deferred-catalog-hash, -item-records, -life-records, -new-game, -upgrade-v14, -crisis, -laws, -ui-v14, -mansion | 0 each | 0 each | approved deferred expectations |
| run:green-data-2 | 0 | 0 | 15 passed |
| run:green-state | 0 | 0 | 11 passed |
| run:green-upgrade | 0 | 0 | 7 passed |
| run:green-imports | 0 | 0 | 3 passed |
| run:green-ui | 1 | 1 | 1 passed / 3 failed; HOLD |

D1.2 new-file totals: 37 passed / 3 failed. Including D1.1's data run: 52 passed /
3 failed. Existing edited unit files, the four e2e specs, typecheck and full unit
suite have not run after D1.2. No D1.2 commit, D1.3 gate, architecture, smoke,
remote-head or exact-head acceptance result is claimed.

## Generator and golden proof completed before HOLD

S002 passes the complete 150-row legacy byte comparison after removing only the
approved additions. S001/S002 pin new field defaults and key order. S003 passes
the independent salted-stream comparison across 2,000 ids, all four secret types,
and the approved 13–17% share bounds. The four existing generator hash literals
are unchanged, but their owning existing test file has not yet run in GREEN.
Frozen fixture SHA remains 259bacf455ae0ea82bff710f40edcf9381826d380e59c7680e78e84e60672ebe.

Golden before SHA-256: 49497882e5d14dbe1bd4390570f9609fa8bdfd7db1376a11fd420ea544d1187d.
Golden after SHA-256: b05f9c46dbd2882e84e828a9f4cf6d94e4c36485f9042139c3218bd2909daafd.
The approved new p7d-d1-path-diff.ts generated once and wrote its proof both to the
allowed fixture .txt and delivery/golden-path-diff.txt. All three golden scenarios
and nine life fixtures have no NPCs; only ruleset ids, empty bonds and zero road
changed. Stripping those additions restored exact original JSON bytes and kept
every non-session summary. Historical society-v1..v16 and the old tools/proofs
have an empty git diff --stat against the base, as checked by the proof tool.

| Golden seed | UTF-8 bytes before | After |
|---|---:|---:|
| 0 | 19237 | 19289 |
| 42 | 19181 | 19233 |
| 20261028 | 18901 | 18953 |

The 100-NPC/250-bond round-trip test has not run in GREEN yet. No measured save-size
number for that test is claimed; the 52-byte NPC-free growth above is measured.
Per-file final diff stats, complete final expectation diffs and exact-head totals
remain pending because the runner HOLD prevents the remaining verification.

## Generated society-v17 SHA-256 values

These are the generated file hashes recorded by green-generate and its path proof.

| Fixture | SHA-256 | UTF-8 bytes |
|---|---|---:|
| life-5-weeks.json | 1631c38194e294d8515ef78c108abc6198117884eef6f68380c5f4aecac6b553 | 17893 |
| life-crime-death.json | 67230e8ba9daea07baf9e54f8ad137365f5e9ed245dce7ec4a013f8a6cc91180 | 17857 |
| life-crime-raid.json | 1f1b66aba9709c9c122ce8799ebf16ca58ec728de05661cbabe713369b0f99bc | 17915 |
| life-crime-robbery.json | 654f62e756807677414f5a99380c0e9357d1e588bd229386061d449b5bf8e6b2 | 17855 |
| life-crime-wound.json | 4e1389aa726414af5d6469bba69fe7c3228fbd5ecc123f411f8767094a23d815 | 17856 |
| life-demand-card.json | c1e1a09256580e9dbd15d4043ad2e70ff9166f73d2426a79667c2dc8cf9e3e6a | 17930 |
| life-laws.json | 8b07a20af9edcb9c87005e72e4341bd7dbed2f02124ed67c3ce4232f158e6f78 | 18073 |
| life-new-game.json | 33749130b4c43760f798244a02e54785a6f616e4d3794df3c80d9e6dc11c59ba | 17863 |
| life-rebellion-last-week.json | f3ce23b61113052dcde0f66c4adb766548c226c1ea509f6bedc9dc235071aaa1 | 17873 |
| new-game.json | 0f9c532ea09d18c55187b4a6f38976699f48051c23050c975661cfbae26781bf | 10785 |

No own tool error, failed patch or patch retry occurred in this GREEN turn.
The test failure is retained for owner/Claude review, with no second attempt.


## Correction 3 release and exact UI-test diff

Owner (Tân), verbatim: "Sửa 2 chỗ test (Recommended)". Binding plan fda43c0,
SHA-256 376c236b8dacf4436c904f523f0ab51529fd29375d37ea5bface3d382c165eef.
Runner, config and plan hashes matched. Claude preserved the previous HOLD as
runner/HOLD-1-green-ui-released.txt. The only source edit in this release is the
approved UI test correction: canonical bonds insertion and full-object toEqual
plus exact JSON bytes for L001/L002/L004. CR count 0→0, no BOM. No product change.
The L002 correction covers both its NPC-world and plain-world loader results.
run:green-ui-2 passed 4/4. The exact diff below is also in
runner/green-ui-correction-diff.txt.

```diff
diff --git a/packages/ui/src/__tests__/v16-load.test.ts b/packages/ui/src/__tests__/v16-load.test.ts
index 0b229fb1..044c2b47 100644
--- a/packages/ui/src/__tests__/v16-load.test.ts
+++ b/packages/ui/src/__tests__/v16-load.test.ts
@@ -39,7 +39,7 @@ function expected(old: core.CharacterLifeSessionState, version: number) {
     for (const npc of next.npcs) npc.interaction = core.createNpcInteraction();
   }
   Reflect.set(next.city.society!, 'rulesetId', 'tile-society-17');
-  Reflect.set(next, 'bonds', []); Reflect.set(next.player, 'road', { light: 0, dark: 0, trait: null });
+  Reflect.set(next.player, 'road', { light: 0, dark: 0, trait: null });
   for (const npc of next.npcs) {
     const random = core.npcLifeRandom(next.city.world.worldMetadata.worldSeed, npc.character.id + ':secret');
     const id = random() < 15 / 100 ? ['spy', 'debtor', 'noble', 'thief'][Math.floor(random() * 4)] : null;
@@ -47,7 +47,7 @@ function expected(old: core.CharacterLifeSessionState, version: number) {
     Reflect.set(npc, 'intent', null); Reflect.set(npc, 'arc', { stage: 0, stageWeek: week, road: null });
     Reflect.set(npc, 'secret', id === null ? null : { id, sinceWeek: week, revealed: false, answer: null });
   }
-  return next;
+  return { city: next.city, outside: next.outside, npcs: next.npcs, bonds: [], player: next.player, profiles: next.profiles };
 }
 const encode = (state: core.CharacterLifeSessionState, version: number) => JSON.stringify({
   format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: `tile-society-${version}`, state,
@@ -59,7 +59,8 @@ it('prepares occupied v14 v15 and v16 life loads at the saved week', () => { //
     expect(result.success).toBe(true); if (!result.success) throw Error(result.message);
     expect(result.next.city.society!.rulesetId).toBe('tile-society-17');
     const wanted = expected(old, version); wanted.city.revision = Math.max(current.city.revision, old.city.revision) + 1;
-    expect(result).toStrictEqual({ success: true, next: wanted });
+    expect(result).toEqual({ success: true, next: wanted });
+    expect(JSON.stringify(result)).toBe(JSON.stringify({ success: true, next: wanted }));
     expect(result.next.city.world.week).toBe(6);
     expect(JSON.stringify([current, old])).toBe(before);
   }
@@ -71,10 +72,12 @@ it('prepares occupied v16 NPC World and plain World with exact shapes', () => {
   expect(npc.success).toBe(true); if (!npc.success) throw Error(npc.message);
   expect(npc.next.city.society!.rulesetId).toBe('tile-society-17');
   const wanted = expected(old, 16); wanted.city.revision = Math.max(current.city.revision, old.city.revision) + 1;
-  expect(npc).toStrictEqual({ success: true, next: { city: wanted.city, outside: wanted.outside, npcs: wanted.npcs, bonds: [] } });
+  expect(npc).toEqual({ success: true, next: { city: wanted.city, outside: wanted.outside, npcs: wanted.npcs, bonds: [] } });
+  expect(JSON.stringify(npc)).toBe(JSON.stringify({ success: true, next: { city: wanted.city, outside: wanted.outside, npcs: wanted.npcs, bonds: [] } }));
   expect(Object.keys(npc.next)).toStrictEqual(['city', 'outside', 'npcs', 'bonds']);
   const world = prepareWorldSessionLoad({ city: current.city, outside: current.outside }, { city: old.city, outside: old.outside }, current.city.revision);
-  expect(world).toStrictEqual({ success: true, next: { city: wanted.city, outside: wanted.outside } });
+  expect(world).toEqual({ success: true, next: { city: wanted.city, outside: wanted.outside } });
+  expect(JSON.stringify(world)).toBe(JSON.stringify({ success: true, next: { city: wanted.city, outside: wanted.outside } }));
   expect(JSON.stringify([current, old])).toBe(before);
 });
 it('reads supported historical local rows and backups without rewriting them', async () => { // L003
@@ -95,7 +98,8 @@ it('rejects damaged v17 loads and preserves the previous checkpoint', async () =
   const positive = prepareCharacterLifeLoad(current, loaded, current.city.revision);
   expect(positive.success, 'Valid v17 load prepares before negative mutations').toBe(true);
   const wanted = structuredClone(loaded); wanted.city.revision = Math.max(current.city.revision, loaded.city.revision) + 1;
-  expect(positive).toStrictEqual({ success: true, next: wanted });
+  expect(positive).toEqual({ success: true, next: wanted });
+  expect(JSON.stringify(positive)).toBe(JSON.stringify({ success: true, next: wanted }));
   const store = persistence.createMemoryGameStore(); await store.replaceSlot('main', persistence.sessionToRecords('main', current));
   const before = JSON.stringify([current, loaded]), stored = JSON.stringify(await store.read('main'));
   const mutations: ((s: core.CharacterLifeSessionState) => void)[] = [
```


## HOLD 2 — run:green-ex-persistence-upgrade-v15

The runner wrote HOLD.txt at 2026-12-12T15:08:50.511Z. The phase returned child 1 /
runner 1. No retry or source edit followed. Only saved logs were read to record the
comparison, and this evidence addendum was written. The previous UI HOLD is
released and resolved; this is a new HOLD.

Failing test: **upgrades each v15 fixture to v17 with only version and appended
interaction fields**. First failure: upgrade-v15.test.ts:62:39,
`expect(exportText(decoded.state)).toBe(wanted)`.
The file result is 3 passed / 1 failed.

The log's full expected and received JSON strings were parsed and compared for
reporting only. Both have 17,893 ASCII bytes. There are **no value differences**.
The sole object-key-order difference is `$.state.player`; the first differing
byte is zero-based offset **17,788**:

| Side | Player key order |
|---|---|
| Expected JSON oracle | character, profile, purse, needs, **road, actions** |
| Received product JSON | character, profile, purse, needs, **actions, road** |

Expected excerpt:
`"trainingSkill":null},"road":{"light":0,"dark":0,"trait":null},"actions":{"week":6,"entries":[],"pending":null}}`

Received excerpt:
`"trainingSkill":null},"actions":{"week":6,"entries":[],"pending":null},"road":{"light":0,"dark":0,"trait":null}}`

The received ordering matches Decision 2 and the passing S001 Player-key pin.
This identifies an ordering defect in the existing test's expected JSON, rather
than an observed migrated-value difference. No assertion or expected helper was
changed; owner/Claude review is required. Raw evidence:
`runner/green-ex-persistence-upgrade-v15.txt`.

## Verification during the Correction 3 release

| Phase | Pass | Fail | Child exit | Runner exit |
|---|---:|---:|---:|---:|
| green-ui-test-correction | — | — | 0 | 0 |
| green-ui-correction-diff | — | — | 0 | 0 |
| green-ui-2 | 4 | 0 | 0 | 0 |
| green-ex-core-shape | 21 | 0 | 0 | 0 |
| green-ex-core-crime | 26 | 0 | 0 | 0 |
| green-ex-core-crisis | 17 | 0 | 0 | 0 |
| green-ex-core-items | 17 | 0 | 0 | 0 |
| green-ex-core-law | 23 | 0 | 0 | 0 |
| green-ex-core-order | 62 | 0 | 0 | 0 |
| green-ex-core-outside | 32 | 0 | 0 | 0 |
| green-ex-core-society-p7b | 14 | 0 | 0 | 0 |
| green-ex-core-society | 19 | 0 | 0 | 0 |
| green-ex-core-session | 25 | 0 | 0 | 0 |
| green-ex-core-validate | 107 | 0 | 0 | 0 |
| green-ex-core-npc-interaction-data | 5 | 0 | 0 | 0 |
| green-ex-core-npc-life | 58 | 0 | 0 | 0 |
| green-ex-core-npc-generator | 52 | 0 | 0 | 0 |
| green-ex-core-catalog-data | 52 | 0 | 0 | 0 |
| green-ex-persistence-character-life-save | 23 | 0 | 0 | 0 |
| green-ex-persistence-item-records | 6 | 0 | 0 | 0 |
| green-ex-persistence-items-rebuild-order | 9 | 0 | 0 | 0 |
| green-ex-persistence-npc-life-records | 12 | 0 | 0 | 0 |
| green-ex-persistence-session-records | 143 | 0 | 0 | 0 |
| green-ex-persistence-society-new-game-fixture | 10 | 0 | 0 | 0 |
| green-ex-persistence-society-v9-fixture | 11 | 0 | 0 | 0 |
| green-ex-persistence-upgrade-v14 | 15 | 0 | 0 | 0 |
| green-ex-persistence-upgrade-v15 | 3 | 1 | 1 | 1 |

All 23 preceding existing unit files passed (759 tests); the failing file adds
3 passes and 1 failure. This release therefore ran **766 passed / 1 failed**,
including the corrected UI file. Across the latest runs of all five new files,
**40/40 pass**. Combined with the 24 existing files reached so far, the current
targeted matrix is **802 passed / 1 failed**; this is not a full-suite result.

There were 27 runner phases in this release (26 exit 0, one exit 1). Seventeen
remaining edited existing unit files and all four edited e2e specs have not run.
Typecheck, npm test, the 100-NPC/250-bond size run, D1.2 commit, quiet, gates,
architecture and smoke remain pending. Nothing was pushed and no PR was opened.
HEAD remains 428159d84a799cae35279477a6c95c8773ecf552, tree
bd1751661cc0ae8a87348af570ae9f96cedb9815. D1.2 work and the approved Correction 3
test edit remain uncommitted. No own tool error or patch retry occurred.

This packet is **HOLD for owner/Claude review of the Player-order oracle**.


## Correction 4 release — oracle order only

Owner (Tân), verbatim: "Cho sửa cả loại lỗi này (Recommended)".
Binding plan ead0d78, SHA-256 d3e012d30e2faa25f4c524ab180deeab640db44783f86135585c504349aca8a8,
was read fully; runner/config hashes matched. Claude preserved the last HOLD as
runner/HOLD-2-upgrade-v15-released.txt. All 45 D1-edited and five new test files
were read before further testing. Inspection snippets are preserved in
CORRECTION4-ORACLE-AUDIT.md; its upgrade-v16 snippet is the inspected pre-fix state.

Every Correction 4 edit is listed here. Only property creation/return order changed;
no value, assertion kind, test name, timeout or exact-byte comparison changed.

| File:line | Before → after |
|---|---|
| packages/persistence/src/__tests__/upgrade-v15.test.ts:36–37 | expectedV17 appends road before assigning actions → append the identical road object after the identical actions assignment |
| packages/simulation/src/__tests__/npc-interaction-imports.test.ts:41–42 | same road-before-actions sequence → actions then road, with both values unchanged |
| packages/persistence/src/__tests__/upgrade-v16.test.ts:59,66 | expected() appends bonds to the historical object and returns it last → return city,outside,npcs,bonds,player,profiles explicitly; the identical zero road remains after the pre-existing actions |

The two v15 helpers already returned session bonds after npcs. The corrected UI
helper already follows that order under Correction 3. Other Reflect.set calls
operate on fresh current objects whose bonds/road keys already exist, or construct
negative fixtures rather than expected migration oracles; they need no reorder.
All three edited files retain CR count 0 and no BOM. No production file changed.

Exact diff (`runner/green-c4-diff.txt`):

```diff
diff --git a/packages/persistence/src/__tests__/upgrade-v15.test.ts b/packages/persistence/src/__tests__/upgrade-v15.test.ts
index b5a2dba1..30912168 100644
--- a/packages/persistence/src/__tests__/upgrade-v15.test.ts
+++ b/packages/persistence/src/__tests__/upgrade-v15.test.ts
@@ -33,8 +33,8 @@ function v15(state: core.CharacterLifeSessionState): Session {
 }
 function expectedV17(old: core.CharacterLifeSessionState): Session {
   const next = structuredClone(old) as Session, week = next.city.world.week;
-  Reflect.set(next.city.society!, 'rulesetId', 'tile-society-17'); Reflect.set(next.player, 'road', { light: 0, dark: 0, trait: null });
-  next.player.actions = { week, entries: next.player.needs.trainingSkill ? [{ seq: 0, action: 'training', npcId: null, outcome: 'done' }] : [], pending: null };
+  Reflect.set(next.city.society!, 'rulesetId', 'tile-society-17');
+  next.player.actions = { week, entries: next.player.needs.trainingSkill ? [{ seq: 0, action: 'training', npcId: null, outcome: 'done' }] : [], pending: null }; Reflect.set(next.player, 'road', { light: 0, dark: 0, trait: null });
   for (const npc of next.npcs) { npc.interaction = structuredClone(EMPTY); Reflect.set(npc, 'intent', null); Reflect.set(npc, 'arc', { stage: 0, stageWeek: week, road: null }); const random = core.npcLifeRandom(next.city.world.worldMetadata.worldSeed, npc.character.id + ':secret'); const id = random() < 15 / 100 ? ['spy', 'debtor', 'noble', 'thief'][Math.floor(random() * 4)] : null; Reflect.set(npc, 'secret', id === null ? null : { id, sinceWeek: week, revealed: false, answer: null }); }
   return { city: next.city, outside: next.outside, npcs: next.npcs, bonds: [], player: next.player, profiles: next.profiles } as Session;
 }
diff --git a/packages/persistence/src/__tests__/upgrade-v16.test.ts b/packages/persistence/src/__tests__/upgrade-v16.test.ts
index 7d204b38..0655fe96 100644
--- a/packages/persistence/src/__tests__/upgrade-v16.test.ts
+++ b/packages/persistence/src/__tests__/upgrade-v16.test.ts
@@ -56,14 +56,14 @@ const envelope = (state: core.CharacterLifeSessionState, version: number) => JSO
 function expected(old: core.CharacterLifeSessionState) {
   const next = structuredClone(old), week = next.city.world.week;
   Reflect.set(next.city.society!, 'rulesetId', 'tile-society-17');
-  Reflect.set(next, 'bonds', []); Reflect.set(next.player, 'road', structuredClone(ZERO_ROAD));
+  Reflect.set(next.player, 'road', structuredClone(ZERO_ROAD));
   for (const npc of next.npcs) {
     const id = secret(next.city.world.worldMetadata.worldSeed, npc.character.id);
     Reflect.set(npc.interaction, 'lastRefusedWeek', null);
     Reflect.set(npc, 'intent', null); Reflect.set(npc, 'arc', { stage: 0, stageWeek: week, road: null });
     Reflect.set(npc, 'secret', id === null ? null : { id, sinceWeek: week, revealed: false, answer: null });
   }
-  return next;
+  return { city: next.city, outside: next.outside, npcs: next.npcs, bonds: [], player: next.player, profiles: next.profiles };
 }
 function full(upgrade: Upgrade, old: core.CharacterLifeSessionState) {
   const next = upgrade(old, old.city.world.week); expect(next).not.toBeNull();
diff --git a/packages/simulation/src/__tests__/npc-interaction-imports.test.ts b/packages/simulation/src/__tests__/npc-interaction-imports.test.ts
index 858ff9bf..11c9bb91 100644
--- a/packages/simulation/src/__tests__/npc-interaction-imports.test.ts
+++ b/packages/simulation/src/__tests__/npc-interaction-imports.test.ts
@@ -38,8 +38,8 @@ function v15(state: core.CharacterLifeSessionState): Session {
 }
 function expectedV17(old: core.CharacterLifeSessionState): Session {
   const next = structuredClone(old) as Session, week = next.city.world.week;
-  Reflect.set(next.city.society!, 'rulesetId', 'tile-society-17'); Reflect.set(next.player, 'road', { light: 0, dark: 0, trait: null });
-  next.player.actions = { week, entries: next.player.needs.trainingSkill ? [{ seq: 0, action: 'training', npcId: null, outcome: 'done' }] : [], pending: null };
+  Reflect.set(next.city.society!, 'rulesetId', 'tile-society-17');
+  next.player.actions = { week, entries: next.player.needs.trainingSkill ? [{ seq: 0, action: 'training', npcId: null, outcome: 'done' }] : [], pending: null }; Reflect.set(next.player, 'road', { light: 0, dark: 0, trait: null });
   for (const npc of next.npcs) { npc.interaction = structuredClone(EMPTY); Reflect.set(npc, 'intent', null); Reflect.set(npc, 'arc', { stage: 0, stageWeek: week, road: null }); const random = core.npcLifeRandom(next.city.world.worldMetadata.worldSeed, npc.character.id + ':secret'); const id = random() < 15 / 100 ? ['spy', 'debtor', 'noble', 'thief'][Math.floor(random() * 4)] : null; Reflect.set(npc, 'secret', id === null ? null : { id, sinceWeek: week, revealed: false, answer: null }); }
   return { city: next.city, outside: next.outside, npcs: next.npcs, bonds: [], player: next.player, profiles: next.profiles } as Session;
 }
```


## HOLD 3 — run:green-ex-simulation-character-life-command

The runner wrote HOLD.txt at 2026-12-12T15:23:04.089Z. Child exit 1 / runner exit 1.
The file has **15 passed / 21 failed**. This failure is not an oracle-order
difference. Execution stopped immediately, with no retry or source edit.
A literal read of the failing test was used only to identify the omitted fields
for this report. No probe, build, additional test or runner command followed.

First failure: `full-session parity through two week cycles`,
`success()` at character-life-command.test.ts:72:21, called from :123:22:
`AssertionError: expected false to be true`.
Most other failures call the same success helper from oldAction (:78).
The null-prototype command parity case at :285 instead shows the legacy oracle
returning INVALID_STATE while the actual Character Life dispatcher succeeds.

Read-only source evidence:

- **character-life-command.test.ts:28**:
  `const world = { city, outside: s.outside, npcs: s.npcs };`
  The legacy parity oracle omits the required bonds projection before calling
  executeWorldNpcCommand / executeWorldNpcCityCommand at :29–30. The approved
  current command boundary requires city,outside,npcs,bonds, so the legacy call
  now fails INVALID_STATE. This helper was omitted from Step 0's test inventory.
- **character-life-command.test.ts:125**, not yet reached in the first failing
  case: the sorted key oracle is still
  `['city', 'npcs', 'outside', 'player', 'profiles']`, omitting bonds. This is an
  additional stale pin found by reading the failed case, not an observed second
  assertion failure.

The narrow proposed inventory correction for owner/Claude review is to add
`bonds: s.bonds` to the legacy projection and add `'bonds'` to the exact sorted
session-key pin. No value or assertion kind needs to change. These edits have
**not** been applied: Correction 4 authorizes reordering existing oracle keys,
whereas these two omissions require a field/key addition.

Raw evidence is `runner/green-ex-simulation-character-life-command.txt`.
The full 21 failing names, stack locations and output are retained there.

## Correction 4 verification results before HOLD 3

| Phase | Passed | Failed | Child exit | Runner exit |
|---|---:|---:|---:|---:|
| green-c4-order-upgrade-v15 | — | — | 0 | 0 |
| green-c4-order-npc-interaction-imports | — | — | 0 | 0 |
| green-c4-order-upgrade-v16 | — | — | 0 | 0 |
| green-c4-diff | — | — | 0 | 0 |
| green-ex-persistence-upgrade-v15-2 | 4 | 0 | 0 | 0 |
| green-upgrade-2 | 7 | 0 | 0 | 0 |
| green-ex-simulation-craft-week | 82 | 0 | 0 | 0 |
| green-ex-simulation-crisis-fixtures | 4 | 0 | 0 | 0 |
| green-ex-simulation-household-week | 16 | 0 | 0 | 0 |
| green-ex-simulation-law-fixture | 33 | 0 | 0 | 0 |
| green-ex-simulation-npc-homes | 10 | 0 | 0 | 0 |
| green-ex-simulation-npc-interaction-imports | 5 | 0 | 0 | 0 |
| green-ex-simulation-npc-interaction-simple | 19 | 0 | 0 | 0 |
| green-ex-simulation-smithy-data | 7 | 0 | 0 | 0 |
| green-ex-simulation-character-life-command | 15 | 21 | 1 | 1 |

This release ran **202 passed / 21 failed** across its targeted test runs.
The latest five new D1 files remain **40/40 passing**; 33 existing unit files
have now run, with **954 passed / 21 failed**. Combined current targeted results:
**994 passed / 21 failed**, not a full-unit-suite result. There are eight existing
unit files and all four edited e2e specs still pending.

The 100-NPC/250-bond test passed in both offers=false and offers=true cases:
250 unique canonical bonds, degree exactly five for each of 100 NPCs, full
20-entry histories, portable size ≤1,048,576 bytes, and exact portable/table
round-trip bytes. It also pins the full empty-interaction contribution at
139 bytes per NPC. The unchanged 60-week determinism test passed in the simple
file. The existing size test does not print exact portable byte counts; this
records the measured bound it actually asserted, not a fabricated exact size.

All three Correction 4 edits are complete and remain limited to the locations
listed above. The v15 test now passes 4/4; the additionally corrected v16 oracle
passes 7/7. No test name, value, assertion kind or timeout was changed.

There were 15 runner phases in this release: 14 exit 0, one exit 1. No own tool
error or patch retry occurred. D1.2 remains uncommitted; HEAD is still
428159d84a799cae35279477a6c95c8773ecf552, tree
bd1751661cc0ae8a87348af570ae9f96cedb9815. Typecheck, npm test, D1.2 commit,
quiet, gates, architecture, smoke and push have not run. No PR was opened.

This packet is **HOLD for owner/Claude review of the two missing legacy-oracle
bonds fields**, a different failure kind from Correction 4.


## Correction 5 release — legacy state fields

Owner (Tân), verbatim: "Sửa 2 dòng + cùng loại (Recommended)". Binding plan
2017890, SHA-256 63c2b9fd7bbdd9af628439b588c38325ab2906cca64336640f1ffde743cd80f7,
was read fully; runner/config hashes matched. Claude preserved the last HOLD as
runner/HOLD-3-clc-released.txt. The failed file, eight remaining existing unit
files and four e2e specs were read before further testing; inspection is preserved
in CORRECTION5-STATE-AUDIT.md. No other projection/key-list correction was needed.

Every Correction 5 edit:

| File:line | Before → after |
|---|---|
| packages/simulation/src/__tests__/character-life-command.test.ts:28 | legacy world projection city,outside,npcs → city,outside,npcs,bonds using s.bonds |
| same :125 | sorted exact session keys city,npcs,outside,player,profiles → bonds,city,npcs,outside,player,profiles |

All values, assertion kinds, names and timeouts otherwise remain unchanged. The
file retains CR count 400 and no BOM. Historical loaded inputs, plain World-format
inputs and intentionally malformed state controls remain unchanged. No product
file was edited.

Exact diff:

```diff
diff --git a/packages/simulation/src/__tests__/character-life-command.test.ts b/packages/simulation/src/__tests__/character-life-command.test.ts
index 6a02f05a..d6e958ad 100644
--- a/packages/simulation/src/__tests__/character-life-command.test.ts
+++ b/packages/simulation/src/__tests__/character-life-command.test.ts
@@ -25,7 +25,7 @@ function legacy(s: CharacterLifeSessionState, raw: Record<string, unknown>): Cha
     expect(gold.gold).toBeGreaterThanOrEqual(wagesPaidMilli);
     gold.gold -= wagesPaidMilli;
   }
-  const world = { city, outside: s.outside, npcs: s.npcs };
+  const world = { city, outside: s.outside, npcs: s.npcs, bonds: s.bonds };
   const r: delegates.WorldNpcCityResult = raw.type === 'ASSIGN_NPC' || raw.type === 'UNASSIGN_NPC'
     ? delegates.executeWorldNpcCommand(world, raw) : delegates.executeWorldNpcCityCommand(world, raw);
   if (!r.success) return r;
@@ -122,7 +122,7 @@ it('full-session parity through two week cycles', () => {
       ...(action.type === 'END_WEEK' ? { expectedWeek: s.city.world.week } : {}) });
     const expected = success(legacy(old, raw)), r = success(executeCharacterLifeCommand(s, raw));
     expect(r).toEqual(expected);
-    expect(Object.keys(r.next).sort()).toEqual(['city', 'npcs', 'outside', 'player', 'profiles']);
+    expect(Object.keys(r.next).sort()).toEqual(['bonds', 'city', 'npcs', 'outside', 'player', 'profiles']);
     expect(r.next.city.revision).toBe(s.city.revision + 1);
     expect(s).toEqual(before); expect(old).toEqual(oldBefore);
     if (action.type === 'SET_ENABLED') {
```


## HOLD 4 — run:green-ex-simulation-end-week-checks

The runner wrote HOLD.txt at 2026-12-12T15:34:32.670Z; child exit 1 / runner exit 1.
Stopped without retry or source/test edits. Literal source reads were used only
to identify the extra clone for this report.

Failing test: **End Week makes no extra copy**, at
end-week-checks.test.ts:109:22. The End Week command succeeded (:108 passes), but
the observed structuredClone call count is **16**, versus the unchanged
POST_TASK1_END_WEEK_CLONES = **15** at :96. File total: **14 passed / 1 failed**.
This is not a missing-D1-field fixture failure or an oracle-order failure, so
Corrections 4 and 5 do not authorize continuing.

Read-only source evidence: world-npc-apply.ts:18 already clones session.npcs;
:20 separately clones session.outside and the newly carried session.bonds.
The added standalone structuredClone(session.bonds) accounts for the one extra
call. The clone-count assertion and all source remain unchanged after HOLD.

Concrete proposal for owner/Claude review: clone { npcs: session.npcs,
bonds: session.bonds } in the existing NPC clone at :18, destructure both
detached results, and return that bonds value at :20. This would carry detached
bonds without a separate clone call or a pin increase. The proposal is **not
applied**. The alternative is an owner decision on the clone-count expectation;
the Builder has not changed the pin, timing policy or threshold.

## Correction 5 results before HOLD 4

| Phase | Passed | Failed | Child exit | Runner exit |
|---|---:|---:|---:|---:|
| green-c5-clc-fields | — | — | 0 | 0 |
| green-c5-diff | — | — | 0 | 0 |
| green-ex-simulation-character-life-command-2 | 36 | 0 | 0 | 0 |
| green-ex-simulation-end-week-checks | 14 | 1 | 1 | 1 |

Both approved Correction 5 edits now pass the complete Character Life file
(36/36). The failed file, eight then-remaining unit files and four e2e specs
were reviewed first; no other same-class edit was needed. Every Correction 5
edit is the two-line diff already listed above. Every Correction 4 edit remains
the three accepted oracle changes listed above.

This release ran **50 passed / 1 failed**. Across the latest targeted runs,
all five new files pass **40/40** and 34 existing unit files total
**989 passed / 1 failed**, or **1,029 passed / 1 failed** combined. This is not a
whole-suite total. Seven existing unit files and all four e2e specs remain;
typecheck, npm test, D1.2 commit, quiet, gates, architecture, smoke and push have
not run.

HEAD remains 428159d84a799cae35279477a6c95c8773ecf552, tree
bd1751661cc0ae8a87348af570ae9f96cedb9815. D1.2 and the approved test corrections
are uncommitted. No PR was opened and nothing was pushed. No own tool error,
patch failure or patch retry occurred in this release.

Raw failure evidence: runner/green-ex-simulation-end-week-checks.txt.
This packet is **HOLD for owner/Claude review of the extra clone call**.


## Correction 6 release — clone NPCs and bonds together

Owner (Tân), verbatim: "Sửa code, giữ test 15 (Recommended)". Binding plan
e5518c5, SHA-256 550eab4044860328f8cfbeacaea0280a5e716aa4326f20475163de99abbc4a40,
and runner/config hashes matched. Correction 6 was read. Claude preserved the
previous HOLD as runner/HOLD-4-clone-released.txt.

Product-only delta in packages/simulation/src/world-npc-apply.ts:

```diff
-    const npcs = structuredClone(session.npcs);
+    const { npcs, bonds } = structuredClone({ npcs: session.npcs, bonds: session.bonds });
-    // returned field: bonds: structuredClone(session.bonds)
+    // returned field: bonds
```
The comment-labelled lines above identify the exact returned-field replacement,
not literal source comments. Both arrays are detached by the shared clone;
outside remains cloned as before. CR count 22→22, no BOM. end-week-checks.test.ts
and its pin of 15 were not edited. The combined source diff against D1.1 and
absence of a test diff are recorded in runner/green-c6-diff.txt.

| Phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| green-c6-shared-clone | 0 | 0 | two product-line replacements |
| green-ex-simulation-end-week-checks-2 | 0 | 0 | 15/15 passed, clone pin unchanged |
| green-ex-simulation-character-life-command-3 | 0 | 0 | 36/36 passed |
| green-imports-2 | 0 | 0 | 3/3 passed |
| green-c6-diff | 0 | 0 | product diff; no test diff |

HOLD 4 is resolved. Remaining targeted files and exact-head verification continue.

## HOLD 5 — run:green-ex-ui-character-life-session

The runner wrote HOLD.txt at 2026-12-12T15:41:51.840Z; child exit 1 / runner
exit 1. Stopped immediately without retry, source/test edit or further runner
phase. Only literal source/log reads and this evidence update followed.
The previous clone HOLD is resolved; this is a different failure kind.

| Exact test name | First failure | Result |
|---|---|---|
| fix2 F1: pending migration keeps saved B when legacy A is readable | character-life-session.test.ts:308:57, expect(before).toHaveLength(7); received 8 | FAIL |
| fix2 F1: pending migration keeps saved B when legacy A is still blocked | same shared assertion at :308:57; received 8 | FAIL |

File total: **61 passed / 2 failed**. Vitest duration 3.65 s; test execution
1.43 s. Runner command interval was 2026-12-12T15:41:41.779Z through
2026-12-12T15:41:51.836Z. Full output is retained in
runner/green-ex-ui-character-life-session.txt.

Read-only source evidence:

- character-life-session.test.ts:301–308 first saves current session B after a
  blocked legacy read, then reads the saved records and pins their count at 7.
  The two availability cases share this exact assertion. The subsequent
  migration, full-state preservation and zero-write checks were not reached.
- session-records.ts:78 constructs each row with schemaVersion 1. At :100,
  sessionToRecords now emits the approved current-ruleset row
  `record('world','bonds',session.bonds)`, in addition to the old rows. This
  accounts for one additional saved record without a new migration write.

The narrow proposed inventory correction is **7→8** at the shared count pin,
while preserving every migration, full-state and zero-write assertion. An exact
assertion for the world:bonds row could additionally identify the added record.
Neither proposal has been applied. Correction 5 authorizes missing D1 fields,
projections and key lists; it does not authorize changing this record-count pin.
Owner/Claude review and a HOLD release are required before changing the test.

## Correction 6 verification results before HOLD 5

The five successful edit/diff/rerun phases are listed in the preceding section.
The remaining seven targeted files ran as follows:

| Phase | Passed | Failed | Child exit | Runner exit |
|---|---:|---:|---:|---:|
| green-ex-simulation-mansion-needs-week | 16 | 0 | 0 | 0 |
| green-ex-simulation-npc-acquisition | 9 | 0 | 0 | 0 |
| green-ex-simulation-npc-life-week | 43 | 0 | 0 | 0 |
| green-ex-ui-npc-interaction-forecast | 1 | 0 | 0 | 0 |
| green-ex-ui-v14-load | 15 | 0 | 0 | 0 |
| green-ex-ui-world-session | 18 | 0 | 0 | 0 |
| green-ex-ui-character-life-session | 61 | 2 | 1 | 1 |

This release ran **217 passed / 2 failed**, including the three required
Correction 6 reruns (15 + 36 + 3 passed). There were **12 runner phases:
11 exit 0 and one exit 1**. end-week-checks.test.ts remains unchanged and its
clone-count pin of 15 passes. Both detached arrays pass the Character Life and
bond-import reruns. No own tool error, patch failure or retry occurred.

Every one of the five new unit files and 41 edited existing unit files has now
been reached. Across their latest runs, the new files are **40/40 passing**;
the existing files are **1,153 passed / 2 failed**. Combined targeted matrix:
**1,193 passed / 2 failed across 46 files**. This is not an npm test or
exact-head gate result. The four edited e2e specs, GREEN typecheck, whole unit
suite, D1.2 commit, quiet, gates, architecture and smoke have not run.

HEAD remains **428159d84a799cae35279477a6c95c8773ecf552**, tree
**bd1751661cc0ae8a87348af570ae9f96cedb9815** (D1.1). D1.2 and all approved
Correction 3–6 edits remain uncommitted. Nothing was pushed, no remote head was
claimed, and no PR was opened. The five accepted Correction 4/5 test edits are
listed with their exact diffs above; no additional same-class edit was made.

This packet is **HOLD for owner/Claude review of the two saved-record count
failures**. runner/HOLD.txt is retained and has not been renamed.

## Correction 7 release and HOLD 6 — edit command failed before execution

Owner (Tân), verbatim: "Sửa 7→8 + cùng loại (Recommended)". The complete
binding-plan-d820329.md was read, including Correction 7. Its SHA-256 matched
12ad3fecb353acbd766bcb465f3b8d4c773ff10fe627914d66f8ca6efd90d0e1.
The shared runner and 93-path config hashes also matched their binding hashes.
Claude preserved HOLD 5 as runner/HOLD-5-records-released.txt.

Before attempting the edit, all four remaining e2e specs were read:
mansion-rooms.spec.ts, society.spec.ts, tile-save.spec.ts and world-session.spec.ts.
No additional fixed current stored-record count/list required a Correction 7
edit. Historical v14/v15/v16 inputs and their deliberate row omissions remain
unchanged. All 46 targeted unit files had already been reached before this
release; no unrun targeted unit file remained to inspect.

The one attempted runner phase was:

| Phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| run:green-c7-record-pin | 1 | 1 | PowerShell ParserError before any statement executed; HOLD |

UTC command interval: 2026-12-12T23:16:55.162Z–2026-12-12T23:16:55.577Z.
The runner wrote HOLD.txt at 2026-12-12T23:16:55.581Z (2026-12-13 locally).
The outer PowerShell invocation stripped the inner script's double quotes when
passing it through node to the child PowerShell. The child therefore received
an invalid Replace call containing unquoted source text. First diagnostic:
`Missing expression after ','.` The following diagnostic was
`Unexpected token 'expect' in expression or statement.`

This is a Builder command-quoting error, not a product or assertion failure.
PowerShell rejected the complete command during parsing, before its file-write
statement could execute. A subsequent literal source read confirms line 308
still contains `expect(before).toHaveLength(7);`. No source/test file was changed
in this release. Only this external evidence report was updated after the HOLD.
The full command, parse diagnostics, exits and timestamps are preserved in
runner/green-c7-record-pin.txt. No retry or further runner phase was attempted;
the active runner/HOLD.txt remains in place.

Correction 7 edit inventory:

| File:line | Approved before → after | Applied? |
|---|---|---|
| packages/ui/src/__tests__/character-life-session.test.ts:308 | toHaveLength(7) → toHaveLength(8), reflecting world:bonds | No; parse failure before execution |
| Four remaining e2e specs | No additional record-count/list changes found | No edit needed |

Correction 4–6 edits remain exactly as listed in their preceding sections:
three oracle-order edits, two legacy bonds field/key edits, and the shared
NPC/bonds product clone. No value, assertion kind, test name or timeout was
changed in this release, and the clone-count test remains pinned at 15.

No new tests ran in this release. The latest targeted matrix remains
**1,193 passed / 2 failed across 46 files** (five new files: 40/40 passed).
These are retained results from the preceding runs, not a new full-suite result.
The four e2e runs, GREEN build/typecheck/npm test, D1.2 commit, quiet, gates,
architecture, smoke and push remain pending.

HEAD remains 428159d84a799cae35279477a6c95c8773ecf552, tree
bd1751661cc0ae8a87348af570ae9f96cedb9815. No new commit, push or PR was made.
D1.2 remains uncommitted. This packet is **HOLD on the runner command failure**;
no owner-approved pin change has been applied yet.

## HOLD 6 release — Correction 7 applied by a different method

Owner (Tân), verbatim: "Thử lại bằng cách khác (Recommended)". Claude preserved
the failed command record as runner/HOLD-6-c7-edit-released.txt. Runner/config
hashes matched before the new phase. Instead of passing a quoted -Command
string, the Builder used the same native PowerShell -EncodedCommand method
that succeeded in run:green-c5-clc-fields. No script file, runner or config was
created or edited. The complete encoded command is retained in its runner log.

Only the approved shared record-count pin changed in this release:

```diff
- const before=await d.store.read('main');expect(before).toHaveLength(7);const replace=vi.spyOn(d.store,'replaceSlot');
+ const before=await d.store.read('main');expect(before).toHaveLength(8);const replace=vi.spyOn(d.store,'replaceSlot');
```

Location: packages/ui/src/__tests__/character-life-session.test.ts:308.
CR bytes 346→346; BOM false. After SHA-256:
a79269b93cfccbfffb8cd959a1080928e037087600ed32fc083acb32b5e58362.
The four remaining e2e specs were already reviewed for Correction 7; none
requires an additional stored-record count/list edit. No other line, assertion,
value, name or timeout was changed.

| Phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| run:green-c7-record-pin-2 | 0 | 0 | one approved pin changed; CR/BOM preserved |
| run:green-ex-ui-character-life-session-2 | 0 | 0 | 63/63 passed |

The latest 46-file targeted unit matrix is now **1,195 passed / 0 failed**.
This is not the whole unit suite or exact-head gate result. Build/browser
checks, typecheck, npm test, commit and D1.3 phases follow in the required order.

## HOLD 7 — run:green-e2e-mansion-rooms

The runner wrote HOLD.txt at 2026-12-12T23:25:21.376Z (2026-12-13 locally),
child exit 1 / runner exit 1. The command was
`npx playwright test tests/e2e/mansion-rooms.spec.ts --reporter=line`.
The runner command interval was 23:21:47.092Z–23:25:21.372Z (214.280 s);
Playwright reports **8 passed / 8 failed in 3.5 minutes**, using one worker.
Stopped without retry, source/test edit, timeout change or further runner phase.
Only saved failure snapshots were read for this evidence addendum.

Every failing case and its first failure:

| Test name | Location | Observed first failure |
|---|---|---|
| builds and upgrades rooms and moves residents by keyboard at 1280 | mansion-rooms.spec.ts:42:70 | Bedrooms Level 1 upgrade-cost text not found; toBeVisible |
| builds and upgrades rooms and moves residents by keyboard at 1600 | same :42:70 | same missing Bedrooms upgrade-cost text |
| imports a real v14 file at the title and opens the existing Report from the Throne Room | exportLife at character-life-navigation.helpers.ts:161, called from spec :74:11 | no download event; existing 60,000 ms test budget exhausted |
| keeps both checkpoint copies when a v14 upgrade fails or a v16 file is damaged | spec :91:85 | Planning checkpoint status not found after Save locally |
| warns when continuing v14 without IndexedDB and reports volatile saves as session-only | spec :115:85 | session-only status not found after Save locally |
| continues a v14 IndexedDB slot with NPCs, workshop rows and an existing migration marker | helper :161, called from spec :169:18 | no download event; existing 60,000 ms test budget exhausted |
| successfully imports a v14 checkpoint in game without writing the local slot | spec :185:85 | Planning checkpoint status not found after Save locally |
| R2-02 keeps Export available before leaving a volatile game and warns on Quit | spec :245:88 | Bedrooms Level 1 heading not found after Build room |

Read-only snapshot evidence, all paths checked with Test-Path before reading:

- `test-results/mansion-rooms-builds-and-u-26133-sidents-by-keyboard-at-1280-chromium/error-context.md`
  shows only Master Suite and Throne Room, with the Mansion alert exactly
  **"World session is invalid; nothing was changed."** after Build room.
- `test-results/mansion-rooms-imports-a-re-7fd6a-Report-from-the-Throne-Room-chromium/error-context.md`
  shows Session open and Export checkpoint focused, with the shell alert exactly
  **"Checkpoint must contain a valid complete Character Life session in Planning."**
- `test-results/mansion-rooms-keeps-both-c-99498-ls-or-a-v16-file-is-damaged-chromium/error-context.md`
  shows the same complete-session validation alert after Save locally.

The runner log retains every failure and trace.zip path:
runner/green-e2e-mansion-rooms.txt. These are runtime validation failures and
their resulting missing UI/download behavior, not stored-record count/list
differences. The snapshots do not establish which caller/field is responsible.
No root-cause claim, new probe, product fix or oracle change has been made.
Correction 7 does not authorize continuing on this different failure kind.

## Results of the HOLD 6 release

| Phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| run:green-c7-record-pin-2 | 0 | 0 | one approved 7→8 pin; CR 346→346, no BOM |
| run:green-ex-ui-character-life-session-2 | 0 | 0 | 63/63 passed |
| run:green-build | 0 | 0 | core/simulation TypeScript and UI Vite build passed |
| run:green-e2e-mansion-rooms | 1 | 1 | 8 passed / 8 failed; HOLD |

This release has three successful runner phases and one failing phase. The
Correction 7 pin is now resolved. The latest targeted unit matrix remains
**1,195/1,195 passed across 46 files**, including the five new files (40/40).
The new browser result is separately **8 passed / 8 failed**; it is not a full
smoke result. society.spec.ts, tile-save.spec.ts, world-session.spec.ts, GREEN
typecheck, npm test, D1.2 commit, quiet, gates, architecture, smoke and push have
not run. No new source/test edit followed the browser failure. No own tool
error or second edit attempt occurred in this released turn.

HEAD remains **428159d84a799cae35279477a6c95c8773ecf552**, tree
**bd1751661cc0ae8a87348af570ae9f96cedb9815**. D1.2 and approved Corrections
3–7 remain uncommitted. Nothing was pushed and no PR was opened. The active
runner/HOLD.txt remains in place. This packet is **HOLD for owner/Claude review
of the browser invalid-world/session failures**.

## Correction 8 release — carry bonds through TileManagement

Owner (Tân), verbatim: "Thêm file, mang bonds theo (Recommended)". The full
binding-plan-46433fc.md was read; SHA-256 matched
1ebf45afcb74bbc9ff3bd4e7d23470bee3b9779ab6d45c7e441aef24f8d190c1.
The shared runner hash remains e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9.
Claude's config now permits 94 paths, adding only packages/ui/src/TileManagement.svelte;
its SHA-256 matched 85c5cb2a1651f35b9ac5be5c53d5e69410e3f9cd7866d75706c93315f2572525.
The prior HOLD is preserved as runner/HOLD-7-tilemanagement-released.txt.

The change uses the working native PowerShell EncodedCommand method. It adds
`let bonds = initialLife.bonds;` beside npcs, carries bonds immediately after
npcs in every complete session object, and publishes it with the prepared NPCs
on load. No other production file or test changed in this release.

| TileManagement location (before → after line) | Exact change |
|---|---|
| declaration :57 → :58 | add let bonds = initialLife.bonds; |
| initial destructuring :60 → :61 | outside,npcs,player,profiles → outside,npcs,bonds,player,profiles |
| command :87 → :88 | dispatcher session gains bonds after npcs |
| result publication :119 → :120 | destructuring result.next gains bonds after npcs |
| autosave :151 → :152 | saved session gains bonds after npcs |
| export :196 → :197 | serialized session gains bonds after npcs |
| load preparation :208 → :209 | live session gains bonds after npcs |
| load publication :216 → :217 | if (npcs) npcs = (prepared.next as NpcWorldSessionState).npcs; → if (npcs) ({ npcs, bonds } = prepared.next as NpcWorldSessionState); |
| Save locally :250 → :251 | saved session gains bonds after npcs |
| Main menu save :271 → :272 | saved session gains bonds after npcs |
| Information forecast :290 → :291 | planningOrderCity session gains bonds after npcs |
| shell props :291 → :292 | both storageSession and healthLine session gain bonds after npcs |
| City props :326 → :327 | complete child session gains bonds after npcs |
| Characters props/callback :333–334 → :334–335 | complete session and onapply destructuring both gain bonds after npcs |

All complete session objects keep the canonical city,outside,npcs,bonds,player,profiles
order. Exact full Git diff is retained in runner/green-c8-tile-diff.txt.
CR bytes 386→387 (one new declaration line); CRLF and no-BOM state preserved.
After SHA-256: 3dda8c7798aa74639b88764e7cb72249d859ac1b243adf2ec96cecda07cc8272.

Step 2 is complete. Inventory from git ls-files and direct reads cover every
non-test .svelte/.ts UI file: 37 Svelte + 27 TypeScript = 64 files including
TileManagement; all other 63 were read, with no additional defect of the stated
class found. The complete file checklist, graph freshness limitation, loader
paths and legitimate view/plain-World projections are in CORRECTION8-UI-AUDIT.md.
The memory graph was used only to locate candidates; current source reads are
the evidence for the bounded exhaustive audit.

| Phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| run:green-c8-tile-bonds | 0 | 0 | approved bonds plumbing only |
| run:green-c8-ui-inventory | 0 | 0 | full tracked UI source inventory |
| run:green-c8-tile-diff | 0 | 0 | exact source diff retained |

## Correction 8 browser verification

| Phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| run:green-build-2 | 0 | 0 | production build passed; 329 modules |
| run:green-e2e-mansion-rooms-2 | 0 | 0 | 16/16 passed, 54.8 s |
| run:green-e2e-society | 0 | 0 | 19/19 passed, 53.0 s |
| run:green-e2e-tile-save | 0 | 0 | 6/6 passed, 59.8 s |
| run:green-e2e-world-session | 0 | 0 | 10/10 passed, 1.6 min |

The four edited browser specs now pass **51/51**, unchanged after the
TileManagement-only fix. Mansion actions, historical loads, checkpoint saves
and exports all pass. This resolves the eight observed HOLD 7 browser failures.
No additional same-class UI defect or test-oracle edit was needed.
GREEN typecheck and the whole unit suite are the next required phases; no
exact-head gate, architecture or full-smoke result is claimed yet.

## HOLD 8 — UI test fixture omitted from the approved inventory

The runner wrote HOLD.txt at 2026-12-12T23:47:06.288Z (2026-12-13 locally),
child exit 1 / runner exit 1, at run:green-typecheck (`npm run typecheck`).
The child ran 23:46:17.593Z–23:47:06.284Z (48.691 s). Core, simulation,
persistence and content typechecks completed successfully. UI svelte-check
reported **2 errors and 0 warnings in one file**:

| File:line:column | Exact diagnostic |
|---|---|
| packages/ui/src/__tests__/world-npc-session.test.ts:28:77 | Argument of type '{ city: TileTrialState; outside: OutsideWorldState; npcs: WorldNpc[]; }' is not assignable to parameter of type 'NpcWorldSessionState'. Property 'bonds' is missing. |
| same file :42:45 | same missing-bonds argument type |

Stopped immediately without retry, further runner phase or source/test edit.
Only literal reads of the failed test and current config followed to prepare
this report. The config has exactly 94 paths and does **not** include this test.
The file was not one of the 45 existing-test edits accepted in Step 0, and was
not part of the explicitly non-test UI audit in Correction 8.

The source confirms the common cause at fixture helper lines 10 and 14:

```ts
const { city, outside, npcs } = withNpcs(made.value, [ /* existing three NPC inputs */ ]);
return { city, outside, npcs };
```

Both live arguments therefore omit the required bonds field. The narrow
proposed correction for owner/Claude review is to add this one test path to
the allowlist, then carry the helper's own bonds value through those two lines:

```diff
-  const { city, outside, npcs } = withNpcs(made.value, [
+  const { city, outside, npcs, bonds } = withNpcs(made.value, [
-  return { city, outside, npcs };
+  return { city, outside, npcs, bonds };
```

This proposal has **not** been applied. No assertion, value, name or timeout
needs changing. The intentionally plain World input in the negative case stays
city/outside only. Correction 5 describes the missing-field class, but the file
is outside the current allowlist and the active brief requires HOLD on a failed
phase. No permission was inferred to expand scope or bypass the runner.

Raw typecheck evidence: runner/green-typecheck.txt. The active runner/HOLD.txt
is retained. No additional probe or test was run after the failure.

## Complete phase results for the Correction 8 release

| Phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| run:green-c8-tile-bonds | 0 | 0 | TileManagement carries bonds only |
| run:green-c8-ui-inventory | 0 | 0 | tracked source inventory |
| run:green-c8-tile-diff | 0 | 0 | exact approved diff |
| run:green-build-2 | 0 | 0 | production build passed |
| run:green-e2e-mansion-rooms-2 | 0 | 0 | 16/16 passed |
| run:green-e2e-society | 0 | 0 | 19/19 passed |
| run:green-e2e-tile-save | 0 | 0 | 6/6 passed |
| run:green-e2e-world-session | 0 | 0 | 10/10 passed |
| run:green-typecheck | 1 | 1 | UI test fixture missing bonds; HOLD |

Nine phases: eight successful, one failed. No own tool error or patch retry
occurred in this release. The entire 64-file non-test audit is complete with
no additional hit; its full checklist is CORRECTION8-UI-AUDIT.md.
The 46-file targeted unit matrix remains **1,195/1,195 passed**, from preceding
runs; this release adds **51/51 passing browser tests**. npm test, D1.2 commit,
quiet, gates, architecture, full smoke and push have not run.

HEAD remains 428159d84a799cae35279477a6c95c8773ecf552, tree
bd1751661cc0ae8a87348af570ae9f96cedb9815. D1.2, the approved test corrections
and the TileManagement fix remain uncommitted. Nothing was pushed; no PR was
opened. This packet is **HOLD for scope review of world-npc-session.test.ts**.

## Correction 9 release — the NPC-world fixture carries its own bonds

Owner (Tân), verbatim: "Thêm file + gom phần còn lại (Recommended)". The full
binding-plan-b802278.md was read; its SHA-256 matched
3bdce1c504e889605bd43ecc813b8a71d4b35c54e98594ebe07490cf6ce16362.
The shared runner hash matched. Claude's config now has 95 paths, adding only
packages/ui/src/__tests__/world-npc-session.test.ts; its SHA-256 matched
222d7e7fdf74b2b23e3f247d51158781580200722d411167bce3754bc422b56d.
The previous HOLD is preserved as runner/HOLD-8-typecheck-released.txt.

Exactly two fixture lines changed, with no assertion, value, name or timeout edit:

```diff
-  const { city, outside, npcs } = withNpcs(made.value, [
+  const { city, outside, npcs, bonds } = withNpcs(made.value, [
-  return { city, outside, npcs };
+  return { city, outside, npcs, bonds };
```

Locations: packages/ui/src/__tests__/world-npc-session.test.ts:10 and :14.
Native PowerShell EncodedCommand method; CR bytes 44→44; no BOM.
After SHA-256: ef87030bf37b16790ba739a1adc5588974d396d2591b390cc9c5608df44cb97e.
run:green-c9-world-npc-fixture returned child 0 / runner 0.
The deliberately plain World negative input is unchanged. No other file changed
in this release. The required whole-unit run will collect all remaining failures
before any proposed scope correction, without editing out-of-scope tests.

## HOLD 9 — complete whole-unit failure inventory

run:green-typecheck-2 passed: core, simulation, persistence, content and UI;
svelte-check reported **0 errors and 0 warnings**. The required single whole-unit
run then completed all **193 files / 3,929 tests**:

- Test files: **192 passed / 1 failed**.
- Tests: **3,928 passed / 1 failed**.
- Vitest duration: **132.35 s**; failing file 10,338 ms.
- Runner command interval: 2026-12-12T23:52:41.359Z–23:54:55.639Z (134.280 s).
- Child exit **1**, runner exit **1**; HOLD.txt written at
  2026-12-12T23:54:55.643Z (2026-12-13 locally).

This table is the **complete failure list from that run**, collected for one
owner decision. There is exactly one failing file and one failing assertion.

| File:line:column | Exact test name | Failure | Proposed edit, not applied |
|---|---|---|---|
| packages/simulation/src/__tests__/npc-interaction-week.test.ts:83:48 | renewing a servant resets exactly the forced term counter (W015) | Full interaction toStrictEqual oracle has five old keys; actual value adds lastRefusedWeek:null. All five existing values match. | Add this test path to scope; append lastRefusedWeek:null to the exact expected interaction object at line 83. |

Exact observed value diff:

```diff
 {
   "consentLocked": false,
   "forcedThisTerm": 0,
   "lastActionWeek": {},
+  "lastRefusedWeek": null,
   "orderedRest": false,
   "weeksNeglected": 0,
 }
```

Literal source inspection after HOLD confirms line 83's full expected object:
`{lastActionWeek:{},weeksNeglected:0,forcedThisTerm:0,consentLocked:false,orderedRest:false}`.
It is the new-recruit control after BUY_NPC/import in W015. The earlier renewal
whole-session comparison in the same block passed. The proposed expected object
is the same five values plus the required appended `lastRefusedWeek:null`, with
toStrictEqual, the test name and timeout all unchanged. This is a missing-D1-field
oracle; the omitted field is interaction.lastRefusedWeek rather than the bonds/
Player road examples in Correction 5. The run showed no record-count/list failure
of the Correction 7 class and no other failure kind.

The current config was read after the failure: **95 paths**, and this test path
is absent. The Builder has **not** edited the file or any other failed oracle.
Stopped with no retry or further runner phase. Only the failed test and config
were read to complete this inventory. Raw complete output and exits are retained
in runner/green-unit.txt; active runner/HOLD.txt remains in place.

## Phase results for the Correction 9 release

| Phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| run:green-c9-world-npc-fixture | 0 | 0 | exactly two approved fixture lines; CR 44→44, no BOM |
| run:green-typecheck-2 | 0 | 0 | all packages passed; UI 0 errors / 0 warnings |
| run:green-unit | 1 | 1 | 3,928 passed / 1 failed across 193 files; HOLD |

Correction 9's approved test fix is complete. Previous browser verification
remains 51/51 and the complete 64-file non-test UI audit remains clean. No own
tool error, patch failure or retry occurred in this release. D1.2 commit, quiet,
gates, architecture, full smoke and push have not run.

HEAD remains **428159d84a799cae35279477a6c95c8773ecf552**, tree
**bd1751661cc0ae8a87348af570ae9f96cedb9815**. D1.2 and approved Corrections
3–9 remain uncommitted. Nothing was pushed and no PR was opened. This packet is
**HOLD for one scope/oracle decision on the single remaining failed test**.

## Correction 10 release — complete the W015 interaction oracle

Owner (Tân), verbatim: "Thêm file, thêm trường (Recommended)". The full current
binding-plan-e1d2691.md was read; SHA-256 matched
1d7f15daadd379490d5329c8fafc473a0c4131828682ff3f0edf19e66dc5d084.
The shared runner hash matched. Claude's config now has 96 paths, adding only
packages/simulation/src/__tests__/npc-interaction-week.test.ts; its SHA-256 matched
36fe445c2527446bc5ae57e2edbe8b7cda4e9c58c2db8babd1f0ebc9aae11df7.
The prior HOLD is preserved as runner/HOLD-9-unit-released.txt.

Exactly one assertion value gained the required final field at line 83 (W015):

```diff
-  expect(npc(imported(recruited)).interaction).toStrictEqual({lastActionWeek:{},weeksNeglected:0,forcedThisTerm:0,consentLocked:false,orderedRest:false});
+  expect(npc(imported(recruited)).interaction).toStrictEqual({lastActionWeek:{},weeksNeglected:0,forcedThisTerm:0,consentLocked:false,orderedRest:false,lastRefusedWeek:null});
```

lastRefusedWeek is the final product key in createNpcInteraction (rules.ts:9).
All existing key positions, toStrictEqual, other assertions, names and timeouts
remain unchanged. EncodedCommand edit; CR bytes 0→0; no BOM.
After SHA-256: 0a5e4c12e9efc06a33bdd47bfd20c0e11b937c92681ade873e35f2270780957b.

| Phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| run:green-c10-interaction-oracle | 0 | 0 | one approved field addition |
| run:green-ex-simulation-npc-interaction-week | 0 | 0 | 33/33 passed |

No other source/test edit was made in this release. The required whole-unit
rerun follows; exact-head gate and smoke totals remain pending.

## D1.2 committed; successful final GREEN checks

The whole-unit rerun passed **3,929/3,929 tests in 193/193 files**, Vitest
duration 149.16 s. The runner command completed at 2026-12-13T00:26:17.571Z.
The frozen generator fixture was checked again immediately before commit:
SHA-256 259bacf455ae0ea82bff710f40edcf9381826d380e59c7680e78e84e60672ebe.
The new path-diff tool was run **without --generate** to verify existing output;
it did not regenerate the golden or v17 fixtures. Every output matched, the
historical society-v1..v16/tools diff remained empty, and the proof text stayed
byte-identical (SHA-256 49559e5600f3eb97c7bb6255a6921a2c33d21a0f0c9bb61797c4eadde578a433).

Every existing test expectation diff, plus the five new test files, is retained
in runner/green-expectation-diffs.txt (`git diff c0061fe -- *.test.ts *.spec.ts`).
This is the complete, untruncated raw runner artifact; the tool chat preview
was truncated. The approved correction-by-correction diffs are also above.

D1.2 commit: **f8fce3859e0a3ea9179dae688487bbb41463efca**.
Tree: **15471a5863543fadd6efcd794ec82ea910e62414**.
Message: feat(core): npc bonds state and ruleset 17.
The commit runner checked all **57 changed paths** against the 96-path allowlist,
committed **463 insertions / 117 deletions**, proved the worktree clean and wrote
tested-head.json with this head/tree/base/branch. Its log lists every committed
path and the exact commands. All 15 owner quotes, including Corrections 3–10
and "Thử lại bằng cách khác (Recommended)", are in commit-d1-2.txt and the commit.

No commit was amended, reset or rebased. The earlier D1.1 commit remains
428159d84a799cae35279477a6c95c8773ecf552 (52 paths; data plus accepted RED files).
The requested final per-file numstat extraction remains pending because the
subsequent gate HOLD prevents further runner phases; no complete per-file stat
table is claimed. The two commit logs retain their path lists and total stats.

## HOLD 10 — exact-head gate 1, blank line at EOF

Distinct phase labels d1-quiet, d1-gates, d1-smoke and d1-push were selected
because the runner's log filename is keyed only by label; using d1 for all
four kinds would collide with its never-reuse rule. All four log paths were
checked absent before starting. Push would reference d1-gates and d1-smoke.

quiet:d1-quiet passed on round 1: CPU samples 5,0,11,6,15; mean **7.4%**, maximum
**15%**, no listeners on 4173/4174. The exact-head gates phase then confirmed
the tested head/tree and clean worktree, but gate 1 failed:

```text
Command: git diff --check origin/main...HEAD
packages/core/src/bonds/__tests__/npc-bonds-data.test.ts:193: new blank line at EOF.
Exit code: 2
```

Runner exit **1**; HOLD.txt written at **2026-12-13T00:28:25.644Z**.
The file was added with the accepted RED tests in D1.1 and was not changed in
D1.2. Literal source inspection after HOLD shows D015 closes on line 192 and
line 193 is blank. No assertion failed in this phase. The earlier precommit
`git diff --check` covered only the working diff, not this already-committed
D1.1 addition; the required exact-head range check caught it.

The narrow proposal for owner/Claude review is to remove only that final blank
line, retaining one normal EOF newline and every test/assertion byte otherwise,
in a new commit followed by fresh exact-head verification. This proposal is
**not applied**. No retry, cleanup, source/test edit or additional runner phase
followed. Only the affected source and tested-head.json were read to report.

Gate 1 is the only gate attempted. Lint, exact-head typecheck, architecture
check/test, exact-head npm test and build were not reached. Full smoke and push
have not run. Nothing was pushed and no PR was opened. Active runner/HOLD.txt
is retained; the worktree was proven clean by the gates phase at f8fce385.

## Phase results for the Correction 10 release

| Phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| run:green-c10-interaction-oracle | 0 | 0 | one approved final-key addition |
| run:green-ex-simulation-npc-interaction-week | 0 | 0 | 33/33 passed |
| run:green-unit-2 | 0 | 0 | 3,929/3,929; 193 files |
| run:green-final-baseline | 0 | 0 | frozen generator hash and golden/proof hashes |
| run:green-final-path-proof | 0 | 0 | verification only; all approved paths/historical bytes match |
| run:green-expectation-diffs | 0 | 0 | full test expectation diff saved |
| run:green-precommit-diff-check | 0 | 0 | working diff has no whitespace errors |
| commit:d1-2 | git add 0; git commit 0 | 0 | 57 paths; new head; clean |
| quiet:d1-quiet | 0 | 0 | quiet round 1 |
| gates:d1-gates | 2 (gate 1) | 1 | EOF blank line; HOLD |
| smoke:d1-smoke | — | — | not run |
| push:d1-push | — | — | not run |

Ten attempted phases: nine successful, one failed. No own tool error, patch
failure or retry occurred in this released turn. The current result is
**HOLD on the exact-head whitespace gate**, not completed D1.3 acceptance.

## Final index of every Correction 4–13 edit

All paths here are repository-relative; full exact diffs and CR/BOM evidence
appear in the corresponding correction sections above. No further edit is
proposed or applied by this index.

| Correction | File:line | Before → after |
|---|---|---|
| 4 | packages/persistence/src/__tests__/upgrade-v15.test.ts:36–37 | expected Player road before actions → identical road after actions |
| 4 | packages/simulation/src/__tests__/npc-interaction-imports.test.ts:41–42 | same expected Player road/actions reorder |
| 4 | packages/persistence/src/__tests__/upgrade-v16.test.ts:59,66 | expected bonds appended last → canonical return city,outside,npcs,bonds,player,profiles |
| 5 | packages/simulation/src/__tests__/character-life-command.test.ts:28 | legacy world projection gains bonds:s.bonds |
| 5 | same :125 | exact sorted session-key list gains bonds |
| 6 | packages/simulation/src/world-npc-apply.ts:18 | structuredClone(session.npcs) → destructured structuredClone({npcs:session.npcs,bonds:session.bonds}) |
| 6 | same :20 | bonds:structuredClone(session.bonds) → bonds from the shared clone; test pin 15 unchanged |
| 7 | packages/ui/src/__tests__/character-life-session.test.ts:308 | toHaveLength(7) → toHaveLength(8) |
| 8 | packages/ui/src/TileManagement.svelte:58,61,88,120,152,197,209,217,251,272,291–292,327,334–335 (after edit) | initialLife bonds declaration added; every complete session object/destructuring gains bonds after npcs; load publication returns npcs and bonds together. The preceding Correction 8 table maps each old line to each new line; green-c8-tile-diff.txt contains every exact hunk. |
| 9 | packages/ui/src/__tests__/world-npc-session.test.ts:10 | withNpcs destructuring city,outside,npcs → city,outside,npcs,bonds |
| 9 | same :14 | return city,outside,npcs → city,outside,npcs,bonds |
| 10 | packages/simulation/src/__tests__/npc-interaction-week.test.ts:83 | exact W015 interaction object gains final lastRefusedWeek:null; toStrictEqual unchanged |
| 11 | packages/core/src/bonds/__tests__/npc-bonds-data.test.ts:193 | remove the extra terminal blank line only; exactly one final LF remains |
| 12 | tests/e2e/storage.spec.ts:113 | expect(before).toHaveLength(7) → expect(before).toHaveLength(8); every other byte unchanged |
| 13 | no source or test path | same head and clean worktree; quiet and full smoke rerun; accepted d1-gates-3 reused; normal push verified |

Correction 3's separately authorized full-value + exact-JSON UI loader
comparisons remain as recorded above. The complete existing expectation diff
artifact includes the original RED edits, deferred fixture/hash changes, and
all subsequently approved corrections. No test was deleted, skipped or re-timed.

## Correction 11 release — remove only the terminal blank line

Owner (Tân), verbatim: "Xóa dòng trống, chạy lại (Recommended)".
Binding-plan-ab78e78.md was read; SHA-256 matched
f64a18b0a7c77146893015edb85a91748a0079ff3bcb40142e14114d58cd4a5e.
Runner and 96-path config hashes matched. Claude preserved the prior HOLD as
runner/HOLD-10-gate1-released.txt.

Exactly one byte was removed from the end of
packages/core/src/bonds/__tests__/npc-bonds-data.test.ts:193: the second terminal
LF. A byte-by-byte prefix comparison confirmed every preceding byte unchanged;
one final LF remains. Size **10,984→10,983 bytes**, CR 0→0, no BOM change.
After SHA-256: 13a620255ed2245a2a79e47bc7f07cf42130322ad7501b3bd08b4dd72089b4db.

```diff
@@ -190,4 +190,3 @@
   expect(() => expect(numeric).toStrictEqual(EXPECTED)).toThrowError();
   expect(validate(EXPECTED)).toStrictEqual(EXPECTED);
 });
-
```

run:green-c11-diff-check (`git diff --check origin/main`) returned child/runner
0 with empty stdout and no whitespace diagnostics, covering committed and
working changes. Git's autocrlf notice appeared only on stderr. The data file
passes 15/15. The exact diff is also retained in runner/green-c11-diff.txt.

commit:d1-3 created **6e1123bf199a6b7a56eff72d4c97569d09de17b5**, tree
**4092a7689e560f317428338c852f012fdabbb920**, message
`style(test): drop trailing blank line in npc bonds data test`.
One file / one deletion; all paths allowed and worktree clean. Its body quotes
Correction 11 verbatim. D1.1 and D1.2 commits remain unchanged.

quiet:d1-quiet-2 passed round 1: samples 0,0,7,2,3; mean **2.4%**, peak **7%**,
no listeners on 4173/4174. gates:d1-gates-2 verified the tested head/tree and
clean worktree; its first range diff check passed with empty stdout/stderr.

Correction 11 final edit index: npc-bonds-data.test.ts:193 trailing blank line
→ removed, one normal final newline retained. Corrections 4–10 are all indexed
in the preceding section with their file:line before→after records.

## Final per-file diff stat against origin/main — Core

Source: runner/green-final-numstat-2.txt, git diff --numstat origin/main...HEAD
at pushed HEAD 92b91f9ed01d91c5f57fbc91aebcbb37259e459f.

| Path | Added lines | Deleted lines |
|---|---:|---:|
| packages/core/src/__tests__/catalog-data.test.ts | 1 | 1 |
| packages/core/src/bonds/__tests__/fixtures/generator-v16.json | 1 | 0 |
| packages/core/src/bonds/__tests__/npc-bonds-data.test.ts | 192 | 0 |
| packages/core/src/bonds/__tests__/npc-bonds-state.test.ts | 192 | 0 |
| packages/core/src/bonds/catalog.ts | 4 | 0 |
| packages/core/src/bonds/invariants.ts | 69 | 0 |
| packages/core/src/bonds/secrets.ts | 9 | 0 |
| packages/core/src/bonds/types.ts | 39 | 0 |
| packages/core/src/character/__tests__/validate.test.ts | 2 | 2 |
| packages/core/src/character/session.ts | 1 | 1 |
| packages/core/src/character/types.ts | 2 | 1 |
| packages/core/src/character/validate.ts | 8 | 6 |
| packages/core/src/data/npc-bonds.json | 58 | 0 |
| packages/core/src/data/tuning.json | 1 | 1 |
| packages/core/src/data/validate.ts | 131 | 2 |
| packages/core/src/index.ts | 5 | 0 |
| packages/core/src/interaction/__tests__/npc-interaction-data.test.ts | 4 | 4 |
| packages/core/src/interaction/invariants.ts | 3 | 2 |
| packages/core/src/interaction/rules.ts | 1 | 1 |
| packages/core/src/interaction/types.ts | 7 | 0 |
| packages/core/src/mansion/__tests__/shape.test.ts | 3 | 3 |
| packages/core/src/trial/__tests__/crime.test.ts | 1 | 1 |
| packages/core/src/trial/__tests__/crisis.test.ts | 1 | 1 |
| packages/core/src/trial/__tests__/items.test.ts | 1 | 1 |
| packages/core/src/trial/__tests__/law.test.ts | 1 | 1 |
| packages/core/src/trial/__tests__/order.test.ts | 1 | 1 |
| packages/core/src/trial/__tests__/outside.test.ts | 1 | 1 |
| packages/core/src/trial/__tests__/society-p7b.test.ts | 1 | 1 |
| packages/core/src/trial/__tests__/society.test.ts | 1 | 1 |
| packages/core/src/trial/society.ts | 1 | 1 |
| packages/core/src/world/__tests__/npc-generator.test.ts | 2 | 2 |
| packages/core/src/world/__tests__/npc-life.test.ts | 1 | 1 |
| packages/core/src/world/__tests__/session.test.ts | 1 | 1 |
| packages/core/src/world/npc-generator.ts | 5 | 1 |
| packages/core/src/world/npc.ts | 14 | 7 |

## Final per-file diff stat against origin/main — Persistence

Source: runner/green-final-numstat-2.txt, git diff --numstat origin/main...HEAD
at pushed HEAD 92b91f9ed01d91c5f57fbc91aebcbb37259e459f.

| Path | Added lines | Deleted lines |
|---|---:|---:|
| packages/persistence/src/__tests__/character-life-save.test.ts | 2 | 2 |
| packages/persistence/src/__tests__/fixtures/society-v17/life-5-weeks.json | 1 | 0 |
| packages/persistence/src/__tests__/fixtures/society-v17/life-crime-death.json | 1 | 0 |
| packages/persistence/src/__tests__/fixtures/society-v17/life-crime-raid.json | 1 | 0 |
| packages/persistence/src/__tests__/fixtures/society-v17/life-crime-robbery.json | 1 | 0 |
| packages/persistence/src/__tests__/fixtures/society-v17/life-crime-wound.json | 1 | 0 |
| packages/persistence/src/__tests__/fixtures/society-v17/life-demand-card.json | 1 | 0 |
| packages/persistence/src/__tests__/fixtures/society-v17/life-laws.json | 1 | 0 |
| packages/persistence/src/__tests__/fixtures/society-v17/life-new-game.json | 1 | 0 |
| packages/persistence/src/__tests__/fixtures/society-v17/life-rebellion-last-week.json | 1 | 0 |
| packages/persistence/src/__tests__/fixtures/society-v17/new-game.json | 1 | 0 |
| packages/persistence/src/__tests__/item-records.test.ts | 2 | 2 |
| packages/persistence/src/__tests__/items-rebuild-order.test.ts | 1 | 1 |
| packages/persistence/src/__tests__/npc-life-records.test.ts | 4 | 4 |
| packages/persistence/src/__tests__/session-records.test.ts | 6 | 6 |
| packages/persistence/src/__tests__/society-new-game-fixture.test.ts | 7 | 7 |
| packages/persistence/src/__tests__/society-v9-fixture.test.ts | 1 | 1 |
| packages/persistence/src/__tests__/upgrade-v14.test.ts | 8 | 8 |
| packages/persistence/src/__tests__/upgrade-v15.test.ts | 17 | 17 |
| packages/persistence/src/__tests__/upgrade-v16.test.ts | 193 | 0 |
| packages/persistence/src/character-life-save.ts | 4 | 3 |
| packages/persistence/src/index.ts | 1 | 0 |
| packages/persistence/src/session-records.ts | 14 | 6 |
| packages/persistence/src/upgrade-v15.ts | 11 | 11 |
| packages/persistence/src/upgrade-v16.ts | 67 | 0 |
| packages/persistence/src/world-session-save.ts | 4 | 3 |

## Final per-file diff stat against origin/main — Simulation

Source: runner/green-final-numstat-2.txt, git diff --numstat origin/main...HEAD
at pushed HEAD 92b91f9ed01d91c5f57fbc91aebcbb37259e459f.

| Path | Added lines | Deleted lines |
|---|---:|---:|
| packages/simulation/src/__tests__/character-life-command.test.ts | 6 | 6 |
| packages/simulation/src/__tests__/craft-week.test.ts | 1 | 1 |
| packages/simulation/src/__tests__/crisis-fixtures.test.ts | 1 | 1 |
| packages/simulation/src/__tests__/end-week-checks.test.ts | 1 | 1 |
| packages/simulation/src/__tests__/fixtures/catalog-golden.json | 3 | 3 |
| packages/simulation/src/__tests__/fixtures/p7d-d1-path-diff.ts | 103 | 0 |
| packages/simulation/src/__tests__/fixtures/p7d-d1-path-diff.txt | 46 | 0 |
| packages/simulation/src/__tests__/household-week.test.ts | 1 | 1 |
| packages/simulation/src/__tests__/law-fixture.test.ts | 1 | 1 |
| packages/simulation/src/__tests__/mansion-needs-week.test.ts | 1 | 1 |
| packages/simulation/src/__tests__/npc-acquisition.test.ts | 1 | 1 |
| packages/simulation/src/__tests__/npc-bonds-imports.test.ts | 93 | 0 |
| packages/simulation/src/__tests__/npc-homes.test.ts | 1 | 1 |
| packages/simulation/src/__tests__/npc-interaction-imports.test.ts | 29 | 16 |
| packages/simulation/src/__tests__/npc-interaction-simple.test.ts | 9 | 9 |
| packages/simulation/src/__tests__/npc-interaction-week.test.ts | 1 | 1 |
| packages/simulation/src/__tests__/npc-life-week.test.ts | 1 | 1 |
| packages/simulation/src/__tests__/smithy-data.test.ts | 1 | 1 |
| packages/simulation/src/character-life-command.ts | 2 | 2 |
| packages/simulation/src/world-npc-apply.ts | 2 | 2 |
| packages/simulation/src/world-npc.ts | 5 | 4 |

## Final per-file diff stat against origin/main — UI

Source: runner/green-final-numstat-2.txt, git diff --numstat origin/main...HEAD
at pushed HEAD 92b91f9ed01d91c5f57fbc91aebcbb37259e459f.

| Path | Added lines | Deleted lines |
|---|---:|---:|
| packages/ui/src/TileManagement.svelte | 15 | 14 |
| packages/ui/src/__tests__/character-life-session.test.ts | 2 | 2 |
| packages/ui/src/__tests__/npc-interaction-forecast.test.ts | 7 | 7 |
| packages/ui/src/__tests__/v14-load.test.ts | 10 | 10 |
| packages/ui/src/__tests__/v16-load.test.ts | 119 | 0 |
| packages/ui/src/__tests__/world-npc-session.test.ts | 2 | 2 |
| packages/ui/src/__tests__/world-session.test.ts | 1 | 1 |
| packages/ui/src/character-life-session.ts | 6 | 5 |
| packages/ui/src/world-npc-session.ts | 3 | 3 |
| packages/ui/src/world-session.ts | 2 | 2 |

## Final per-file diff stat against origin/main — Browser tests

Source: runner/green-final-numstat-2.txt, git diff --numstat origin/main...HEAD
at pushed HEAD 92b91f9ed01d91c5f57fbc91aebcbb37259e459f.

| Path | Added lines | Deleted lines |
|---|---:|---:|
| tests/e2e/mansion-rooms.spec.ts | 9 | 9 |
| tests/e2e/society.spec.ts | 1 | 1 |
| tests/e2e/storage.spec.ts | 1 | 1 |
| tests/e2e/tile-save.spec.ts | 1 | 1 |
| tests/e2e/world-session.spec.ts | 1 | 1 |

## Exact-head D1.3 gates passed after Correction 11

Tested head **6e1123bf199a6b7a56eff72d4c97569d09de17b5**, tree
**4092a7689e560f317428338c852f012fdabbb920**; base c0061fe55cccb49171a696103fa358d15d30fe69;
branch feat/p7d-d1-bonds-state. quiet:d1-quiet-2 passed first. Gates verified
the exact tested head/tree and clean worktree both before and after all commands.

| Gate | Command | Child exit | Result |
|---|---|---:|---|
| 1 | git diff --check origin/main...HEAD | 0 | empty stdout/stderr |
| 2 | npm run lint | 0 | no warnings |
| 3 | npm run typecheck | 0 | all packages; UI 0 errors / 0 warnings |
| 4 | npm run check:architecture | 0 | PASS; no violations, cycles or errors |
| 5 | npm run test:architecture | 0 | 154/154 passed; none skipped |
| 6 | npm test | 0 | 3,929/3,929; 193 files; 121.75 s |
| 7 | npm run build | 0 | core/simulation/UI passed; 329 modules |

gates:d1-gates-2 runner exit **0**. UTC interval
2026-12-13T00:53:41.553Z–00:59:00.136Z (**318.583 s**).
Architecture tests reported 53,116.4869 ms. The build emitted Vite's existing
large-chunk advisory; exit 0, no threshold/config change. Full raw output,
per-command exits and UTC timestamps are in runner/d1-gates-2.txt.

The final per-file diff-stat tables above now complete the earlier pending
extraction: **97 files, 1,606 inserted lines, 228 deleted lines** against
origin/main...HEAD, with every path listed. Full expected-value test diffs are
green-expectation-diffs.txt plus the one-line EOF removal in green-c11-diff.txt;
the one-byte storage diff in Correction 12 completes the final head. The frozen generator, unchanged historical
fixtures/tools, v17 hashes, golden path proof, size bounds and all Correction
4–13 before→after records are retained in this report and their raw artifacts.

### Historical Correction 11 smoke-start record

smoke:d1-smoke-2 started at 2026-12-13T00:59:22.062Z with CI=1, after exact-head
and clean-worktree checks. No smoke result or pushed remote head is claimed
until that phase and push complete. No repository edit has followed commit d1-3.

## HOLD 11 — smoke's remaining seven-record pin

Full `CI=1 npm run test:smoke` completed **506 tests with one worker** at the
tested head 6e1123bf199a6b7a56eff72d4c97569d09de17b5, tree
4092a7689e560f317428338c852f012fdabbb920. Result: **505 passed / 1 failed**,
Playwright duration **49.9 minutes**. Runner command interval:
2026-12-13T00:59:22.247Z–01:49:25.349Z (**3,003.102 s**, including pretest build).
Child exit **1**, runner exit **1**. HOLD.txt was written at
**2026-12-13T01:49:25.357Z**. No retry, further runner phase, source/test edit or
push followed. Only saved source, config, log and snapshot reads were used to
complete this record. The active runner/HOLD.txt remains in place.

This is the complete smoke failure list; there is only one entry:

| File:line:column | Exact test name | First failure | Proposed edit, not applied |
|---|---|---|---|
| tests/e2e/storage.spec.ts:113:134 | fix2 F1: recovered legacy A cannot replace B saved while migration was blocked | expect(before).toHaveLength(7): actual length 8 | Add this file to the allowlist and change only this count 7→8. |

The actual array printed by Playwright contains the seven previous data-row
identities and the approved additional row **world:bonds, schemaVersion 1**:
three NPC character rows, Player character row, city:city, meta:session,
world:outside, plus world:bonds. The source filters system rows before the
assertion, so the difference is not a migration marker. The saved snapshot
shows **"Saved in this browser."** The test fails at its count assertion before
restoring legacy storage or checking the subsequent Continue/preservation path.

Literal source read confirms the unchanged line 113:
`...filter(r=>r.table!=='system');expect(before).toHaveLength(7);`.
The narrowly proposed diff is:

```diff
-  await importLife(page,b);await save(page);const before=(await readStoredRecords(page)).filter(r=>r.table!=='system');expect(before).toHaveLength(7);
+  await importLife(page,b);await save(page);const before=(await readStoredRecords(page)).filter(r=>r.table!=='system');expect(before).toHaveLength(8);
```

This is the Correction 7 record-count class, missed in the original inventory.
The current config was read after failure: it has **96 paths** and does **not**
include tests/e2e/storage.spec.ts. The Builder has **not** applied the proposed
edit. Every later state/slot/legacy-preservation assertion remains unchanged and
was not reached in this failed case. Scope expansion and a HOLD release are
required before any fix or new verification run.

Raw evidence:

- runner/d1-smoke-2.txt — full untruncated 506-test output, exit and UTC times.
- test-results/storage-fix2-F1-recovered--4dbab-while-migration-was-blocked-chromium/error-context.md
  — source/value diff and successful-save UI snapshot; Test-Path checked first.
- The corresponding trace.zip is retained beside that snapshot. No trace
  replay, probe or additional browser run was performed after the HOLD.

All **11 first-download cases passed**, including the 200,000 B gzip budget and
lazy-report failure/focus cases. Smoke also printed a representative 100-NPC
acquisition checkpoint measurement: **320,903 B** portable JSON, **336,629 B**
IndexedDB row JSON, 105 rows, 12 stock offers, two lots and 20 recent history
entries per NPC. That measurement is the smoke acquisition fixture; it is not
the separate 250-bond unit fixture. The 100-NPC/250-bond unit bound and exact
round-trip pass remain recorded above.

## Final phase table for the Correction 11 release

| Phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| run:green-c11-eof | 0 | 0 | remove exactly one terminal LF byte |
| run:green-c11-diff-check | 0 | 0 | full-range whitespace check clear |
| run:green-c11-data | 0 | 0 | 15/15 passed |
| run:green-c11-diff | 0 | 0 | exact one-line deletion recorded |
| commit:d1-3 | add 0; commit 0 | 0 | one deletion; new tested head; clean |
| quiet:d1-quiet-2 | 0 | 0 | mean 2.4%, peak 7%, ports free |
| gates:d1-gates-2 | seven commands 0 | 0 | all gates pass; unit 3,929; architecture 154 |
| run:green-final-numstat | 0 | 0 | 96 paths; +1,605 / −227; per-file tables above |
| smoke:d1-smoke-2 | 1 | 1 | 505 passed / 1 failed; HOLD |
| push:d1-push-2 | — | — | not run |

Nine attempted phases: eight passed, one failed. No own tool error, patch
failure or retry occurred in this released turn. Gate and smoke-start checks
proved the exact tested head/tree and clean worktree. The smoke failure stops
the runner before its final clean-worktree recheck; no Builder repository edit
occurred after d1-3. Nothing was pushed and no PR was opened.

Final tested head: **6e1123bf199a6b7a56eff72d4c97569d09de17b5**.
Tree: **4092a7689e560f317428338c852f012fdabbb920**.
Earlier commits retained: D1.1 428159d84a799cae35279477a6c95c8773ecf552;
D1.2 f8fce3859e0a3ea9179dae688487bbb41463efca. All Correction 4–11 edits and
per-file origin/main diff stats are complete in this report. This turn ends
**HOLD on the single remaining out-of-scope smoke expectation**.

## Correction 12 release — storage recovery counts world:bonds

Owner (Tân), verbatim: "Sửa 7→8, chạy lại (Recommended)".
Binding-plan-22b7d92.md was read; SHA-256 matched
6ee1336bd65b613bcc2fa2d48486f0ca34846cf3aacec4f64747ebc0dc196bdb.
The shared runner hash matched. Claude's config now has 97 paths, adding only
tests/e2e/storage.spec.ts; its SHA-256 matched
e68d7c8e70cce2d7a8a2728a6124035c5feeb572b90bae4c4f5bac67a75da7af.
The previous HOLD is preserved as runner/HOLD-11-smoke-released.txt.

Exactly one byte changed in tests/e2e/storage.spec.ts:113, with a complete
before/after byte comparison proving every other byte unchanged. CR 199→199;
no BOM change. After SHA-256:
f7b1843bf488c1af5dfcb2c0b0794c034fbd4ef23510f4acc112166ee7bfbaa5.

```diff
-  await importLife(page,b);await save(page);const before=(await readStoredRecords(page)).filter(r=>r.table!=='system');expect(before).toHaveLength(7);
+  await importLife(page,b);await save(page);const before=(await readStoredRecords(page)).filter(r=>r.table!=='system');expect(before).toHaveLength(8);
```

No other test, assertion, value, name, timeout, line ending or product byte was
changed. run:green-c12-count returned child 0 / runner 0. The full-range
run:green-c12-diff-check (`git diff --check origin/main`) returned child/runner
0 with empty stdout and stderr. run:green-c12-storage passed 24/24, child 0 /
runner 0; child UTC 01:56:14.520Z–01:57:27.289Z on 2026-12-13 (72.769 s).

commit:d1-4 staged only tests/e2e/storage.spec.ts and committed one insertion /
one deletion, child add 0 / commit 0 / runner 0. The message quotes Correction
12 verbatim. The runner proved a clean worktree and wrote tested-head.json:

- HEAD: 92b91f9ed01d91c5f57fbc91aebcbb37259e459f
- Tree: 8511d496aac89d06a44725b546b3615f405635af
- Base: c0061fe55cccb49171a696103fa358d15d30fe69
- Branch: feat/p7d-d1-bonds-state

quiet:d1-quiet-3 passed in round 1: CPU samples [3,14,0,0,13], mean 6.0%,
peak 14%, no listeners on ports 4173/4174. Child 0 / runner 0. Fresh gates at
the tested head started 2026-12-13T01:59:44.621Z.

## Correction 12 exact-head verification and HOLD 12

All seven gates passed at HEAD 92b91f9ed01d91c5f57fbc91aebcbb37259e459f,
tree 8511d496aac89d06a44725b546b3615f405635af. Gate phase UTC:
2026-12-13T01:59:44.621Z–02:04:23.956Z (279.335 s).

- Gate 1: git diff --check origin/main...HEAD, exit 0, empty output.
- Gate 2: lint, exit 0, no warnings.
- Gate 3: typecheck, exit 0; Svelte 0 errors / 0 warnings.
- Gate 4: architecture boundary scan, exit 0; no violations, cycles or errors.
- Gate 5: architecture tests 154/154, none skipped, 45,119.4364 ms, exit 0.
- Gate 6: unit tests 3,929/3,929 in 193 files, 122.41 s, exit 0.
- Gate 7: production build, exit 0; 329 UI modules. Existing Vite advisory
  about chunks larger than 500 kB remains an advisory; no threshold changed.

The runner verified the tested head and clean worktree before and after gates.
The complete untruncated log is runner/d1-gates-3.txt.

run:green-final-numstat-2 completed with child 0 / runner 0 at 02:04:31.280Z.
It records all 97 paths against origin/main...HEAD: +1,606 / −228. The 96
per-file rows in the earlier tables remain byte-for-byte the same at this
head. The one added path is:

| Path | Added lines | Deleted lines |
|---|---:|---:|
| tests/e2e/storage.spec.ts | 1 | 1 |

Together, those 96 unchanged rows and this row are the complete current
per-file inventory. The raw current 97-row list is
runner/green-final-numstat-2.txt. Every Correction 4–12 edit remains recorded
in the correction index and its detailed section; no expectation was weakened.

smoke:d1-smoke-3 started at 2026-12-13T02:04:37.769Z, with child start
02:04:38.124Z, CI=1, after tested-head and clean-worktree checks. While that
phase ran, updating the external report's earlier table headings and summary
failed an apply_patch context check:

    apply_patch verification failed: Failed to find expected lines in
    C:/Users/Admin/.t3/local-drafts/p7d-prD1/delivery/GREEN-REPORT.md

The missing context was the Browser tests table and following paragraph. A
fresh literal read confirms the failed patch left all five old table headers
unchanged; no repository file was involved. Per the brief's any-failure HOLD
rule, no retry of that patch was made. This is an evidence-edit tool failure,
not a product or test assertion failure.

The Builder stopped only the matched node runner for smoke:d1-smoke-3 and its
descendants. The termination command returned 1 because two descendants had
already exited; it confirmed termination of the root and remaining process
tree. The smoke session then returned exit 1 with no completed child summary.
Its partial raw log is preserved; no smoke pass/fail total is claimed. The
previous completed run remains 505/506 at 6e1123, before the accepted count fix.

runner/HOLD.txt now preserves HOLD 12. No push or PR occurred. HEAD and tree
remain the new committed values above; the last clean-state proof is the
smoke-start check. No repository mutation followed that check.

| Phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| run:green-c12-count | 0 | 0 | exactly one source byte 7→8 |
| run:green-c12-diff-check | 0 | 0 | full-range whitespace check clear |
| run:green-c12-storage | 0 | 0 | 24/24 passed; 72.769 s child duration |
| commit:d1-4 | add 0; commit 0 | 0 | 92b91f9; one path; clean |
| quiet:d1-quiet-3 | 0 | 0 | mean 6.0%, peak 14%; ports free |
| gates:d1-gates-3 | all seven 0 | 0 | unit 3,929; architecture 154 |
| run:green-final-numstat-2 | 0 | 0 | 97 paths; +1,606 / −228 |
| smoke:d1-smoke-3 | no completed summary | 1, terminated | incomplete after tool HOLD |
| push:d1-push-3 | — | — | not run |

No pushed remote head is claimed. Builder: gpt-6.1-sol, xhigh.

## Correction 13 — full smoke passed and branch pushed

Owner (Tân), verbatim: "Chạy lại smoke rồi push (Recommended)".
Binding-plan-7af6f6a.md Correction 13 was read fully. Its SHA-256 matched
b7e68642575e1fb579682d3e0adc5471c5902809830726bd905704b3439b7a41.
The shared runner hash matched
e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9;
the unchanged 97-path config matched
e68d7c8e70cce2d7a8a2728a6124035c5feeb572b90bae4c4f5bac67a75da7af.
Claude's release preserves the prior record as
runner/HOLD-12-report-tool-released.txt.

No source or test file changed in this release. run:c13-head confirmed the
accepted commit; run:c13-status printed no porcelain entries. No branch,
commit, reset, rebase, stash or test retry was introduced. The report and all
other files were left unedited for the entire smoke run. This report update
began only after the normal push succeeded.

quiet:d1-quiet-4 passed on its first round: CPU samples [3,0,3,1,0], mean
1.4%, maximum 3%, no listeners on ports 4173/4174. Phase UTC:
2026-12-13T02:23:53.762Z–02:24:02.354Z (8.592 s).

Full smoke ran with CI=1, 506 tests and one worker. Result: **506 passed,
0 failed**, Playwright duration **47.9 minutes**, without a retry, skip,
assertion change or timeout change. The previously failing storage recovery
case passed (test 354, 1.7 s). All 11 first-download cases passed, including
the 200,000 B budget, report failure/log-once behavior and held-load focus.

Smoke child UTC: 2026-12-13T02:24:09.553Z–03:12:16.968Z (2,887.415 s).
Full runner phase UTC: 02:24:09.283Z–03:12:17.400Z (2,888.117 s).
The runner proved the tested head and a clean worktree both before and after.
The untruncated 506-row output is runner/d1-smoke-4.txt. Existing Vite chunk
size and NO_COLOR/FORCE_COLOR advisories were warnings only; no threshold,
configuration or dependency was changed.

The smoke's representative 100-NPC acquisition checkpoint remains 320,903 B
portable JSON, 336,629 B IndexedDB row JSON, 105 records, 12 offers, 2 lots,
14 departures and 20 recent history entries per NPC. This is the acquisition
smoke fixture, separate from the passing 100-NPC/250-bond unit fixture.

push:d1-push-4 accepted the already-passing d1-gates-3.txt and the new
d1-smoke-4.txt at the same tested head. It performed only:

    git push -u origin feat/p7d-d1-bonds-state
    git ls-remote --heads origin feat/p7d-d1-bonds-state

Both child commands exited 0; runner exit 0. The branch was created normally,
without force, and the runner verified that the remote branch equals the
tested head. Push phase UTC: 2026-12-13T03:12:25.806Z–03:12:32.031Z (6.225 s).

| Phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| run:c13-head | 0 | 0 | accepted HEAD confirmed |
| run:c13-status | 0 | 0 | empty porcelain; clean worktree |
| quiet:d1-quiet-4 | 0 | 0 | first-round pass; mean 1.4%, peak 3% |
| gates:d1-gates-3 (accepted exact-head evidence) | all seven 0 | 0 | unit 3,929/3,929; architecture 154/154 |
| smoke:d1-smoke-4 | 0 | 0 | 506/506; 47.9 min |
| push:d1-push-4 d1-gates-3 d1-smoke-4 | push 0; ls-remote 0 | 0 | remote equals tested HEAD |

Final pushed branch: **origin/feat/p7d-d1-bonds-state**.
Final pushed HEAD: **92b91f9ed01d91c5f57fbc91aebcbb37259e459f**.
Tree: **8511d496aac89d06a44725b546b3615f405635af**.
Base: c0061fe55cccb49171a696103fa358d15d30fe69.
Unit: **3,929/3,929 in 193 files**, 122.41 s at this head.
Architecture: **154/154**, no skips, 45,119.4364 ms at this head.
Smoke: **506/506**, 47.9 min at this head.

The five final per-file tables above now list all **97 paths, +1,606 / −228**
against origin/main...HEAD at the pushed commit; source artifact:
runner/green-final-numstat-2.txt. The final index includes every Correction
4–13, with exact source diffs in their detailed sections. Earlier failures
and the interrupted d1-smoke-3 record are retained as historical evidence;
this successful d1-smoke-4 is the full-smoke result for the pushed head.

No PR was opened. No merge was attempted. Builder: gpt-6.1-sol, xhigh.

<!-- GREEN-END -->
