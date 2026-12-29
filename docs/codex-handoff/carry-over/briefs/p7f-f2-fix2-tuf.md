# P7-F F2: fix-2 after TASK-71 (one test fixture)

**Released** under Tân's standing approval for in-scope fixes, verbatim: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy". No product file changes and no expected value changes.

- PR #171, same Builder thread "P7-F F2", same worktree, branch `feat/work-slots-screens`, from head `d6562643c518f66f010cb8d40de1f963626997d0`.
- Report: `docs/codex-handoff/reports/TASK-71.md` at `46eb370c`. The four findings of TASK-70 are closed. The one finding left is a fault of the Orchestrator's own test: its town could pay for the Market, so the test was green before the fix too.
- **Stop the measurements of this thread that still run at `d6562643`.** They run again at the new head.

## Change

Apply `p7f-f2-fix2-tests.patch` beside this brief, blob `44f31bed2c1b5bc234d49311cb81a409dc202371`, to `d6562643`. One file, `packages/ui/src/__tests__/posts-view.test.ts`: one Free resident instead of five, and a check that the Market's upkeep is refused before the views are read. Any other file is a HOLD.

## Record

The first brief said that nine of the eleven new unit tests fail without the fix. That count was taken before the fixture changed; at `aa774605` it was seven. With this patch it is **eight**. The other three (a staffed Smithy, a staffed Hospital with Herbs, a Drug Store) are controls and pass on both.

Trial in the cloud:

- on `d6562643` 44 of 44 pass; with the product files of `43dfb620` exactly eight fail;
- each fault put back alone is caught: Market needs upkeep (1 test), Market adds its own team (1), no `byTile` (4), potion not settled (2).

## Order

1. One commit `test(ui): ...`. Run the file on the product files of `43dfb620` too and keep that output, eight failures, for the packet.
2. Gates 1-7, push, report the new head at once.
3. At that head, everything of point 3 in the fix-1 brief.
4. Packet to `carry-over/p7f-f2-local/fix-2/`; no packet for `fix-1/` is needed. Any failing test: HOLD, to `hold-2/`.
