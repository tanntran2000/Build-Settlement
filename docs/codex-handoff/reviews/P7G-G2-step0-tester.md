# P7-G G2 Step 0: Tester check of the trial

Date: 2026-12-31. Trial tree `228867cb10188a49f64c48da2237c1e000d5378c` on `main` `e7391919`; packet `carry-over/p7g-g2-local/step-0/` (`d3a367e0`). Nothing here is an owner approval.

## Results in the cloud

| Check | Result |
|---|---|
| Patch on `main` | same tree as the Builder's |
| Gates 1–7 | 7 of 7, 6,993 unit tests in 294 files |
| Full smoke, `CI=1` | 783 of 783 |
| First download | 248,639 B |
| End Week against `main`, 24 processes per engine, 4 towns | median −1.3 % to +0.2 %; `main` against its own copy within 0.6 %, so the run counts |
| Random play of the whole chain | 11,560 weeks, no violation (one line was the script's own wrong capture beside an open plan) |
| Saves with edited camp fields | 47,600 tried, 19,140 loaded and played on, no violation |
| Scripts of G1 adapted by the Builder, other seeds | no new fault; `INVALID TAKE` is the script lowering the hold of one who joined, `LEADER RESTED` is the known wrong expectation |
| Sameness with `main`, camp off | 560 weeks, 0 differences |

Betrayal in a raid when Crime is held at the value (500 seeds each): treated by the Player's own time 7.0 % at Crime 20 and 21.4 % at Crime 60; nothing done for 30 weeks 44.8 % and 78.8 %. The spec's model says 14 % and 29 %, and "about half and more".

## Faults to correct in G2

1. **A resting doctor still treats.** With `orderRest` the Hospital lead (medical 80) still gives the extra 3: hold 80 → 69 instead of 72. `runCampHomeWeek` falls back to the post when the weekly context has no lead. When the context is given, only it counts.
2. **A Hospital that did not operate says nothing.** Without Herbs nobody is treated and the report has no line. The same when a patient is discharged because the Hospital closed or lost its staff.
3. **Keep her inside covers two weeks.** The NTR step plans the coming week while `inside` is still true, so she gets no outside event next week either (0 against 16 plans in 110 pairs). `inside` must count for the closing week only.
4. **Wrong reason on admission.** `NPC_BUSY` for an NPC in training or leading the attack says that she is a Hospital patient.
5. **Order of patients** uses `localeCompare`; the other steps compare ids with `<`. One order everywhere (LAW-03).

## Open rules (owner)

- A captured leader who is never answered keeps the gang quiet for ever, free of charge. The plan allows it.
- Discipline raises the hold from 0 to 3 after a full recovery, so treatment starts again.
