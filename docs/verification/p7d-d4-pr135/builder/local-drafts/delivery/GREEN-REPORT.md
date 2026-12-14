# P7-D D4 — GREEN, exact-head gates, smoke and push

Builder: **gpt-6.1-sol / xhigh**, 2026-12-14. D4.1 implementation and D4.2 released verification/push are complete. No PR was opened or edited; no merge occurred. Hand back to Claude for independent Tester/review.

| Identity | Value |
|---|---|
| Branch | feat/p7d-d4-ui |
| Base | f38a75ec7919ad41f7e4a8f1ee72dfe904dc123c |
| Committed/tested/pushed head | d54da92a8365956b3d503bea112a2023dca45bef |
| Tested tree | 62e9f0bf1e5bbb2257b69e176879898f64d4ab09 |
| Commit | feat(ui): npc intents, bonds, arc and secret on the sheet |
| Remote verification | git ls-remote equals the tested head, 2026-12-14 14:22:15–14:22:17 UTC |
| Final worktree | Clean; assigned qa-g6-closeout-01 retained for Claude's next verification |
| Preview servers | No 4173/4174 entries in final netstat; no preview server left running |

Binding plan `binding-plan-d271bde.md`, SHA-256 `3ba6b34caf36ba2fa9d6de99b8f7e8d700903351c3e9d5ab763a6e59e15cf0c9`; Corrections 29–32 read fully. Step 0 §§1–13 and byte inventory govern the design. Runner SHA-256 `e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9`; unchanged 14-path config SHA-256 `c60a995d894e411f8049bda14d9b9608c3e7c985fde67e852799bf3ab74de3dd`. All three hashes were checked before GREEN commands.

## Owner authority, verbatim

- “Giao Step 0 D4 đi”
- “Dùng git show + git grep, làm tiếp (Recommended)”
- “Duyệt cả 5 theo A (Recommended)”
- “Sửa setup 3 test, làm tiếp (Recommended)”
- “Nô lệ mua thật từ Chợ nô lệ (Recommended)”
- “Đổi npcId null → 'a', làm tiếp (Recommended)”

All six quotes are in the commit body and were checked for intact UTF-8 before committing. RED acceptance and the earlier HOLD/release history remain in `RED-REPORT.md`. Claude independently reproduced 34 failed/2 controls in the view file and 44 failed/26 controls across the two browser files at the base. GREEN changed none of those accepted tests or assertions.

## Results and phase exits

**4,090/4,090 unit tests in 198 files; 154/154 architecture tests; full CI smoke 552/552.** New view 36/36; feature browser 70/70 (46 bonds +24 actions); related browser 112/112; first-download/load contract 11/11. No skipped test, retry, new timeout, threshold change, weakened assertion or failing run in this GREEN release.

Every phase used the shared runner. Full command/stdout/stderr/exit/UTC logs are in `delivery/runner/<label>.txt`. A zero exit in the table is observed, not inferred. Multiple child commands are shown explicitly.

| Phase | Child exit(s) | Runner exit | Result / duration |
|---|---|---:|---|
| run:green-status0 | 0 | 0 | Exactly the three accepted RED paths before product edits |
| run:green-view | 0 | 0 | 36/36; Vitest 6.57s |
| run:green-typecheck | 0 | 0 | 0 errors, 0 warnings |
| run:green-unit | 0 | 0 | 4,090/4,090, 198 files; 132.64s |
| run:green-build | 0 | 0 | Fresh production build |
| run:green-size | 0 | 0 | 11/11; 37.9s; pre-commit 198716 B |
| run:green-e2e | 0 | 0 | 70/70; 5.2m |
| run:green-artifact-list | 0 | 0 | Six generated D4 artifacts located |
| run:green-artifact-copy | 0 | 0 | Two PNG +four JSON preserved before another Playwright run |
| run:green-related-files | 0 | 0 | All seven requested existing specs are tracked |
| run:green-related | 0 | 0 | 112/112; 22.9m |
| run:green-diff-check | 0 | 0 | No whitespace defect |
| run:green-diff | 0 | 0 | Reviewed tracked source/E01 diff |
| run:green-byte-check | 0 | 0 | Source hashes, CR/BOM/EOF and frozen-test hashes |
| commit:d4-1 | 0, 0 | 0 | git add and commit; 13/13 paths allowed; clean afterward |
| quiet:d4-quiet | 0, 0 | 0 | Passed round 2; mean 1.4%, max 3%, no preview listeners |
| gates:d4-gates | 0 ×7 | 0 | Gates 1–7 pass; unit 4090, architecture 154; build and clean exact head |
| run:green-size-head | 0 | 0 | 11/11; 38.1s; exact-head 198711 B |
| smoke:d4-smoke | 0 | 0 | 552/552; 48.3m; exact head and clean before/after |
| push:d4-push d4-gates d4-smoke | 0, 0 | 0 | Normal push; remote head equals tested head |
| run:green-smoke-artifact-copy | 0 | 0 | Exact-head six artifacts preserved after smoke; all match earlier hashes |
| run:green-final-stat | 0 | 0 | 13 files, 768 additions/10 removals vs base |
| run:green-final-status | 0 | 0 | Empty porcelain |
| run:green-final-ports | 0 | 0 | No 4173/4174 entries |
| run:green-final-byte-check | 0 | 0 | All 13 source hashes unchanged; CR0/no BOM/single final LF |

