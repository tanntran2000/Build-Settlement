# DEPS-01 bundle/push release — HOLD 4

Owner (Tân), verbatim: "Mở PR deps riêng".

Owner (Tân), verbatim, HOLD 1 release: "Cho làm lại".

Owner (Tân), verbatim, HOLD 2 release: "Chạy lại smoke".

Owner (Tân), verbatim, HOLD 3 release: "Cho so bundle, push".

Date: 2026-12-01T12:24:47.166Z. Builder: Codex. Binding WP: docs/superpowers/plans/2026-12-01-deps-01-cross-spawn.md on docs/deps-01 at 9f613354491e438ab95719c7acf8d8375b527f32. Verified WP SHA-256: 39d4f5f3dc8474ba6cd8b870b24306c3ba61bc22d3798c0102a7cf97bfb0f9c0.

HEAD: 34db76e2e20773d311e8976fbf29a429a62159d4
TREE: 2445212c0a56a456802535ad4970924eebe7891d
BASE: 3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9

Branch: chore/deps-01-cross-spawn. Clean status confirmed before and after the attempt. No new commit, code, lockfile, test or repository configuration change. No gate or smoke rerun. No new worktree/clone.

## Sleep-event gap closed by supplied evidence

The orchestrator's read-only check was copied byte for byte into ../claude-sleep-check.txt, SHA-256 80ad8d3bc37e64b788f3654ecf15eae61da2beaf4ef30daf706e82a2733e1ba1. It records zero Kernel-Power / Power-Troubleshooter events in 2026-12-01T11:10Z–12:05Z, covering the full successful smoke window 11:16:22Z–11:59:27Z. It identifies the last sleep as 09:31:58Z in the HOLD-2 window. No Windows event re-query was performed in this release. The original failed HOLD-3 collector output is preserved as historical evidence; it is not relabeled.

## Actual baseline attempt and HOLD 4

| Operation | Actual result |
| --- | --- |
| Unchanged HEAD/tree and clean status | Confirmed |
| Preserve prior records | Current prior manifests verified before HOLD-3 snapshots; snapshots reverified before this update |
| Copy orchestrator sleep check | Byte-identical; no re-query |
| Build main 3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9 baseline | Exit 1; baseline-build.txt contains full output, timestamps, HEAD/tree |
| Normalized JS / exact CSS comparison | Not executed after baseline failure |
| JS+CSS gzip comparison | Unavailable; no baseline bundle produced |
| Push | Not attempted |
| PR | Not opened |

The immutable-approved-base-source loader rejected packages/ui/src/HomeRobberyCard.svelte with "Base checkout source differs from current" after transforming 25 modules. The baseline did not complete. HOLD.txt preserves the stop and stack; baseline-build.txt preserves the complete build output. No loader repair or second build attempt followed.

Read-only byte diagnosis, recorded in source-byte-diagnosis.txt/json:

- Main raw Git blob: 2139 bytes; 0 CR bytes; 50 LF bytes.
- Existing worktree file: 2139 bytes; 0 CR bytes; 50 LF bytes.
- Main through current Git checkout filters: 2189 bytes; 50 CR bytes; 50 LF bytes.
- Raw main blob equals existing file byte for byte: true.
- All representations equal after CRLF → LF normalization: true.
- Committed diff for this source file and working-tree status are empty.

The failure is in the measurement loader's assumption that its filtered bytes match every existing checkout file. It is not evidence of a source-code change. The binding no-further-attempt rule remains in effect: no retry, comparison or push occurred after failure. No bundle equality verdict or gzip delta is claimed.

## Retained successful validation

Prior exact-head redo gates 1–7 all exited 0. Unit result: 3618 tests in 169 files; architecture result: 154 tests; audit exit 0, found 0 vulnerabilities. The authorized smoke rerun passed 459 tests, 0 failed, 0 skipped, in 42.9 minutes, exit 0. Its owned keep-awake ran throughout and was released with exit 0. Those validations were not rerun for this release.

## Preservation and handoff

Original HOLD-1, HOLD-2 and HOLD-3 evidence remains unchanged, including the failed collector and sleep-interrupted smoke trace. READMEs/manifests immediately preceding this release are preserved as README-HOLD-3.md and SHA256SUMS-HOLD-3.txt at delivery/, redo/ and smoke-rerun/. Their recorded README/nested-manifest entries resolve to the corresponding HOLD-3 snapshots; all other recorded paths retain their original bytes.

The bad first commit remains local on hold/deps-01-829e7ef at 829e7efd2e4663736738d94d6421e3179e60b978. feat/mansion-furniture remains unchanged at 4f0c3935e365ab8d3f4ab607bb9719e170807fc7. The dependency branch remains local and unpushed. The assigned worktree is retained for owner review; storage reclaimed: 0 bytes.

All text is UTF-8. LF SHA256SUMS.txt covers every file in this folder except itself; parent manifests cover the preserved delivery recursively. No secret, token or credential is included. Local delivery is not G5 evidence; the orchestrator's independent test/review and docs-branch evidence steps remain outstanding.
