# P7-F F1: release after HOLD 5 (one product line), then finish fix-1

**Released by the Orchestrator.** This is the first correction of a new fault inside fix-1, in an allowed product file. No test, rule, number or text changes, so it is routine work under the owner's standing approval ("Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy") and under the owner's release of fix-1 of 2026-12-29, verbatim: "Cho sửa lượt 3 fix-1". AGENTS §4 counts this fault from here: one failed try so far.

The stop was right: the brief asked for it. Same Builder thread (`mcp:aa5e5145-d642-490e-8c11-b01a386da4a8`), same worktree, from the local head `1c77e81125e96dde1c320b33d1382bd7e9a162cc`.

## The correction

`packages/persistence/src/session-records.ts:305`:

```ts
const condom = v22 ? player.actions.pending?.condom : undefined;
```

It was `const condom = player.actions.pending?.condom;`. Rows of v1 to v13 have no `actions`.

Trial in the cloud on `9661b2f9` + `hold-5/fix1.patch` + this line:

- Full unit suite: 6,632 of 6,632 in 267 files, exit 0. Type check of `packages/persistence`: exit 0.
- TASK-67 findings 1 and 2: the file path, the record path and the named rows are the same as on `main`.
- 2,800 random single changes to v22 and v23 checkpoints, `main` against this trial: every row that both refuse has the same name, no error without a type, the source rows never change. The only difference: the new v22 path refuses a wrong terrain or id of an empty tile, which `main` lets through in records. That is stricter, as at `9661b2f9`, and is fine.

## Finish

1. A new commit on top (no amend): `fix(persistence): read a pending refusal only for v22 rows`.
2. Gates 1-7, push all three commits, report the new head at once.
3. All measurements of `p7f-f1-fix1-tuf.md`, order step 4, at that head. Packet to `carry-over/p7f-f1-local/delivery/`.
4. Any other failure: HOLD, to `hold-6/`.
