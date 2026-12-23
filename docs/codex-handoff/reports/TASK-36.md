# TASK-36 · Independent G4 re-review of PR #159 · P7-DESC D5 fix-2

| Field | Value |
|---|---|
| Inspected detached | `e3d017a3af5f5d190a5c6d30b8f68bcbe6dc3351` |
| Tree | `f7d81886841cc2d31be973ce89f6d6540f5b6aeb` |
| Parent / base | `dc11363fbbfd994d4691e1bed2bd714276c48a5b` / `89fe94f86ff8a074f2e4f21164c1aca559af3141` |
| Mailbox read | `99989828fe7cec6067d1299922f8805f768dc0e0`, refreshed to `000c618c09b0a34b03faf8b98688af8e5b8dd528` with task and protocol unchanged |
| Run | 2026-12-23 UTC · GPT-6 Codex Cloud · T3 Claude on TUF resumed TASK-34/35 thread · protocol v1.6 |
| Basis | Prior D5 documents, Correction 8.3 at `2df5b6faf624740b690c720613c980dbd906cbbc`, release at `702db34a`, reviews/TASK-35.md |

| Check | Independent result |
|---|---|
| Scope | Exact release tree, three commits on base. Fix-2 adds 26 lines and removes eight across the map and two test files. No other product delta since TASK-35. |
| TASK-35 P2 | Closed. Hover Hand from the Body tab and Escape, or focus Mouth, hover Hand, Shift+Tab and Escape. Both leave focus on Body with no article and no expanded dot. E13 covers both and the pinned case. |
| Focus | Escape from a focused card or its Open details button restores its dot. When Hand is previewed over Mouth focus, Mouth keeps focus. Perfume focus survives both preview and pin dismissal. Sidebar and document body retain focus. One sidebar interaction is noted below. |
| Other surfaces | Options and Information take Escape and leave the pinned card. City and Report hide the map, which retains its pin on return. Details has no bound map and keeps Back focused. Back returns to Hand. Switching to Skills removes the map. |
| Listener | NpcBodyMap.svelte:35–40,60–65 has one declarative window listener, no remaining section listener and no cancellation or propagation stop. Three Body → Skills → Body cycles each changed the window keydown listener count from one to zero to one. No duplicate map dismissal. |
| TASK-35 P3 | Closed. D5_T07 at packages/ui/src/__tests__/npc-descriptions.test.ts:78–84 pins slim/slight, average/even and heavy_set/full independently. All 15 seeded outputs matched, and all 30 substitutions of the other two groups differed. The unaffected-section comparison remains. |
| Regression | No remaining blocker. Clothing, marked text, upgrade notice, command previews, privacy and weekly reporting are unchanged from the preceding reviewed tree. T07 is stricter and E13 is additive. The known 100-NPC care latency remains a deferred P3 under Correction 8.5. |

| Local evidence at the inspected SHA | Exit and result |
|---|---|
| git diff --check HEAD~3 HEAD | 0 |
| npm test -- npc-descriptions npc-body-map-view describe.test character-life-observation v14-load v16-load v17-load v18-load npc-care-command acquisition-view items-view npc-ntr-view report-letters | 0 · 358/358 across 13 files |
| npm run typecheck:ui | 0 · zero errors and warnings |
| Independent Node/Vite seeded leg comparison | 0 · variant 0, 30/30 wrong-group strings rejected by exact equality |
| In-memory production build and isolated keyboard diagnostics | 0 · observations above, including the simultaneous dismissal below |

## Findings

### P3 · Actions tooltip and card can close together

`packages/ui/src/CharacterLifeShell.svelte:105–107,206–207` and `packages/ui/src/NpcBodyMap.svelte:36–40,60`. In Planning, pin Hand and focus the sidebar Actions counter. With its tooltip visible, press Escape once. The counter hides its tooltip and the same event reaches the window, dismissing Hand. Focus stays on Actions. This is the exception to exactly one visible dismissal. Each handler runs once and neither swallows the event.

I would not block D5 on this interaction. Correction 8.3 requires card dismissal anywhere outside an open dialog, and the existing counter contract in `tests/e2e/npc-actions.spec.ts:50–54` requires tooltip dismissal with focus retained. Both hold. Add a combined regression covering this outcome. If single-layer dismissal is desired, define tooltip precedence in the plan first, then let the counter consume Escape only while its tooltip is visible and test the second press separately.

## Limits

No full smoke or 500-seed guard bot per task. Targeted offline Chromium diagnostics at 1280 px supplement the event-path review and do not certify cloud smoke or CI. Prior exhaustive clothing and mark matrices were not repeated because those implementations are identical to TASK-35. No merge or PR action.

VERDICT: PASS
