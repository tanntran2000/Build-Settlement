# TASK-66 · Independent G4 round 3 · PR #169 · P7-H H2 fix-3

- Inspected detached head `40861c3d0565299fe75cfef54be2fd712291b49e`
- Tree `8c4a7afd6ff6fa441f2a1bf0fc0b5d1e356ebc87`
- Main `e5a11fbb689f17bc386287d978df66de4a5e9847` · previous head `ed6677e11f9f5de39b3d88326e5405a9fd1ba540`
- Mailbox read `f356115c9a34a090480ac654ad93c792c45a185a`, refreshed to `22669c36e13e5a1f2553e989a80e05618c0fe257` with the delivery packet. Task and protocol unchanged.
- 2026-12-28 UTC · GPT-6 Codex · T3 Claude on TUF resumed the TASK-64/65 thread
- Protocol v1.6 · TASK-64 documents, TASK-65 response, fix-3 brief and plan point 35 at `cf5f52630635849413c3fc26a88062d1c57ee118` · “Duyệt sửa H2 lượt 3”

| Prior finding | Independent reproduction at this head |
|---|---|
| TASK-65 P2 failed load | Closed. Aborted OutingPanel, AcquaintanceCard and outing-text separately. Closing and reopening recovered the card and Threaten worked without Import or reload. Checked both sides of a week transition. |
| TASK-65 P3 hidden activation | Closed. Both closed disclosures contained zero controls, including hidden ones. DOM activation sweep left the export unchanged. Reopening allowed an answer that changed the export. |
| TASK-64 P2 arrivals | Closed. Two and three arrivals with the panel open or closed showed all cards, focused the first and counted down with each answer. |
| TASK-64 P2 stale results and Import | Closed. Visit, husband, empty outing and Persuade results cleared as required. The report retained its lines. Import reset disclosures, selections and pending focus. |
| TASK-64 P3 shared gift | Closed. Both selectors reset with the correct refusal. Equipment returning to inventory stayed unselected. Closing and week advance also cleared the gift. |

| Check | Evidence |
|---|---|
| Scope | Two commits, five allowed files, +129/−21. Only a type added in outing-view.ts. No shared loader, gameplay, copy, dependency, CI or fixture change. git diff --check exited 0. Byte comparison of the entire prior spec against the new prefix exited 0. |
| Unit and build | npm test -- shipped-data outing-view exited 0, 35/35. npm run build --workspace=@haven/ui exited 0. Eager production JS and CSS measured 235,431 B gzip, +1,356 against the supplied H2.0 baseline of 234,075 B. Both limits met. |
| Browser | 58/58 outing.spec.ts cases passed, exit 0. Ran the repository callbacks and assertions with fresh Playwright pages in system Chromium against the production bundle. No horizontal overflow at 375 or 1280 px. |
| Test sensitivity | In-memory Vite build using the four pre-fix product files from test commit 040c9b6f. The same 13 added cases produced 12 failures and one pass, matching the delivery packet. Five retries, both control-removal checks, three gift checks and both panel-result checks caught the old behavior. |
| Identity and focus | Additional 375 px probes exited 0. Closed Go out with three distinct part selections. One woman left and two husbands arrived. Only the two remaining names appeared, both with the correct parts. The first heading took focus. Closing one card then reopening the panel preserved that closure and left focus on the summary. Reopening the card focused its husband. Answering the other focused its result. Import with overlapping IDs reset both parts to Hand and removed the result. |

## Review notes

No actionable P1, P2 or P3 finding remains. The City component replaces memory on uiEpoch changes and rebuilds expanded and seen from current identities. While Go out is absent, a departed woman's unused choices can remain in the plain object until the next mount. OutingPanel.svelte:22–27 filters them against the current roster before display. No stale card or draft surfaced. Card-local gift and result state is discarded on unmount and cleared at week change.

The one passing pre-fix case was the next-week AcquaintanceCard retry. In tests/e2e/outing.spec.ts:559–567 connectivity returns before End Week. The newly arrived husband's row moves to index zero and can load independently of the original failed row. That case alone cannot establish a retry on reopening. The same-week case catches the regression. I also kept the route blocked through the new arrival, confirmed both rows showed load errors, then restored connectivity. Reopening the new husband's row raised requests from 3 to 4 and focused his heading. Reopening the original row cleared its error too. Threaten succeeded. This independently verifies the transition.

## Limits

Single-spec browser checks used an in-memory harness outside the Playwright CLI. No full smoke, CI rerun, timing run or merge. The H2.0 comparison uses the supplied baseline. Reused the one auxiliary checkout for inspection and then mailbox publication, retaining it for follow-up. Pinned workspace unchanged, 0 B reclaimed.

VERDICT: PASS
