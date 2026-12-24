# TASK-44 · Independent G4 re-review · PR #162 · P6-C C3 fix-2

| Record | Value |
|---|---|
| Inspected detached head | `e82abda49006c22b8aae8a50ff0ef36e7ef86a7a` |
| Tree | `806da2a0784cbcbdc89a2d9b62069a56f425a962` |
| Base | `560dc75337c1ee9612b3f0593b41c92fa31bdf20` |
| Mailbox read | `24b1602f0e54a94dd621facc5eaf563b3ee2ffb8` · protocol v1.6 |
| Run | 2026-12-24 UTC · GPT-6 Codex Cloud · launched by T3 Claude on TUF · review only |
| Basis | TASK-42 and TASK-43, Claude's TASK-43 review, fix-2 release and P6-C plan through Corrections 7–8 at `91fcd04b10a1644977445663ab705bf137d73113` |

## Results

| Check | Evidence |
|---|---|
| Scope | Two commits since `81539a03`. Five approved product files +21/−34, two test files +28. Test tree `1a0fb02d673f7ba7e7738a38b3b82419b1ae76e4`. No existing assertion, dependency or CI change. |
| R1 · Purchase and care | Closed for the original cases. Fresh descriptor proxies at 1,000 and 100,000 milli yielded one read per field per call, one water, balances 0 and 99,000. The care helper rejected the BUY_DRUG payload as INVALID_COMMAND. Gift and care handlers may copy the stable data again but never reread the caller. The legacy exception has one regression below. |
| R2 · Keys | Closed. Compared to main, the original isDataRecord, Reflect.ownKeys length and keys.every membership checks are intact. Only the optional ordered Object.keys comparison follows them. The late symbol, changing order, sparse list and earlier proxy cases passed. |
| R3 · History | Closed. C3_F10 covers next-week planning, 20 book rows and both post-clear modes. In a separate week-2 probe, 20 post transitions, save/load, recovery and birthday retained Lust 45 and exactly 20 entries. Individual closing probes retained the book and appended each of recovery, birthday, exhaustion and post clearing. The dispatcher passes the closing flag for an End Week post change. |
| TASK-42 F1–F7 | Original reproductions remain fixed. The wrong-week close after Love returned WEEK_MISMATCH with byte-identical input. The focused suite covers post effects, overflow, accessors, missing ids, book stimulation and future ids. After sale or destruction and reload, successful force left the replacement id 2 untouched and added 3 load. A pending record without the optional field loaded. |
| Correction 8 | Checked both TUF delivery JSON files against this head and tree. The 14-piece medians were 43.39 and 47.91 ms, both below 50 ms. The cited alternating cloud runs have median 41.9 ms on head vs 42.8 on main. One paired round was slower. I used the median across rounds for the comparison, consistent with “Lấy TUF làm chuẩn” for the absolute limit. |

`git diff --check` against main and fix-1 exited 0. Focused Vitest run of canonical-state, npc-gift-command and character-life-command exited 0, 203/203 in 14.14 s. Independent in-memory Node probes included a side-by-side comparison using the base Git blobs for changed modules.

## P2 · A pending refusal no longer protects the post for one class of city commands

**Normal play cannot reach this case.** It requires an in-process JavaScript Proxy. Ordinary UI and JSON commands use the same tile in both reads. This is a regression against main under TASK-44 check 1 and Correction 7.2.

`packages/simulation/src/character-life-command.ts:35–36,84–87,110–113` checks the tile from the descriptor snapshot, then forwards the original object. `packages/simulation/src/tile-trial-apply.ts:15` spreads that object, reading its property values. The two tiles can differ even when each individual read is stable.

**Reproduction.** Use the acquisition fixture town(42), populate one estate-2 resident, fund the city and assign her to field-1. Set a pending refused date as in `npc-interaction-consent.test.ts:243`. Dispatch the following with the current revision.

```js
const command = new Proxy({
  type: 'REPLACE', expectedRevision: s.city.revision,
  tileId: 'plain-1', typeId: 'farm'
}, {
  get: (target, key) => key === 'tileId' ? 'field-1' : Reflect.get(target, key)
})
executeCharacterLifeCommand(s, command)
```

The plain field-1 control returned REFUSAL_OPEN on both revisions. The proxy returned REFUSAL_OPEN on main. Fix-2 returned success, spent 3,000 gold and 1,000 wood in milli units, reset field-1 workers from 2 to 0 and advanced the revision. The refusal remained open and the resulting session passed live validation. The caller's input stayed unchanged.

**Suggested fix.** For a pending REPLACE, reject a discrepancy between the caller's tile and the snapshot and use the validated snapshot for the actual replacement. Alternatively enforce the pending-post restriction at the city layer on the very command it will apply. Preserve the existing BUILD and ASSIGN_NPC identity tests at `character-life-command.test.ts:318–328`. Add the comparison above and retain the positive control for replacing an unrelated tile. Coordinate any change to the identity exception with the owner under Correction 7 and AGENTS §4.

## Limits

This review covered the fix-2 diff, the prior findings and affected integrated paths. I exercised the closing post-clear writer directly and traced its dispatcher flag, without inducing a natural city loss. I relied on the supplied alternating cloud timings and did not repeat the complete suite, build, CI or TUF runs. No full smoke or 500-seed bot per task. No product edits, PR action or merge.

VERDICT: FAIL
