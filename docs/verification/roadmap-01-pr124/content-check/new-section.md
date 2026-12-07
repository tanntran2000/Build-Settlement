## Current roadmap (2026-12-07)

Owner-approved on 2026-12-07 ("duyệt Roadmap trên để tiện cho các bên theo dõi"). This section is the plan to follow; every section below it is historical.

**Status:** in development, not yet playable. The first playable build needs finished art and a finished UI/UX.

**Rules:** each item gets its own spec → plan → PR(s) and goes through G0–G6. New ideas join the back of the queue unless they fit in parallel. Completed work and its evidence are recorded in [INTERNAL_PROGRESS_TRACKER.md](INTERNAL_PROGRESS_TRACKER.md) (G6 entries).

### Done

| # | Phase | What it delivered | PRs | Finished |
|---|---|---|---|---|
| 1 | Foundation | CI, execution core, Weekly loop, Goods stock, save/continue slot | up to #56 | 2026-10-30 |
| 2 | P2 | Inside-city society: state, weekly rules, plots and buildings, End Week, UI | #58–#65 | 2026-10-31 |
| 3 | P3 | Outside city: rings, extraction, clearing, research, storage, UI | #66–#68 | 2026-11-03 |
| 4 | P8-A/B/C | City order, crisis cards, crime and per-game seed, laws and council vote | #69–#80 | 2026-11-05 |
| 5 | SOLDIER-01 | Garrison soldiers, Watch House staffing | #81–#82 | 2026-11-06 |
| 6 | UI-LEDGER-01, UI-TITLE-01 | Ledger UI shell, report letters, title screen | #83, #85, #87, #89 | 2026-11-11 |
| 7 | DATA-01 | IndexedDB game storage, validated JSON catalogs, data inspector | #90–#92 | 2026-11-13 |
| 8 | P6-A, P6-B | Items (4 rarities, Market), crafting and craft orders | #93–#98 | 2026-11-17 |
| 9 | P7-A, P7-B | NPC core and sheet; NPC acquisition (buy, hire, auction, wages, contracts) | #99–#105 | 2026-11-25 |
| 10 | Money M1–M3, IMPORT-ALERT-01 | Difficulty, Player purse, levy, robbery card, import alert | #106–#109 | 2026-11-28 |
| 11 | Mansion R1–R4 | Rooms, staff roles, Player needs, Concubine and Wife, furniture, Training Yard | #110–#113 | 2026-12-02 |
| 12 | Maintenance | Security updates (DEPS-01/02/02B/03, Dependabot #122), End Week speed (R-026), first-download size (R-033), report order (R-032) | #114–#120, #122, #123 | 2026-12-06 |

In progress: Dependabot #121 (GitHub Actions versions), the last maintenance item.

### Next, in the approved order

| Order | Item | Source of the order |
|---|---|---|
| 1 | **P7-C** NPC ↔ Player interactions | P7 split v0.2, approved 2026-11-17 |
| 2 | **P7-D** NPC intent engine and NPC ↔ NPC bonds | P7 split v0.2 |
| 3 | **P7-E** NPC ↔ city residents | P7 split v0.2 |
| 4 | **P7-F** NPC work slots (2–3 per building; Barracks training, volunteers) | P7 split v0.2 |
| 5 | **P7-G** crime chain | P7 split v0.2 |
| 6 | **P6-C** adult items (need P7 stats) | owner, 2026-11-13: P6-C after P7 |

### Queued — the owner has not set the order

- **P1** AI playtesting that exercises content, not only End Week. The owner called it the most important problem.
- **ART** pass, separate from P7. With the UI/UX it makes the first playable build.
- **Expedition** on the outside map: soldiers find items and unlock land; it needs P6 items.
- **P4** map: how outside-tile resources are allocated.
- **Handoff** (old R4): appoint a Governor, the old city becomes a Legacy city, start a new settlement.
- **New Game+** (left over from old R3).
- **P5** weekly report as a notification. To check: UI-LEDGER-01 report letters may already cover it.
- **Mobile** layout (PC first).
- **Later content** (old "Stage 2"): body stats, generations, conditioning, adult buildings (partly done in Mansion), desktop packaging and a mod loader.

### Where the old R0–R5 plan stands (Claude's reading; the owner confirms)

| Old step | Status |
|---|---|
| R0 CI | Done |
| R1 execution core | Done |
| Foundation I POP, II RES | Replaced by the P2/P3 society and Goods work |
| R3 persistence | Done through DATA-01 and save v15; New Game+ still open |
| R4 Handoff | Open (queued above) |
| R5 events | Partly done: P8-B crisis cards and per-game seed |

