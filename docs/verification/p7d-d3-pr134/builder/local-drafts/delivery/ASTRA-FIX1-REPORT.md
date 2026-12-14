# P7-D D3 — Astra round 1 fix report

2026-12-14 UTC. Builder: **gpt-6.1-sol / xhigh**.

Both Correction28 P1 fixes are implemented, tested, committed and pushed. No PR was opened or edited. Independent Astra round2 and Claude's tick measurement remain pending.

## Binding and exact head

- Owner (Tân), verbatim: **"Sửa cả 2 P1 (Recommended)"**.
- Binding: `binding-plan-e0b4fcc.md`, Correction28 items1–2, SHA-256 `b46ce4da689f1c1ea5762e44b38c62800184ad8c03827e34cf142f133b0502e4`.
- Reviewed Astra report: `astra-review/astra-round1.md`, SHA-256 `eeecf2f38b4e2cc3d5370a526455abe2eb6b2990ff14bf7e9c57240b3ed90c55`; read in full before editing.
- Parent / RED head: `fa660caa5097cc018e34a2e1ddc6c5afe110ee6e`, tree `d51284a7fe01c97a949799d55d6c3e8a181c4fc2`.
- WP base: `5e9c7760ddf411750584b7699532cba99f72f7ea`.
- Branch: `feat/p7d-d3-arcs-secrets`.
- Fix commit / tested HEAD / pushed remote HEAD: **`79fca36ea2cfe7266427bc8f782d59cbc6be96c9`**.
- Tested tree: **`2bc2d4834c56fd369a5402456f89d902ffe454fd`**.
- Commit: `fix(simulation): D3 answer counter and Light gate read opening state`. Its body quotes Correction28 in full and the owner's decision verbatim, with the usual Codex co-author trailer; message retained as `delivery/fix1-message.txt`.

Runner SHA-256 `e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9` and unchanged 15-path config SHA-256 `0f35015c47ddcb409251fb3e647a9352149cd7bb0d97260c66a40ede783cffa6` both matched before any phase. `fix1-status` confirmed the assigned worktree was clean at the reviewed head. No active runner HOLD existed.

## Finding 1 — secret effects must not change history counters

**Product: packages/simulation/src/npc-secret-command.ts:33.** Before: a target's relationship and history counters could remain the same object within its independent NPC clone. Effects changed Trust before the final counter spread, so the unrelated Trust counter became60.

After: detach the history counter map before the first effect write:

```diff
 const npc = next.npcs[index], relationship = npc.character.relationshipToPlayer;
+npc.life.history.counters = { ...npc.life.history.counters };
 for (const [key, delta] of Object.entries(effects)) {
```

The existing safe `secret.<answer>` increment reads the detached map. Guard order, Money reservation, scalar effects, revision, per-NPC cloning and the command's public signature are unchanged. No extra structuredClone call was added.

**Regression: packages/simulation/src/__tests__/npc-secrets.test.ts:258, S026**, appended only:

`AstraC28: secret effects preserve counters shared with the opening relationship`

The valid live fixture has a revealed spy, Trust50 and one object shared by relationshipToPlayer and history.counters. It runs Accept through the public command boundary live and after the real JSON save codec. It asserts the original whole state and serialized bytes are unchanged, counter Trust50, the complete old counter map plus exactly `secret.accept: 1`, target Trust60, complete result equality and exact serialized-result equality.

## Finding 2 — Light's affection gate reads opening state

**Product: packages/simulation/src/npc-interaction-command.ts:14–21, :148, :214.** Before: harshResentment read affection from the mutated `next` roster. A successful forced Date raised a shared target/bystander record from59 to64 and incorrectly admitted the bystander to the new Light penalty.

After: the helper receives the immutable command input separately, reads its Light tier, and derives the eligible IDs from its opening affection. Both successful-force and Discipline calls pass `state` as this opening input:

