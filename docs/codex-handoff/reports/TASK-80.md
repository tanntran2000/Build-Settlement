# TASK-80 · Independent G4 re-review of PR #174 · P7-G G2 fix-2

| Review | Verified value |
| --- | --- |
| UTC date, model, launch | 2026-12-31 · GPT-6 Codex Cloud · T3 Claude on TUF, resumed TASK-78 and TASK-79 |
| PR ref and feat/camp-home | 9f586f7822dd9c072bb8a71cc5049f85b0ae5fbc |
| Tree | f10fa6615d8049177f2557f829bcdad7573be1ce |
| Main and merge base | e7391919c1433bbe0f2f6e55b4f3d56c31b1d022 · whole PR 55 files, +1,400/−77 |
| Mailbox read and rechecked | 16a5e02dbc92685e5f367863b76e96d088910547 · protocol v1.6, TASK-80, answer to TASK-79 and fix-2 brief |
| Binding design | 45827d67584064d9e4426642ee97b5607aca82fa · plan through G2 points 11 and 12, spec v0.4 · “Cho sửa lượt 2 G2” |

| TASK-79 gameplay finding | Result |
| --- | --- |
| Admission after answering a scene | Closed. Replayed seed 42, week 37, Date with a strangers scene. Open returned SCENE_OPEN. Ask, Silent and Follow each allowed admission after reload. All three reloaded as patients, received treatment and advanced to a loadable Planning state. |
| Discharge lost on capture or release | Closed under point 12. With the week 33 warning, closing service-2 and reloading led to one discharge before the kidnapping. The held NPC had no patient bed. Planning release produced no discharge, as required. |
| Post changes evict discharge | Closed. The patient stays admitted while closed. Assignment refuses NPC_BUSY. With 20 history entries, End Week emitted one named line and the next week emitted none. The letter no longer reads recent history. |

| Independent check | Evidence at the reviewed head |
| --- | --- |
| Targeted tests | npm test -- camp npc-ntr lipstick npc-interaction --reporter=dot · exit 0 · 1,179 passed in 51 files, 165.63 s |
| Ordinary game vs main | Seed 80, 12 weeks each on normal and easy. All 123 commands and all step hashes matched on each difficulty. No guard failure. |
| Prepared camp | Normal seeds 80 and 174 completed 20 weeks each, 283 and 259 commands respectively. No guard failure. |
| Scope | 8b649404 to head, +47/−25 across the four approved product files and two tests. No text, tuning, dependency or CI changes. git diff --check against main exited 0. |
| Approved tests | Mailbox patch SHA-256 b6e4d8e16fd2016416bfdb4e60576285e3ccfb6acb893eed3eb06b4139b25856. Stable patch ID d77128909b72b24f3eb141de2d8311684ea40ba2 matched 6db395f2. Only the four approved product files changed in 9f586f78. |

## Gameplay and saves

I found no remaining blocker under point 11. I used the PR's homeFixture, dispatcher and persistence functions in memory. The checks below included Planning reloads between closure and End Week and again after advancing.

- Closing, removing workers, replacing with a Tavern and upgrading without adding staff all left the resident admitted until End Week. Each missing bed produced one discharge, cleared the patient field and gave no Hospital reduction. Voluntary discharge produced no forced-discharge line. Talk lowered 80 to 79 while closed. At hold 1, Talk completed recovery and cleared the bed immediately, consistent with the existing zero-hold rule.
- Reopening and restaffing, rebuilding a staffed Hospital on the same tile, or transferring to an available second Hospital each treated 80 to 72. A full destination refused HOSPITAL_FULL and retained the original patient until discharge. Closing a level 2 Hospital with two patients produced one line per person. Rebuilding at level 1 retained the first by ID and discharged the other.
- For actual staff loss during End Week, I used two Hospitals of levels 2 and 1, 60 common Luminaries, debt pressure 100 and available bound housing. The population fell to 59 and service-2 lost one of two workers. Its patient left once at hold 80. The next Planning save loaded.
- Admission cancelled the existing call. While closed the patient was absent from call and betrayal eligibility. Follow and Keep inside refused NO_CARD and NO_DANGER. Posting, promotion, training, Date, Intimacy and leading an attack refused NPC_BUSY. An attack led without her resolved after her discharge. Unassignment, valid NPC equipment, lipstick, Gift, Discipline and a Mansion move survived reloads. The weapon was recovered once on unequip.
- A closed two-bed Hospital charged nothing. With 100,000 milli-Money and 78,750 reserved by robbery, one treatment cost 12,000. The two-patient batch charged nothing and reduced neither hold. Both received treatment in a later solvent week.
- The call projection showed “Halvard · Meeting · Week 2”. Follow left Lust, Arousal, experience, body, condition, Player prints and Player Arousal unchanged. The previous capture, lane, scene and view regressions remained green. No new content issue found.

## Edited saves only · nonblocking under point 11

### P3 · Nonworking attack leader

`packages/core/src/camp/home.ts:31–32`, `packages/simulation/src/camp-command.ts:41`. After committing one guard and a resident leader, set her life.working to false. Reload and End Week succeed. Main also lacks this check. Match command eligibility on load.

### P3 · Resetting inside allows a second charge

`packages/core/src/camp/home.ts:36`. Keep her inside in week 2, clear inside by hand and reload. The command succeeds again, leaving two paid entries. Check the current log in both directions for a resident.

### P3 · Resetting healed bypasses the cap

`packages/core/src/camp/home.ts:45–48`. At hold 80, Talk twice, reset healed to zero and reload. An agreed Date and Talk left 74. Validate the logged reduction against the counter where reconstructible, allowing legitimate partial recovery.

### P3 · An impossible Hospital location can suppress danger for a week

`packages/core/src/camp/home.ts:40–43`. Setting patient to field-1 with a farm on it passed reload and excluded the NPC from betrayal until End Week cleared it. This follows the broad occupied-tile check in the brief. For later hardening, require a tile capable of hosting a Hospital while still allowing valid replacements and temporarily excessive occupancy.

### Previously recorded caught limit

I could not reproduce the reported Follow failure by setting ntr.caught alone to its configured maximum of 3. A valid week 2 call reloaded, Follow succeeded, the count stayed at 3 and the meeting reloaded. The repeated-Follow regression also passed. A different failing fixture would be needed to establish another condition.

## Limits

I reviewed the full PR using the preceding reviews, the exact fix-2 diff and fresh targeted checks. Prepared states exercised camp paths with the production switch still off. These runs do not exhaust all command orders. I used the supplied evidence for the nine prior RED cases, 7,024-unit total and 248,818 B download. I did not rerun the build or full browser smoke and make no claim about the pending smoke result. No original save loss was observed. Review only, no merge.

VERDICT: PASS
