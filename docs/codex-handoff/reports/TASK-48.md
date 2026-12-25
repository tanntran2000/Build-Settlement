# TASK-48 · Independent G4 re-review · PR #163 · P6-C C4 fix-2

| Record | Value |
|---|---|
| Inspected detached HEAD | d3641ba290030cecdfddf97a5fba1d52d68b29f4 |
| Tree | 1d913236875ef593be7821d8c810b280a533e94a |
| TASK-47 head | 0af216d54d085cdbd114dfedc3a895fd422be8cc |
| Base | c2611a75fe41a795b359fbc83963e7454a068d58 |
| Mailbox read | 169d7ee5753fdfe828e90c335446aa7de1d49696 |
| UTC date, model, launch | 2026-12-25 · GPT-6 Codex · T3 Claude on TUF, same PR thread under protocol v1.6 |
| Authority | Plan 9b089a4cdf8b30560e19b7a396ee3db7cb678e0a, Correction 12, TASK-47 report and review, fix-2 and resume releases. Tân approved “Duyệt sửa lượt 2 C4” and “Duyệt sửa test C4_E17”. |

## Results

| Check | Result | Evidence |
|---|---|---|
| F1 · Removal estimate | PASS | The only two UI chance strings, packages/ui/src/items-view.ts:26,34, say “about” and use takeOffPercent at current obedience. Checked 0–100 at Mind 20, 39, 40 and 80. All 404 cases agreed. Individual worn lines omit the chance and non-Light NPCs have no percentage. |
| F2 · Shelf ownership | PASS | packages/ui/src/npc-gift-view.ts:30–40 checks world seed, week, tile and the ordered unsold definitions and prices. Real purchases retained Sold rows. All 25 cross-world loads and 10 same-world rollbacks returned exactly the loaded offers with no stale Sold rows. |
| C4_V21 and C4_E17 | PASS | The unit case exercises both projections with four real purchases per world. The browser case first establishes four Sold rows, imports a second save on the same page, asserts the empty text and zero sold/list rows, then compares the complete exported state. The JSON step preserved all content in the tested load. |
| Scope | PASS | Fetched PR ref and tree matched twice-checked pins. Two commits, 93968921 and d3641ba2, changed only the two approved UI helpers and three C4 tests, +65/−16. All three tests are absent from main. Both git diff --check runs against TASK-47 and main exited 0. |

## Independent checks

Node 24.22.3 source probes exited 0 on the inspected head. An in-memory loader resolved TypeScript type imports, workspace aliases and JSON.

- Repeated the seed-109 Mouth Gag case with opening obedience 49 and 50. Both lines estimated about 25%. END_WEEK raised obedience to 50 and 51 respectively. The piece came off in the first run and stayed in the second. Correction 12.1 explicitly distinguishes the current estimate from the later roll.
- Started week-one towns 42 and 109 with 100 Money and an enabled slum-1 Drug Store. Saved each stage from zero through four BUY_SHELF commands. Passed the retained shop rows through prepareCharacterLifeLoad and drugGoods for every pair of source and destination stages across worlds, then every earlier stage in world 42. The original empty-to-empty failure now returns an empty list. Each ordinary purchase retained one more sold row.
- For the E17 load from the sold-out seed-42 shop to sold-out seed 109, the prepared revision was 5 versus 4 in the imported save. Compared the prepared state recursively with its JSON round trip using Reflect.ownKeys, array checks and Object.is for every scalar. All keys and 1,078 scalar entries matched. Only 109 null-prototype objects under outside gained ordinary object prototypes. The serialized checkpoint state also matched strictly. The supplied resume-1-delta.patch changes only the approved expected-value expression.

## Findings

No P1, P2 or P3 findings remain under Correction 12.

## Limits

The checkout had no installed dependencies. I did not rerun Vitest, lint, typecheck, build or Playwright. The independent probes exercised commands, persistence, load preparation and view functions without mounting Svelte. The supplied fix-2/resume-1-browser.txt records 55 passes, including E17 at 1280 and 1600 px, exit 0. Full smoke and the 500-seed guard bot were excluded by the task.

VERDICT: PASS
