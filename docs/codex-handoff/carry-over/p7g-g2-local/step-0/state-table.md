# G2 lifecycle and load contract (written before G2 product changes)

All week numbers use the sole city clock. Closing week W resolves into Planning/report week W+1. A home arrival in W+1 receives the home warning there; it is ineligible for call/betrayal during that transition. All rejected commands preserve the complete session.

| Field | Sets / clears | Together with other fields on load |
|---|---|---|
| camp.call | Forecast after existing NTR planning; stop/follow or due meeting clears; taking/departing/moving to Mansion/admitting/keeping inside/leader capture clears | Resident with raiders, hold >=20, homeWeek < call.week, Retainers' Hall, no patient/inside, leader free, no competing NTR plan/scene; current or next week only. Normal forecasting uses the current destination clock week and therefore skips this week's arrivals |
| camp.caught | Won rescue, new camp-only draw; ANSWER_LEADER clears | Same named leader exists; jailed=null, executed=false, quietUntil=null; no call/plan/event; pending answer retained through End Week |
| camp.jailed | ANSWER_LEADER jail; quiet expiry clears | Same name as leader; caught=null, executed=false, quietUntil strictly future, no call/plan/event |
| camp.executed | ANSWER_LEADER execute; quiet expiry clears | Retain the executed leader's name in leader until replacement; caught/jailed=null, quietUntil strictly future, no call/plan/event or held NPC; leader lane removed |
| camp.quietUntil | execute +16, jail +12, ransom +8; expiry clears | While future there is no call/plan/event. A jail/execution needs it; expired marker cannot retain jail/execution. Ransom retains same leader/name; replacement after jail/execution excludes previous name |
| raiders.hold | return/camp events; agreed actions/Hospital reduce; Discipline +3, meeting +5, betrayal +10 | Integer 0..100. Only a held joined NPC requires exactly 100; home NPC may be at any hold |
| raiders.haunted | return after mistreatment or hold>=60; any treatment clears below20 | At home cannot remain true below20; no rule derives it from current hold alone because source mistreatment history is not retained at home |
| raiders.homeWeek | return sets current clock, capture nulls | Household raiders always non-null homeWeek <= city week; held always null. First home week has healed=0 until a voluntary action and no pending call |
| raiders.inside | KEEP_INSIDE requires danger/free leader, AP proof; closing-week home step clears | At home; action log is this week and contains done campInside for her; cannot coexist with a call. Later agreed care may remove the danger while inside stays true until End Week, so load proves the action instead of requiring danger again |
| raiders.patient | ADMIT_NPC Hospital id; discharge / no further hold / invalid Hospital / departure / capture clears | Home NPC with hold>0, valid enabled fully staffed Hospital; patients <= level. She keeps bed and reserved post but has no effective post/Mansion work. No training, date/intimacy pending, call or NTR encounter plan |
| raiders.healed | Agreed Talk/Gift/Date/Intimacy add actual reduction capped5; home weekly step/capture/return clears | Integer0..5; >0 requires current-week successful eligible action(s), <= sum of their configured reductions. Hospital and jail bonus do not count toward own-time cap |
| raiders.scars | camp men increases to3; Hospital surgery removes one | Integer0..3, Beauty calculated from base minus5 each; never mutates base Beauty for scar surgery |
| raiders.wornOutUntil | mistreated return sets homeWeek+2 | Null or homeWeek+2, upper bound by current week+2; work gating uses sole clock. Held may carry an old past marker from an earlier stay |

## Choices I made (trial proposals)

1. Patient retains her post reservation; admission blocks assignment/promotion/training and Date/Intimacy, but permits unassignment, home move, equipment, release/sale and Talk/Gift. Admission with an active target scene, refusal or attack leadership refuses. No extra AP cost for admission/discharge or leader answer (plan only charges stop/follow/inside).
2. Replacing/pausing/un-staffing a Hospital discharges its patients atomically, retaining their home and post; reducing capacity retains patients in id order only up to level. There is no downgrade command today; impossible imported combinations are rejected.
3. A weekly Hospital batch is all-or-nothing for the Purse, using spendable Money after existing charges. An unpaid batch treats nobody, charges nothing, retains eligible admissions and prints one plain line. Operating needs enabled/full workforce/Herbs/upkeep as today's Hospital does.
4. Admission and inside cancel a future NTR encounter/call but do not settle an unrelated confrontation. Leader capture closes leader calls, plans and events immediately, before any due meeting. The existing non-leader NTR rules never schedule the leader.
5. Quiet expiry is processed before forecasting and after home treatment; jailed bonus/cost and executed Security apply for each of the promised closing weeks. No replacement-name field is needed: on expiry choose a different name before dropping the jailed/current leader.

G2.3 readings before product: retain the executed name in the existing leader record, gated by executed, so replacement can exclude it without adding save state. A new leader after execute/jail gets a fresh lane; ransom keeps the existing man/lane. Security +5 contributes to the weekly Security target through the existing order engine. Jail charges 2 before the Hospital batch; when spendable Money cannot pay 2 it charges nothing, grants no treatment bonus, and retains the fixed jail term with a letter. The +3 is once per NPC per week with any real own/Hospital treatment. Caught/quiet states cannot retain captives, calls, plans or events: a won rescue already returned or sold everyone.

These are proposed trial choices, not new owner approvals. Validator work follows this table; any unavoidable exception is recorded here and in packet.md.
