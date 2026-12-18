> Historical pre-run declaration from the first measurement HOLD. The NOT RUN column below describes that earlier state. Actual results are now in RED-REPORT.md and RED-RESULTS.md; the expected values below are preserved unchanged.

# Prepared RED expectations — no execution results

These 87 requirement cases are expanded from the written test tables by the report writer, not by a Vitest discovery run. There are 81 intended feature failures and six expected passing controls. All remain NOT RUN after the measurement setup HOLD. Existing untouched controls in the selected files also remain unrun. The capture-only test is separate and already passed before these edits.

| Prepared case | Expected at main | Actual | Planned assertion | Observed failing line | Duration |
|---|---|---|---|---|---|
| E2A_TIER 0→pure | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:24 | N/A — not run | N/A |
| E2A_TIER 24→pure | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:24 | N/A — not run | N/A |
| E2A_TIER 25→curious | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:24 | N/A — not run | N/A |
| E2A_TIER 49→curious | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:24 | N/A — not run | N/A |
| E2A_TIER 50→willing | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:24 | N/A — not run | N/A |
| E2A_TIER 74→willing | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:24 | N/A — not run | N/A |
| E2A_TIER 75→corrupted | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:24 | N/A — not run | N/A |
| E2A_TIER 100→corrupted | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:24 | N/A — not run | N/A |
| E2A_LEVEL highest lane / ordinal tie | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:24 | N/A — not run | N/A |
| E2A_GATE 39/39→false | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:24 | N/A — not run | N/A |
| E2A_GATE 39/40→false | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:24 | N/A — not run | N/A |
| E2A_GATE 40/40→true | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:24 | N/A — not run | N/A |
| E2A_GATE 40/41→true | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:24 | N/A — not run | N/A |
| E2A_GATE Mansion 100→false | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:24 | N/A — not run | N/A |
| E2A_CHANCE Live0,neglect2,corruption30,arousal40→21 | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:24 | N/A — not run | N/A |
| E2A_CHANCE Live25,neglect3,corruption35,arousal75→36.25 | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:24 | N/A — not run | N/A |
| E2A_CHANCE Live75,neglect20,corruption100,arousal100→70 | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:24 | N/A — not run | N/A |
| E2A_CLOSED historical Live settles only | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_CLOSED expired bond cancels plan/choice | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_SETTLE every non-event lane / Core floor | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_PLAN chance 0.099999→plan | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_PLAN chance 0.1→no plan | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_PLAN five reserved draws / part 0→mouth | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_PLAN five reserved draws / part 0.25→breast | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_PLAN five reserved draws / part 0.5→vagina | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_PLAN five reserved draws / part 0.75→ass | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_PLAN kind 25/0.499999→encounter | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_PLAN kind 25/0.5→harassment | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_PLAN kind 50/0.699999→encounter | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_PLAN kind 50/0.7→harassment | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_PLAN kind 75/0.849999→encounter | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_PLAN kind 75/0.85→harassment | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_PLAN lane weight 0→strangers | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_PLAN lane weight 10/120→r1 | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_PLAN lane weight 50/120→r2 | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_PLAN lane weight 0.999999→r2 | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_PLAN future plan/choice preserved | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_WARNING real post name / anonymous warning | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_REGULAR familiar face 0.299999→new r1 | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_REGULAR familiar face 0.3→no regular | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_REGULAR three-person cap | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_HARASS act/how mouth→kissing | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_HARASS act/how breast→groped | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_HARASS act/how vagina→groped | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_HARASS act/how ass→groped | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_HARASS bond/neglect/gain 80/3→4 | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_HARASS bond/neglect/gain 80/4→6 | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_HARASS bond/neglect/gain 60/5→4 | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_HARASS bond/neglect/gain 60/6→6 | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_HARASS bond/neglect/gain 40/9→4 | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_HARASS bond/neglect/gain 40/10→6 | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_HARASS stat/lane clamps and non-Pure stress | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_ENCOUNTER Leave hand→handjob | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_ENCOUNTER Leave mouth→oral | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_ENCOUNTER Leave breast→breastPlay | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_ENCOUNTER Leave vagina→sex | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_ENCOUNTER Leave ass→anal | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_EXTRA second draw / sum mouth/swallow/0.299999→extra | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_EXTRA second draw / sum mouth/swallow/0.3→none | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_EXTRA second draw / sum vagina/creampie/0.299999→extra | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_EXTRA second draw / sum vagina/creampie/0.3→none | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_DARK four events / city gain cap three | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_SHARED harassment | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_SHARED encounter | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_DETERMINISM reload/reversed storage | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_STREAMS old cursors / factory salts | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_PUBLIC due event / nested record ownership | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:229 | N/A — not run | N/A |
| E2A_REGULAR unequal population × Slum weights | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_REGULAR successor one existing→r2/Bram | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_REGULAR successor two existing→r3/Corwin | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_PLAN one event / ordinal warnings / stored order | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_VENUE unbuilt/0→tavern | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_VENUE unbuilt/0.499999→tavern | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_VENUE unbuilt/0.5→slum | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_VENUE built/0→tavern | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_VENUE built/1/3→brothel | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_VENUE built/2/3→slum | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_RELOAD real seeded nonempty plan | FAIL at declared feature assertion | NOT RUN | npc-ntr-week.test.ts:44 | N/A — not run | N/A |
| E2A_BASELINE zero (8 results) | PASS complete frozen main bytes | NOT RUN | npc-ntr-week.test.ts:86 | N/A — not run | N/A |
| E2A_BASELINE mansion (7 results) | PASS complete frozen main bytes | NOT RUN | npc-ntr-week.test.ts:86 | N/A — not run | N/A |
| E2A_BASELINE hall-39 (7 results) | PASS complete frozen main bytes | NOT RUN | npc-ntr-week.test.ts:86 | N/A — not run | N/A |
| E2A_BASELINE mixed (6 results) | PASS complete frozen main bytes | NOT RUN | npc-ntr-week.test.ts:86 | N/A — not run | N/A |
| W002 exact request-cap report + two NTR warnings | FAIL exact full report comparison | NOT RUN | npc-interaction-week.test.ts:38 | N/A — not run | N/A |
| 100 NPCs / 60 weeks: on-route plan feature assertion; old variant retained | FAIL at nonempty next-plan assertion in normal replay mode | NOT RUN | npc-interaction-simple.test.ts:440 | N/A — not run | N/A |
| E2A_MANSION failed move atomic; successful move clears plan/choice | FAIL at successful-entry assertion before full result comparison | NOT RUN | mansion-command.test.ts:169 | N/A — not run | N/A |
| Correction 10 positive and negative controls / pending choice | PASS letGo=false round-trip and retained exact rejection | NOT RUN | persistence/upgrade-v17.test.ts:278 | N/A — not run | N/A |
| Correction 10 positive and negative controls / pending confrontation | PASS letGo=false round-trip and retained exact rejection | NOT RUN | persistence/upgrade-v17.test.ts:278 | N/A — not run | N/A |