```diff
-function harshResentment(session: CharacterLifeSessionState, targetId: string): void {
-  const tier = lordTraitTier(session, 'light');
+function harshResentment(session: CharacterLifeSessionState, opening: CharacterLifeSessionState, targetId: string): void {
+  const tier = lordTraitTier(opening, 'light');
   if (tier === 0) return;
   const rules = NPC_BONDS.lordTraits.light;
+  const eligible = new Set(opening.npcs.filter(npc => npc.character.id !== targetId &&
+    npc.character.relationshipToPlayer.affection >= rules.harshAffectionMin).map(npc => npc.character.id));
   for (const npc of session.npcs) {
-    if (npc.character.id === targetId || npc.character.relationshipToPlayer.affection < rules.harshAffectionMin) continue;
+    if (!eligible.has(npc.character.id)) continue;
```

The recipient's existing character/relationship copy and clamped resentment write are unchanged. The target writes and the legacy R-038 clone sites remain unchanged.

**Regression: packages/simulation/src/__tests__/npc-arcs.test.ts:383, A033**, appended only:

`AstraC28: Light gates bystanders on opening affection before a forced Date`

It uses Light tier1, a slave target, neutral modifiers, opening affection59 and a bystander sharing the target relationship. The existing actionRoll mock forces success. It checks the exact forced Date log, target affection64 and target relationship equality against a no-trait control. Light minus no-trait resentment is exactly0 live and0 after the real codec round trip. Each input remains whole-state and byte-identical. This isolates the new hook's contribution from the existing R-038 target-write behavior.

## RED evidence

Product files were unchanged for `red:fix1-red`. One run selected the two new names using `-t AstraC28`. Both failed at the intended assertions; no fixture, setup, import or type failure occurred. The other57 tests were filtered by this invocation, with no skip added to source.

| Block | Predicted first failure | Observed first failure | Match |
|---|---|---|---|
| S026 | Live counter Trust60 instead of50 | `AssertionError: expected 60 to be 50 // Object.is equality`, npc-secrets.test.ts:264 | Yes |
| A033 | New Light increment2 live versus0 reloaded | `AssertionError: expected [ 2, +0 ] to strictly equal [ +0, +0 ]`, npc-arcs.test.ts:402 | Yes |

RED: child exit1, runner exit0 (expected nonzero accepted). Vitest:2 failed /57 filtered, 2.28 s. Raw evidence: `delivery/runner/fix1-red.txt`. After the product fix, the full two-file run passed **59/59** (26 secret tests and33 arc tests), with no source filtering.

## Scope and byte inventory

`fix1-diff.txt` retains the complete patch; `fix1-final-diffstat.txt` confirms exactly **4 existing paths, +42/-5** against the reviewed parent. Both test files contain append-only additions; every existing assertion remains byte-identical.

| Path, under packages/simulation/src/ | Added | Deleted | Working CR before → after | BOM | EOF |
|---|---:|---:|---:|---|---|
| __tests__/npc-arcs.test.ts | 22 | 0 | 0 → 0 | None | `3b 0a` |
| __tests__/npc-secrets.test.ts | 12 | 0 | 0 → 0 | None | `3b 0a` |
| npc-interaction-command.ts | 7 | 5 | 0 → 0 | None | `7d 0a` |
| npc-secret-command.ts | 1 | 0 | 0 → 0 | None | `7d 0a` |

Literal byte reads verified CR counts, no BOM (each starts `69 6d 70`, import) and one final LF with no blank line at EOF. Git's autocrlf warning did not convert these working files; the post-commit counts remained0.

SHA-256 of the committed working contents:

| File | SHA-256 |
|---|---|
| npc-secret-command.ts | `61A2D6721F76CFEBC3C32F95F76C1D830BB7D6C21F59D636A9C48C3D50796D82` |
| npc-interaction-command.ts | `C9EA5E7FDE457F12B11EC583EFC8B5C3B10F25D87296764B6179EE09E7B85E2D` |
| __tests__/npc-secrets.test.ts | `F7B848D03FDAD5D7D69CAF4836A2D3A11B8127FCBD9FA309139651B49ED614BD` |
| __tests__/npc-arcs.test.ts | `ED9E5B3BA88A658870406A684589ED379B4FA93F71F071E50D3F2219CBD21E54` |

