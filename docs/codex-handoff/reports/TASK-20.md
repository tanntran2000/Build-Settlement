# TASK-20 · Independent G4 re-review of PR #151 · P7-E E4b fix-2

| Review record | Value |
|---|---|
| Inspected head | 0121cd446496a01f951627108728a29890161e1d |
| Tree | 7c3e2345fe551ff73133d1595e79b4342507a4c8 |
| Parent | cf39bd46bfe8eb26fa11356bffcd24ade3039390 |
| Base | a098d4d962e27c52c590fdae30a208ff6441e96b |
| Mailbox head read | deff29e18bd56a29b44abb9a14eb7fbca2c2f443 |
| UTC date / model / launch | 2026-12-22 · GPT-6 Codex · T3 Claude on TUF, resumed PR #151 thread under v1.6 |

| Check | Result |
|---|---|
| Scope | GitHub and fetched Git head agree. One commit on TASK-19, +23/−1 in NpcBodyHistory.svelte and npc-ntr.spec.ts only, as released at b588243f. The test diff adds 21 lines and matches fix2/RED.patch after newline normalization. No existing assertion changed. Full diff against main remains 16 paths. Git diff --check exited 0. |
| TASK-19 P3 | Closed. At packages/ui/src/NpcBodyHistory.svelte:95–98 the fixed column width stays intact. Only the Count heading uses nowrap. Numeric cells can break long strings with overflow-wrap anywhere. |
| Header | Count and Act each occupied one 19 px line in the isolated probe. Builder's full-app text ranges matched at 19 px at 1280 and 22 px at 1600. Header scroll and client widths were equal at both sizes. |
| Regression test | tests/e2e/npc-ntr.spec.ts:272–292 selects the exact 1000000000 and You cells in the first Mouth act row. It checks visibility after every resize, then compares cell widths and both text ranges. It restores the viewport and verifies full export parity. Both desktop cases failed on the parent as intended. All six measurements passed at head. |
| Earlier checks | No change to projection purity, masking, Earlier, how counts, History filtering, report grouping, venue guards, dispatch, refusal persistence, navigation or focus. RESET attachments still show hand and item 1. E04, RESET, HEADER, COUNT and 320/375 reflow passed in the Builder smoke log. Lazy NPC sheet and report chunks remain separate. |

## Independent layout measurement

I replayed the TASK-19 Chromium probe with each revision's component CSS, bundled Pixelify Sans at 16 px, border-box sizing and the Earlier / 1000000000 / You row. The probe exited 0. Gap means the partner text's left edge minus the number's right edge. A negative gap indicates overlap.

| Viewport (px) | Parent scroll / client (px) | Parent gap (px) | Fix-2 scroll / client (px) | Fix-2 gap (px) |
|---|---|---|---|---|
| 320 | 99 / 64 | −26.625 | 64 / 64 | 17.344 |
| 375 | 99 / 64 | −26.625 | 64 / 64 | 17.344 |
| 1280 | 99 / 64 | −26.625 | 64 / 64 | 17.344 |
| 1600 | 99 / 64 | −26.625 | 64 / 64 | 17.344 |

## Builder evidence

I decoded the raw attachments in `carry-over/p7e-e4b-local/delivery/fix2/{red,green}/browser.json` and checked the test patch with Node (exit 0). RED recorded 54 passes and only the two expected desktop failures. Those failures stopped the mobile iterations. GREEN recorded 144/144. The full app at 1600 uses a wider column than the isolated probe and improved from 116/73 to 73/73 px with a 17.609 px gap. Both 320 and 375 iterations from each desktop start matched the independent measurements.

The fix-2 relay and runner logs record 56/56 focused units, 7/7 gates, 4,843 full units, 610/610 smoke cases and 11/11 first-download checks, exit 0. First download was 209,862 B gzip, 146 B above E4a and below the 250,000 B cap.

## Findings

No open P1, P2 or P3 findings at this head.

## Limits

The prior automatic denial of a detached worktree under AGENTS.md §5 remained applicable. I inspected the fetched commit objects directly and kept the pinned checkout unchanged. My layout check used an isolated table. Full-app measurements and suite results come from the Builder relay. I did not rerun full smoke or install dependencies. Publication uses the mailbox branch's create-only GitHub operation. No code changes or merge.

VERDICT: PASS