The runner has one log per label. The brief's shared `d4` suffix would collide, so quiet/gates/smoke/push use distinct new labels; the push references the actual passing gate/smoke labels. `green-size-head` is a deliberate measurement after the exact-head build produced different asset hashes; it is not a retry of a failure. Both size runs passed with the unchanged cap and assertions.

Quiet round 1 had samples 4,5,28,2,0 (mean 7.8%, peak 28%, no listeners); the runner waited its configured 300s and passed round 2 with 3,3,1,0,0. This is the runner's configured quiet loop, not a retry after a HOLD. Gate UTC range 13:27:29.369–13:32:08.965; smoke 13:33:26.726–14:21:55.465; push 14:22:10.821–14:22:17.722. All are at the head/tree above. No file, report included, was edited during smoke.

## Scope and per-file diff

| Path | Added | Removed | Final scope |
|---|---:|---:|---|
| packages/ui/src/CharacterLifeCity.svelte | 1 | 0 | Homes unanswered-secret marker only |
| packages/ui/src/CharacterProfile.svelte | 9 | 0 | Player-only Lord road region outside Identity |
| packages/ui/src/NpcBondsPanel.svelte | 32 | 0 | New lazy sheet intent/arc/bond rows |
| packages/ui/src/NpcSecretCard.svelte | 44 | 0 | New secret display, reasons, dispatcher callback and synchronous status focus |
| packages/ui/src/NpcSheet.svelte | 2 | 0 | Import/mount Bonds panel; tabs and old rows retained |
| packages/ui/src/SoloWeekReport.svelte | 5 | 5 | Render intent-only groups and global trait |
| packages/ui/src/TileManagement.svelte | 1 | 1 | One-line closing/departed context capture |
| packages/ui/src/__tests__/npc-bonds-view.test.ts | 316 | 0 | Accepted RED unit file; unchanged in GREEN |
| packages/ui/src/lord-trait-view.ts | 21 | 0 | Small pure eager Player projection |
| packages/ui/src/npc-bonds-view.ts | 70 | 0 | Pure lazy NPC projection using core helpers/data |
| packages/ui/src/report-letters.ts | 39 | 2 | Extend groups, metadata context and separate trait line |
| tests/e2e/npc-actions.spec.ts | 2 | 2 | Only E01 / existing E11 three arrays |
| tests/e2e/npc-bonds.spec.ts | 226 | 0 | Accepted 46-case RED browser file; unchanged in GREEN |

All 13 changed paths are in the unchanged 14-path allowlist. `npc-sheet-view.ts` stays byte-identical, as do lazy-panel.ts, report-labels.ts and first-download.spec.ts. No core, simulation, persistence, data, ruleset, fixture, golden, key list, clone-count pin, stored-record count or dependency changed.

The NPC view calls shipped arcTemplate/arcStageName/nextGate/bondBand and reads stored intent factors in their original order. It creates detached display objects and arrays, draws no random numbers and writes no session data. Secret availability reads the existing phase/pending-target contract and canSpendMoney (including robbery reserve); all effects remain in the existing ANSWER_SECRET dispatcher. The card uses only the existing oncommand callback and adds no revision or action-point mutation. A blocked choice remains natively focusable with aria-disabled, an exact accessible reason and a guard against dispatch. Success focuses a persistent status node synchronously; there is no new async focus continuation or body exception.