No other source, data, fixture, golden, ruleset, record count, key-order pin, clone-count pin, dependency, UI/e2e file, timeout or threshold changed. P3 departure coverage and roster-sort work were not taken on. The R-038 target writes and clone sites remain unchanged. Both new fixes operate on detached records or read the immutable input; neither writes into the command input.

## Phases and totals

All raw logs are `delivery/runner/<label>.txt`. Each records HEAD, tree, command, UTC time and exit status. No normal phase failed, no runner HOLD was created, and no retry was used. The sole nonzero child was the required expected RED.

| Phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| run:fix1-status | 0 | 0 | Clean worktree at fa660caa |
| red:fix1-red | 1 | 0 | Both intended regressions reproduced |
| run:fix1-green | 0 | 0 | 59/59, 2 files; 5.35 s |
| run:fix1-typecheck | 0 | 0 | All workspaces; Svelte 0 errors /0 warnings |
| run:fix1-unit | 0 | 0 | 4,054/4,054, 197 files; 115.33 s |
| run:fix1-diff | 0 | 0 | Four-file patch inspected before commit |
| commit:fix1 | 0,0 | 0 | Add/commit succeeded; 79fca36e; worktree clean |
| quiet:fix1-quiet | 0 | 0 | Round1; mean CPU2.4%, max8%; no listeners4173/4174 |
| gates:fix1-gates | All seven 0 | 0 | Exact-head gate table below |
| smoke:fix1-smoke | 0 | 0 | CI=1; **506/506**, **53.8 min**, 1 worker |
| push:fix1-push fix1-gates fix1-smoke | 0,0 | 0 | Fast-forward push plus ls-remote matched tested HEAD |
| run:fix1-final-diffstat | 0 | 0 | Four paths, +42/-5 |
| run:fix1-final-status | 0 | 0 | Empty porcelain status after report creation |

| Gate | Command | Child exit | Result at 79fca36e |
|---:|---|---:|---|
| 1 | git diff --check origin/main...HEAD | 0 | No whitespace diagnostic |
| 2 | npm run lint | 0 | Passed |
| 3 | npm run typecheck | 0 | 0 errors /0 warnings |
| 4 | npm run check:architecture | 0 | PASS, no cycles/violations/errors |
| 5 | npm run test:architecture | 0 | **154/154**, 38,449.6746 ms |
| 6 | npm test | 0 | **4,054/4,054 in197 files**, 115.66 s |
| 7 | npm run build | 0 | Core, simulation and UI builds passed |

All times below are UTC on 2026-12-14:

- Quiet: `04:17:41.363Z` → `04:17:54.736Z`, 13.373 s.
- Gates: `04:17:59.682Z` → `04:22:05.795Z`, 246.113 s.
- Smoke: `04:22:11.617Z` → `05:16:13.045Z`, 3,241.428 s phase duration; child exit0 at `05:16:12.696Z`; Playwright reports53.8 min.
- Push: `05:16:25.965Z` → `05:16:33.114Z`, 7.149 s. Git reports `fa660caa..79fca36e`; ls-remote returns `79fca36ea2cfe7266427bc8f782d59cbc6be96c9` for the branch.

The runner confirmed the tested HEAD and clean worktree before/after gates and smoke and before push. No file, including this report, was edited during smoke. The report was created only after the successful push. There was no stash, reset, amend, rebase or force-push, and no PR operation.

Final status at `2026-12-14T05:18:34.136Z` is clean at the pushed head. The report was read back as UTF-8 with "Sửa cả 2 P1 (Recommended)" intact; it has zero CR bytes, no BOM and one final LF.

The required Builder work is complete at the pushed head and tree above. Claude owns the new-head tick measurement specified by Correction28; this report makes no new per-tick timing claim. Astra round2 and independent testing are the next review steps.
