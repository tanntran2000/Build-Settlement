P7-D D3 Builder: GREEN HOLD 3 released. Fix C033's expectation, then finish D3.2, gates, smoke and push.

Owner (Tân), verbatim, 2026-12-14: "Thêm file, sửa C033 (Recommended)". It is plan Correction 27: C:/Users/Admin/.t3/local-drafts/p7d-prD3/binding-plan-375c891.md (SHA-256 59b1dc95c5ea41e7f8d7ea47398acc6230921a3b9920fa79ca09057158227a86) = plan at 375c891 on docs/p7-npc-design. Claude confirmed the stage-1 gate (familiarity 20, 2 weeks) makes your `arcs` row correct.

Runner: Claude added `packages/simulation/src/__tests__/npc-interaction-consent.test.ts` to the config allowlist (15 paths); new config SHA-256 0f35015c47ddcb409251fb3e647a9352149cd7bb0d97260c66a40ede783cffa6 (runner unchanged, e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9). Check both. The HOLD is released (HOLD.txt renamed to HOLD-2-green-unit-released.txt). Labels are never reused.

1. In npc-interaction-consent.test.ts C033 only (:249), append the exact `arcs` row from your GREEN-REPORT proposal to the existing whole-report `toStrictEqual`; every other byte unchanged (keep the file's line endings and BOM state, no EOF blank line).
2. RUN run:green-consent -- npx vitest run packages/simulation/src/__tests__/npc-interaction-consent.test.ts ; RUN run:green-typecheck-2 -- npm run typecheck ; RUN run:green-unit-2 -- npm test. All must pass; any failure is a HOLD (no second attempt on the same test).
3. `commit:d3-2` with message `feat(simulation): hidden truths reveal and answer`, body with every owner quote for D3: "Giao Step 0 D3 đi"; "Duyệt cả 6 theo A (Recommended)"; "Sửa 3 test, làm tiếp (Recommended)"; "Đưa bước lộ bí mật vào D3.1 (Recommended)"; "Sửa setup A014, làm tiếp (Recommended)"; "Thêm file, sửa C033 (Recommended)".
4. RUN quiet:d3 ; RUN gates:d3 ; RUN smoke:d3 ; RUN push:d3 d3 d3 — at that head. Any failing phase is a HOLD; no retry, no `git stash`, never weaken or skip a test. Never edit any file while the smoke runs.
5. After the smoke: rename the current GREEN-REPORT.md to GREEN-REPORT-HOLD3.md, then write the final GREEN-REPORT.md as brief-green.md step 6 asks, listing the A014 and C033 diffs next to E01/E02.

Reply with the model and effort used, the phase table, unit and smoke totals and the pushed remote head (or the HOLD).