Report groups keep actions → requests → expired, then add unasked → bond events → arcs → reveals → matching closing intent. Groups use ordinal NPC id order, band events appear at both endpoints, and a changed trait stays global. Intent text is shown only at intent.week === report.week + 1. The root captures closing NPCs plus departed opening records for names, using exactly the approved one-line replacement. Existing letters/stamps/Details and save/report bytes are unchanged, proved by the view/full-unit and complete-state browser assertions.

## E01 — the only existing-test change

Only the three E11 arrays at npc-actions.spec.ts:133–134 changed, as approved before RED. Every other line, test name, fixture, assertion, timeout and threshold stays byte-identical. This file had SHA-256 `c5b086ce2deff767482f64692a9940643998aeaa44aa9e782b93cf50f1f0bf94` at RED acceptance and has the same SHA-256 after GREEN/smoke. Exact git diff follows (also retained in runner/green-diff.txt and RED-REPORT.md).

```diff
diff --git a/tests/e2e/npc-actions.spec.ts b/tests/e2e/npc-actions.spec.ts
index b66f5ff2..08a04dd0 100644
--- a/tests/e2e/npc-actions.spec.ts
+++ b/tests/e2e/npc-actions.spec.ts
@@ -130,8 +130,8 @@ for (const width of [1280, 1600]) {
       const state = imported(s), r = act(state, 'END_WEEK', { expectedWeek: state.city.world.week }); expect(core.isLiveCharacterLifeSessionState(r.next)).toBe(true); await open(page, state); await keyActivate(page, page.getByTestId('life-end-week'));
       const section = page.getByRole('region', { name: 'With your household', exact: true }); await expect(section.getByRole('heading', { name: 'With your household', exact: true })).toBeVisible(); await expect(section.getByRole('heading', { level: 4 })).toHaveText(['Rhea', 'Sela']);
       expect(await section.locator('[data-npc-id]').evaluateAll(nodes => nodes.map(n => n.getAttribute('data-npc-id')))).toStrictEqual([npc(s).character.id, npc(s, 1).character.id].sort());
-      await expect(section.locator('[data-npc-id]').nth(0).getByRole('listitem')).toHaveText(['Talk · Done', 'Request made']); await expect(section.locator('[data-npc-id]').nth(1).getByRole('listitem')).toHaveText(['Date · Refusal accepted']); await expect(section.getByText('Training · Done', { exact: true })).toHaveCount(0);
-      const solo = fixture(); solo.player.actions.entries = [{ seq: 0, action: 'talk', npcId: npc(solo).character.id, outcome: 'done' }]; const only = act(imported(solo), 'END_WEEK', { expectedWeek: solo.city.world.week }); expect(only.report!.npcLife).toBe(undefined); await open(page, solo); await keyActivate(page, page.getByTestId('life-end-week')); await expect(section.getByRole('heading', { level: 4 })).toHaveText(['Rhea']); await expect(section.getByRole('listitem')).toHaveText(['Talk · Done']);
+      await expect(section.locator('[data-npc-id]').nth(0).getByRole('listitem')).toHaveText(['Talk · Done', 'Request made', 'Wanted you: ' + r.next.npcs[0].intent!.factors.join(', ') + '.']); await expect(section.locator('[data-npc-id]').nth(1).getByRole('listitem')).toHaveText(['Date · Refusal accepted', 'Pursued a hobby — ' + core.NPC_HOBBIES[r.next.npcs[1].intent!.hobby!].name + ': ' + r.next.npcs[1].intent!.factors.join(', ') + '.']); await expect(section.getByText('Training · Done', { exact: true })).toHaveCount(0);
+      const solo = fixture(); solo.player.actions.entries = [{ seq: 0, action: 'talk', npcId: npc(solo).character.id, outcome: 'done' }]; const only = act(imported(solo), 'END_WEEK', { expectedWeek: solo.city.world.week }); expect(only.report!.npcLife).toBe(undefined); await open(page, solo); await keyActivate(page, page.getByTestId('life-end-week')); await expect(section.getByRole('heading', { level: 4 })).toHaveText(['Rhea']); await expect(section.getByRole('listitem')).toHaveText(['Talk · Done', 'Pursued a hobby — ' + core.NPC_HOBBIES[only.next.npcs[0].intent!.hobby!].name + ': ' + only.next.npcs[0].intent!.factors.join(', ') + '.']);
     });
     test('keeps keyboard focus visible and captures the three action surfaces at ' + width + 'px', async ({ page }, info) => { // E12
       const s = fixture(), metrics = []; await open(page, s); await expect(actions(page)).toBeVisible();
```

## First download and chunk ownership

