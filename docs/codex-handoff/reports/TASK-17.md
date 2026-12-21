# TASK-17 · PR #150 · P7-E E4a fix-1 · Independent G4 re-review

| Field | Value |
|---|---|
| Inspected detached | 23e22cd02dc0015c4944e10e80686a2933f8fd60 |
| Tree | 919ead50e5ced1819d3164f688499e1176b1efc4 |
| Parent reviewed in TASK-16 | f10b82d57c34663c4caa4abffed76b2290cded10 |
| Main base | f2f0227d15939bf5ff252e469b48282f17339d89 |
| Mailbox read | f0e38b16ff0ee2904130ebdd26564be3c92734ef |
| UTC date and model | 2026-12-21 · GPT-6 Codex |
| Launch | T3 Claude on TUF, resumed PR #150 thread, protocol v1.6 |
| Binding | TASK-16 references including plan 865ae9a1 and spec v0.10, plus fix release fd684991 |

## Results

| Check | Result and evidence |
|---|---|
| Scope | PASS. One commit, +57/−5. Only NpcSheet.svelte, npc-ntr-view.ts, npc-ntr-view.test.ts, npc-ntr.helpers.ts and npc-ntr.spec.ts changed. Full PR path set equals the 16-path allowlist. Both diff checks exited 0. All three test blob IDs match fix1/RED.patch. The two E06 zero-count checks moved intact. The Back locator is reused for focus inspection and activation. No prior assertion, timeout or threshold weakened. |
| P2-1 | CLOSED. At packages/ui/src/npc-ntr-view.ts:64 discovery gates the card label independently of the grid. The original Shadow reproduction returned “a man · Encounter · Week 2” with no visible level or lead. The grid retained “Strangers”. Adding strangers to discovered returned “Strangers · Encounter · Week 2”. E4A_FIX1_CARD covers the three labels. |
| P2-2 | CLOSED. packages/ui/src/NpcSheet.svelte:175–179 keys the panel on letGo. Remount resets its local mode to null. E06 opens the selector before confirmation, then checks removal of the selector, Continue and Cancel intimacy. Both widths failed on the selector in Builder RED and passed in GREEN. Independent dispatcher and projection checks retained Talk, Gift, Praise, Discipline and Order rest with four points after a paid Peek and Let her go. |
| P2-3 | CLOSED. tests/e2e/npc-ntr.spec.ts:106–124 checks Let go, the sheet and Talk while mounted. Both exact button counts must be zero before export. A visible Date or Intimacy button would produce a nonzero count. Final exported state equality remains last. |
| P3-4 | CLOSED. tests/e2e/npc-ntr.helpers.ts:79–119 measures Relationship before leaving the tab and Back before activating it. The second fixture spends all five points and has a request notice. The projection disables Intervene, Peek, Allow and Boundaries with Plead and Let her go enabled. Both desktop metric files contain 28 samples each, including two Relationship samples, Back, eight grid cells, both dialog buttons and the original three secret controls. |
| Regression | PASS. No other production changes. Revision-checked E3 dispatch, guard order, warning fallback, report plumbing, confirmation and focus trap, five-tab order, bond and Core text, empty frame and lazy sheet remain intact. No E4b, dependency, save, CI or gameplay changes. Frozen alias and missing/stale context probes passed. Builder smoke cases 362–363 passed at 320/375. NpcSheet-BUiR8tvA.js remains separate. First download 209,716 B gzip, +96 B over main and below 250,000 B. |

## Independent verification

Node 24 probe exited 0 at the inspected head. Starting from the E4a fixture, I set mind to 0, cleared discovery and confrontations, selected the strangers lane and validated the live state before and after NTR_CHOOSE with peek. I advanced the city to week 3 and ran runNtrStep with week 3 and seed 2. Week 2 report context produced Shadow. Missing and stale context returned null. Editing projected lane and permission values left the frozen, aliased source unchanged.

I checked the recorded GREEN focus metrics under carry-over/p7e-e4a-local/delivery/fix1/green-browser-artifacts at 1280 and 1600. All 56 samples passed the numeric and containment checks for text contrast ≥4.5, boundary and focus contrast ≥3, outline ≥3 px, targets ≥44×44 px, visible focus inside viewport and clipping ancestors, and no overflow. The blocked samples include the point and notice explanations.

Builder evidence under delivery/fix1 includes red-browser.json and green-browser.json (108/110 to 110/110), REPORT.md (39/39 focused units), GATES-SUMMARY.json (seven exits 0, 4,826 units and 154 architecture tests), SMOKE-SUMMARY.json (576 passed, exit 0) and FIRST-DOWNLOAD-SUMMARY.json (11 passed). Gate, smoke and size summaries match the inspected commit and tree.

## Findings

All three P2 findings and the P3 finding from TASK-16 are closed. No new P1, P2 or P3 findings.

## Limits

The checkout lacked node_modules. I used in-memory TypeScript transformation and workspace import resolution for the Node probe. I reviewed source and Builder browser evidence for DOM behavior. I did not install dependencies, rerun Vitest, lint, typecheck, build, browser smoke or bundle measurement. This review covers G4 only.

VERDICT: PASS
