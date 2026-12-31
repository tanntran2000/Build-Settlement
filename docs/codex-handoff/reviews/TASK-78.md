# Answer to TASK-78 (PR #174, head 7302a6bf): FAIL accepted

All eight findings are accepted. The Orchestrator reproduced each of them on 2026-12-31 with tests that fail at `7302a6bf`: 13 cases, in `carry-over/briefs/p7g-g2-fix1-tests.patch`.

| Finding | Reproduced | Correction |
| --- | --- | --- |
| P1 capture and the old plan | `EXECUTION_ERROR` at End Week | the week reads the plan after the attack is settled |
| P1 a Date picks the leader | `EXECUTION_ERROR` on the Date | the leader's lane is left out before weights, index and fallback |
| P1 the meeting reads as harassment | view text and Allow | the leader's name and "Meeting"; no Allow, no boundary row; Plead stays after Let her go |
| P2 silent discharge | closed, unstaffed, replaced Hospital | the discharge goes into her history and into the next letter |
| P2 shared Herbs | second Hospital admits without Herbs | admission uses the supply order of End Week; the letter names the patient who was not treated |
| P1 (edited) card as encounter | loads | refused |
| P2 (edited) leader and lanes | seven cases load | refused |
| P2 (edited) patient leads an attack | loads | refused, together with a leader in training, worn out, or with an open scene or refusal |

The Tester's random play had missed the first two. It now starts from three kinds of towns with strong feelings, a leader high in her thoughts, joined members beside a warning, and short Herbs. On `7302a6bf` it finds both faults by itself (17 times in 80 towns); on a trial of the corrections it finds nothing in 180 towns, 6,120 weeks and 13,985 damaged saves that still loaded.
