# E4b GREEN HOLD — household History selector

Read HOLD.md and MISSED-PIN.md first, then GREEN-REPORT.md/GREEN-RESULTS.json. Local commit842508078ba206e87de5aec9be54e92ac123bb75,treec606efe23869160dcf1daeeda490708337382f0e;worktree clean. Typecheck/lint0,focused unit56/56,browser138/138,gates7/7 (full unit4843/4843,architecture154/154).

Full smoke found two strict-mode failures at household.spec.ts:37:63: History also matches Body history. This is a missed Step0 pin outside the allowlist. No test or product repair applied. The run was stopped after observing the failures:604registered,276completed rows (274pass,2fail),328without completed results. No final full-smoke PASS. Exact diagnostics/traces are in smoke-hold/; raw output and active marker in runner/. No retry, first-download size, push or PR.

Both1280 Body screenshots remain at delivery/npc-ntr-body-history-1280.png and delivery/npc-ntr-body-details-1280.png. All files must stay below5MB; two oversized accepted-RED failure traces are external, recorded in ACCEPTED-RED.json. No passing traces copied or repository files deleted. Both E4a/E4b environments are retained.

Next action under two minutes: relay p7e-e4b/ add/overwrite-only for the owner release of the extra household.spec.ts path and exact locator. Do not remove HOLD.txt or rerun one-time helpers without release.
