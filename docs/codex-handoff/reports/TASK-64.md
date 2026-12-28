# TASK-64 · Independent G4 review of PR #169 · P7-H H2

- Inspected detached head `5d830c68c0a3458fa712b2cbf7b7e92f8d454e8d`
- Tree `4c48f25756d1cc6240025bee9b9efbdd5841469f`
- Base `e5a11fbb689f17bc386287d978df66de4a5e9847`
- Mailbox read `d63f27c6b7a862fe2e7f6b58f0519d8ed1ea109a` · protocol v1.6
- Plan and spec `5c9ba67d1dcc234ce3790a6c6d8ff6124a0b1d2e` · H2 clarifications 25–34, “Duyệt file và test H2”
- 2026-12-28 UTC · GPT-6 Codex · launched by T3 Claude on TUF

| Check at inspected head | Independent result |
|---|---|
| Scope | 10 commits, 40 product and 4 test files within H2. No dependency, fixture, CI or persistence edits. Final merge has no first-parent diff. Git diff --check exited 0. |
| Unit | `npm test -- wander outing-view shipped-data` exited 0, 243/243 in 9 files, including the 35 focused tests also run separately. |
| Data and build | All 16 registry mappings match their tables. Recursive freezing and research row-to-ID conversion retained. Mansion keeps its separate validator. No change to save/import validation or command rules found. UI build and build:regression exited 0. Vite dev startup and GET / exited 0, HTTP 200, wander JSON tracked by config. Delivery log independently supplied by Builder shows invalid meetCap stopped the build. |
| Loading and size | Production eager JS + CSS 235,322 B gzip, below 250,000. Relative to packet H2.0 234,075 B, +1,247 B. Outing code and text split. Blocking outing-text then restoring it and changing levy recovered the reminder. End Week remained available. Reopening Go out restored the failed panel. |
| Commands and numbers | Guards use simulation availability. Prices, purse, percentages, nominal suspicion changes, visits and beds trace to shared rules. Home selection, reason and command use the same resolved ID, with fallback when missing. No direct gameplay writes found. |
| Letters and copy | Two distinct visits and both gate events appeared once in the closing report. Grouping includes outcomes except for outings. Reviewed narrative and display strings against approved copy and overrides. No prohibited wording found. |
| Interaction and coverage | Production Chromium at 375 × 850, using the existing outing fixtures and import helper. Findings below. Navigation retains the 75–85 px bound for the new first panel and checks Requirements follows it. Existing cases cover single arrivals and preloaded pairs separately. |

## Findings

All paths below are under `packages/ui/src/`. All findings are new in H2 relative to the specified main base.

### P2 · A second simultaneous gate arrival stays hidden

`CharacterLifeCity.svelte:46`, `OutingPanel.svelte:16–24,68–70`. With the outing panel already mounted, only the first new ID reaches the expansion effect. The initial expansion map runs once.

Reproduced with outing.spec.ts's acquaintances() in week 2. Set suspicion to 100 on the first two women and give each a done visit entry with consecutive seq. Import, expand Go out, End Week, Plan next week, City. Both gate events appear in the report. The reminder says two, but only Aldric's card renders. After Threaten, focus correctly moves to the answer. The reminder says one and there are zero rendered husband cards. Ilwen's plain collapsed summary gives no indication that Beren is waiting. End Week will back off on the player's behalf.

Expand every newly arrived card while focusing only the first. Preserve deliberate collapses on unrelated updates. Test two arrivals with the panel already open and verify the other answer remains visible after answering either one.

### P2 · A new week retains the previous week's answers and outing result

`CharacterLifeCity.svelte:121–124`, `OutingPanel.svelte:15–16,54`, `AcquaintanceCard.svelte:10,71`. The subtree is keyed by import epoch only. Hidden City stays mounted across End Week. Local results have no week identity. Also, the outer open flag at `CharacterLifeCity.svelte:39,45–49` is only set true automatically, so it survives importing an unrelated quiet session.

Import acquaintances(1), Threaten, Talk, End Week, Plan next week, City. “Orlisse Heatherholt laughs at something you said, then looks around.” is still visible with refreshed visits. With three known women, The streets also leaves “You walk until your head is clear.” visible next week. Import makeLife() with no pending matters and Go out remains open.

Reset week-specific results and drafts on week change, or remount the panel by epoch and world week while preserving new-card focus. On epoch changes initialize the open flag from the incoming session. Assert old results disappear while the previous report remains available.

### P3 · Spending the same selected gift on another card leaves a blank selector

`AcquaintanceCard.svelte:10–12,20,58`. Add one cherry lipstick as in the P34 fixture, open two acquaintances and choose that item on both. Give it to the first. The first select returns to “Choose an item” at index 0. The other has selectedIndex −1 and no selected option. Gift is blocked correctly, but the second draft still holds the removed ID.

Clear an item selection whenever it leaves the available gift list, including consumption elsewhere. Assert both placeholders and disabled states after a shared selection.

## Limits

Targeted review only. No full smoke, full suite, CI rerun or merge. Used in-memory Chromium probes, not the entire Playwright suite. Two extra attempts to import a mismatched-week log with a nonempty outing entry failed fixture serialization before reaching the UI. No finding inferred from those inputs. No live demolition, exhaustive keyboard/contrast audit or invalid-file edit. H2.0 size baseline and invalid-build evidence are from the supplied packets. The pinned workspace was left unchanged.

VERDICT: FAIL