The test cap stays strictly below 200,000 B. The original base run passed 11/11 before RED writes. Both GREEN size runs passed the same 11 assertions without a cap/title/list change. These are original JSON reporter annotations, not a rounded Vite estimate:

```json
{"type":"first-download","description":"197880 B gzip: assets/index--tESHmqj.js, assets/index-DoJjWli4.css"}
```

Base reporter artifact: `delivery/base-size.json` (SHA-256 `a7ce3c6e773141fd28c8b17732133642de4f1bdb16421ae4ad5d1e9348b82dde`).

```json
{"type":"first-download","description":"198716 B gzip: assets/index-ChXVTVWF.js, assets/index-DoJjWli4.css"}
```

Pre-commit GREEN reporter artifact: `delivery/green-size.json`, 11/11, no flaky or skipped cases. The exact-head build changed asset hashes, so the unchanged test was measured again under a fresh label:

```json
{"type":"first-download","description":"198711 B gzip: assets/index-DnSTeSBw.js, assets/index-DoJjWli4.css"}
```

Exact-head reporter artifact: `delivery/green-size-head.json`, 11/11, no flaky or skipped cases; the runner header pins d54da92a/62e9f0bf. **Base → pushed head: 197880 → 198711 B, +831 B, with 1289 B below the cap.** The linked CSS hash is unchanged. Full smoke repeats the unchanged first-download test at this same head and passes it.

| Change/module | Shipped chunk | Source/build evidence |
|---|---|---|
| npc-bonds-view.ts, NpcBondsPanel.svelte, NpcSecretCard.svelte, NpcSheet integration | Lazy NpcSheet-DQuRqVw4.js plus NpcSheet-CHmUqYCi.css | NpcSheet imports the new panel; its loader remains dynamic in unchanged lazy-panel.ts; built sheet JS ~8.45 kB gzip, CSS ~0.96 kB (rounded Vite figures) |
| interactionReportGroups additions, interactionTraitLine, SoloWeekReport | Lazy SoloWeekReport-DhMAfzXL.js | Existing dynamic report loader unchanged; detailed formatter imported by SoloWeekReport; ~12.19 kB gzip (rounded) |
| lord-trait-view.ts and Player Lord road markup | Eager index-DnSTeSBw.js | CharacterProfile imports the small separate Player formatter, not npc-bonds-view |
| Homes marker and closing/departed capture | Eager index-DnSTeSBw.js | Small changes in CharacterLifeCity and TileManagement only |
| New component styles | Lazy NpcSheet-CHmUqYCi.css | Linked main stylesheet remains index-DoJjWli4.css |
| Test files | None | Test-only imports and mutation probe do not ship |

The first-download test also proves no panel file is requested until a panel opens and that report load/focus failures preserve the established behavior. No unrelated code was moved, no new lazy-loader framework or dependency was added, and no performance rule was changed.

## Exact-head screenshots and raw measurements

These artifacts were generated by the 552-test smoke run at the tested/pushed head and copied only after smoke ended. They are byte-identical to the earlier green-e2e artifacts, which remain separately preserved in `delivery/green-e2e-artifacts/`. The exact-head copies below are in `delivery/smoke-artifacts/`.

| Artifact / absolute path | Bytes | SHA-256 |
|---|---:|---|
| [npc-bonds-accessibility-1280.json](C:/Users/Admin/.t3/local-drafts/p7d-prD4/delivery/smoke-artifacts/npc-bonds-accessibility-1280.json) | 39888 | 86b0922af782773515f2fa819e707662e0631852def2231968b12c1bc4c9f6d4 |
| [npc-bonds-secret-1280.png](C:/Users/Admin/.t3/local-drafts/p7d-prD4/delivery/smoke-artifacts/npc-bonds-secret-1280.png) | 9718 | 213babbce8fc57abdad8adf33c13e78172d9cee14025945c2ffd3ab23dfec742 |
| [npc-bonds-sheet-1280.png](C:/Users/Admin/.t3/local-drafts/p7d-prD4/delivery/smoke-artifacts/npc-bonds-sheet-1280.png) | 76476 | 82846beb873e4d6f553d453815d880099f948ef6d53e2326e11d23a91d002abf |
| [npc-bonds-accessibility-1600.json](C:/Users/Admin/.t3/local-drafts/p7d-prD4/delivery/smoke-artifacts/npc-bonds-accessibility-1600.json) | 40161 | 684c86da7102137742406c167b75eacb567228fa7d4f8cf59d32201c30e59788 |
| [npc-bonds-reflow-320.json](C:/Users/Admin/.t3/local-drafts/p7d-prD4/delivery/smoke-artifacts/npc-bonds-reflow-320.json) | 43794 | e04568cfc0c4f58230edf2ca1f4dea6d6ac93642da85d4ce1946f3e4a3a44b8f |
| [npc-bonds-reflow-375.json](C:/Users/Admin/.t3/local-drafts/p7d-prD4/delivery/smoke-artifacts/npc-bonds-reflow-375.json) | 43845 | 09d93c85dd5acf1a7b0dfa216562a1c9032da5311450d6ee6171d2c132ba3f7c |

