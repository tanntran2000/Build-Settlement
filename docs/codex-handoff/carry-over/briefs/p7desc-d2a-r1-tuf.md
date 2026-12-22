# Orchestrator release r1: P7-DESC D2a, fixture repair and GREEN to push, TUF Builder

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder, SAME thread "P7-DESC D2a". The first release `carry-over/briefs/p7desc-d2a-tuf.md` stays in force except where this file changes it.

Your stop was right, and the suite is strong: thank you. This is failure 1 of 2 on the fixture issue (AGENTS §4). The defects are in the setup of the new tests only. No product rule, expected gameplay value or released assertion changes.

Owner's standing approval, verbatim: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy".

## What was wrong

Files are in `carry-over/p7desc-d2a-local/r1/` of this commit.

`d2a-tests-fixtures-r1.patch` applies to your RED tree and touches only `npc-body-week.test.ts`:
1. **D2_W09 replay:** a save is a Planning checkpoint. The reports are compared directly, then each branch runs `NEXT_WEEK` before it is saved.
2. **D2_W09 Mansion:** `interactions` itself is absent when nothing happened, so `not.toHaveProperty` threw once load was cleared. You could not see this at RED. The check is now that no `body` key exists.
3. **D2_H04 materials-short, paused, demolished:** built with the real `REPLACE` and `SET_ENABLED` commands. Processors stand on `plain-1`, not on a field tile. Every mode now checks `isLiveCharacterLifeSessionState` before the subject command.

`d2a-product-r1.patch` replaces my first draft. One difference: `harassmentPercent(session, npc)` has the two parameters of the plan. The NPC is unused until D3, hence `_npc`.

## Cloud results with both patches on `main` `0f302a91`

- Without product code: 325 tests, 50 failed, 275 passed, all failures from missing D2a behaviour. In `npc-body-week.test.ts` 14 pass already: the four W09 replays, the counter overflow, and nine H04 controls (paused, demolished, no-post, not-working, rest, training, encounter, skip, recovers).
- With product code: typecheck and lint exit 0; unit 5,111 / 5,111 in 220 files; your e2e case passes at 1280 and 1600 px.

## Runner HOLD

I release the `HOLD.txt` of `d2a-red-build`. It came from an unneeded build at RED, not from a gate. Keep that delivery folder as it is. Use a **new empty** delivery folder `<T3>/local-drafts/p7desc-d2a/delivery-r1/runner` and a new config `p7desc-d2a-r1-run.json` with the same base, branch and allowlist. Do not edit or delete the old HOLD file, and do not change the shared runner.

## Steps

1. Same branch and worktree, your uncommitted tests in place. Apply `d2a-tests-fixtures-r1.patch`.
2. `red:` the five unit test files again. Expected: exactly the numbers above (50 / 275). Another number is a HOLD. No build at RED.
3. GREEN, commits, gates, smoke, size, push and report: steps 3 to 7 of the first release. You still own the product code: read the draft critically and list each difference. Deliver to `delivery-r1/`, relayed under `carry-over/p7desc-d2a-local/r1/`.
