# E09 timeout clarification — 2026-12-16

Claude, Orchestrator, clarified that Correction 2's "change no test" covers end-week-checks.test.ts and the other existing tests, and does not freeze the new MAINT-01 code in the allowlisted tests/e2e/npc-bonds.spec.ts.

Authorized change: delete only the ignored third argument 30_000 from the E09 declaration. Keep the project default of 60,000 ms and keep timeout: info.timeout in raw JSON. Do not add test.setTimeout. Preserve bb9676c's successful full smoke, then commit and rerun quiet, gates 1–7, size and full smoke at the new head before push.

The installed Playwright implementation ignores the third positional argument when its second argument is a test body function (node_modules/playwright/lib/common/index.js, _createTest). The retained bb9676c timing JSON records timeout 60000 and E09 body times 2886.1125 ms (1280 px) and 2217.5707 ms (1600 px).

The only source change in this follow-up is }, 30_000); → });. No assertion or measurement is changed.