Each desktop JSON contains three audits, with Accept, Punish and Use focused in turn. Each narrow JSON contains those three audits plus the Player Lord road size measurement. All raw values remain in the linked files; minima below summarize them without changing any threshold.

| Viewport | Text contrast minimum | Boundary minimum | Focus contrast / outline | Secret button minimum W × H | Horizontal overflow |
|---|---:|---:|---|---|---|
| 1280 | 5.3654:1 | 5.3654:1 | 3.1936:1 / 3px | 53.8125 ×44px | None |
| 1600 | 5.3654:1 | 5.3654:1 | 3.1936:1 / 3px | 59.03125 ×44.59375px | None |
| 320 | 5.3654:1 | 5.3654:1 | 3.1936:1 / 3px | 53.8125 ×44px | None; profile 256/256px, document/viewport 320/320px |
| 375 | 5.3654:1 | 5.3654:1 | 3.1936:1 / 3px | 53.8125 ×44px | None; profile 311/311px, document/viewport 375/375px |

All focused controls are visible and unclipped. Required text ≥4.5:1, boundary/focus ≥3:1, focus outline ≥3px and controls ≥44×44 remain unchanged. Native blocked-choice properties, accessible descriptions and no-dispatch/full-state checks all pass in the 70-case run and repeat successfully in full smoke.

## V036 detached-output mutation proof

Executed in `green-view` (36/36), `green-unit` (4090/4090) and the exact-head gate-6 unit run (4090/4090). Fixture: codec-valid revealed debtor, 5999 Money milli, otherwise the neutral fixture. The live projection must equal the complete expected object. The probe structuredClones that output, changes only Accept.enabled to true, then applies the same full toStrictEqual oracle. It requires the caught diagnostic name to be AssertionError, diagnostic.actual toStrictEqual the mutant, diagnostic.expected toStrictEqual the complete expected object, and the original serialized session to equal its pre-read bytes.

All of those assertions passed. The following records the complete values asserted by V036; it is not a separately instrumented console trace or a new test run:

```json
{
  "diagnostic": {
    "name": "AssertionError",
    "actual": {
      "intent": null,
      "arc": {
        "template": "Retainer",
        "stage": "Not started",
        "road": null,
        "next": "familiarity 20; 2 more weeks"
      },
      "bonds": [],
      "secret": {
        "text": "fled a debt she cannot pay.",
        "answered": null,
        "choices": [
          {
            "answer": "accept",
            "effect": "Money −6 · Trust +15 · Affection +5",
            "enabled": true,
            "reason": "Not enough Money"
          },
          {
            "answer": "punish",
            "effect": "Fear +8 · Resentment +8",
            "enabled": true,
            "reason": null
          },
          {
            "answer": "use",
            "effect": "Obedience +15 · Resentment +5",
            "enabled": true,
            "reason": null
          }
        ]
      }
    },
    "expected": {
      "intent": null,
      "arc": {
        "template": "Retainer",
        "stage": "Not started",
        "road": null,
        "next": "familiarity 20; 2 more weeks"
      },
      "bonds": [],
      "secret": {
        "text": "fled a debt she cannot pay.",
        "answered": null,
        "choices": [
          {
            "answer": "accept",
            "effect": "Money −6 · Trust +15 · Affection +5",
            "enabled": false,
            "reason": "Not enough Money"
          },
          {
            "answer": "punish",
            "effect": "Fear +8 · Resentment +8",
            "enabled": true,
            "reason": null
          },
          {
            "answer": "use",
            "effect": "Obedience +15 · Resentment +5",
            "enabled": true,
            "reason": null
          }
        ]
      }
    }
  },
  "inputBytesUnchanged": true
}
```

No production mutation, input mutation, assertion weakening or test edit was used for this proof. The mutant is detached output and is deliberately rejected by the same complete oracle; the live 5999-milli projection remains disabled with the exact Not enough Money reason.

