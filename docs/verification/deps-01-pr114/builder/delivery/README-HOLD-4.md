# DEPS-01 delivery — HOLD 4

Owner (Tân), verbatim: "Mở PR deps riêng".

Owner (Tân), verbatim, HOLD 1 release: "Cho làm lại".

Owner (Tân), verbatim, HOLD 2 release: "Chạy lại smoke".

Owner (Tân), verbatim, HOLD 3 release: "Cho so bundle, push".

HEAD: 34db76e2e20773d311e8976fbf29a429a62159d4
TREE: 2445212c0a56a456802535ad4970924eebe7891d
BASE: 3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9

Latest release result: [bundle/push HOLD-4 README](redo/smoke-rerun/bundle-push/README.md). The approved main baseline attempt exited 1 on a measurement-loader line-ending assertion. No retry, normalized comparison or push followed.

The sleep-event gap is closed by the orchestrator's supplied [read-only check](redo/smoke-rerun/claude-sleep-check.txt): zero power events in 11:10Z–12:05Z covering the successful smoke rerun. It was copied verbatim; no Windows event re-query was made.

Retained validation at this exact head: gates 1–7 exit 0; unit 3618 passed across 169 files; architecture 154 passed; audit 0 vulnerabilities; full smoke rerun 459 passed in 42.9 minutes, exit 0. No validation was rerun here.

Prior HOLD records and outputs are preserved. README-HOLD-3.md and SHA256SUMS-HOLD-3.txt retain the preceding index/manifest; earlier HOLD snapshots remain unchanged. Current manifests include the copied check and new failure evidence.

Working tree clean; no new commit, PR, worktree or clone. Dependency branch unpushed; storage reclaimed 0 bytes.
