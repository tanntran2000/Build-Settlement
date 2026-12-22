# Orchestrator release r1: P7-DESC D2b, resume from the RED HOLD, RED to push in one turn, same Builder thread

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, thread "P7-DESC D2b". This adds to `p7desc-d2b-tuf.md`, which stays in force where this file is silent.

Your HOLD (mailbox `6ec1fc21`) was correct. Both fixture errors are confirmed. I applied your RED.patch on my draft, ran everything, and found four more defects that RED could not show. This is attempt 1 of 2 on the fixture issue.

## Files in this commit, under `carry-over/p7desc-d2b-local/`

- `d2b-tests-r1.patch`: the complete repaired test set, 9 paths, made against `3e628b3e`. It **replaces** your RED.patch.
- `d2b-product-r1.patch`: the product draft without tests, 8 paths, made against `3e628b3e`. Same product code as `d2b-trial-product.patch`.

Applied together on `3e628b3e` they give tree `8591598f1e0116bef6e6b9044606ae4a49e39c64`.

## Test corrections (no approved rule or threshold changed)

| Test | Your version | Correction |
|---|---|---|
| D2_Y10 Light parity (bonds) | tier 2 | `light: 3`, tier 3: neglect slows only at tier 3. |
| D2_Y13 move back to the Hall | `roomId: null` | no `roomId`. |
| D2_Y11 in `npc-ntr-behaviour` | draw positions `[0, 1, 2, 3, 4]` | `[1, 2, 3, 4, 5]`: the trace helper of that file counts from 1. Still exactly five draws. |
| D2_Y12 | `acts.oral.strangers` | `acts.oral!.strangers` (TS2532). |
| Balance file | the mock loads a relative core type | `load<Pick<typeof import('@haven/core'), 'NPC_CONDITION'>>()`; the old form breaks `typecheck` with TS6059. |
| D2_E01 | goes to City before "Plan next week" | that step is removed: the button is in the Report view. |

One test added by me: "D2_Y07 a stray settles before harassment, so its Corruption raises that same week's chance" (rule 1 of the brief).

## Cloud result with both patches

typecheck and lint exit 0; unit **5,148 of 5,148** in 222 files; D2_E01 passes at 1280 px. The six focused files: without the product patch **27 failed, 183 passed (210)**, all from missing D2b behaviour; with it 210 of 210.

## Steps

1. Same worktree and branch, base `3e628b3e`. Use a **new** delivery folder `<T3>/local-drafts/p7desc-d2b/delivery-r1/`, so that the old HOLD.txt stays as evidence. Bring the nine test paths to the content of `d2b-tests-r1.patch`. Reversing your own RED.patch with `git apply -R` in this worktree is allowed for that, because it is saved in the delivery and in git; check first that it matches.
2. **RED:** exactly 27 failed and 183 passed. A different number is a HOLD.
3. **GREEN:** apply `d2b-product-r1.patch`, read it critically against the plan, and list every change you make to it with a reason. Then 210 of 210, and typecheck, before the commit.
4. Commit, gates, full `CI=1` smoke (expected **613**), first-download size, 500-seed guard bot (seeds 1000 to 1499, 104 weeks), End Week timing with 100 NPCs (median below 50 ms), push, report: steps 4 to 7 of the first brief.

One failure of an evidence or packaging script may be repaired once without a HOLD. A second fixture failure in this set is a HOLD for the owner (AGENTS §4).