## Final source byte checks and hashes

`run:green-final-byte-check` ran after smoke and push. Every touched file is valid UTF-8, CR count 0, no UTF-8 BOM, exactly one final LF, no blank EOF line. Every hash equals its pre-commit green-byte-check value. The three test hashes also equal RED acceptance; only E01 was ever changed in an existing test file. Git emitted autocrlf advisories while adding LF files, but actual bytes were counted before commit and after push rather than inferred from Git status.

| Path | Lines | Bytes | SHA-256 |
|---|---:|---:|---|
| packages/ui/src/npc-bonds-view.ts | 70 | 4296 | b2aa27cf236be135f578e6a1edf680dea8842b15d334f4c4a733a4a186ca174d |
| packages/ui/src/lord-trait-view.ts | 21 | 1209 | 352daafb0469fa5e2577ee360c7c90053425bd5608b85426b8a728a4e619ecae |
| packages/ui/src/NpcBondsPanel.svelte | 32 | 1472 | 1d0ffec4d3805b79619ca3a99cb48404e3c9701b37815d486a0edf63e42aa1cf |
| packages/ui/src/NpcSecretCard.svelte | 44 | 1998 | a27f6582b55eddff822f98cc249036c7533f3d826b016393f21ad67917116632 |
| packages/ui/src/NpcSheet.svelte | 194 | 8284 | acc29ce7bd1521e0c0ed7d6f06ad51a539663d4ca574a57fceef16a64503bbdc |
| packages/ui/src/CharacterLifeCity.svelte | 249 | 16851 | c1740b529ff1a21efe5c7df964db1dcaffdcc46d7b7e05e9ad0493dcf8e4bb24 |
| packages/ui/src/CharacterProfile.svelte | 121 | 7064 | bcd13a15be5cb6048d2984ba30f07f272a175cb7ae48086b1c3143e22febdd2b |
| packages/ui/src/report-letters.ts | 326 | 19961 | 1ba50c3f63190066e6542a2085b039a1538a907c4030a2d55d62269d9fcc4ac1 |
| packages/ui/src/SoloWeekReport.svelte | 197 | 17122 | cc3dc0506c9d913cc4d69b35a3ad9c1fc4f7ec0a91022046029f9e1c9465bf25 |
| packages/ui/src/TileManagement.svelte | 387 | 25354 | f5e60e1a49fbe4fa65821e471e087e12a5eb3b936cd43eee336b9ecaf785e4e6 |
| packages/ui/src/__tests__/npc-bonds-view.test.ts | 316 | 33371 | a083745cbea5d37f3e775716fb5d27c2426a6dd0909c138540426cbdc0910846 |
| tests/e2e/npc-bonds.spec.ts | 226 | 30069 | c33df9d704f75bc31bc8cab4b9616dc87ac6992efe02ff912082d3d37e414a1b |
| tests/e2e/npc-actions.spec.ts | 151 | 31955 | c5b086ce2deff767482f64692a9940643998aeaa44aa9e782b93cf50f1f0bf94 |

Protected byte-identical controls from the byte-check inventory: npc-sheet-view.ts `0480c853cdfe4410850936af671a1512aa414695e75250434b2b085d84be8785`; lazy-panel.ts `e4df90a6edb6ec21c54159f753c11b437879b2a7c01c7470234580905e30f688`; report-labels.ts `fb5ebd4c483c056a85fa6603186ab559680c6e25f6dbf08fde58eeec0c0ef933`; first-download.spec.ts `4c7a4ff05f0fa299ffd5198e5622aa5d44ea034a3587532720f9a4c4127837e8`. No protected path appears in the complete base→head diff.

## Handoff

The source commit is pushed and independently verified by ls-remote. Gates and smoke are at that exact head/tree; the original first-download JSON artifacts, raw measurements, screenshots, runner logs and prior RED history are preserved locally in this D4 delivery folder. No runner HOLD occurred during GREEN; the sole quiet re-check was configured behavior and the exact-head size recapture was prompted by changed build hashes. All accepted RED assertions and test hashes stayed unchanged.

The assigned worktree is clean and retained for Claude Tester; no stash, reset, rebase, force-push, branch/worktree creation, PR operation or merge was performed in this GREEN turn. No preview server remains. No file was edited during smoke. This report was first created after smoke and push completed. Claude handles the independent Tester/review and subsequent PR/evidence-in-git work; this local packet is not a claim of G5 review approval or merged delivery.
