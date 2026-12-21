## origin/docs/codex-handoff:docs/codex-handoff/carry-over/p7e-e3a-local/delivery/GREEN-REPORT.md

Blob 1e5f3173a5a78c240245dd6de6557bce21cd15a9; SHA256 8bb08247f98f261dc5c3c855e512d6ef83e3a66a9dc12512dd55a581e9ee7553

1:# E3a GREEN release — complete
2:
3:Model and effort: gpt-6.1-sol / xhigh.
4:
5:## Artifact
6:
7:Commit: 32946978d08775abaab7c7f78ecbf21d258c4e71
8:
9:Tree: 94f8968bf71bfd3d7ce5ca95e748078d98d964fa
10:
11:Branch and remote ref: refs/heads/feat/p7e-e3a-ntr-commands
12:
13:Verified remote SHA: 32946978d08775abaab7c7f78ecbf21d258c4e71
14:
15:Base: 618a0e9372e9496bcb6b5d7858adf40031d12794, tree a1132ace5cf36de7ed63fcad214ec5ec3c6b8628.
16:
17:The four NTR commands, paid ntrChoose log/schema/label, complete LetGo guards and weekly filters, and guard generation are implemented. Existing E2 Intervene/Peek resolution is reused. The commit changes exactly the 18 approved paths: 585 insertions and 18 deletions, 603 changed lines, below the approximate 1,500-line cap.
18:
19:## Verification
20:
21:| Check | Actual result | Evidence |
22:|---|---|---|
23:| GREEN typecheck r1 | exit 0; Svelte 0 errors and 0 warnings | runner/e3a-green-typecheck-r1.txt |
24:| GREEN lint r1 | exit 0 | runner/e3a-green-lint-r1.txt |
25:| Focused GREEN r1 | 137/137 passed, 5 files; exit 0 | runner/e3a-green-r1.txt, green-vitest-r1.json |
26:| Gate 1: diff check | exit 0 | runner/e3a-gates.txt |
27:| Gate 2: lint | exit 0 | runner/e3a-gates.txt |
28:| Gate 3: typecheck | exit 0 | runner/e3a-gates.txt |
29:| Gate 4: architecture scan | PASS, exit 0 | runner/e3a-gates.txt |
30:| Gate 5: architecture tests | 154/154 passed, exit 0 | runner/e3a-gates.txt |
31:| Gate 6: full tests | 4,724/4,724 passed, 212 files; exit 0 | runner/e3a-gates.txt |
32:| Gate 7: build | exit 0 | runner/e3a-gates.txt |
33:| CI=1 full smoke | 554/554 passed, no retries; 25.7 minutes; exit 0 | runner/e3a-smoke.txt |
34:| First-download specification | 11/11 passed, 0 skipped/flaky/unexpected; exit 0 | runner/e3a-size.txt |
35:| Regular push and remote verification | both exit 0, remote equals tested HEAD | runner/e3a-push.txt |
36:
37:The gates and smoke runner checked the exact tested HEAD and a clean worktree. The push runner required all seven passing gate exits and the passing smoke exit from this same HEAD before pushing.
38:
39:First download: **209,134 B gzip**, cap 250,000 B; headroom 40,866 B. Compared with recorded E2b.2 208,218 B, the increase is 916 B. The measured first-download files are assets/index-CecL8Jai.js and assets/index-DoJjWli4.css.
40:
41:Build emitted its existing informational chunk-size warning; all required commands exited 0. No threshold or timeout was changed.
42:
43:## Quiet and full-dispatch timing
44:
45:Both measurements passed on the first attempt. Base quiet passed round 1/12, CPU mean 4.8%, peak 8%. Candidate quiet passed round 1/12, CPU mean 2.4%, peak 8%. Both found ports 4173/4174 free. No timing rerun was needed.
46:
47:Every row uses 100 eligible NPCs, one cold full END_WEEK dispatch, 32 warmups and 200 measured samples. Base and candidate S1/S12/B input bytes match exactly. Every warmed median is strictly under 50 ms.
48:
49:| Run | Input | Median ms | p95 ms | Max ms | Cold ms |
50:|---|---|---:|---:|---:|---:|
51:| Base | S1 | 20.73605 | 22.78930 | 24.81930 | 40.48470 |
52:| Candidate | S1 | 20.23135 | 22.43110 | 24.65180 | 40.89060 |
53:| Base | S12 | 25.99580 | 29.67630 | 33.30240 | 26.80550 |
54:| Candidate | S12 | 26.19725 | 29.69570 | 32.39240 | 34.80070 |
55:| Base | B | 25.01580 | 27.56470 | 29.87500 | 28.02120 |
56:| Candidate | B | 24.45990 | 27.35020 | 28.15520 | 24.56520 |
57:
58:Full input/result SHA-256 tables, quiet samples and methodology are in TIMING.md. Raw samples and six checkpoint input files are retained alongside e3a-timing-base.json and e3a-timing.json. The frozen oracle remained SHA-256 010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834 before and after both runs.
59:
60:S1/S12 result hashes match between base and candidate. B includes LetGo NPCs and its result differs under the approved weekly filters. Every repeated result within each checkpoint/run is byte-identical.
61:
62:## Diff stat
63:
64:```text
65: packages/core/src/bonds/rules.ts                   |   2 +-
66: .../__tests__/npc-interaction-data.test.ts         |  15 ++
67: packages/core/src/interaction/invariants.ts        |   4 +-
68: packages/core/src/interaction/types.ts             |   2 +-
69: .../src/__tests__/fixtures/p7e-e2-path-diff.ts     |   4 +-
70: .../src/__tests__/guard-bot-self.test.ts           |  37 ++-
71: .../simulation/src/__tests__/guard-bot.test.ts     |   3 +-
72: .../simulation/src/__tests__/guard-bot/commands.ts |  25 +-
73: .../src/__tests__/npc-ntr-command.test.ts          | 269 +++++++++++++++++++++
74: .../src/__tests__/npc-ntr-hooks.test.ts            | 135 +++++++++++
75: packages/simulation/src/character-life-command.ts  |   7 +-
76: packages/simulation/src/household-week.ts          |   5 +-
77: packages/simulation/src/npc-arcs-week.ts           |   1 +
78: packages/simulation/src/npc-bonds-week.ts          |   4 +-
79: packages/simulation/src/npc-interaction-command.ts |   3 +
80: packages/simulation/src/npc-interaction-week.ts    |   9 +-
81: packages/simulation/src/npc-ntr-command.ts         |  76 ++++++
82: packages/ui/src/report-labels.ts                   |   2 +-
83: 18 files changed, 585 insertions(+), 18 deletions(-)
84:```
85:
86:## Release history and environment
87:
88:The r1 supplied script fixed only the SELL fixture input by building its required Slave Market. Its verified script SHA-256 was 4B4149A094D2E7A271420D44DE3DBAC1B18C7CA160622160DBEF7BBBCC4E09E1. No assertion or expected value changed. The resulting test's LF-normalized SHA-256 is 7be64389d4e4c492b0466f3809c082430f4fc7263f99f80b956a8bfc7f2bd11f.
89:
90:r2 cleared EOL-only status through the authorized three-path checkout. Its log is runner/e3a-eol-clear.txt. Owner-approved r3 skipped the completed one-time candidate transition. timing-worktree.cjs was not run in r3 and must not be rerun from the candidate. No product, test or helper file changed in r3.
91:
92:Historical RED and HOLD evidence is preserved in red-accepted/, green-hold-1/, green-hold-2/, green-hold-3/ and runner/released/. These historical failures were explicitly released; the final release evidence is the passing exact-head gates/smoke/size/push logs listed above.
93:
94:Worktree retained at C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e3a for Tester review and the next separately released stage. No cleanup or deletion was performed; storage reclaimed during this GREEN release: 0 B. Other checkouts and the earlier E2b.2 drafts were not changed. No stash, reset, clean, force push, merge or PR was performed.
95:
96:## Delivery and relay
97:
98:C:/Users/ADMIN/.t3/local-drafts/p7e-e3a/delivery
99:
100:T3 Claude can relay p7e-e3a/ to docs/codex-handoff under carry-over/p7e-e3a-local/, add/overwrite only. Builder work stops here; the Orchestrator handles the Tester pass and later PR.
101:

## origin/docs/codex-handoff:docs/codex-handoff/carry-over/p7e-e3b-local/STEP0-CHECK.md

Blob b004a034cad458d8ae9eed769bef5103a33dbdfc; SHA256 ef56429326b6eec6481d73d1b64334a24f7eb52e28f7b33f2973e26046a31cb9

1:# E3b Step 0 check
2:
3:Base: 2fdff2207835a671d79148fab1f1e50530054825, tree 94f8968bf71bfd3d7ce5ca95e748078d98d964fa. Fetch matches the brief; main has not moved from its expected tip. This tree equals tested E3a 32946978. Execution environment: TUF, existing main checkout plus the assigned new E3b worktree.
4:
5:The binding E3 24-path union and Correction 18 are at plan 50ff8de5, docs/superpowers/plans/2026-12-17-p7e-ntr-route.md; spec v0.10 and original E3 Step 0 remain binding. E3a's four commands, log, complete LetGo, guards, lists and weekly filters are already present. They are protected controls, with no E3b product edits to those completed modules.
6:
7:## Allowlist and reasons
8:
9:The 15 exact paths in allowlist.json are a subset of the approved 24. Product entries are planned GREEN paths and remain untouched in this RED turn.
10:
11:| Path | Reason |
12:|---|---|
13:| packages/core/src/interaction/rules.ts | Add the existing data-driven tier consent term while on route and not LetGo; preserve rounding, clamps and stable factors. |
14:| packages/simulation/src/npc-interaction-command.ts | Direct refusal stream, common completed-intimacy body append/extras, date venue/history and pending venue replay. |
15:| packages/core/src/interaction/types.ts | Optional date-only pending venue; no change to existing ntrChoose or seven InteractionAction values. |
16:| packages/core/src/interaction/invariants.ts | Validate optional date venue while preserving old four-key pending records and the paid-log rules. |
17:| packages/core/src/data/npc-interaction.json | Date history venue template only; no numeric catalog change. |
18:| packages/core/src/data/validate.ts | Require the date template's {venue} token with an exact diagnostic. |
19:| packages/core/src/interaction/__tests__/npc-interaction-data.test.ts | Approved exact catalog/template pins and optional-pending schema matrix. |
20:| packages/simulation/src/__tests__/npc-interaction-consent.test.ts | Independent exact body expectations in the existing completion helper, preserving full-state assertions. |
21:| packages/simulation/src/__tests__/npc-interaction-week.test.ts | W004's completed request body append, preserving Earlier/Strangers rows and every other expected field. |
22:| packages/simulation/src/__tests__/npc-ntr-c14.test.ts | Approved C15_F1 successful-force hand body pin only; all other route/stream cases stay. |
23:| packages/simulation/src/__tests__/npc-ntr-hooks.test.ts | Append E3b tier, refusal, body, extra, venue, reload and ownership tests; keep all E3a cases. |
24:| packages/simulation/src/__tests__/npc-ntr-command.test.ts | Add TASK-14 P3 E3B_RELOAD_PLEAS; no edit to E3a assertions. |
25:| packages/simulation/src/__tests__/guard-bot/commands.ts | Later GREEN date-venue generation for built Brothel; 52-command list unchanged. |
26:| packages/simulation/src/__tests__/guard-bot-self.test.ts | Date venue generation/schema control; preserve the E3a list, tapes and four-command assertions. |
27:| packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts | Comparison-base metadata only, 2fdff220/94f8968b. Oracle and checkpoint construction unchanged. |
28:
29:## Every E3b before/after row re-pinned
30:
31:All file/line references below are against the pinned base; short simulation paths are relative to packages/simulation/src/.
32:
33:| Pin/route | Before at 2fdff220 | Approved after |
34:|---|---|---|
35:| Tier consent | core/src/interaction/rules.ts:58–78, terms end at privacy/repeat | on-route, non-LetGo Curious −5 / Willing −10 / Corrupted −20 on date and intimacy; outside ties factor; existing clamp/rounding/order retained. Boundary Live 24/25, 49/50, 74/75, highest regular, closed-gate and LetGo controls. |
36:| Corrupted refusal | npc-interaction-command.ts:194–197, only act:<week>:<seq>:consent | direct eligible Corrupted intimacy first uses ntr-refuse:<week>:<npcId>:<seq> draw 1, strict <0.25; hit appends the existing paid refused/pending transaction. Miss continues the existing consent stream. No draw for Date, request, Force/Accept, lower tiers, closed gate, LetGo or unavailable commands. |
37:| Common body completion R06 | npc-interaction-command.ts:44–74; callers :143, :196 and household-week.ts:142 | one independent body append per completed voluntary/forced/request intimacy; preserve XP, counters, history, needs and force costs; Accept/refusal/failed Force write no body. Every NPC remains independently detached. |
38:| Body mapping and extras | core/src/ntr/body.ts:29–41 already supports safe transactional addBody; data/npc-ntr.json:329–350 holds mapping/extras | hand→handjob, mouth→oral, breast→breastPlay, vagina→sex, ass→anal, partner player and how together. Mouth/vagina reserve ntr-extra draw 1 and use draw 2 with strict <0.3; no extra stream on other parts. Same-week completions intentionally reuse the same keyed draw. Base/extra overflow rolls back the complete action. |
39:| Brothel Date | npc-interaction-command.ts:49–53 always applies Tavern hobby; :114–116 requires an operating Tavern; :170–178 parses old fields only | optional date venue tavern/brothel; default Tavern behavior and NO_TAVERN stay exact. Brothel needs a built building (including disabled/zero-worker), NO_VENUE otherwise; no hobby match there, roleplay still applies. Unknown/inapplicable venue is INVALID_COMMAND. |
40:| Pending venue R05 | core/src/interaction/types.ts:11; invariants.ts:36–41; refusal completion npc-interaction-command.ts:143 | optional date-only venue; old four-key record is preserved byte-for-byte and semantically Tavern; Brothel refusal/Force retains Brothel through JSON/store reload. Answering an already-paid Date does not recheck the building (C032). |
41:| Date history/catalog | core/src/data/npc-interaction.json:29; validate.ts:1324–1325; interaction-data.test.ts:11,68,82,145 | history.date becomes You spent time together at the {venue}.; default output remains the old Tavern sentence, Brothel names Brothel. Require token with npc-interaction.json#history.date: expected {venue}. All other catalog values stay exact. |
42:| Existing completed-state pins | npc-interaction-consent.test.ts:119–125 shared expected helper, C014 :138–139 and C039 :267–268 | independently build the new body acts/how plus keyed extras in expected state; keep whole-state equality and every old field/cost. |
43:| Existing request pin | npc-interaction-week.test.ts:43–45 W004 | append ass.acts.anal.player and one together to the existing generated body; preserve Earlier/Strangers counts, no-roll check, action log and source bytes. |
44:| Existing force route pin | npc-ntr-c14.test.ts:67–94 C15_F1 | add exact handjob/player 1 and how together 1/cheating 0/shared 0, preserving affection35, route clearing and all prior expected effects. C14_F1 is Decline and remains unchanged. |
45:| Guard dates | guard-bot/commands.ts:346–355 | add optional date venue generation while preserving all 52 existing command types and budgets; new self-test covers built Brothel availability and successful generated application. |
46:| TASK-14 reload coverage | npc-ntr-command.test.ts:247–252 currently Allow-only, pleas remains 0 | append E3B_RELOAD_PLEAS with two cards, Plead then Allow, pleas=1 across portable/store reload and equal next resolution. Existing E3A_RELOAD is unchanged. |
47:| Timing metadata | fixtures/p7e-e2-path-diff.ts:216–217 currently 618a0e93/a1132ace | metadata only → 2fdff2207835a671d79148fab1f1e50530054825 / 94f8968bf71bfd3d7ce5ca95e748078d98d964fa. MAIN/TREE/oracle pins, S1/S12/B bytes, timers, 32/200 samples and 600000 timeout are unchanged. |
48:
49:## Changed and missed pins/routes
50:
51:E3a moved the direct consent call from old line188 to194 and inserted LetGo guards at availability/Force; R01–R04 and R07–R08 are already implemented. R05 and R06 remain the E3b work above. No further product path, save key, draw/suffix, numeric tuning value, body shape, dependency or ruleset change was found.
52:
53:The only new coverage requested after the original Step 0 is TASK-14 P3. It exercises behavior already implemented in E3a/persistence, so E3B_RELOAD_PLEAS is explicitly a protected passing control in the RED inventory. The new E3b feature targets must fail; existing controls and new negative/unchanged-behavior controls must pass. No existing assertion is weakened or edited for that control.
54:
55:The source graph p7e_e2b2_green is from 2026-12-19 and points to the removed E2b.2 checkout. Coverage reports every relevant production path missing and test subtrees excluded. These findings were therefore verified against source from the E3a worktree with the exact same tree as this base; no graph-completeness claim or reindex was used.
56:
57:An initial exploratory lookup guessed a non-existent docs/p7-npc-design/PLAN.md path. The correct binding Plan path was discovered and read; this was not a brief/test/product failure and changed nothing.
58:
59:## Estimate and decision
60:
61:Updated central estimate: about 650 changed lines, range 520–850 (roughly 95 product, 550 tests and 4 timing metadata lines). The extra TASK-14/control/schema/edge coverage is included. This remains below the approximately1,500-line owner checkpoint.
62:
63:No new owner decision is required by this source check. Continue to the assigned setup and RED only. No product change, commit, push, stash, reset, clean or deletion is authorized in this turn.
64:

## origin/docs/codex-handoff:docs/codex-handoff/carry-over/p7e-e3b-local/delivery/GREEN-REPORT.md

Blob dd37b8dc985ffec42c6e7f35e7ceee123223e4c3; SHA256 4e90830c0ed5ff45f0c361f363ced2809fae07de2121e5a33c41cef1701ab12f

1:# E3b GREEN release — complete
2:
3:Model and effort: gpt-6.1-sol / xhigh.
4:
5:## Tested artifact and scope
6:
7:Commit: 349a776e90b6136dc47260a60622b38cb4d74518
8:
9:Tree: df062e6d5118213d96fb3c999c4e23c7f9d64862
10:
11:Branch and verified remote ref: refs/heads/feat/p7e-e3b-ntr-consent-body
12:
13:Remote SHA: 349a776e90b6136dc47260a60622b38cb4d74518
14:
15:Base: 2fdff2207835a671d79148fab1f1e50530054825, tree 94f8968bf71bfd3d7ce5ca95e748078d98d964fa.
16:
17:The release implements the approved E3b tier consent terms; keyed Corrupted refusal with saved seq; the shared Player body append and extras; Brothel Date and optional pending venue replay; date history template/validator; and guard date-venue generation. Voluntary, forced and request completion share the body writer; overflow rolls back the detached transaction. Existing per-NPC copies are retained for R-038.
18:
19:All eight accepted RED files matched the released LF-normalized hashes at preflight. No test assertion changed after RED. Product/support changes are limited to the other seven paths in the 15-path allowlist. The final commit contains exactly those 15 paths: 365 insertions, 27 deletions, 392 changed lines. There are no new product/test files, new dependencies, tuning values, save keys beyond the approved optional venue, body shape changes or salt suffixes.
20:
21:## Actual verification
22:
23:| Check | Result | Evidence |
24:|---|---|---|
25:| Precommit typecheck | exit 0; Svelte 0 errors, 0 warnings | runner/e3b-green-typecheck.txt |
26:| Precommit lint | exit 0 | runner/e3b-green-lint.txt |
27:| Precommit focused GREEN | 306/306 passed, 7 files; exit 0 | runner/e3b-green.txt, green-vitest.json |
28:| Gate 1: diff check | exit 0 | runner/e3b-gates.txt |
29:| Gate 2: lint | exit 0 | runner/e3b-gates.txt |
30:| Gate 3: typecheck | exit 0 | runner/e3b-gates.txt |
31:| Gate 4: architecture scan | PASS, exit 0 | runner/e3b-gates.txt |
32:| Gate 5: architecture tests | 154/154 passed, exit 0 | runner/e3b-gates.txt |
33:| Gate 6: full suite | 4,794/4,794 passed, 212 files; exit 0 | runner/e3b-gates.txt |
34:| Gate 7: build | exit 0 | runner/e3b-gates.txt |
35:| CI=1 full smoke | 554/554 passed, one worker, no retries; 25.3 minutes; exit 0 | runner/e3b-smoke.txt |
36:| First-download specification | 11/11 passed, 0 skipped/flaky/unexpected; exit 0 | runner/e3b-size.txt |
37:| Regular push and remote verification | both exit 0, remote equals tested HEAD | runner/e3b-push.txt |
38:
39:The focused GREEN run preceded the commit, as directed. The gates and full smoke then ran at the committed HEAD above and verified a clean worktree. Before pushing, the shared runner required seven passing gate exits and the passing full-smoke exit from that exact HEAD.
40:
41:First-download gzip: **209,620 B**, below the 250,000 B cap, with 40,380 B headroom. The E3a measurement was 209,134 B, so the increase is 486 B. Measured initial files: assets/index-Cxqd0Vgf.js and assets/index-DoJjWli4.css.
42:
43:The build's informational chunk-size warning and Node color-environment warnings did not change exits. No timeout, threshold or retry setting was changed.
44:
45:## Quiet and timing
46:
47:Base quiet passed round 1/12: samples 19,1,0,0,15%; mean 7.0%, peak 19%, no listeners on 4173/4174. Candidate quiet passed round 1/12: samples 15,10,2,3,0%; mean 6.0%, peak 15%, no listeners.
48:
49:The base transition and candidate transition each ran exactly once, with no rerun or EOL recovery. The candidate checkout produced its own working EOL; no LF snapshot was written back. The transition state is recorded in timing-worktree-context.json.
50:
51:Base timing and candidate timing both exited 0 on their first measured runs. Every warmed full-dispatch median is strictly under 50 ms. Each row uses 100 eligible NPCs, one cold full END_WEEK dispatch, 32 warmups and 200 measured samples. Cloning, validation, logging and output hashing remain outside the timer. The cap applies to warmed medians; cold values are reported separately.
52:
53:| Run | Input | Median ms | p95 ms | Max ms | Cold ms |
54:|---|---|---:|---:|---:|---:|
55:| Base | S1 | 20.99040 | 23.56850 | 26.22580 | 51.98100 |
56:| Base | S12 | 27.04950 | 30.88220 | 32.78650 | 28.95630 |
57:| Base | B | 25.70935 | 28.95490 | 32.23280 | 25.62850 |
58:| Candidate | S1 | 21.54540 | 24.03290 | 27.28300 | 45.74520 |
59:| Candidate | S12 | 28.86235 | 34.99260 | 39.48770 | 39.12980 |
60:| Candidate | B | 25.74025 | 28.55500 | 29.65970 | 31.55490 |
61:
62:| Input | Identical input SHA-256 | Base result SHA-256 | Candidate result SHA-256 |
63:|---|---|---|---|
64:| S1 | fe0e784d48b78b62c879240420664dba3a68d63d0fd80987ca0d430b1a5b00e0 | 3796bd2c318ad1361bf9ff8b65dc2a2b8b1e1d3fd30f07f022b01470731a567e | 3796bd2c318ad1361bf9ff8b65dc2a2b8b1e1d3fd30f07f022b01470731a567e |
65:| S12 | 6785fc12317eb107663bc329e2f25cb0f597dd8cd27870599c1d19838f9f8f46 | f77407b830bbd928373ed9e4927e14b3d06e4d18cd657bdb959f2c9d2defdc72 | f77407b830bbd928373ed9e4927e14b3d06e4d18cd657bdb959f2c9d2defdc72 |
66:| B | 5e6bfc07cd875e9a1f5aa23fd930957dd2d48e7990d05a679e9b670e4f07881a | 738748c71dbb888bb0da8cda8ce53788c67ad595e58ca466281acbebf6744547 | 738748c71dbb888bb0da8cda8ce53788c67ad595e58ca466281acbebf6744547 |
67:
68:All three input bytes and result hashes match between base and candidate. Every repeated result within each checkpoint/run has its single recorded result hash. The frozen oracle remained SHA-256 010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834 before and after both measurements.
69:
70:TIMING.md has the methodology and full table. e3b-timing-base.json, e3b-timing.json and their six input companions retain the raw samples and exact checkpoints. Evidence: runner/e3b-timing-base-prepare.txt, e3b-quiet-base.txt, e3b-timing-base.txt, e3b-timing-candidate-prepare.txt, e3b-quiet-candidate.txt and e3b-timing.txt. No timing rerun was used.
71:
72:## Diff stat
73:
74:```text
75: packages/core/src/data/npc-interaction.json        |   2 +-
76: packages/core/src/data/validate.ts                 |   6 +-
77: .../__tests__/npc-interaction-data.test.ts         |  21 +-
78: packages/core/src/interaction/invariants.ts        |   4 +-
79: packages/core/src/interaction/rules.ts             |   6 +-
80: packages/core/src/interaction/types.ts             |   2 +-
81: .../src/__tests__/fixtures/p7e-e2-path-diff.ts     |   4 +-
82: .../src/__tests__/guard-bot-self.test.ts           |  15 ++
83: .../simulation/src/__tests__/guard-bot/commands.ts |   9 +-
84: .../src/__tests__/npc-interaction-consent.test.ts  |  12 +
85: .../src/__tests__/npc-interaction-week.test.ts     |   2 +-
86: .../simulation/src/__tests__/npc-ntr-c14.test.ts   |   1 +
87: .../src/__tests__/npc-ntr-command.test.ts          |  12 +
88: .../simulation/src/__tests__/npc-ntr-hooks.test.ts | 252 ++++++++++++++++++++-
89: packages/simulation/src/npc-interaction-command.ts |  44 ++--
90: 15 files changed, 365 insertions(+), 27 deletions(-)
91:```
92:
93:## Retained evidence and environment
94:
95:Accepted RED evidence is preserved in red-accepted/. The earlier setup HOLD is preserved in setup-hold-1/ and runner/released/; it was released by 99bf20eb, and the oracle repair passed before baseline/RED. The accepted RED had 236/236 baseline, then 306 total tests: 58 intended failures and 248 protected passes. The final GREEN makes all 306 pass.
96:
97:This GREEN release had no failure, repair, test edit or transition rerun. No stash, reset, clean, deletion, branch/worktree removal, force push, merge or PR was performed. Storage reclaimed during GREEN: 0 B.
98:
99:The worktree C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e3b is retained for Tester review and any separately released next stage. Existing main, city and E3a checkouts and drafts were not changed. No new auxiliary environment was created during GREEN.
100:
101:## Delivery and relay
102:
103:C:/Users/ADMIN/.t3/local-drafts/p7e-e3b/delivery
104:
105:T3 Claude can relay p7e-e3b/ to docs/codex-handoff under carry-over/p7e-e3b-local/, add/overwrite only. Builder work ends here; the Orchestrator handles Tester review and any later PR.
106:

## origin/docs/codex-handoff:docs/codex-handoff/carry-over/p7e-e2b2-local/STEP0-HOLD.md

Blob e64f5806733c355f624ec2ecd6c8782ddb347d5c; SHA256 59a0180e5db131e66da72a7279d9e7aeceb2dbc035c02f656d1b559a226aba33

1:# E2b.2 Step 0 — HOLD
2:
3:## Owner decisions
4:1. **Timing comparison base — A recommended.** A: compare the identical S1/S12/behaviour checkpoint inputs against E2b.1 merge `000cf9744f44da28df01acddae0e29151889d37e` (tree `3874891e8cffe9586fbbb1c42a69490280edc64f`). This isolates the E2b.2 increment and matches its required product base. B: keep C16.4's literal `d1265edd102df4185ddf4a36d9517952ca05f367` (tree `f837c758c9c4b284ebe63e7e1d438ab4d3a4336f`), measuring E2b.1 + E2b.2 together. Both retain the bounded 100-eligible-NPC behaviour checkpoint, identical input bytes at base/candidate, cold sample, 32 warm-ups, 200 samples, median/p95/max, strict warmed median <50 ms, the existing 600000 ms timeout and unchanged oracle. The runner's product base remains 000cf974 under either option. No timing ran; A is a recommendation, not a substituted owner approval.
5:
6:## Authority, base and boundaries
7:Builder: **gpt-6.1-sol / xhigh**, T3 Code, TUF Windows, 2026-12-19. Requested stage: Step 0 only, brief `d9fb3b05ef9baf380d5d6285d41fffa6046dddcd:docs/codex-handoff/carry-over/briefs/e2b2-step0-tuf.md`.
8:
9:Owner authority carried by the brief, verbatim: **"Duyệt gửi E2b.2 Step 0"**, **"Duyệt cả 5 theo A"**. Quiet settings are already approved, verbatim: **"Duyệt ngưỡng 30/50"**. Correction 16 approved the 19-path union, long-contact contract, two report text keys and split. These settled choices are not requested again.
10:
11:| Binding | Current committed identity / inspection |
12:|---|---|
13:| origin/main, checked before and after fetch | `000cf9744f44da28df01acddae0e29151889d37e`; tree `3874891e8cffe9586fbbb1c42a69490280edc64f`; main did not move |
14:| Plan, full Git read | `origin/docs/p7-npc-design:docs/superpowers/plans/2026-12-17-p7e-ntr-route.md`; blob `dae6040d5c7e7caa23465c446dda290a9df64e28`, same as 9e870f8b despite tracking branch advancing to bdb2668b |
15:| Spec v0.10, full Git read | `f4cb4d43:docs/superpowers/specs/2026-12-17-p7e-ntr-route-design.md`; blob `b176fd1d21abcc8dcbbef8cb02850f52f4037e39` |
16:| Earlier E2b Step 0 | `8c25605:docs/codex-handoff/carry-over/p7e-e2b-local/`; every E2b.2 row carried forward/re-pinned; all 51 earlier source blobs compared, 44 identical and 7 replaced |
17:| E2b.1 delivery | `9fa8e026:docs/codex-handoff/carry-over/p7e-e2b1-local/`; README, GREEN report/config and current long-contact source/tests read; r4 direct repair brief read |
18:| Governance | `origin/main:AGENTS.md` blob `d5278f3007b3ee4ea09bc3e3770524fab99e1481`, Hard Laws and §§4–6 read |
19:| Assigned checkout | `C:/Users/ADMIN/Desktop/Thông tin/Build-Settlement`, canonical `D:/Thong_Tin/Build-Settlement`; HEAD `663446807cbae2acd9fcf41391b8e694f3754beb`, branch `docs/worktree-storage-rules`; not switched |
20:
21:No product/test edit, branch/worktree creation, install, build, test, server, commit, push, PR or merge occurred. The only Git-checkout mutation was the authorized step 8 removal. Drafts/config are under `C:/Users/ADMIN/.t3/local-drafts/p7e-e2b2/` only. The runner was not executed.
22:
23:## Nine requested items
24:| Item | Result |
25:|---|---|
26:| 1 Allowlist | Nineteen paths: twelve untouched remaining paths + all seven E2b.1 paths needed again, each reason in BEFORE-AFTER.md. No additional path; frozen oracle excluded. |
27:| 2 Pins | Current-main changed assertions, whole-catalog literals, post maps, report arrays, long-contact C16_/E2B1_ controls, guard schema/fixed baselines and measurement fixture listed with numbered committed text. |
28:| 3 No-route proof | Oracle remains `ae891b43371614e912e3f4bac7454bff5266feb3`, 1642610 bytes, SHA-256 `010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834`; same four scenarios/28 full results, never recaptured. |
29:| 4 Route sweep | Command/load writer and caller searches rerun. Only long-contact post/Live reads changed since old sweep; command gate clears, both raw v18 recovery boundaries and downstream/UI routes remain identical. No extra product path found. |
30:| 5 Determinism | DETERMINISM.md re-pins every E2b.2 stream, work-week semantics, zero-draw distracted cut, regular 1/2/3 and E2a positions; proof is static, runtime replay deferred. |
31:| 6 Timing base | Owner decision 1 above. Remaining C16.4 protocol retained. |
32:| 7 Line estimate | Product305 + tests970 + fixtures100 = **1375** changed lines, range1200–1500. No new split required at this estimate; crossing ~1500 triggers one collected split HOLD. |
33:| 8 Housekeeping | Authorized git worktree removal and local branch deletion both exit0; detailed result below. |
34:| 9 Runner | `p7e-e2b2-run.json`: product base000cf974, branch `feat/p7e-e2b2-ntr-behaviour`, future worktree `<T3>/worktrees/Build-Settlement/p7e-e2b2`, delivery `<T3>/local-drafts/p7e-e2b2/delivery/runner`, nineteen paths, quiet mean30/peak50. Unrun; future worktree absent. |
35:
36:## Housekeeping — observed result
37:Pre-removal target: `C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b1`, HEAD `bbcdcf3e203af1c5c77bb33fd4280da0b1bc7bb1`. Its commit is an ancestor of origin/main (exit0); `git log origin/main..feat/p7e-e2b1-long-contact` is empty (exit0). Staged, unstaged and untracked status is empty (exit0); no submodule/nested repository; no other process command line references the target. Five npm workspace junctions all pointed inside this same worktree.
38:
39:Ignored paths were exactly node_modules, core/simulation/UI dist, UI node_modules, UI regression dist and test-results. The installed lock metadata matched package-lock.json. Before removal, 176 package archives from the local npm cache were integrity-verified and all 4734 installed archive files matched, with no custom package edit. Other npm files were 48 generated bin wrappers plus the reproducible Vitest results cache. Build/test outputs were retained evidence's reproducible outputs, not authored work.
40:
41:Authorized commands, sequentially:
42:~~~text
43:git worktree remove C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b1
44:exit 0; no output
45:
46:git branch -d feat/p7e-e2b1-long-contact
47:exit 0
48:warning: deleting branch 'feat/p7e-e2b1-long-contact' that has been merged to
49:         'refs/remotes/origin/feat/p7e-e2b1-long-contact', but not yet merged to HEAD
50:Deleted branch feat/p7e-e2b1-long-contact (was bbcdcf3e).
51:~~~
52:The warning compares the assigned docs checkout HEAD, not origin/main; the separate ancestor check above confirmed preservation on main. The tested merge head `055042c113aaed3fa5ed33a409dda91c1851e0d3` and main both have tree `3874891e8cffe9586fbbb1c42a69490280edc64f`.
53:
54:**Storage removed: 117913781 logical regular-file bytes (6679 files) before → 0 regular-file bytes/files after.** This counts actual removed content, excluding junction targets, not a moved folder or inferred disk-free delta. The worktree is no longer registered and the branch is deleted. Git left five dangling npm workspace junctions under the old directory; no package/source content remains. They were not force-removed. Directory/junction allocation overhead is not included in the reclaimed-byte figure.
55:
56:Protected staged evidence `C:/Users/ADMIN/.t3/local-drafts/p7e-e2b1-evidence-bbcdcf3e` is retained: **3589443 logical bytes, 148 files**. No edit, move or deletion; the owner decides its later disposition.
57:
58:Retained environments: assigned main clone (this read-only inspection), unrelated `feat-city-navigation-windows` / `feat/goods-stock-buffer` (protected prior work), and the staged E2b.1 evidence folder. Other checkouts were not changed. No E2b.2 execution worktree exists.
59:
60:## HOLD boundary
61:This handback makes Step 0 reviewable. No implementation/test/performance PASS is claimed. Resolve the timing-base choice and release the next stage through the Orchestrator. RED must compile, then GREEN/gates follow only a later authorized brief.
62:
63:Next action (under two minutes): read owner decision 1 and select timing base A or B.
64:

## origin/main:packages/ui/src/npc-sheet-view.ts

Blob 6bad25c184696b8abe219f6b281920d019c34d65; SHA256 0480c853cdfe4410850936af671a1512aa414695e75250434b2b085d84be8785

1:import { NPC_INTERACTION, NPC_HOBBIES, NPC_ORIGINS, P7A_TRIAL, P7B_TRIAL, REQUIRED_SKILLS, TRIAL_BUILDINGS, type SexPart, type WorldNpc } from '@haven/core';
2:
3:const partLabels = {
4:  hand: 'Hand', mouth: 'Mouth', breast: 'Breast', vagina: 'Vagina', ass: 'Ass',
5:} as const satisfies Record<SexPart, string>;
6:const parts = Object.keys(partLabels) as SexPart[];
7:const levelLabels = { novice: 'Novice', professional: 'Professional', expert: 'Expert' } as const;
8:
9:const eventLabels = {
10:  'post-assigned': 'Post assigned', 'post-cleared': 'Post cleared',
11:  exhausted: 'Exhausted', recovered: 'Recovered', birthday: 'Birthday',
12:} as const;
13:const groups = [
14:  { label: 'Posts', kinds: ['post-assigned', 'post-cleared'] },
15:  { label: 'Wellbeing', kinds: ['exhausted', 'recovered'] },
16:  { label: 'Milestones', kinds: ['birthday'] },
17:] as const;
18:
19:function title(text: string): string {
20:  return text.charAt(0).toUpperCase() + text.slice(1);
21:}
22:
23:function eventLabel(kind: string): string {
24:  return Object.hasOwn(eventLabels, kind)
25:    ? eventLabels[kind as keyof typeof eventLabels]
26:    : title(kind.replaceAll('-', ' '));
27:}
28:
29:const startingPast = [
30:  ...parts.map(part => ({ key: 'sex.' + part + '.outsider', label: partLabels[part] + ' · Outsider encounters' })),
31:  { key: 'partners.outsider', label: 'Outsider partners' },
32:  { key: 'brothel.customers', label: 'Brothel customers' },
33:  { key: 'act.threesome', label: 'Threesome' },
34:  { key: 'act.withNpc', label: 'With another NPC' },
35:];
36:const pastKeys = new Set(startingPast.map(row => row.key));
37:
38:function historyView({ counters, recent }: WorldNpc['life']['history']) {
39:  const counter = (kind: string) => ({
40:    label: eventLabel(kind),
41:    count: Object.hasOwn(counters, kind) ? counters[kind] : 0,
42:  });
43:  const categories: { label: string; counters: ReturnType<typeof counter>[] }[] =
44:    groups.map(({ label, kinds }) => ({ label, counters: kinds.map(counter) }));
45:  const knownPast = startingPast.filter(row => Object.hasOwn(counters, row.key));
46:  if (knownPast.length) categories.push({
47:    label: 'Starting past', counters: knownPast.map(({ key, label }) => ({ label, count: counters[key] })),
48:  });
49:  const other = Object.keys(counters).filter(kind => !Object.hasOwn(eventLabels, kind) && !pastKeys.has(kind)).sort();
50:  if (other.length) categories.push({ label: 'Other', counters: other.map(counter) });
51:  return {
52:    groups: categories,
53:    recent: recent.slice(-P7A_TRIAL.recentCap).reverse().map(({ week, kind }) => ({ week, label: eventLabel(kind) })),
54:  };
55:}
56:
57:export function buildNpcSheetView({ character, life, household, interaction }: WorldNpc) {
58:  const { quadrantSplit } = P7B_TRIAL.household;
59:  const affection = character.relationshipToPlayer.affection;
60:  const obedient = household.obedience >= quadrantSplit;
61:  const quadrant = affection >= quadrantSplit
62:    ? (obedient ? 'Devoted' : 'Willful lover')
63:    : (obedient ? 'Submissive out of fear' : 'Rebellious');
64:  const homeType = household.home === 'estate-1' ? 'mansion' : 'retainers-hall';
65:  const will = ({ id, strength }: { id: string; strength: number }) => ({
66:    label: title(id.replaceAll('-', ' ')), strength,
67:  });
68:  return {
69:    household: {
70:      status: { slave: 'Slave', servant: 'Servant', lifelong: 'Lifelong' }[household.status],
71:      home: TRIAL_BUILDINGS[homeType].name + ' (' + household.home + ')' + (household.room ? ' · ' + household.room : ''),
72:      contract: household.contract && { weeksLeft: household.contract.weeksLeft, wageMilli: household.contract.wageMilli },
73:      obedience: household.obedience, quadrant,
74:      preference: will(household.will.preference), flaw: will(household.will.flaw),
75:    },
76:    origin: NPC_ORIGINS[life.origin].name,
77:    hobbies: life.hobbies.map(id => NPC_HOBBIES[id].name),
78:    affection,
79:    jealousy: { value: character.emotions.jealousy, band: character.emotions.jealousy >= NPC_INTERACTION.consent.bands.likely ? 'High' : character.emotions.jealousy >= NPC_INTERACTION.consent.bands.uncertain ? 'Moderate' : 'Low' },
80:    weeksNeglected: interaction.weeksNeglected,
81:    skills: REQUIRED_SKILLS.map(key => ({ label: title(key), score: character.skills[key] })),
82:    stress: {
83:      value: life.stress,
84:      band: life.stress < 50 ? 'Calm' : life.stress < 80 ? 'Tired' : 'Exhausted',
85:      notWorking: !life.working,
86:    },
87:    mind: { value: life.mind, band: life.mind <= 33 ? 'Light' : life.mind <= 66 ? 'Balanced' : 'Dark' },
88:    lust: life.lust,
89:    arousal: life.arousal,
90:    beauty: life.beauty,
91:    experience: parts.map(part => {
92:      const { level, exp } = life.sexExp[part];
93:      return { label: partLabels[part], level: levelLabels[level], exp, cap: P7A_TRIAL.sexExpCaps[level] };
94:    }),
95:    history: historyView(life.history),
96:  };
97:}
98:

## origin/main:packages/ui/src/NpcSheet.svelte

Blob 1defeb83d14fb039c483501fef0ae5678baa5076; SHA256 acc29ce7bd1521e0c0ed7d6f06ad51a539663d4ca574a57fceef16a64503bbdc

1:<script lang="ts">
2:  import type { CharacterLifeSessionState, WorldNpc } from '@haven/core';
3:  import type { Snippet } from 'svelte';
4:  import { formatMilli } from './milli-format.js';
5:  import { formatLifeWeek } from './life-calendar.js';
6:  import { buildNpcSheetView } from './npc-sheet-view.js';
7:  import NpcActionsPanel from './NpcActionsPanel.svelte';
8:  import NpcBondsPanel from './NpcBondsPanel.svelte';
9:
10:  interface Props {
11:    npc: WorldNpc;
12:    session?: CharacterLifeSessionState;
13:    oncommand?: (type: string, fields?: Record<string, unknown>) => boolean;
14:    age: number;
15:    description: Snippet;
16:    notice?: Snippet;
17:  }
18:
19:  let { npc, session, oncommand, description, notice }: Props = $props();
20:  const id = $props.id();
21:  const tabs = ['Profile', 'Skills', '18+', 'History'] as const;
22:  const buttons: HTMLButtonElement[] = [];
23:  let selected = $state(0);
24:  const sheet = $derived(buildNpcSheetView(npc));
25:
26:  function onTabKey(event: KeyboardEvent, index: number) {
27:    let next: number;
28:    switch (event.key) {
29:      case 'ArrowLeft': next = (index + tabs.length - 1) % tabs.length; break;
30:      case 'ArrowRight': next = (index + 1) % tabs.length; break;
31:      case 'Home': next = 0; break;
32:      case 'End': next = tabs.length - 1; break;
33:      default: return;
34:    }
35:    event.preventDefault();
36:    selected = next;
37:    buttons[next].focus();
38:  }
39:</script>
40:
41:<div class="npc-sheet ledger-parchment" data-testid="npc-sheet">
42:  {#if notice}{@render notice()}{/if}
43:  <div class="tabs" role="tablist" aria-label="NPC sheet">
44:    {#each tabs as name, index}
45:      <button
46:        type="button"
47:        id={`${id}-tab-${index}`}
48:        role="tab"
49:        aria-controls={`${id}-panel-${index}`}
50:        aria-selected={selected === index}
51:        tabindex={selected === index ? 0 : -1}
52:        bind:this={buttons[index]}
53:        onclick={() => { selected = index; }}
54:        onfocus={() => { selected = index; }}
55:        onkeydown={event => onTabKey(event, index)}
56:      >{name}</button>
57:    {/each}
58:  </div>
59:
60:  {#each tabs as name, index}
61:    <div
62:      class="panel"
63:      id={`${id}-panel-${index}`}
64:      role="tabpanel"
65:      aria-labelledby={`${id}-tab-${index}`}
66:      hidden={selected !== index}
67:    >
68:      {#if selected === index}
69:        {#if name === 'Profile'}
70:          <dl class="rows">
71:            <div><dt>Life origin</dt><dd>{sheet.origin}</dd></div>
72:            <div><dt>Hobbies</dt><dd>{sheet.hobbies.join(' · ')}</dd></div>
73:            <div><dt>Affection</dt><dd>{sheet.affection}</dd></div>
74:            <div><dt>Jealousy</dt><dd>{sheet.jealousy.value} · {sheet.jealousy.band}</dd></div>
75:            <div><dt>Status</dt><dd>{sheet.household.status}</dd></div>
76:            <div><dt>Home</dt><dd>{sheet.household.home}</dd></div>
77:            {#if sheet.household.contract}
78:              <div><dt>Weeks left</dt><dd>{sheet.household.contract.weeksLeft}</dd></div>
79:              <div><dt>Weekly wage</dt><dd>{formatMilli(sheet.household.contract.wageMilli)} Gold</dd></div>
80:            {/if}
81:            <div><dt>Obedience</dt><dd>{sheet.household.obedience} · {sheet.household.quadrant}</dd></div>
82:            <div><dt>Preference</dt><dd>{sheet.household.preference.label} · {sheet.household.preference.strength}</dd></div>
83:            <div><dt>Flaw</dt><dd>{sheet.household.flaw.label} · {sheet.household.flaw.strength}</dd></div>
84:          </dl>
85:          <p>Weeks without your attention: {sheet.weeksNeglected}</p>
86:          {#if session}<NpcBondsPanel {session} npcId={npc.character.id} {oncommand} />{/if}
87:          {@render description()}
88:        {:else if name === 'Skills'}
89:          <dl class="rows">
90:            {#each sheet.skills as skill}
91:              <div><dt>{skill.label}</dt><dd>{skill.score}</dd></div>
92:            {/each}
93:          </dl>
94:          <h4>Stress</h4>
95:          <p>{sheet.stress.value} / 100 · {sheet.stress.band}</p>
96:          <div
97:            class="track"
98:            role="meter"
99:            aria-label="Stress"
100:            aria-valuemin="0"
101:            aria-valuemax="100"
102:            aria-valuenow={sheet.stress.value}
103:            aria-valuetext={`${sheet.stress.value} of 100, ${sheet.stress.band}`}
104:          >
105:            <span class="stress-fill" style:width={`${sheet.stress.value}%`}></span>
106:          </div>
107:          {#if sheet.stress.notWorking}<p>Not working</p>{/if}
108:        {:else if name === '18+'}
109:          <h4>Mind</h4>
110:          <p>{sheet.mind.value} / 100 · {sheet.mind.band}</p>
111:          <div
112:            class="track mind"
113:            data-testid="npc-mind-track"
114:            role="meter"
115:            aria-label="Mind"
116:            aria-valuemin="0"
117:            aria-valuemax="100"
118:            aria-valuenow={sheet.mind.value}
119:            aria-valuetext={`${sheet.mind.value} of 100, ${sheet.mind.band}`}
120:          >
121:            <span class="marker" data-testid="npc-mind-marker" style:left={`${sheet.mind.value}%`}></span>
122:          </div>
123:          <div class="mind-ends"><span>Light</span><span>Dark</span></div>
124:          <dl class="rows">
125:            <div><dt>Lust</dt><dd>{sheet.lust}</dd></div>
126:            <div><dt>Arousal</dt><dd>{sheet.arousal}</dd></div>
127:            <div><dt>Beauty</dt><dd>{sheet.beauty}</dd></div>
128:          </dl>
129:          <h4>Sex-exp</h4>
130:          {#each sheet.experience as part, partIndex}
131:            <div class="experience">
132:              <label for={`${id}-exp-${partIndex}`}>{part.label}</label>
133:              <span id={`${id}-level-${partIndex}`}>{part.level} · {part.exp} / {part.cap}</span>
134:              <progress
135:                id={`${id}-exp-${partIndex}`}
136:                aria-describedby={`${id}-level-${partIndex}`}
137:                value={part.exp}
138:                max={part.cap}
139:              ></progress>
140:            </div>
141:          {/each}
142:        {:else}
143:          <div class="history-groups">
144:            {#each sheet.history.groups as group}
145:              <section aria-label={group.label}>
146:                <h4>{group.label}</h4>
147:                <dl class="rows">
148:                  {#each group.counters as counter}
149:                    <div><dt>{counter.label}</dt><dd>{counter.count}</dd></div>
150:                  {/each}
151:                </dl>
152:              </section>
153:            {/each}
154:          </div>
155:          <h4>Recent events</h4>
156:          {#if sheet.history.recent.length}
157:            <ol aria-label="Recent events">
158:              {#each sheet.history.recent as event}
159:                <li>{formatLifeWeek(event.week)} · {event.label}</li>
160:              {/each}
161:            </ol>
162:          {:else}
163:            <p>No events recorded.</p>
164:          {/if}
165:        {/if}
166:      {/if}
167:    </div>
168:  {/each}
169:  {#if session && oncommand}<NpcActionsPanel {session} {npc} {oncommand} />{/if}
170:</div>
171:
172:<style>
173:  .npc-sheet { min-width: 0; overflow-wrap: anywhere; padding: 8px; }
174:  .tabs { display: flex; flex-wrap: wrap; gap: 8px; padding: 6px; }
175:  .tabs button { flex: 1 1 4.5rem; min-width: 44px; min-height: 44px; font: inherit; cursor: pointer; }
176:  .tabs [aria-selected="true"] { font-weight: 700; }
177:  .panel { min-width: 0; padding: 8px; }
178:  .panel[hidden] { display: none; }
179:  h4 { margin: 12px 0 6px; }
180:  p { margin: 8px 0; }
181:  .rows { margin: 8px 0; }
182:  .rows div { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 8px; padding-block: 2px; }
183:  .rows dd { margin: 0; text-align: right; }
184:  .track { position: relative; height: 12px; border: 2px solid var(--ink); background-color: var(--paper); }
185:  .stress-fill { display: block; height: 100%; background-color: var(--ink-loss); }
186:  .mind { background-image: linear-gradient(to right, #fff, #efb4c8); }
187:  .marker { position: absolute; inset-block: -2px; width: 4px; transform: translateX(-50%); background: var(--ink); }
188:  .mind-ends { display: flex; justify-content: space-between; margin-block: 4px; }
189:  .experience { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 4px 8px; margin-block: 6px; }
190:  .experience progress { grid-column: 1 / -1; width: 100%; height: 12px; accent-color: var(--ink-gain); }
191:  .history-groups { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 10rem), 1fr)); gap: 8px; }
192:  .history-groups section { min-width: 0; }
193:  ol { margin-block: 8px; padding-inline-start: 24px; }
194:</style>
195:

## origin/main:packages/ui/src/NpcActionsPanel.svelte

Blob a9b13cf02a88d8fb13aea4b1c9c3852b99e98a55; SHA256 62643429e0674bd1c38fdb224d90d36dbf4d2a87686bd91808ee68387146705f

1:<script lang="ts">
2:  import { ITEM_CATALOG, type CharacterLifeSessionState, type InteractionAction, type SexPart, type WorldNpc } from '@haven/core';
3:  import { refusalAnswerAvailability } from '../../simulation/src/npc-interaction-command.js';
4:  import { npcActionsView } from './npc-actions-view.js';
5:  import { INTERACTION_PARTS } from './npc-request-view.js';
6:  import { INTERACTION_LABELS } from './report-labels.js';
7:  export let session: CharacterLifeSessionState;
8:  export let npc: WorldNpc;
9:  export let oncommand: (type: string, fields?: Record<string, unknown>) => boolean;
10:  let mode: 'gift' | 'intimacy' | null = null;
11:  let itemId = '';
12:  let part: SexPart = 'hand';
13:  $: view = npcActionsView(session, npc.character.id);
14:  $: storage = session.city.society!.items.storage;
15:  $: if (!storage.some(row => String(row.item.id) === itemId)) itemId = storage[0] ? String(storage[0].item.id) : '';
16:  $: target = session.npcs.find(row => row.character.id === session.player.actions.pending?.npcId);
17:  $: acceptReason = view.refusal ? refusalAnswerAvailability(session, 'accept')?.message : null;
18:  $: forceReason = view.refusal ? refusalAnswerAvailability(session, 'force')?.message : null;
19:  function start(action: InteractionAction) {
20:    if (!view.buttons.find(row => row.action === action)?.enabled) return;
21:    if (action === 'gift' || action === 'intimacy') mode = action;
22:    else oncommand('NPC_ACTION', { npcId: npc.character.id, action });
23:  }
24:  function confirm() {
25:    if (!mode || !view.buttons.find(row => row.action === mode)?.enabled) return;
26:    if (oncommand('NPC_ACTION', { npcId: npc.character.id, action: mode, ...(mode === 'gift' ? { itemId: Number(itemId) } : { part }) })) mode = null;
27:  }
28:</script>
29:
30:<section class="actions" aria-label={'Actions for ' + npc.character.name}>
31:  <h4>Actions</h4>
32:  <p>Actions {view.left}/{view.budget}</p>
33:  <div class="action-list">
34:    {#each view.buttons as button}
35:      <div data-consent-action={button.band ? button.action : undefined}>
36:        <button type="button" data-npc-action={button.action} aria-disabled={!button.enabled}
37:          aria-describedby={button.reason ? 'action-' + npc.character.id + '-' + button.action : undefined}
38:          onclick={() => start(button.action)}>{INTERACTION_LABELS[button.action]} (1 action)</button>
39:        {#if button.action === 'date' && button.enabled}<p>Tavern</p>{/if}
40:        {#if button.reason}<p id={'action-' + npc.character.id + '-' + button.action}>{button.reason}</p>{/if}
41:        {#if button.band}<p data-consent-band>{button.band}</p><ul data-consent-factors>{#each button.factors ?? [] as factor}<li>{factor}</li>{/each}</ul>{/if}
42:      </div>
43:    {/each}
44:  </div>
45:  {#if mode === 'gift'}
46:    <div role="group" aria-label="Choose a gift">
47:      <h4>Choose a gift</h4><label for={'gift-' + npc.character.id}>Storage item</label>
48:      <select id={'gift-' + npc.character.id} bind:value={itemId}>{#each storage as row}<option value={String(row.item.id)}>{ITEM_CATALOG[row.item.defId].name} · {ITEM_CATALOG[row.item.defId].rarity[0].toUpperCase() + ITEM_CATALOG[row.item.defId].rarity.slice(1)} · Expires week {row.expiresWeek}</option>{/each}</select>
49:      <button type="button" aria-disabled={!view.buttons.find(row => row.action === 'gift')?.enabled} aria-describedby={view.buttons.find(row => row.action === 'gift')?.reason ? 'action-' + npc.character.id + '-gift' : undefined} onclick={confirm}>Give gift (1 action)</button>
50:      <button type="button" onclick={() => { mode = null; }}>Cancel gift</button>
51:    </div>
52:  {:else if mode === 'intimacy'}
53:    <div role="group" aria-label="Choose a part">
54:      <h4>Choose a part</h4><label for={'part-' + npc.character.id}>Intimacy part</label>
55:      <select id={'part-' + npc.character.id} bind:value={part}>{#each INTERACTION_PARTS as entry}<option value={entry.id}>{entry.label}</option>{/each}</select>
56:      <button type="button" aria-disabled={!view.buttons.find(row => row.action === 'intimacy')?.enabled} aria-describedby={view.buttons.find(row => row.action === 'intimacy')?.reason ? 'action-' + npc.character.id + '-intimacy' : undefined} onclick={confirm}>Continue (1 action)</button>
57:      <button type="button" onclick={() => { mode = null; }}>Cancel intimacy</button>
58:    </div>
59:  {/if}
60:  {#if view.refusal}
61:    <div class="refusal" role="group" aria-label={'Refusal from ' + (target?.character.name ?? 'Unknown NPC')}>
62:      <p role="status">She refuses.</p><p>{target?.character.name ?? 'Unknown NPC'}</p>
63:      <button type="button" aria-disabled={!!acceptReason} aria-describedby={acceptReason ? 'refusal-' + npc.character.id : undefined} onclick={() => { if (!acceptReason) oncommand('ANSWER_REFUSAL', { choice: 'accept' }); }}>Accept her answer</button>
64:      {#if acceptReason}<p id={'refusal-' + npc.character.id}>{acceptReason}</p>{/if}
65:      {#if view.refusal.canForce}<p data-force-band>{view.refusal.forceBand}</p><button type="button" onclick={() => oncommand('ANSWER_REFUSAL', { choice: 'force' })}>Force her</button>
66:      {:else if forceReason}<p>{forceReason}</p>{/if}
67:    </div>
68:  {/if}
69:</section>
70:
71:<style>
72:  .actions { margin-top: 16px; min-width: 0; overflow-wrap: anywhere; }
73:  .action-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr)); gap: 12px; }
74:  .action-list > div, .refusal { min-width: 0; }
75:  button, select { font: inherit; min-height: 44px; min-width: 44px; max-width: 100%; margin-block: 4px; }
76:  select { display: block; width: 100%; color: var(--text-main); background: var(--bg-tertiary); }
77:  p, ul { margin-block: 6px; } label { display: block; }
78:  :focus-visible { outline: 3px solid var(--accent-blue); outline-offset: 3px; }
79:</style>
80:

## origin/main:packages/ui/src/npc-actions-view.ts

Blob fabf384ce18a81094eb46aeb31cc6cba561f08fc; SHA256 b096c5bbb93a8de065f1116fa557931c45122e742d71ea4adbe8dab6d2f96b20

1:import { actionPointsLeft, consentChance, forceChance, INTERACTION_ACTIONS, NPC_INTERACTION, type CharacterLifeSessionState, type InteractionAction } from '@haven/core';
2:import { npcActionAvailability, refusalAnswerAvailability } from '../../simulation/src/npc-interaction-command.js';
3:
4:export function npcActionsView(session: CharacterLifeSessionState, npcId: string) {
5:  const npc = session.npcs.find(row => row.character.id === npcId);
6:  const pending = session.player.actions.pending;
7:  const target = pending ? session.npcs.find(row => row.character.id === pending.npcId) : undefined;
8:  return {
9:    left: actionPointsLeft(session), budget: NPC_INTERACTION.actionPointsPerWeek,
10:    buttons: INTERACTION_ACTIONS.map((action: InteractionAction) => {
11:      const reason = npcActionAvailability(session, npcId, action, session.city.society!.items.storage[0]?.item.id);
12:      const chance = npc && (action === 'date' || action === 'intimacy') ? consentChance(session, npc, action) : null;
13:      return { action, enabled: reason === null, reason: reason?.message ?? null,
14:        ...(chance ? { band: chance.band, factors: chance.factors } : {}) };
15:    }),
16:    refusal: pending ? { canForce: refusalAnswerAvailability(session, 'force') === null,
17:      forceBand: target ? forceChance(target).band : 'Unavailable' } : null,
18:  };
19:}
20:

## origin/main:packages/ui/src/__tests__/npc-sheet-view.test.ts

Blob 787c53e9897141e21d20b8a74fd289e7021e5d53; SHA256 03f874ffe33a988198a58d8619ef8c8988a721fb2e4a04ac8401e49c6c38dff6

1:import { DEFAULT_PLAYER_DRAFT, createCharacterLifeSession } from '@haven/core';
2:import { describe, expect, it } from 'vitest';
3:import { withNpcs } from '../../../core/src/__tests__/helpers/npcs.js';
4:
5:const modules = import.meta.glob<typeof import('../npc-sheet-view.js')>('../npc-sheet-view.ts', { eager: true });
6:
7:function project() {
8:  const module = modules['../npc-sheet-view.ts'];
9:  expect(module, 'NPC sheet projection is required').toBeDefined();
10:  return module.buildNpcSheetView;
11:}
12:
13:function generated() {
14:  const created = createCharacterLifeSession(12345, { ...structuredClone(DEFAULT_PLAYER_DRAFT), currentName: 'Ana' });
15:  if (!created.success) throw Error(created.error.message);
16:  return withNpcs(created.value, [{ week: 1, source: 'guild', slot: 0 }]).npcs[0];
17:}
18:
19:describe('NPC sheet projection', () => {
20:  it('projects the NPC profile and five skills from life and character data', () => {
21:    const npc = generated();
22:    npc.life.origin = 'frontier';
23:    npc.life.hobbies = ['reading', 'gardening'];
24:    npc.character.relationshipToPlayer.affection = 73;
25:    npc.character.skills = { management: 40, technical: 65, medical: 15, combat: 30, negotiation: 25 };
26:    const before = JSON.stringify(npc);
27:    const { origin, hobbies, affection, skills } = project()(npc);
28:    expect({ origin, hobbies, affection, skills }).toStrictEqual({
29:      origin: 'Frontier',
30:      hobbies: ['Reading', 'Gardening'],
31:      affection: 73,
32:      skills: [
33:        { label: 'Management', score: 40 }, { label: 'Technical', score: 65 },
34:        { label: 'Medical', score: 15 }, { label: 'Combat', score: 30 }, { label: 'Negotiation', score: 25 },
35:      ],
36:    });
37:    expect(JSON.stringify(npc)).toBe(before);
38:  });
39:
40:  it('projects contract, home and will and classifies the two split boundaries', () => {
41:    const npc = generated();
42:    npc.household.will = { preference: { id: 'patient', strength: 64 }, flaw: { id: 'restless', strength: 42 } };
43:    npc.household.obedience = 50;
44:    npc.character.relationshipToPlayer.affection = 50;
45:    npc.household.contract = { weeksLeft: 19, wageMilli: 2000, unpaidWeeks: 1, stressHits: 2 };
46:    expect(project()(npc).household).toStrictEqual({
47:      status: 'Servant', home: "Retainers' Hall (estate-2)", contract: { weeksLeft: 19, wageMilli: 2000 },
48:      obedience: 50, quadrant: 'Devoted', preference: { label: 'Patient', strength: 64 },
49:      flaw: { label: 'Restless', strength: 42 },
50:    });
51:    for (const [affection, obedience, quadrant] of [
52:      [50, 50, 'Devoted'], [50, 49, 'Willful lover'], [49, 50, 'Submissive out of fear'], [49, 49, 'Rebellious'],
53:    ] as const) {
54:      npc.character.relationshipToPlayer.affection = affection;
55:      npc.household.obedience = obedience;
56:      expect(project()(npc).household.quadrant).toBe(quadrant);
57:    }
58:  });
59:
60:  it('projects actual starting past as names and counts in approved order', () => {
61:    const npc = generated();
62:    npc.life.history.counters = { 'partners.outsider': 2, 'sex.hand.outsider': 4, 'act.withNpc': 1 };
63:    expect(project()(npc).history.groups.at(-1)).toStrictEqual({ label: 'Starting past', counters: [
64:      { label: 'Hand · Outsider encounters', count: 4 }, { label: 'Outsider partners', count: 2 },
65:      { label: 'With another NPC', count: 1 },
66:    ] });
67:  });
68:
69:  it('assigns the exact Stress bands and reads working independently', () => {
70:    const npc = generated(), build = project();
71:    npc.life.working = true;
72:    for (const [value, band] of [[0, 'Calm'], [49, 'Calm'], [50, 'Tired'], [79, 'Tired'], [80, 'Exhausted'], [100, 'Exhausted']] as const) {
73:      npc.life.stress = value;
74:      expect(build(npc).stress).toEqual({ value, band, notWorking: false });
75:    }
76:    npc.life.stress = 80;
77:    npc.life.working = false;
78:    expect(build(npc).stress).toEqual({ value: 80, band: 'Exhausted', notWorking: true });
79:  });
80:
81:  it('assigns the exact Mind bands and meter value', () => {
82:    const npc = generated(), build = project();
83:    for (const [value, band] of [[0, 'Light'], [33, 'Light'], [34, 'Balanced'], [50, 'Balanced'], [66, 'Balanced'], [67, 'Dark'], [100, 'Dark']] as const) {
84:      npc.life.mind = value;
85:      expect(build(npc).mind).toEqual({ value, band });
86:    }
87:  });
88:
89:  it('keeps the approved Sex-exp part order, labels and level caps', () => {
90:    const npc = generated();
91:    npc.life.sexExp.hand = { level: 'novice', exp: 17 };
92:    npc.life.sexExp.mouth = { level: 'professional', exp: 110 };
93:    npc.life.sexExp.breast = { level: 'expert', exp: 300 };
94:    npc.life.sexExp.vagina = { level: 'novice', exp: 0 };
95:    npc.life.sexExp.ass = { level: 'novice', exp: 0 };
96:    expect(project()(npc).experience).toEqual([
97:      { label: 'Hand', level: 'Novice', exp: 17, cap: 100 },
98:      { label: 'Mouth', level: 'Professional', exp: 110, cap: 200 },
99:      { label: 'Breast', level: 'Expert', exp: 300, cap: 300 },
100:      { label: 'Vagina', level: 'Novice', exp: 0, cap: 100 },
101:      { label: 'Ass', level: 'Novice', exp: 0, cap: 100 },
102:    ]);
103:  });
104:
105:  it('groups History counters and keeps the newest twenty in display order', () => {
106:    const npc = generated(), build = project();
107:    expect(build(npc).history.recent).toEqual([]);
108:    npc.life.history = {
109:      counters: { birthday: 7, 'travel-note': 3, recovered: 4, 'post-assigned': 10, exhausted: 6, 'post-cleared': 2 },
110:      recent: Array.from({ length: 20 }, (_, index) => ({ week: index + 1, kind: index % 2 ? 'birthday' : 'post-assigned' })),
111:    };
112:    const before = JSON.stringify(npc.life.history);
113:    expect(build(npc).history).toEqual({
114:      groups: [
115:        { label: 'Posts', counters: [{ label: 'Post assigned', count: 10 }, { label: 'Post cleared', count: 2 }] },
116:        { label: 'Wellbeing', counters: [{ label: 'Exhausted', count: 6 }, { label: 'Recovered', count: 4 }] },
117:        { label: 'Milestones', counters: [{ label: 'Birthday', count: 7 }] },
118:        { label: 'Other', counters: [{ label: 'Travel note', count: 3 }] },
119:      ],
120:      recent: Array.from({ length: 20 }, (_, index) => ({ week: 20 - index, label: index % 2 ? 'Post assigned' : 'Birthday' })),
121:    });
122:    expect(JSON.stringify(npc.life.history)).toBe(before);
123:  });
124:});
125:

## origin/main:tests/e2e/npc-sheet.spec.ts

Blob 82aa03b06a4659ad27ba3870078f2751fa8ec29a; SHA256 12499296d193eee86346cb2831113ad121bd4a4f1e107edd9ca81a6b22d1eb38

1:import { writeFile } from 'node:fs/promises';
2:import { expect, test, type Locator, type Page, type TestInfo } from '@playwright/test';
3:import { emptyAcquisition } from '../../packages/core/src/index.ts';
4:import { executeCharacterLifeCommand } from '../../packages/simulation/src/character-life-command.ts';
5:import {
6:  characterWindow, expectReport, exportLife, go, importLife, makeLifeWithNpcs, reportRegion, selectArea, selectPerson, tabTo,
7:} from './character-life-navigation.helpers.ts';
8:
9:const names = ['Profile', 'Skills', '18+', 'History'] as const;
10:type SheetTab = typeof names[number];
11:const desktops = [{ width: 1280, height: 900 }, { width: 1600, height: 1000 }];
12:const narrow = [{ width: 320, height: 812 }, { width: 375, height: 812 }];
13:const sheet = (page: Page) => characterWindow(page).getByTestId('npc-sheet');
14:const tablist = (page: Page) => sheet(page).getByRole('tablist', { name: 'NPC sheet', exact: true });
15:const tab = (page: Page, name: SheetTab) => tablist(page).getByRole('tab', { name, exact: true });
16:const panel = (page: Page, name: SheetTab) => sheet(page).getByRole('tabpanel', { name, exact: true });
17:
18:async function boot(page: Page, state: ReturnType<typeof makeLifeWithNpcs>) {
19:  await page.goto('/?mode=world-life');
20:  await importLife(page, state);
21:}
22:
23:async function openSheet(page: Page, id: string) {
24:  await selectPerson(page, id);
25:  await selectArea(page, 'Description');
26:  await expect(sheet(page)).toBeVisible();
27:}
28:
29:async function show(page: Page, name: SheetTab) {
30:  await tab(page, name).click();
31:  await expect(tab(page, name)).toHaveAttribute('aria-selected', 'true');
32:  await expect(panel(page, name)).toBeVisible();
33:  return panel(page, name);
34:}
35:
36:function profileFixture() {
37:  const state = makeLifeWithNpcs();
38:  const npc = state.npcs[0];
39:  npc.character.occupation = 'technician';
40:  npc.character.socialClass = 'skilled';
41:  npc.traits = ['frugal', 'restless'];
42:  npc.life.origin = 'frontier';
43:  npc.life.hobbies = ['reading', 'gardening'];
44:  npc.character.relationshipToPlayer.affection = 73;
45:  npc.life.birthWeek = 2 - 50 * 40;
46:  return state;
47:}
48:
49:function reportFixture() {
50:  const state = profileFixture();
51:  const [worker, resting, birthday] = state.npcs;
52:  worker.postTileId = 'field-1';
53:  worker.life.stress = 96;
54:  worker.character.relationshipToPlayer.affection = 0;
55:  worker.life.birthWeek = 1 - worker.character.age * 40;
56:  resting.life.stress = 85;
57:  resting.life.working = false;
58:  birthday.life.birthWeek = 2 - (birthday.character.age + 1) * 40;
59:  return state;
60:}
61:
62:function historyFixture(state: ReturnType<typeof makeLifeWithNpcs>, recentCount: number) {
63:  state.npcs[0].life.history = {
64:    counters: { 'post-assigned': 8, 'post-cleared': 2, exhausted: 4, recovered: 3, birthday: 5, 'travel-note': 1 },
65:    recent: Array.from({ length: recentCount }, (_, i) => ({ week: 1, kind: i % 2 ? 'birthday' : 'post-assigned' })),
66:  };
67:}
68:
69:function adultFixture(state: ReturnType<typeof makeLifeWithNpcs>) {
70:  const { life } = state.npcs[0];
71:  life.lust = 42;
72:  life.arousal = 19;
73:  life.beauty = 76;
74:  life.sexExp.hand = { level: 'novice', exp: 17 };
75:  life.sexExp.mouth = { level: 'professional', exp: 110 };
76:  life.sexExp.breast = { level: 'expert', exp: 300 };
77:  life.sexExp.vagina = { level: 'novice', exp: 0 };
78:  life.sexExp.ass = { level: 'novice', exp: 0 };
79:}
80:
81:function rowValue(scope: Locator, name: string) {
82:  return scope.locator('dl > div').filter({ has: scope.page().getByText(name, { exact: true }) }).locator('dd');
83:}
84:
85:for (const viewport of desktops) test.describe('NPC sheet at ' + viewport.width + 'px', () => {
86:  test.use({ viewport });
87:
88:  test('Profile shows life origin, ageing, hobbies, traits and affection', async ({ page }) => {
89:    const state = profileFixture(), npc = state.npcs[0];
90:    await boot(page, state);
91:    await openSheet(page, npc.character.id);
92:    const profile = panel(page, 'Profile');
93:    await expect(tab(page, 'Profile')).toHaveAttribute('aria-selected', 'true');
94:    await expect(rowValue(profile, 'Life origin')).toHaveText('Frontier');
95:    await expect(rowValue(profile, 'Hobbies')).toHaveText('Reading · Gardening');
96:    await expect(rowValue(profile, 'Affection')).toHaveText('73');
97:    await expect(profile.getByText('Frugal', { exact: true })).toBeVisible();
98:    await expect(rowValue(profile, 'Frugal'))
99:      .toHaveText('Careful with materials. Intended: less waste where she manages. (effect not active yet)');
100:    await expect(profile.getByText('Age 49 · Mature · Background: technician · skilled · contract bound', { exact: true })).toBeVisible();
101:    await profile.getByText('Attributes', { exact: true }).click();
102:    await expect(profile.getByText(/^Health \d/)).toHaveCount(0);
103:    await expect(profile.getByText(/^Emotions:/)).not.toContainText('Stress');
104:    await selectPerson(page, 'player');
105:    const player = await selectArea(page, 'Description');
106:    await player.getByText('Attributes', { exact: true }).click();
107:    await expect(player.getByText('Health ' + state.player.character.health, { exact: true })).toBeVisible();
108:
109:    await go(page, 'city');
110:    await page.getByTestId('life-end-week').click();
111:    await openSheet(page, npc.character.id);
112:    await expect(profile.getByText('Age 50 · Granny · Background: technician · skilled · contract bound', { exact: true })).toBeVisible();
113:    await go(page, 'reports');
114:    await page.getByRole('button', { name: 'Plan next week', exact: true }).click();
115:    expect((await exportLife(page)).npcs[0].character.age).toBe(npc.character.age);
116:  });
117:
118:  test('Skills shows the five scores and independent Not working status', async ({ page }) => {
119:    const state = makeLifeWithNpcs();
120:    state.npcs[0].postTileId = 'field-1';
121:    state.npcs[0].character.skills = { management: 40, technical: 65, medical: 15, combat: 30, negotiation: 25 };
122:    state.npcs[0].life.stress = 80;
123:    state.npcs[0].life.working = false;
124:    state.npcs[1].life.stress = 80;
125:    state.npcs[1].life.working = true;
126:    state.npcs[2].life.stress = 49;
127:    await boot(page, state);
128:    await openSheet(page, state.npcs[0].character.id);
129:    let skills = await show(page, 'Skills');
130:    await expect(skills.locator('dt')).toHaveText(['Management', 'Technical', 'Medical', 'Combat', 'Negotiation']);
131:    await expect(skills.locator('dd')).toHaveText(['40', '65', '15', '30', '25']);
132:    await expect(skills.getByRole('meter', { name: 'Stress' })).toHaveAttribute('aria-valuetext', '80 of 100, Exhausted');
133:    await expect(skills.getByText('80 / 100 · Exhausted', { exact: true })).toBeVisible();
134:    await expect(skills.getByText('Not working', { exact: true })).toBeVisible();
135:    const work = await selectArea(page, 'Work');
136:    await expect(work.getByText('Not working · Post inactive at End Week.', { exact: true })).toBeVisible();
137:    await expect(work.getByTestId('npc-post-' + state.npcs[0].character.id)).toHaveText('Post: Manager — Farm (field-1)');
138:    await expect(work.getByRole('button', { name: 'Unassign', exact: true })).toBeEnabled();
139:    await openSheet(page, state.npcs[1].character.id);
140:    skills = await show(page, 'Skills');
141:    await expect(skills.getByText('80 / 100 · Exhausted', { exact: true })).toBeVisible();
142:    await expect(skills.getByText('Not working', { exact: true })).toHaveCount(0);
143:    await openSheet(page, state.npcs[2].character.id);
144:    await expect((await show(page, 'Skills')).getByText('49 / 100 · Calm', { exact: true })).toBeVisible();
145:  });
146:
147:  test('18+ shows the Mind marker and approved numeric rows', async ({ page }) => {
148:    const state = makeLifeWithNpcs();
149:    adultFixture(state);
150:    state.npcs[0].life.mind = 67;
151:    await boot(page, state);
152:    await openSheet(page, state.npcs[0].character.id);
153:    const adult = await show(page, '18+');
154:    const mind = adult.getByRole('meter', { name: 'Mind' });
155:    await expect(mind).toHaveAttribute('aria-valuemin', '0');
156:    await expect(mind).toHaveAttribute('aria-valuemax', '100');
157:    await expect(mind).toHaveAttribute('aria-valuenow', '67');
158:    await expect(mind).toHaveAttribute('aria-valuetext', '67 of 100, Dark');
159:    await expect(adult.getByText('67 / 100 · Dark', { exact: true })).toBeVisible();
160:    const track = adult.getByTestId('npc-mind-track'), marker = adult.getByTestId('npc-mind-marker');
161:    await expect(track).toHaveCSS('background-image', 'linear-gradient(to right, rgb(255, 255, 255), rgb(239, 180, 200))');
162:    const [trackBox, markerBox] = await Promise.all([track.boundingBox(), marker.boundingBox()]);
163:    expect(Math.abs(markerBox!.x + markerBox!.width / 2 - (trackBox!.x + trackBox!.width * 0.67))).toBeLessThanOrEqual(2);
164:    for (const [name, value] of [['Lust', '42'], ['Arousal', '19'], ['Beauty', '76']]) {
165:      await expect(rowValue(adult, name)).toHaveText(value);
166:    }
167:    const parts = [['Hand', 'Novice', 17, 100], ['Mouth', 'Professional', 110, 200], ['Breast', 'Expert', 300, 300],
168:      ['Vagina', 'Novice', 0, 100], ['Ass', 'Novice', 0, 100]] as const;
169:    await expect(adult.getByRole('progressbar')).toHaveCount(parts.length);
170:    await expect(adult.locator('label')).toHaveText(parts.map(([name]) => name));
171:    for (const [name, level, value, cap] of parts) {
172:      const progress = adult.getByRole('progressbar', { name, exact: true });
173:      const levelText = `${level} · ${value} / ${cap}`;
174:      await expect(progress).toHaveAttribute('max', String(cap));
175:      await expect(progress).toHaveAttribute('value', String(value));
176:      await expect(progress).toHaveAccessibleDescription(levelText);
177:      const row = adult.locator('.experience').filter({ has: page.getByRole('progressbar', { name, exact: true }) });
178:      await expect(row.getByText(levelText, { exact: true })).toBeVisible();
179:    }
180:    await expect(adult.locator('button, a, details, input, img, svg, canvas')).toHaveCount(0);
181:    await expect(adult).not.toContainText(/Intimate history|Intimacy Knowledge|Health|Not working/);
182:  });
183:
184:  test('History shows grouped counters and all twenty recent events', async ({ page }) => {
185:    const state = makeLifeWithNpcs();
186:    historyFixture(state, 20);
187:    await boot(page, state);
188:    await openSheet(page, state.npcs[0].character.id);
189:    const history = await show(page, 'History');
190:    const groups = [
191:      ['Posts', ['Post assigned', 'Post cleared'], ['8', '2']],
192:      ['Wellbeing', ['Exhausted', 'Recovered'], ['4', '3']],
193:      ['Milestones', ['Birthday'], ['5']],
194:      ['Other', ['Travel note'], ['1']],
195:    ] as const;
196:    for (const [group, labels, counts] of groups) {
197:      const region = history.getByRole('region', { name: group, exact: true });
198:      await expect(region.locator('dt')).toHaveText([...labels]);
199:      await expect(region.locator('dd')).toHaveText([...counts]);
200:    }
201:    await expect(history.getByRole('list', { name: 'Recent events', exact: true }).getByRole('listitem'))
202:      .toHaveText(Array.from({ length: 20 }, (_, i) => 'Week 1 · Year 1 · ' + (i % 2 ? 'Post assigned' : 'Birthday')));
203:    await openSheet(page, state.npcs[1].character.id);
204:    await expect((await show(page, 'History')).getByText('No events recorded.', { exact: true })).toBeVisible();
205:  });
206:
207:  test('NPC sheet has one tab stop and linked keyboard panels', async ({ page }) => {
208:    const state = makeLifeWithNpcs();
209:    await boot(page, state);
210:    await openSheet(page, state.npcs[0].character.id);
211:    const outer = characterWindow(page).getByRole('tab', { name: 'Description', exact: true });
212:    await tabTo(page, outer);
213:    await page.keyboard.press('Tab');
214:    await expect(tab(page, 'Profile')).toBeFocused();
215:    await page.keyboard.press('Tab');
216:    await expect(panel(page, 'Profile').locator('summary').filter({ hasText: /^Attributes$/ })).toBeFocused();
217:    await page.keyboard.press('Shift+Tab');
218:    await expect(tab(page, 'Profile')).toBeFocused();
219:    await expect(tablist(page).getByRole('tab')).toHaveText([...names]);
220:    for (const name of names) {
221:      const current = tab(page, name), currentPanel = panel(page, name);
222:      await expect(current).toBeFocused();
223:      await expect(current).toHaveAttribute('aria-selected', 'true');
224:      await expect(current).toHaveAttribute('tabindex', '0');
225:      expect(await current.getAttribute('aria-controls')).toBe(await currentPanel.getAttribute('id'));
226:      expect(await currentPanel.getAttribute('aria-labelledby')).toBe(await current.getAttribute('id'));
227:      await expect(sheet(page).locator('[role="tab"][tabindex="0"]')).toHaveCount(1);
228:      await expect(sheet(page).getByRole('tabpanel')).toHaveCount(1);
229:      await expect(sheet(page).locator('[role="tabpanel"][hidden]')).toHaveCount(3);
230:      expect(await currentPanel.getAttribute('tabindex')).toBeNull();
231:      await page.keyboard.press('ArrowRight');
232:    }
233:    await expect(tab(page, 'Profile')).toBeFocused();
234:    await page.keyboard.press('ArrowLeft');
235:    await expect(tab(page, 'History')).toBeFocused();
236:    await page.keyboard.press('Home');
237:    await expect(tab(page, 'Profile')).toBeFocused();
238:    await page.keyboard.press('End');
239:    await expect(tab(page, 'History')).toBeFocused();
240:    await show(page, 'Skills');
241:    await openSheet(page, state.npcs[1].character.id);
242:    await expect(tab(page, 'Profile')).toHaveAttribute('aria-selected', 'true');
243:  });
244:
245:  test('Weekly report renders the three NPC life outcomes and keeps full parity', async ({ page }) => {
246:    const state = reportFixture();
247:    const expected = executeCharacterLifeCommand(state, { type: 'END_WEEK', expectedRevision: state.city.revision, expectedWeek: 1 });
248:    if (!expected.success || !expected.report) throw Error('NPC life report fixture did not resolve');
249:    expect(expected.report.npcLife).toEqual({
250:      exhausted: [state.npcs[0].character.id], recovered: [state.npcs[1].character.id], birthdays: [state.npcs[2].character.id],
251:    });
252:    await boot(page, state);
253:    await page.getByTestId('life-end-week').click();
254:    const summary = reportRegion(page).getByRole('region', { name: 'NPC life', exact: true });
255:    await expect(summary).toBeVisible();
256:    await expect(summary.getByRole('listitem')).toHaveText(['Exhausted', 'Recovered', 'Birthday'].map((label, i) =>
257:      label + ' · ' + state.npcs[i].character.name));
258:    const actual = await expectReport(page, expected.report);
259:    expect(actual.npcLife).toEqual(expected.report.npcLife);
260:    await page.getByRole('button', { name: 'Plan next week', exact: true }).click();
261:    await go(page, 'city');
262:    await page.getByTestId('life-end-week').click();
263:    await expect(summary).toHaveCount(0);
264:  });
265:});
266:
267:async function measureSheet(root: Locator) {
268:  return root.evaluate(element => {
269:    const channels = (color: string) => (color.match(/[\d.]+/g) ?? []).map(Number);
270:    const luminance = (values: number[]) => values.slice(0, 3).map(c => c / 255)
271:      .map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
272:      .reduce((a, c, i) => a + c * [0.2126, 0.7152, 0.0722][i], 0);
273:    const ratio = (a: string, b: string) => {
274:      const values = [luminance(channels(a)), luminance(channels(b))].sort((a, b) => b - a);
275:      return (values[0] + 0.05) / (values[1] + 0.05);
276:    };
277:    const background = (node: Element | null): string => {
278:      for (let current = node; current; current = current.parentElement) {
279:        const color = getComputedStyle(current).backgroundColor;
280:        if (channels(color)[3] !== 0) return color;
281:      }
282:      return 'rgb(255, 255, 255)';
283:    };
284:    const geometry = (node: Element) => {
285:      const box = node.getBoundingClientRect();
286:      return { left: box.left, right: box.right, top: box.top, bottom: box.bottom, width: box.width, height: box.height,
287:        scrollWidth: node.scrollWidth, clientWidth: node.clientWidth };
288:    };
289:    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
290:    const text = [];
291:    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
292:      const parent = node.parentElement, label = node.textContent?.trim();
293:      if (!label || !parent || parent.closest('[hidden], [aria-hidden="true"]')) continue;
294:      const range = document.createRange();
295:      range.selectNodeContents(node);
296:      const bounds = range.getBoundingClientRect();
297:      if (!bounds.width || !bounds.height) continue;
298:      const color = getComputedStyle(parent).color, backdrop = background(parent);
299:      text.push({ label, foreground: color, backdrop, ratio: ratio(color, backdrop), left: bounds.left, right: bounds.right });
300:    }
301:    const buttons = Array.from(element.querySelectorAll('[role="tab"]')).map(button => {
302:      const css = getComputedStyle(button), adjacent = background(button.parentElement);
303:      return { label: button.textContent, ...geometry(button), fontWeight: Number(css.fontWeight),
304:        boundary: Math.max(ratio(css.borderTopColor, adjacent), ratio(background(button), adjacent)),
305:        selected: button.getAttribute('aria-selected') === 'true', borderWidth: parseFloat(css.borderTopWidth) };
306:    });
307:    const focused = document.activeElement!;
308:    const css = getComputedStyle(focused);
309:    const outline = parseFloat(css.outlineWidth), offset = parseFloat(css.outlineOffset);
310:    const focus = { ...geometry(focused), outline, offset, ratio: ratio(css.outlineColor, background(focused.parentElement)) };
311:    const track = element.querySelector('[data-testid="npc-mind-track"]');
312:    const marker = element.querySelector('[data-testid="npc-mind-marker"]');
313:    const markerContrast = track && marker
314:      ? [...getComputedStyle(track).backgroundImage.matchAll(/rgb\([^)]+\)/g)]
315:        .map(([color]) => ratio(getComputedStyle(marker).backgroundColor, color))
316:      : [];
317:    return {
318:      viewport: { width: innerWidth, height: innerHeight }, text, buttons, focus, markerContrast,
319:      sheet: geometry(element), documentScrollWidth: document.documentElement.scrollWidth,
320:    };
321:  });
322:}
323:
324:async function writeMetrics(info: TestInfo, name: string, value: unknown) {
325:  const path = info.outputPath(name);
326:  await writeFile(path, JSON.stringify(value, null, 2) + '\n', 'utf8');
327:  await info.attach(name, { path, contentType: 'application/json' });
328:}
329:
330:const captureNames = ['profile', 'skills', '18plus', 'history'];
331:
332:for (const viewport of desktops) test.describe('NPC sheet accessibility at ' + viewport.width + 'px', () => {
333:  test.use({ viewport });
334:  test('NPC sheet measured accessibility at ' + viewport.width + 'px', async ({ page }, info) => {
335:    const state = profileFixture(), npc = state.npcs[0];
336:    historyFixture(state, 5);
337:    adultFixture(state);
338:    npc.life.stress = 82;
339:    npc.life.working = false;
340:    await boot(page, state);
341:    await openSheet(page, npc.character.id);
342:    await tabTo(page, tab(page, 'Profile'));
343:    const measured = [];
344:    for (const [i, name] of names.entries()) {
345:      await expect(tab(page, name)).toBeFocused();
346:      await expect(panel(page, name)).toBeVisible();
347:      const sample = await measureSheet(sheet(page));
348:      measured.push({ name, ...sample });
349:      expect(sample.text.length).toBeGreaterThan(4);
350:      for (const text of sample.text) expect(text.ratio, text.label).toBeGreaterThanOrEqual(4.5);
351:      for (const button of sample.buttons) {
352:        expect(button.width).toBeGreaterThanOrEqual(44);
353:        expect(button.height).toBeGreaterThanOrEqual(44);
354:        expect(button.boundary, button.label ?? '').toBeGreaterThanOrEqual(3);
355:        if (button.selected) expect(button.fontWeight >= 600 || button.borderWidth >= 3).toBe(true);
356:      }
357:      expect(sample.focus.outline).toBeGreaterThanOrEqual(3);
358:      expect(sample.focus.ratio).toBeGreaterThanOrEqual(3);
359:      if (name === '18+') {
360:        expect(sample.markerContrast).toHaveLength(2);
361:        for (const ratio of sample.markerContrast) expect(ratio).toBeGreaterThanOrEqual(3);
362:      }
363:      if (viewport.width === 1280) {
364:        await tablist(page).evaluate(node => node.scrollIntoView({ block: 'start' }));
365:        const path = info.outputPath('npc-sheet-' + captureNames[i] + '-1280.png');
366:        await page.screenshot({ path, animations: 'disabled' });
367:        await info.attach(captureNames[i], { path, contentType: 'image/png' });
368:      }
369:      await page.keyboard.press('ArrowRight');
370:    }
371:    await writeMetrics(info, 'npc-sheet-accessibility-' + viewport.width + '.json', measured);
372:  });
373:});
374:
375:for (const viewport of narrow) test.describe('NPC sheet reflow at ' + viewport.width + 'px', () => {
376:  test.use({ viewport });
377:  test('NPC sheet and NPC life report reflow at ' + viewport.width + 'px', async ({ page }, info) => {
378:    const state = reportFixture(), npc = state.npcs[0];
379:    state.city.world.week += 1;
380:    state.city.society!.acquisition = emptyAcquisition();
381:    npc.character.name = 'W'.repeat(64);
382:    state.profiles[0].identity.biography = 'B'.repeat(1000);
383:    historyFixture(state, 20);
384:    adultFixture(state);
385:    await boot(page, state);
386:    await openSheet(page, npc.character.id);
387:    await tabTo(page, tab(page, 'Profile'));
388:    const measured = [];
389:    for (const name of names) {
390:      await expect(tab(page, name)).toBeFocused();
391:      await expect(panel(page, name)).toBeVisible();
392:      const sample = await measureSheet(sheet(page));
393:      expect(sample.documentScrollWidth).toBeLessThanOrEqual(viewport.width);
394:      expect(sample.sheet.scrollWidth).toBeLessThanOrEqual(sample.sheet.clientWidth);
395:      const ring = sample.focus.outline + sample.focus.offset;
396:      expect(sample.focus.left - ring).toBeGreaterThanOrEqual(0);
397:      expect(sample.focus.right + ring).toBeLessThanOrEqual(viewport.width);
398:      for (const button of sample.buttons) {
399:        expect(button.width).toBeGreaterThanOrEqual(44);
400:        expect(button.height).toBeGreaterThanOrEqual(44);
401:      }
402:      for (const text of sample.text) {
403:        expect(text.left, text.label).toBeGreaterThanOrEqual(0);
404:        expect(text.right, text.label).toBeLessThanOrEqual(viewport.width);
405:      }
406:      measured.push({ name, ...sample });
407:      await page.keyboard.press('ArrowRight');
408:    }
409:    await go(page, 'city');
410:    await page.getByTestId('life-end-week').click();
411:    const notes = reportRegion(page).getByRole('region', { name: 'NPC life', exact: true });
412:    await expect(notes.getByText(npc.character.name, { exact: true })).toBeVisible();
413:    const report = await notes.evaluate(node => ({
414:      width: innerWidth, documentScroll: document.documentElement.scrollWidth, client: node.clientWidth, scroll: node.scrollWidth,
415:    }));
416:    expect(report.documentScroll).toBeLessThanOrEqual(report.width);
417:    expect(report.scroll).toBeLessThanOrEqual(report.client);
418:    await writeMetrics(info, 'npc-sheet-reflow-' + viewport.width + '.json', { measured, report });
419:  });
420:});
421:

## origin/main:tests/e2e/npc-bonds.spec.ts

Blob 2ee649517d50943924cfa3420a205df3a9ae82cf; SHA256 0a48b4cbe89f07745f8f0ab431b0e7be23c2543db54e55732aeda7cbd984e6f9

1:import { writeFile } from 'node:fs/promises';
2:import { expect, test, type Locator, type Page } from '@playwright/test';
3:import * as core from '@haven/core';
4:import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
5:import { executeCharacterLifeCommand } from '@haven/simulation';
6:import { populate, stock, town } from '../../packages/simulation/src/__tests__/acquisition-fixture.js';
7:import { characterWindow, exportLife, go, importLife, keyActivate, selectArea, selectPerson, tabTo } from './character-life-navigation.helpers.ts';
8:
9:type S = core.CharacterLifeSessionState;
10:const npc = (s: S, index = 0) => s.npcs[index];
11:const answers = ['accept', 'punish', 'use'] as const;
12:const secrets = ['spy', 'debtor', 'noble', 'thief'] as const;
13:const names = ['Rhea', 'Sela', 'Tamar', 'Nora', 'Una', 'Vera', 'Wren', 'Ylva'];
14:const effects = {
15:  spy: ['Trust +10', 'Fear +10 · Resentment +10', 'Money +4 · Resentment +5 · Mind +3'],
16:  debtor: ['Money −6 · Trust +15 · Affection +5', 'Fear +8 · Resentment +8', 'Obedience +15 · Resentment +5'],
17:  noble: ['Trust +10 · Respect +5', 'Fear +10 · Resentment +12', 'Money +8 · Resentment +10 · Mind +3'],
18:  thief: ['Trust +8', 'Fear +8 · Resentment +8 · Obedience +5', 'Money +3 · Mind +5'],
19:} as const;
20:const deltas: Record<core.SecretId, Record<core.SecretAnswer, { relationship?: Partial<core.WorldNpc['character']['relationshipToPlayer']>; mind?: number; obedience?: number; money?: number }>> = {
21:  spy: { accept: { relationship: { trust: 10 } }, punish: { relationship: { fear: 10, resentment: 10 } }, use: { relationship: { resentment: 5 }, mind: 3, money: 4000 } },
22:  debtor: { accept: { relationship: { trust: 15, affection: 5 }, money: -6000 }, punish: { relationship: { fear: 8, resentment: 8 } }, use: { relationship: { resentment: 5 }, obedience: 15 } },
23:  noble: { accept: { relationship: { trust: 10, respect: 5 } }, punish: { relationship: { fear: 10, resentment: 12 } }, use: { relationship: { resentment: 10 }, mind: 3, money: 8000 } },
24:  thief: { accept: { relationship: { trust: 8 } }, punish: { relationship: { fear: 8, resentment: 8 }, obedience: 5 }, use: { mind: 5, money: 3000 } },
25:};
26:function bytes(s: S) { const r = serializeCharacterLifeSave(s); expect(r.success, 'Fixture exports through real codec').toBe(true); if (!r.success) throw Error(r.error.message); return r.text; }
27:function imported(s: S) { expect(core.isCharacterLifeSessionState(s)).toBe(true); const encoded = bytes(s), r = deserializeCharacterLifeSave(encoded); expect(r.success, 'Fixture imports through real codec').toBe(true); if (!r.success) throw Error(r.error.message); expect(r.state).toStrictEqual(s); expect(bytes(r.state)).toBe(encoded); return r.state; }
28:function act(s: S, type: string, fields: Record<string, unknown> = {}) { const before = JSON.stringify(s), r = executeCharacterLifeCommand(s, { type, expectedRevision: s.city.revision, ...fields }); expect(JSON.stringify(s)).toBe(before); expect(r.success, type + ' setup succeeds').toBe(true); if (!r.success) throw Error(r.error.message); return r; }
29:function fixture(count = 1): S {
30:  const s = town(42); populate(s, Array<string>(count).fill('estate-2'));
31:  Object.assign(stock(s), { gold: 1000000, food: 1000000, wheat: 1000000, wood: 1000000, iron: 1000000 });
32:  s.city.society!.stocksMilli = { stone: 1000000, wool: 1000000, cloth: 1000000, herbs: 1000000 };
33:  s.player.actions = { week: s.city.world.week, entries: [], pending: null }; s.player.road = { light: 0, dark: 0, trait: null };
34:  s.player.purse.moneyMilli = 10000; s.player.purse.robbery = null;
35:  s.npcs.forEach((n, i) => {
36:    n.character.name = names[i]; Object.assign(n.household, { status: 'servant', home: 'estate-2', room: null, role: null, training: null, notice: null, obedience: 40 });
37:    n.household.contract = { weeksLeft: 100, wageMilli: 1000, unpaidWeeks: 0, stressHits: 0 };
38:    n.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
39:    for (const key of core.REQUIRED_RELATIONSHIP) n.character.relationshipToPlayer[key] = 50;
40:    for (const key of core.REQUIRED_EMOTIONS) n.character.emotions[key] = 0;
41:    Object.assign(n.character.needs, { intimacy: 100, recognition: 100 }); Object.assign(n.life, { mind: 50, stress: 20, working: true, lust: 0, arousal: 0 });
42:    n.life.history = { counters: {}, recent: [] }; n.postTileId = null; n.interaction = core.createNpcInteraction();
43:    n.intent = null; n.arc = { stage: 0, stageWeek: s.city.world.week, road: null }; n.secret = null;
44:  }); s.bonds = []; return imported(s);
45:}
46:function cardFixture(id: core.SecretId = 'spy') { const s = fixture(); npc(s).secret = { id, sinceWeek: 1, revealed: true, answer: null }; return imported(s); }
47:function sheetFixture() {
48:  const s = fixture(6); npc(s).intent = { id: 'hobby', week: 7, hobby: 'music', factors: ['low Stress', 'a venue is open', 'high Arousal'] }; npc(s).arc = { stage: 1, stageWeek: 5, road: null };
49:  s.bonds = [[64, 0, false], [0, 61, false], [10, 0, false], [50, 60, false], [80, 0, true]].map(([closeness, rivalry, lovers], i) => ({ a: npc(s).character.id, b: npc(s, i + 1).character.id, closeness: closeness as number, rivalry: rivalry as number, lovers: lovers as boolean, since: 7 })).reverse();
50:  return imported(s);
51:}
52:const sheet = (page: Page) => characterWindow(page).getByTestId('npc-sheet');
53:const bonds = (page: Page) => sheet(page).getByRole('region', { name: 'Bonds for Rhea', exact: true });
54:const secretCard = (page: Page, name = 'Rhea') => sheet(page).getByRole('region', { name: 'Secret for ' + name, exact: true });
55:async function show(page: Page, id: string) { await selectPerson(page, id); await selectArea(page, 'Description'); await expect(sheet(page)).toBeVisible(); await expect(sheet(page).getByRole('tabpanel', { name: 'Profile', exact: true })).toBeVisible(); }
56:async function boot(page: Page, s: S) { await page.goto('/?mode=world-life'); await importLife(page, imported(s)); const baseline = await exportLife(page); expect(baseline).toStrictEqual(s); return baseline; }
57:async function open(page: Page, s: S, index = 0) { const baseline = await boot(page, s); await show(page, npc(baseline, index).character.id); return baseline; }
58:function intentLine(n: core.WorldNpc): string {
59:  const i = n.intent!; const prefix = { rest: 'Rested', hobby: i.hobby ? 'Pursued a hobby — ' + core.NPC_HOBBIES[i.hobby].name : 'Pursued a hobby', seekPlayer: 'Wanted you', socialise: 'Socialised', seekNpcPartner: 'Sought her NPC partner', seekMan: 'Sought a man in the city' }[i.id];
60:  return prefix + ': ' + i.factors.join(', ') + '.';
61:}
62:function reportFixture() {
63:  const s = fixture(8);
64:  for (const n of s.npcs) { n.character.relationshipToPlayer.familiarity = 0; n.household.obedience = 0; }
65:  npc(s).arc = { stage: 4, stageWeek: 4, road: 'light' }; npc(s).life.mind = 0; npc(s).character.relationshipToPlayer.affection = 100; npc(s).secret = { id: 'spy', sinceWeek: 1, revealed: false, answer: null };
66:  npc(s, 1).arc = { stage: 0, stageWeek: 8, road: null }; npc(s, 1).character.relationshipToPlayer.familiarity = 20;
67:  npc(s, 2).life.hobbies = ['reading', 'gardening']; npc(s, 3).life.hobbies = ['reading', 'gardening'];
68:  s.bonds = [{ a: npc(s, 2).character.id, b: npc(s, 3).character.id, closeness: 39, rivalry: 0, lovers: false, since: 1 }]; return imported(s);
69:}
70:function unaskedFixture() {
71:  const s = fixture(4); for (const n of s.npcs) {
72:    Object.assign(n.character.relationshipToPlayer, { familiarity: 0, affection: 100, attraction: 100, fear: 0, resentment: 0 }); n.household.obedience = 0;
73:    Object.assign(n.life, { stress: 0, arousal: 100, lust: 0, working: true }); Object.assign(n.character.needs, { intimacy: 0, recognition: 100 });
74:  } return imported(s);
75:}
76:async function home(page: Page) { await go(page, 'city'); await keyActivate(page, page.getByTestId('trial-tile-estate-2')); const region = page.getByRole('region', { name: 'Home residents', exact: true }); await expect(region).toBeVisible(); return region; }
77:async function measure(root: Locator) {
78:  return root.evaluate(element => {
79:    const rgb = (color: string) => (color.match(/[\d.]+/g) ?? []).map(Number);
80:    const lum = (values: number[]) => values.slice(0, 3).map(c => c / 255).map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4).reduce((a, c, i) => a + c * [0.2126, 0.7152, 0.0722][i], 0);
81:    const contrast = (a: string, b: string) => { const values = [lum(rgb(a)), lum(rgb(b))].sort((x, y) => y - x); return (values[0] + 0.05) / (values[1] + 0.05); };
82:    const bg = (node: Element | null): string => { for (let p = node; p; p = p.parentElement) { const color = getComputedStyle(p).backgroundColor; if (rgb(color)[3] !== 0) return color; } return 'rgb(255,255,255)'; };
83:    const texts: { label: string; ratio: number }[] = [], walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
84:    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
85:      const parent = node.parentElement, label = node.textContent?.trim(); if (!parent || !label || parent.closest('[hidden],[aria-hidden="true"]')) continue;
86:      const range = document.createRange(); range.selectNodeContents(node); const rect = range.getBoundingClientRect(); if (rect.width && rect.height) texts.push({ label, ratio: contrast(getComputedStyle(parent).color, bg(parent)) });
87:    }
88:    const controls = [...element.querySelectorAll('button')].filter(n => n.getClientRects().length > 0).map(n => { const rect = n.getBoundingClientRect(), css = getComputedStyle(n); return { label: n.textContent, width: rect.width, height: rect.height, borderWidth: parseFloat(css.borderTopWidth), boundary: contrast(css.borderTopColor, bg(n.parentElement)) }; });
89:    const focused = document.activeElement!, css = getComputedStyle(focused), rect = focused.getBoundingClientRect();
90:    const outlineWidth = parseFloat(css.outlineWidth), outlineOffset = parseFloat(css.outlineOffset), grow = outlineWidth + outlineOffset;
91:    const button = { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom };
92:    const grown = { left: rect.left - grow, right: rect.right + grow, top: rect.top - grow, bottom: rect.bottom + grow };
93:    const viewport = { left: 0, right: innerWidth, top: 0, bottom: innerHeight };
94:    const ancestors = [];
95:    for (let ancestor = focused.parentElement; ancestor; ancestor = ancestor.parentElement) {
96:      const style = getComputedStyle(ancestor), overflowX = style.overflowX, overflowY = style.overflowY;
97:      const clipsX = /^(auto|scroll|overlay|hidden|clip)$/.test(overflowX), clipsY = /^(auto|scroll|overlay|hidden|clip)$/.test(overflowY);
98:      if (!clipsX && !clipsY) continue;
99:      const bounds = ancestor.getBoundingClientRect(), left = bounds.left + ancestor.clientLeft, top = bounds.top + ancestor.clientTop;
100:      const client = { left, right: left + ancestor.clientWidth, top, bottom: top + ancestor.clientHeight };
101:      ancestors.push({ tag: ancestor.tagName, id: ancestor.id, role: ancestor.getAttribute('role'), overflowX, overflowY,
102:        scrolling: /^(auto|scroll|overlay)$/.test(overflowX) || /^(auto|scroll|overlay)$/.test(overflowY), clipsX, clipsY,
103:        client, clientLeft: ancestor.clientLeft, clientTop: ancestor.clientTop, clientWidth: ancestor.clientWidth, clientHeight: ancestor.clientHeight,
104:        scrollWidth: ancestor.scrollWidth, scrollHeight: ancestor.scrollHeight, scrollLeft: ancestor.scrollLeft, scrollTop: ancestor.scrollTop,
105:        insideX: !clipsX || (grown.left >= client.left && grown.right <= client.right), insideY: !clipsY || (grown.top >= client.top && grown.bottom <= client.bottom) });
106:    }
107:    return { texts, controls, overflow: document.documentElement.scrollWidth > innerWidth,
108:      focus: { label: focused.textContent, hidden: !!focused.closest('[hidden],[aria-hidden="true"]'), outline: outlineWidth, outlineOffset, grow, button, grown, viewport, ancestors,
109:        contrast: contrast(css.outlineColor, bg(focused.parentElement)), insideViewport: grown.left >= viewport.left && grown.right <= viewport.right && grown.top >= viewport.top && grown.bottom <= viewport.bottom,
110:        insideAncestors: ancestors.every(ancestor => ancestor.insideX && ancestor.insideY) }, width: element.clientWidth, scroll: element.scrollWidth };
111:  });
112:}
113:async function audit(page: Page, root: Locator, recorded?: Awaited<ReturnType<typeof measure>>[]) {
114:  const m = await measure(root); recorded?.push(m); expect(m.overflow).toBe(false); expect(m.scroll).toBeLessThanOrEqual(m.width);
115:  expect(m.focus.hidden).toBe(false); expect(m.focus.insideViewport).toBe(true); expect(m.focus.outline).toBeGreaterThanOrEqual(3); expect(m.focus.contrast).toBeGreaterThanOrEqual(3);
116:  expect(Number.isFinite(m.focus.outline)).toBe(true); expect(Number.isFinite(m.focus.outlineOffset)).toBe(true); expect(m.focus.insideAncestors).toBe(true);
117:  for (const ancestor of m.focus.ancestors) { expect(ancestor.insideX, ancestor.tag + '#' + ancestor.id + ' x').toBe(true); expect(ancestor.insideY, ancestor.tag + '#' + ancestor.id + ' y').toBe(true); }
118:  for (const t of m.texts) expect(t.ratio, t.label).toBeGreaterThanOrEqual(4.5);
119:  for (const c of m.controls) { expect(c.width, c.label ?? '').toBeGreaterThanOrEqual(44); expect(c.height, c.label ?? '').toBeGreaterThanOrEqual(44); expect(c.borderWidth).toBeGreaterThan(0); expect(c.boundary).toBeGreaterThanOrEqual(3); } return m;
120:}
121:
122:for (const width of [1280, 1600]) test.describe('NPC bonds at ' + width + 'px', () => {
123:  test.use({ viewport: { width, height: width === 1600 ? 1000 : 900 } });
124:  test('shows the stored intent and next arc gate without changing the sheet tabs at ' + width + 'px', async ({ page }) => { // E01
125:    const s = await open(page, sheetFixture()); expect(await bonds(page).count()).toBe(1);
126:    await expect(bonds(page).getByText('This week: Hobby — Music', { exact: true })).toBeVisible();
127:    await expect(bonds(page).locator('[data-intent-factors] li')).toHaveText(['low Stress', 'a venue is open', 'high Arousal']);
128:    await expect(bonds(page).getByText('Bond arc: Retainer — Stranger (1/5) · Road: None', { exact: true })).toBeVisible();
129:    await expect(bonds(page).getByText('Next: trust 30 or obedience 40; 1 more week', { exact: true })).toBeVisible();
130:    await expect(sheet(page).getByRole('tablist', { name: 'NPC sheet', exact: true }).getByRole('tab')).toHaveText(['Profile', 'Skills', '18+', 'History']); expect(await exportLife(page)).toStrictEqual(s);
131:  });
132:  test('shows all five bond bands with exact numbers and id order at ' + width + 'px', async ({ page }) => { // E02
133:    const s = await open(page, sheetFixture()), rows = bonds(page).locator('[data-npc-bond]'); expect(await rows.count()).toBe(5);
134:    await expect(rows).toHaveText(['Sela — Close friend · Closeness 64 · Rivalry 0', 'Tamar — Rival · Closeness 0 · Rivalry 61', 'Nora — Acquaintance · Closeness 10 · Rivalry 0', 'Una — Friend and rival · Closeness 50 · Rivalry 60', 'Vera — Lover · Closeness 80 · Rivalry 0']); expect(await exportLife(page)).toStrictEqual(s);
135:  });
136:  test('keeps an unrevealed secret absent from sheet and Homes at ' + width + 'px', async ({ page }) => { // E03 control
137:    for (const id of secrets) {
138:      const input = cardFixture(id); npc(input).secret!.revealed = false; const s = await open(page, imported(input));
139:      await expect(secretCard(page)).toHaveCount(0); await expect(sheet(page).getByText(core.NPC_BONDS.secrets.reveal[id], { exact: true })).toHaveCount(0);
140:      for (const name of ['Accept', 'Punish', 'Use']) await expect(sheet(page).getByRole('button', { name, exact: true })).toHaveCount(0);
141:      const residents = await home(page); await expect(residents.getByText('Secret unanswered', { exact: true })).toHaveCount(0); expect(await exportLife(page)).toStrictEqual(s);
142:    }
143:  });
144:  for (const id of secrets) for (const answer of answers) test('answers ' + id + ' with ' + answer + ' once through the command boundary at ' + width + 'px', async ({ page }) => { // E04 x12
145:    const s = await open(page, cardFixture(id)), card = secretCard(page); expect(await card.count()).toBe(1);
146:    await expect(card.getByRole('heading', { name: 'Secret revealed', exact: true })).toBeVisible(); await expect(card.getByText(core.NPC_BONDS.secrets.reveal[id], { exact: true })).toBeVisible();
147:    await expect(card.getByRole('button')).toHaveText(['Accept', 'Punish', 'Use']); for (const effect of effects[id]) await expect(card.getByText(effect, { exact: true })).toBeVisible();
148:    const expected = act(s, 'ANSWER_SECRET', { npcId: npc(s).character.id, answer }).next, delta = deltas[id][answer];
149:    const relationship = { ...npc(s).character.relationshipToPlayer }; for (const [key, amount] of Object.entries(delta.relationship ?? {}) as [keyof typeof relationship, number][]) relationship[key] += amount;
150:    expect(npc(expected).character.relationshipToPlayer).toStrictEqual(relationship); expect(npc(expected).life.mind).toBe(50 + (delta.mind ?? 0)); expect(npc(expected).household.obedience).toBe(40 + (delta.obedience ?? 0)); expect(expected.player.purse.moneyMilli).toBe(10000 + (delta.money ?? 0));
151:    expect(npc(expected).life.history.counters).toStrictEqual({ ...npc(s).life.history.counters, ['secret.' + answer]: 1 }); expect(expected.city.revision).toBe(s.city.revision + 1); expect(expected.player.actions).toStrictEqual(s.player.actions);
152:    const name = { accept: 'Accept', punish: 'Punish', use: 'Use' }[answer]; await keyActivate(page, card.getByRole('button', { name, exact: true }));
153:    const sentence = 'Secret: ' + id + ' — you ' + { accept: 'accepted it', punish: 'punished her', use: 'used it' }[answer] + '.';
154:    const status = card.getByRole('status'); await expect(status).toHaveText(sentence); await expect(status).toBeFocused(); await expect(card.getByRole('button')).toHaveCount(0);
155:    await page.keyboard.press('Enter'); const after = await exportLife(page); expect(after).toStrictEqual(expected); expect(npc(after).secret).toStrictEqual({ id, sinceWeek: 1, revealed: true, answer });
156:    const beforeSecond = bytes(after); expect(executeCharacterLifeCommand(after, { type: 'ANSWER_SECRET', expectedRevision: after.city.revision, npcId: npc(after).character.id, answer })).toStrictEqual({ success: false, error: { code: 'ALREADY_ANSWERED', message: 'This secret has already been answered.' } }); expect(bytes(after)).toBe(beforeSecond);
157:  });
158:  test('keeps debtor Accept discoverable while Money cannot pay at ' + width + 'px', async ({ page }) => { // E05
159:    const input = cardFixture('debtor'); input.player.purse.moneyMilli = 0; let s = await open(page, imported(input)); const card = secretCard(page); expect(await card.count()).toBe(1);
160:    const accept = card.getByRole('button', { name: 'Accept', exact: true }); await expect(accept).toHaveAttribute('aria-disabled', 'true'); expect(await accept.evaluate(node => (node as HTMLButtonElement).disabled)).toBe(false); await expect(accept).toHaveAccessibleDescription('Not enough Money');
161:    for (const name of ['Punish', 'Use']) await expect(card.getByRole('button', { name, exact: true })).toHaveAttribute('aria-disabled', 'false');
162:    for (const trigger of ['Enter', 'Space', 'click']) {
163:      await tabTo(page, accept); await expect(accept).toBeFocused(); if (trigger === 'click') await accept.click({ force: true }); else await page.keyboard.press(trigger);
164:      expect(await exportLife(page)).toStrictEqual(s); await show(page, npc(s).character.id);
165:    }
166:    const affordable = structuredClone(s); affordable.player.purse.moneyMilli = 6000; await importLife(page, affordable); const reloaded = await exportLife(page);
167:    expect(reloaded).toStrictEqual({ ...affordable, city: { ...affordable.city, revision: affordable.city.revision + 1 } }); s = reloaded; await show(page, npc(s).character.id);
168:    await expect(accept).toHaveAttribute('aria-disabled', 'false'); const expected = act(s, 'ANSWER_SECRET', { npcId: npc(s).character.id, answer: 'accept' }).next;
169:    expect(expected.player.purse.moneyMilli).toBe(0); expect(npc(expected).character.relationshipToPlayer.trust).toBe(65); expect(npc(expected).character.relationshipToPlayer.affection).toBe(55);
170:    await keyActivate(page, accept); expect(await exportLife(page)).toStrictEqual(expected);
171:  });
172:  test('marks only a revealed unanswered secret in Homes and refreshes after answering at ' + width + 'px', async ({ page }) => { // E06
173:    const input = fixture(3); npc(input).secret = { id: 'spy', sinceWeek: 1, revealed: false, answer: null }; npc(input, 1).secret = { id: 'debtor', sinceWeek: 1, revealed: true, answer: null }; npc(input, 2).secret = { id: 'thief', sinceWeek: 1, revealed: true, answer: 'use' };
174:    const s = await boot(page, imported(input)), residents = await home(page); await expect(residents.getByRole('listitem')).toHaveCount(3);
175:    const marker = residents.getByText('Secret unanswered', { exact: true }); expect(await marker.count()).toBe(1);
176:    const sela = residents.getByRole('listitem').filter({ has: page.getByText('Sela', { exact: true }) }); await expect(sela.getByText('Secret unanswered', { exact: true })).toBeVisible(); await expect(marker.locator('..').locator('[aria-hidden="true"]')).toHaveCount(1);
177:    await expect(residents.locator('li > strong')).toHaveText(['Rhea', 'Sela', 'Tamar']); await show(page, npc(s, 1).character.id);
178:    const expected = act(s, 'ANSWER_SECRET', { npcId: npc(s, 1).character.id, answer: 'use' }).next; await keyActivate(page, secretCard(page, 'Sela').getByRole('button', { name: 'Use', exact: true })); expect(await exportLife(page)).toStrictEqual(expected);
179:    const afterHome = await home(page); await expect(afterHome.getByText('Secret unanswered', { exact: true })).toHaveCount(0); await expect(afterHome.getByRole('listitem')).toHaveCount(3); expect(await exportLife(page)).toStrictEqual(expected);
180:  });
181:  test('shows the stored lord trait tier benefits downsides and road counts at ' + width + 'px', async ({ page }) => { // E07
182:    let baseline = await boot(page, fixture()); await selectPerson(page, 'player'); let panel = await selectArea(page, 'Description'); const region = panel.getByRole('region', { name: 'Lord road', exact: true }); expect(await region.count()).toBe(1);
183:    await expect(region.locator('p')).toHaveText(['Lord trait: None', 'Road completions: Light 0 · Dark 0.']);
184:    const identity = { dt: await panel.locator('[data-character-identity] dt').allTextContents(), dd: await panel.locator('[data-character-identity] dd').allTextContents() }; expect(await exportLife(page)).toStrictEqual(baseline);
185:    for (const [road, tier, benefit, downside] of [
186:      ['light', 1, 'New NPCs: Trust +5 · Affection +5.', 'Discipline and successful Force: other NPCs with Affection ≥ 60 gain Resentment +2.'],
187:      ['light', 3, 'New NPCs: Trust +15 · Affection +15. Neglect rises on even weeks only.', 'Discipline and successful Force: other NPCs with Affection ≥ 60 gain Resentment +6.'],
188:      ['dark', 1, 'Slaves: Consent +5 · Obedience +1/week.', 'Jealousy gain +50%. Praise Respect and Gift Affection −10%.'],
189:      ['dark', 3, 'Slaves: Consent +15 · Obedience +3/week.', 'Jealousy gain +150%. Praise Respect and Gift Affection −30%.'],
190:    ] as const) {
191:      const incoming = fixture(); incoming.city.revision = baseline.city.revision; incoming.player.road = { light: road === 'light' ? tier : 0, dark: road === 'dark' ? tier : 0, trait: { road, tier } };
192:      await importLife(page, imported(incoming)); baseline = await exportLife(page); expect(baseline).toStrictEqual({ ...incoming, city: { ...incoming.city, revision: incoming.city.revision + 1 } });
193:      await selectPerson(page, 'player'); panel = await selectArea(page, 'Description');
194:      await expect(region.locator('p')).toHaveText(['Lord trait: ' + (road === 'light' ? 'Beloved Lord' : 'Feared Master'), 'Tier ' + tier, benefit, downside, 'Road completions: Light ' + incoming.player.road.light + ' · Dark ' + incoming.player.road.dark + '.']);
195:      expect({ dt: await panel.locator('[data-character-identity] dt').allTextContents(), dd: await panel.locator('[data-character-identity] dd').allTextContents() }).toStrictEqual(identity); expect(await exportLife(page)).toStrictEqual(baseline);
196:    }
197:    await show(page, npc(baseline).character.id); await expect(characterWindow(page).getByRole('region', { name: 'Lord road', exact: true })).toHaveCount(0); expect(await exportLife(page)).toStrictEqual(baseline);
198:  });
199:  test('groups new arc band and secret events with the closing intents at ' + width + 'px', async ({ page }) => { // E08a
200:    const s = await boot(page, reportFixture()), ended = act(s, 'END_WEEK', { expectedWeek: s.city.world.week }); expect(core.isLiveCharacterLifeSessionState(ended.next)).toBe(true);
201:    const interactions = ended.report!.interactions!;
202:    expect(interactions.arcs).toStrictEqual([{ npcId: npc(s).character.id, stage: 5, road: 'light' }, { npcId: npc(s, 1).character.id, stage: 1, road: null }]);
203:    expect(interactions.bonds).toStrictEqual([{ a: npc(s, 2).character.id, b: npc(s, 3).character.id, kind: 'friend' }]); expect(interactions.secrets).toStrictEqual([npc(s).character.id]); expect(interactions.trait).toStrictEqual({ road: 'light', tier: 1 });
204:    await keyActivate(page, page.getByTestId('life-end-week')); const reportRegion = page.getByRole('region', { name: 'Weekly city report', exact: true }); await expect(reportRegion.getByRole('heading', { name: /^Week .* report$/ })).toBeVisible();
205:    const section = reportRegion.getByRole('region', { name: 'With your household', exact: true }), rows = section.locator('[data-npc-id]'); expect(await rows.count()).toBe(8);
206:    await expect(section.getByRole('heading', { level: 4 })).toHaveText(names); expect(await rows.evaluateAll(nodes => nodes.map(node => node.getAttribute('data-npc-id')))).toStrictEqual(s.npcs.map(n => n.character.id).sort());
207:    const prefixes = [['Retainer — now Sworn.', 'was a spy for a rival house.'], ['Retainer — now Stranger.'], ['Nora — now Friend.'], ['Tamar — now Friend.'], [], [], [], []];
208:    for (let i = 0; i < 8; i++) { const closing = ended.next.npcs.find(n => n.character.id === npc(s, i).character.id)!; expect(closing.intent!.week).toBe(ended.report!.week + 1); await expect(rows.nth(i).getByRole('listitem')).toHaveText([...prefixes[i], intentLine(closing)]); }
209:    await expect(section.getByText('Lord trait: Beloved Lord — Tier 1.', { exact: true })).toBeVisible(); await expect(rows.getByText('Lord trait: Beloved Lord — Tier 1.', { exact: true })).toHaveCount(0);
210:    const planned = act(ended.next, 'NEXT_WEEK').next; await keyActivate(page, page.getByRole('button', { name: 'Plan next week', exact: true })); expect(await exportLife(page)).toStrictEqual(planned);
211:  });
212:  test('distinguishes requests from the NPC who wanted you but did not ask at ' + width + 'px', async ({ page }) => { // E08b
213:    const s = await boot(page, unaskedFixture()), ended = act(s, 'END_WEEK', { expectedWeek: s.city.world.week }); const ids = s.npcs.map(n => n.character.id).sort();
214:    expect(ended.report!.interactions!.requests).toStrictEqual(ids.slice(0, 3)); expect(ended.report!.interactions!.unasked).toStrictEqual([ids[3]]);
215:    for (const n of ended.next.npcs) expect(n.intent).toStrictEqual({ id: 'seekPlayer', week: ended.next.city.world.week, hobby: null, factors: ['high Arousal', 'fond of you', 'longs for closeness'] });
216:    await keyActivate(page, page.getByTestId('life-end-week')); const region = page.getByRole('region', { name: 'Weekly city report', exact: true }); await expect(region.getByRole('heading', { name: /^Week .* report$/ })).toBeVisible();
217:    const section = region.getByRole('region', { name: 'With your household', exact: true }), rows = section.locator('[data-npc-id]'); expect(await rows.count()).toBe(4);
218:    await expect(section.getByRole('heading', { level: 4 })).toHaveText(names.slice(0, 4));
219:    for (let i = 0; i < 4; i++) await expect(rows.nth(i).getByRole('listitem')).toHaveText([i < 3 ? 'Request made' : 'Wanted you; did not ask.', 'Wanted you: high Arousal, fond of you, longs for closeness.']);
220:    const planned = act(ended.next, 'NEXT_WEEK').next; await keyActivate(page, page.getByRole('button', { name: 'Plan next week', exact: true })); expect(await exportLife(page)).toStrictEqual(planned);
221:  });
222:  test('keeps departed NPC names and action order after Release and Sell at ' + width + 'px', async ({ page }) => { // E08c
223:    let input = act(fixture(), 'BUILD', { tileId: 'slum-1', typeId: 'slave-market' }).next;
224:    const fixtureId = npc(input).character.id;
225:    input = act(input, 'BUY_NPC', { source: 'slave-market', slot: 0, homeTileId: 'estate-1' }).next;
226:    const firstBuy = input.npcs[input.npcs.length - 1];
227:    const released = { id: firstBuy.character.id, name: firstBuy.character.name };
228:    input = act(input, 'BUY_NPC', { source: 'slave-market', slot: 1, homeTileId: 'estate-1' }).next;
229:    const bought = input.npcs[input.npcs.length - 1];
230:    const sold = { id: bought.character.id, name: bought.character.name };
231:    input = act(input, 'NPC_ACTION', { npcId: released.id, action: 'talk' }).next;
232:    input = act(input, 'RELEASE_NPC', { npcId: released.id }).next;
233:    input = act(input, 'NPC_ACTION', { npcId: sold.id, action: 'talk' }).next;
234:    input = act(input, 'SELL_NPC', { npcId: sold.id }).next;
235:    const s = await boot(page, imported(input)), ended = act(s, 'END_WEEK', { expectedWeek: s.city.world.week });
236:    expect(ended.report!.interactions!.actions).toStrictEqual([{ npcId: released.id, action: 'talk', outcome: 'done' }, { npcId: sold.id, action: 'talk', outcome: 'done' }]);
237:    expect(ended.next.npcs.map(n => n.character.id)).toStrictEqual([fixtureId]);
238:    await keyActivate(page, page.getByTestId('life-end-week')); const region = page.getByRole('region', { name: 'Weekly city report', exact: true }); await expect(region.getByRole('heading', { name: /^Week .* report$/ })).toBeVisible();
239:    const section = region.getByRole('region', { name: 'With your household', exact: true }), rows = section.locator('[data-npc-id]');
240:    const departed = [released, sold].sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
241:    const closing = ended.next.npcs.filter(n => n.intent?.week === ended.report!.week + 1);
242:    const expectedRows = [...departed, ...closing.map(n => ({ id: n.character.id, name: n.character.name }))].sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
243:    await expect(section.getByRole('heading', { level: 4 })).toHaveText(expectedRows.map(n => n.name));
244:    expect(await rows.evaluateAll(nodes => nodes.map(node => node.getAttribute('data-npc-id')))).toStrictEqual(expectedRows.map(n => n.id));
245:    for (const n of departed) await expect(section.locator('[data-npc-id="' + n.id + '"]').getByRole('listitem')).toHaveText(['Talk · Done']);
246:    for (const n of closing) await expect(section.locator('[data-npc-id="' + n.character.id + '"]').getByRole('listitem')).toHaveText([intentLine(n)]);
247:    const planned = act(ended.next, 'NEXT_WEEK').next; await keyActivate(page, page.getByRole('button', { name: 'Plan next week', exact: true })); expect(await exportLife(page)).toStrictEqual(planned);
248:  });
249:  test('keeps every secret choice visible with measured keyboard contrast at ' + width + 'px', async ({ page }, info) => { // E09
250:    const timingStart = performance.now();
251:    const input = sheetFixture(); npc(input).secret = { id: 'spy', sinceWeek: 1, revealed: true, answer: null }; const s = await open(page, imported(input)), card = secretCard(page); expect(await card.count()).toBe(1);
252:    await expect(card.getByRole('button')).toHaveText(['Accept', 'Punish', 'Use']); for (const effect of effects.spy) await expect(card.getByText(effect, { exact: true })).toBeVisible();
253:    const metrics: Awaited<ReturnType<typeof measure>>[] = [];
254:    try {
255:      for (const name of ['Accept', 'Punish', 'Use']) { await tabTo(page, card.getByRole('button', { name, exact: true })); await audit(page, sheet(page), metrics); }
256:    } finally {
257:      const metricsPath = info.outputPath('npc-bonds-accessibility-' + width + '.json'); await writeFile(metricsPath, JSON.stringify(metrics, null, 2) + '\n'); await info.attach('accessibility', { path: metricsPath, contentType: 'application/json' });
258:    }
259:    if (width === 1280) { for (const [name, target] of [['sheet', sheet(page)], ['secret', card]] as const) { const path = info.outputPath('npc-bonds-' + name + '-1280.png'); await target.screenshot({ path, animations: 'disabled' }); await info.attach(name, { path, contentType: 'image/png' }); } }
260:    expect(await exportLife(page)).toStrictEqual(s);
261:    await writeFile(info.outputPath('npc-bonds-e09-timing-' + width + '.json'), JSON.stringify({ width, milliseconds: performance.now() - timingStart, timeout: info.timeout }, null, 2) + '\n');
262:  });
263:  test('keeps focus where the player moved it while the NPC sheet loads at ' + width + 'px', async ({ page }) => { // E11 control
264:    const s = await boot(page, fixture()); let release!: () => void, requested!: () => void; const held = new Promise<void>(resolve => { release = resolve; }), request = new Promise<void>(resolve => { requested = resolve; });
265:    await page.route('**/assets/NpcSheet-*.js', async route => { requested(); await held; await route.continue(); });
266:    try {
267:      await selectPerson(page, npc(s).character.id); await selectArea(page, 'Description'); await request;
268:      const control = page.getByTestId('character-player'); await tabTo(page, control); await expect(control).toBeFocused(); release(); await expect(sheet(page)).toBeVisible(); await expect(control).toBeFocused(); expect(await exportLife(page)).toStrictEqual(s);
269:    } finally { release(); }
270:  });
271:});
272:
273:for (const width of [320, 375]) test('reflows bonds secret and lord trait at ' + width + 'px', async ({ page }, info) => { // E10
274:  await page.setViewportSize({ width, height: 812 }); const input = sheetFixture(); npc(input).secret = { id: 'debtor', sinceWeek: 1, revealed: true, answer: null }; input.player.purse.moneyMilli = 0;
275:  input.player.road = { light: 0, dark: 3, trait: { road: 'dark', tier: 3 } }; const s = await open(page, imported(input)); expect(await bonds(page).count()).toBe(1);
276:  await expect(bonds(page).locator('[data-npc-bond]')).toHaveCount(5); const card = secretCard(page); await expect(card.getByRole('button')).toHaveText(['Accept', 'Punish', 'Use']); await expect(card.getByRole('button', { name: 'Accept', exact: true })).toHaveAccessibleDescription('Not enough Money');
277:  const metrics = []; for (const name of ['Accept', 'Punish', 'Use']) { await tabTo(page, card.getByRole('button', { name, exact: true })); metrics.push(await audit(page, sheet(page))); }
278:  await selectPerson(page, 'player'); const profile = await selectArea(page, 'Description'), road = profile.getByRole('region', { name: 'Lord road', exact: true }); await expect(road).toBeVisible();
279:  await expect(road.getByText('Jealousy gain +150%. Praise Respect and Gift Affection −30%.', { exact: true })).toBeVisible(); const size = await road.evaluate(node => ({ width: node.clientWidth, scroll: node.scrollWidth, document: document.documentElement.scrollWidth, viewport: innerWidth })); expect(size.scroll).toBeLessThanOrEqual(size.width); expect(size.document).toBeLessThanOrEqual(size.viewport);
280:  const path = info.outputPath('npc-bonds-reflow-' + width + '.json'); await writeFile(path, JSON.stringify({ metrics, size }, null, 2) + '\n'); await info.attach('reflow', { path, contentType: 'application/json' }); expect(await exportLife(page)).toStrictEqual(s);
281:});
282:

## origin/main:packages/ui/src/TileManagement.svelte

Blob c8fc8d5bb88af86431fd74d72a0f8c910bd45f48; SHA256 fade74487df54c4ac8586209798a969960d24250162d69588195f9aea550442b

1:<script lang="ts">
2:  import CityFallen from './CityFallen.svelte';
3:  import { healthLine, itemError } from './items-view.js';
4:  import { planningOrderCity } from './society-view.js';
5:  import { tick } from 'svelte';
6:  import { get } from 'svelte/store';
7:  import { options } from './options.js';
8:  import CharacterLifeShell from './CharacterLifeShell.svelte';
9:  import CharacterLifeCity from './CharacterLifeCity.svelte';
10:  import CharacterLifeCharacters from './CharacterLifeCharacters.svelte';
11:  import LazyPanel from './LazyPanel.svelte';
12:  import { SoloWeekReport, type PanelLoader } from './lazy-panel.js';
13:  import { homeRobberyReportText } from './report-labels.js';
14:  import type { WeekReportNpcContext } from './report-letters.js';
15:  import type { LifeDestination, LifeWindow, PostDraftEntry } from './character-life-navigation.js';
16:  import { type OutsideWorldState, type NpcWorldSessionState, type WorldNpc, type TileTrialReport, type CharacterLifeSessionState, type CharacterProfile as Profile, type PlayerCharacter } from '@haven/core';
17:  import { executeCharacterLifeCommand } from '@haven/simulation';
18:  import { serializeCharacterLifeSave, deserializeCharacterLifeSave, TILE_SAVE_MAX_BYTES } from '@haven/persistence';
19:  import { errorLog } from './error-log.js';
20:  import { formatFulfillment, formatMilli as units } from './milli-format.js';
21:  import { formatLifeWeek } from './life-calendar.js';
22:  import { clearFallenCharacterLifeCheckpoint, prepareCharacterLifeLoad, readLocalCharacterLife, saveLocalCharacterLife, isPlayableCheckpoint, OLD_CHECKPOINT_MESSAGE, DAMAGED_CHECKPOINT_MESSAGE, SESSION_ONLY_CHECKPOINT_MESSAGE } from './character-life-session.js';
23:
24:  export let onnewgame:()=>void;
25:  export let onexit:(volatile: boolean)=>void;
26:  export let lifeMode = true;
27:  export let initialLife: CharacterLifeSessionState;
28:  let state = initialLife.city;
29:  let selectedId = 'forest-1';
30:  let typeId = 'logging';
31:  let workers = '0';
32:  let error = '';
33:  let workforceError = '';
34:  let managementError: { action: string; message: string } | null = null;
35:  let destination: LifeDestination = 'city';
36:  let activeWindow: LifeWindow = null;
37:  let lifeShell: CharacterLifeShell;
38:  let lifeStatus = '';
39:  let lifeCity: CharacterLifeCity;
40:  let lifeCharacters: CharacterLifeCharacters;
41:  let uiEpoch = 0;
42:  let postDrafts: PostDraftEntry[] = [];
43:  let saveNotice = '';
44:  let leaveDialog: HTMLDialogElement;
45:  let leavePromptOpen = false;
46:  let importRead = 0;
47:  let checkpointAction = 0;
48:  let report: Readonly<TileTrialReport> | null = null;
49:  let reportNpcs: WeekReportNpcContext[] = [];
50:  let reportOpened = false;
51:  let reportLoad: ReturnType<typeof SoloWeekReport.load> | undefined;
52:  const reportPanel: PanelLoader = {
53:    name: SoloWeekReport.name,
54:    current: SoloWeekReport.current,
55:    load: () => (reportLoad ??= SoloWeekReport.load()),
56:  };
57:  let outside: OutsideWorldState | null = null;
58:  let npcs: WorldNpc[] | null = null;
59:  let bonds = initialLife.bonds;
60:  let player: PlayerCharacter | null = null;
61:  let profiles: Profile[] | null = null;
62:  ({ outside, npcs, bonds, player, profiles } = initialLife);
63:  $: if (destination === 'reports' && !reportOpened) void focusLoadedReport();
64:  $: checkpointLocked = locked || !(outside && npcs && player && profiles);
65:  $: settlement = state.world.settlements[state.world.activeSettlementId!];
66:  $: selected = state.tiles.find(t => t.id === selectedId)!;
67:  $: locked = state.phase === 'report';
68:  $: unapplied = [
69:    ...(selected.building && workers !== String(selected.building.workers)
70:      ? [{ id: 'workforce', label: `Workforce · ${selectedId}`, onopen: () => { void openLifeCity(); } }] : []),
71:    ...postDrafts.map(entry => ({ id: entry.npcId, label: `Post · ${entry.name}`, onopen: () => { void openLifePost(entry.npcId); } })),
72:  ];
73:  errorLog.setContext('weekly', { week: state.world.week });
74:
75:  function selectTile(id: string) {
76:    selectedId = id;
77:    workers = String(state.tiles.find(t => t.id === id)!.building?.workers ?? 0);
78:    error = '';
79:    workforceError = '';
80:    managementError = null;
81:  }
82:  function command(type: string, fields: Record<string, unknown> = {}, expectedRevision = state.revision) {
83:    saveNotice = '';
84:    workforceError = '';
85:    managementError = null;
86:    const action = { type, expectedRevision, ...fields };
87:    let result: ReturnType<typeof executeCharacterLifeCommand>;
88:    try {
89:      result = executeCharacterLifeCommand({ city: state, outside, npcs, bonds, player, profiles }, action);
90:    } catch {
91:      error = 'The action failed. Download the error log for review.';
92:      errorLog.record(type === 'END_WEEK' ? 'END_WEEK' : 'RUNTIME', 'UNEXPECTED_ACTION_ERROR');
93:      return false;
94:    }
95:    if (!result.success) {
96:      const known = ['INVALID_COMMAND', 'STALE_COMMAND', 'FORBIDDEN', 'UNSUPPORTED_RULESET', 'INVALID_STATE', 'INVALID_WORKFORCE', 'INVALID_PLAN', 'EXECUTION_ERROR', 'WEEK_MISMATCH', 'INVALID_TILE', 'INVALID_BUILDING', 'INVALID_PLACEMENT', 'OCCUPIED', 'EMPTY_TILE', 'MAX_LEVEL', 'INSUFFICIENT_RESOURCES', 'LOCKED_PLOT', 'NOT_AVAILABLE', 'WRONG_TIER', 'WALL_COMPLETE', 'PREREQUISITE_MISSING', 'UNSUPPORTED_ACTION', 'CARD_PENDING', 'CITY_FALLEN', 'UNKNOWN_CARD', 'UNKNOWN_OPTION', 'OPTION_UNAVAILABLE', 'SLOT_MISMATCH', 'KIND_MISMATCH', 'NOT_ENOUGH_GOLD', 'NOT_ENOUGH_MONEY', 'INVALID_AMOUNT', 'INVENTORY_FULL', 'NO_SHOP', 'ITEM_UNKNOWN', 'NOT_SELLABLE', 'RECIPE_UNKNOWN', 'NO_WORKSHOP', 'MISSING_INPUT', 'QUEUE_FULL', 'ORDER_UNKNOWN', 'WORKSHOP_BUSY', 'FIXED_BUILDING', 'HOME_OCCUPIED', 'ONE_PER_CITY', 'HALL_LIMIT', 'UNKNOWN_NPC', 'NO_BED', 'ROOM_LOCKED', 'ROOM_LIMIT', 'ROOM_MAX_LEVEL', 'ROOM_FULL', 'MANSION_FULL', 'SUITE_ROLE_ONLY', 'NOT_A_HOME', 'NO_BUILDING', 'OFFER_GONE', 'NPC_CAP', 'NOT_A_SLAVE', 'STORAGE_FULL', 'NOTICE_MISSING', 'NOTICE_CHOICE', 'CHASE_UNAVAILABLE', 'SLOT_FULL', 'FURNITURE_LIMIT', 'BED_IN_USE', 'TRAINEE_LIMIT', 'REFUSAL_OPEN', 'NPC_LOCKED', 'NO_ACTION_POINTS', 'BAD_PART', 'WRONG_NOTICE'];
97:      if (!known.includes(result.error.code)) {
98:        error = 'The action failed. Download the error log for review.';
99:        errorLog.record(type === 'END_WEEK' ? 'END_WEEK' : 'RUNTIME', 'UNKNOWN_COMMAND_FAILURE');
100:        return false;
101:      }
102:      error = '';
103:      if (type === 'SET_WORKERS') workforceError = result.error.message;
104:      else if (['BUY_ITEM','SELL_ITEM','SELL_MATERIAL','BUY_POTION','USE_CONSUMABLE','CLAIM_STORED_ITEM','DESTROY_ITEM','EQUIP_ITEM','UNEQUIP_ITEM','PLACE_CRAFT_ORDER','CANCEL_CRAFT_ORDER'].includes(type)) managementError = {action:type,message:itemError(result.error.code)};
105:      else if (['BUILD', 'REPLACE', 'UPGRADE', 'SET_ENABLED', 'EXTEND_WALL', 'SET_TRAINING', 'CLEAR', 'MOVE_NPC_HOME', 'BUILD_ROOM', 'UPGRADE_ROOM', 'MOVE_TO_ROOM', 'BUY_FURNITURE', 'MOVE_FURNITURE', 'SELL_FURNITURE', 'BUY_NPC', 'BID_NPC', 'WITHDRAW_BID', 'SELL_NPC', 'RELEASE_NPC', 'ANSWER_NOTICE'].includes(type)) managementError = { action: type, message: result.error.message };
106:      else error = result.error.message;
107:      errorLog.record(type === 'END_WEEK' ? 'END_WEEK' : 'RUNTIME', result.error.code === 'INVALID_WORKFORCE' ? 'INVALID_WORKFORCE_INPUT' : 'INVALID_COMMAND');
108:      return false;
109:    }
110:    if (result.report) {
111:      report = result.report;
112:      reportNpcs = [...result.next.npcs, ...(npcs ?? []).filter(npc => !result.next.npcs.some(nextNpc => nextNpc.character.id === npc.character.id))];
113:      const acquisition = state.society?.acquisition;
114:      if (acquisition?.week === state.world.week) {
115:        for (const { id, name } of acquisition.departures) if (!reportNpcs.some(npc => npc.character.id === id)) reportNpcs.push({ character: { id, name } });
116:      }
117:    }
118:    if (result.robberyResolution) {
119:      const { week, ...robbery } = result.robberyResolution;
120:      if (report?.purse?.robbery?.outcome === 'pending' && report.week === week) {
121:        report = Object.freeze({ ...report, purse: Object.freeze({ ...report.purse, robbery: Object.freeze(robbery) }) });
122:      }
123:      lifeStatus = 'Robbery · ' + homeRobberyReportText(robbery);
124:    }
125:    ({ city: state, outside, npcs, bonds, player, profiles } = result.next);
126:    // Keep the last report mounted so a repeated pointer click cannot fall onto End Week.
127:    if (type === 'LOAD_TRIAL') report = null;
128:    workers = String(state.tiles.find(t => t.id === selectedId)!.building?.workers ?? 0);
129:    errorLog.setContext('weekly', { week: state.world.week });
130:    error = '';
131:    return true;
132:  }
133:  async function endLifeWeek(opener: HTMLButtonElement): Promise<void> {
134:    if (state.phase !== 'planning' || state.society?.pendingCard || player?.purse.robbery) return;
135:    if (command('END_WEEK', { expectedWeek: state.world.week })) {
136:      lifeStatus = '';
137:      const resolvedRevision = state.revision, resolvedReport = report;
138:      if(state.society?.crisis.stage === 'fallen') {
139:        const cleared = await clearFallenCharacterLifeCheckpoint(true, state.society.crisis.stage);
140:        if (!cleared.success) errorLog.record('RUNTIME', 'INVALID_COMMAND');
141:        return;
142:      }
143:      destination = 'reports';
144:      await focusLoadedReport();
145:      if (state.revision === resolvedRevision && report === resolvedReport && destination === 'reports') {
146:        lifeStatus = `${formatLifeWeek(resolvedReport!.week)} report ready.`;
147:      }
148:    }
149:  }
150:  async function nextLifeWeek(): Promise<void> {
151:    if (state.phase !== 'report') return;
152:    if (!command('NEXT_WEEK')) return;
153:    const savedRevision = state.revision, savedWeek = state.world.week;
154:    lifeStatus = `Planning ${formatLifeWeek(state.world.week)}. Previous report retained.`;
155:    await tick();
156:    if (get(options).autosave && !checkpointLocked && outside && npcs && player && profiles) {
157:      const result = await saveLocalCharacterLife({ city: state, outside, npcs, bonds, player, profiles });
158:      if (state.revision === savedRevision && state.world.week === savedWeek) {
159:        if (!result.success) lifeStatus = 'Autosave failed. Your last save is kept.';
160:        else if (result.volatile) lifeStatus = 'Autosaved for this session only. Use Export checkpoint to keep your progress.';
161:      }
162:    }
163:  }
164:  async function openLifeCity(fromTile = false): Promise<void> {
165:    destination = 'city';
166:    await tick();
167:    lifeCity.focusManage(fromTile);
168:  }
169:  async function openLifePost(npcId: string): Promise<void> {
170:    destination = 'characters';
171:    await tick();
172:    lifeCharacters.openWork(npcId);
173:    await tick();
174:    const post = document.getElementById(`npc-slot-${npcId}`) as HTMLSelectElement | null;
175:    (post && !post.disabled ? post : document.getElementById(`profile-${npcId}-tab-work`))?.focus();
176:  }
177:  async function focusLoadedReport(): Promise<void> {
178:    const previousFocus = document.activeElement;
179:    const savedRevision = state.revision, savedReport = report;
180:    reportOpened = true;
181:    try { await reportPanel.load(); } catch { /* LazyPanel renders the shared failure. */ }
182:    await tick();
183:    if (destination === 'reports' && !activeWindow && state.revision === savedRevision &&
184:      report === savedReport && document.activeElement === previousFocus) {
185:      document.getElementById('life-reports-heading')?.focus();
186:    }
187:  }
188:  async function focusLifeReport(): Promise<void> {
189:    await tick();
190:    const id = activeWindow === 'information' ? 'life-window-heading' : 'life-reports-heading';
191:    document.getElementById(id)?.focus();
192:  }
193:  async function focusLifeCityNavigation(): Promise<void> {
194:    await tick();
195:    document.getElementById('life-nav-city')?.focus();
196:  }
197:  function checkpointError(message: string) {
198:    error = message; saveNotice = '';
199:    errorLog.record('RUNTIME', 'INVALID_COMMAND');
200:  }
201:  function exportCheckpoint() {
202:    const result = serializeCharacterLifeSave({ city: state, outside, npcs, bonds, player, profiles });
203:    if (!result.success) { checkpointError(result.error.message); return; }
204:    let url: string | undefined; let anchor: HTMLAnchorElement | undefined;
205:    try {
206:      url = URL.createObjectURL(new Blob([result.text], { type: 'application/json' }));
207:      anchor = document.createElement('a'); anchor.href = url; anchor.download = `haven-world-life-week-${state.world.week}.json`;
208:      document.body.append(anchor); anchor.click(); error = ''; saveNotice = 'Checkpoint download requested.';
209:    } catch { checkpointError('Could not download the checkpoint. Your game was preserved.'); }
210:    finally { anchor?.remove(); if (url) URL.revokeObjectURL(url); }
211:  }
212:  function loadWorldSession(loaded: unknown, expectedRevision: number, notice: string, invalidateReads = false) {
213:    if (!(outside && npcs && player && profiles)) { checkpointError('A world session is not available. Reload to try New Game again.'); return false; }
214:    const prepared = prepareCharacterLifeLoad({ city: state, outside, npcs, bonds, player, profiles }, loaded, expectedRevision);
215:    if (!prepared.success) { checkpointError(prepared.message); return false; }
216:    let nextWorkers: string;
217:    try { nextWorkers = String(prepared.next.city.tiles.find(t => t.id === selectedId)!.building?.workers ?? 0); }
218:    catch { checkpointError('Could not prepare the checkpoint. Your game was preserved.'); return false; }
219:    // Publish all prepared parts before UI effects, with no fallible work between.
220:    state = prepared.next.city;
221:    outside = prepared.next.outside;
222:    if (npcs) ({ npcs, bonds } = prepared.next as NpcWorldSessionState);
223:    if (lifeMode) ({ player, profiles } = prepared.next as CharacterLifeSessionState);
224:    if (invalidateReads) importRead++;
225:    report = null; workers = nextWorkers;
226:    if (lifeMode) {
227:      uiEpoch++; postDrafts = []; destination = 'city'; lifeStatus = '';
228:      lifeShell?.closeWindow();
229:      void focusLifeCityNavigation();
230:    }
231:    errorLog.setContext('weekly', { week: state.world.week });
232:    error = ''; workforceError = ''; managementError = null; saveNotice = notice;
233:    return true;
234:  }
235:  async function importCheckpoint(event: Event) {
236:    const input = event.currentTarget as HTMLInputElement; const file = input.files?.[0]; input.value = '';
237:    if (!file) return;
238:    const ticket = ++importRead, expectedRevision = state.revision;
239:    error = ''; saveNotice = '';
240:    if (state.phase !== 'planning') { checkpointError('Choose Plan next week before importing.'); return; }
241:    if (file.size > TILE_SAVE_MAX_BYTES) { checkpointError('Checkpoint exceeds the 1 MiB limit.'); return; }
242:    try {
243:      const text = await file.text();
244:      if (ticket !== importRead) return;
245:      const result = deserializeCharacterLifeSave(text);
246:      if (!result.success) {
247:        checkpointError(result.error.code === 'INCOMPATIBLE_SAVE' ? OLD_CHECKPOINT_MESSAGE : DAMAGED_CHECKPOINT_MESSAGE);
248:        return;
249:      }
250:      if (!isPlayableCheckpoint(result.state)) { checkpointError(OLD_CHECKPOINT_MESSAGE); return; }
251:      loadWorldSession(result.state, expectedRevision, 'Checkpoint imported. Planning restored.');
252:    } catch { if (ticket === importRead) checkpointError('Could not read the checkpoint file. Your game was preserved.'); }
253:  }
254:  async function saveLocally() {
255:    const ticket = ++checkpointAction, fileTicket = importRead, expectedRevision = state.revision;
256:    const result = await saveLocalCharacterLife({ city: state, outside, npcs, bonds, player, profiles });
257:    if (ticket !== checkpointAction || fileTicket !== importRead || state.revision !== expectedRevision) return;
258:    if (!result.success) { checkpointError(result.message); return; }
259:    error = ''; saveNotice = result.volatile ? SESSION_ONLY_CHECKPOINT_MESSAGE
260:      : result.replaced ? 'Saved in this browser. Replaced the previous local checkpoint.' : 'Saved in this browser.';
261:  }
262:  async function continueLocally() {
263:    const ticket = ++checkpointAction, fileTicket = importRead, expectedRevision = state.revision;
264:    const result = await readLocalCharacterLife();
265:    if (ticket !== checkpointAction || fileTicket !== importRead || state.revision !== expectedRevision) return;
266:    if (!result.success) {
267:      checkpointError(result.message === DAMAGED_CHECKPOINT_MESSAGE
268:        ? 'Local checkpoint not loaded; it was left unchanged. ' + result.message
269:        : result.message);
270:      return;
271:    }
272:    if (loadWorldSession(result.state, expectedRevision, 'Local checkpoint loaded. Planning restored.', true) && result.warning) error = result.warning;
273:  }
274:  async function mainMenu() {
275:    if (checkpointLocked) return;
276:    const ticket = ++checkpointAction, fileTicket = importRead, expectedRevision = state.revision;
277:    const result = await saveLocalCharacterLife({ city: state, outside, npcs, bonds, player, profiles });
278:    if (ticket !== checkpointAction || fileTicket !== importRead || state.revision !== expectedRevision) return;
279:    if (!result.success) { checkpointError(result.message); return; }
280:    if (result.volatile) {
281:      importRead++;
282:      error = ''; saveNotice = '';
283:      leavePromptOpen = true;
284:      await tick();
285:      leaveDialog.showModal();
286:      return;
287:    }
288:    onexit(false);
289:  }
290:</script>
291:
292:{#if state.society?.crisis.stage === 'fallen'}
293:  <CityFallen fallCause={state.society.crisis.fallCause!} weeks={state.world.week-1} {onnewgame} />
294:{:else if lifeMode && outside && npcs && player && profiles}
295:  <CharacterLifeShell bind:this={lifeShell}
296:    state={activeWindow === 'information' ? planningOrderCity({ city: state, outside, npcs, bonds, player, profiles }) : state}
297:    {report} storageSession={{city:state,outside,npcs,bonds,player,profiles}} recoveryLine={healthLine({city:state,outside,npcs,bonds,player,profiles})} bind:destination bind:activeWindow {error} status={lifeStatus} {unapplied} onchoose={(cardId,option)=>command('CHOOSE_CARD_OPTION',{cardId,option})} onanswerrobbery={option => { if (command('ANSWER_ROBBERY', { option })) void focusLifeReport(); }} onendweek={endLifeWeek} onmainmenu={mainMenu} onpurse={command}>
298:    {#snippet playerInfo()}
299:      <p>{player!.character.name}</p><p>Leader of Haven</p>
300:    {/snippet}
301:    {#snippet city()}
302:      <section class="card life-requirements" aria-label="City Requirements">
303:        <header><h3>City Requirements</h3>
304:        {#if report}<p>Last resolved week: {formatLifeWeek(report.week)}</p>
305:        {:else}<p>No resolved week yet</p>{/if}
306:        </header>
307:        <div class="requirements-strip">
308:          <div>
309:            {#if report}
310:              {@const fulfillment = formatFulfillment(report.foodConsumedMilli, report.foodDemandMilli)}
311:              <div class="requirement-heading"><h4>Food</h4><p data-testid="life-requirement-food">{units(report.foodConsumedMilli)} / {units(report.foodDemandMilli)} · {fulfillment}</p></div>
312:              {#if fulfillment.endsWith('%')}<div class="fulfillment-track" data-fulfillment-track="food" aria-hidden="true"><span style:width={fulfillment}></span></div>{/if}
313:            {:else}<h4>Food</h4>{/if}
314:            <details><summary>Food requirements</summary>
315:              <h3>Current inventory</h3>
316:              <dl><div><dt>Food stock</dt><dd data-testid="trial-stock-food">{units(settlement.inventory.food)}</dd></div></dl>
317:            </details>
318:          </div>
319:          <div>
320:            {#if report}
321:              {@const fulfillment = formatFulfillment(report.goods.servedMilli, report.goods.demandMilli)}
322:              <div class="requirement-heading"><h4>Goods</h4><p data-testid="life-requirement-goods">{units(report.goods.servedMilli)} / {units(report.goods.demandMilli)} · {fulfillment}</p></div>
323:              {#if fulfillment.endsWith('%')}<div class="fulfillment-track" data-fulfillment-track="goods" aria-hidden="true"><span style:width={fulfillment}></span></div>{/if}
324:            {:else}<h4>Goods</h4>{/if}
325:            {#if state.goodsStock}<details><summary>Goods requirements</summary>
326:              <h3>Current inventory</h3><dl><div><dt>Goods stock</dt><dd data-testid="trial-stock-goods">{units(state.goodsStock.amountMilli)}</dd></div></dl>
327:            </details>{/if}
328:          </div>
329:        </div>
330:      </section>
331:      {#if npcs && outside && player && profiles}
332:      <CharacterLifeCity session={{city:state,outside,npcs,bonds,player,profiles}} bind:this={lifeCity} {state} {npcs} player={player!} {selectedId} {uiEpoch} bind:typeId bind:workers bind:workforceError {managementError} {outside}
333:        onselect={id => { selectTile(id); void openLifeCity(true); }} onworkersinput={() => { workforceError = ''; }} onworkersinvalid={() => errorLog.record('RUNTIME','INVALID_WORKFORCE_INPUT')} oncommand={command} onopenreports={() => { destination = 'reports'; activeWindow = null; void focusLifeReport(); }} />
334:      {/if}
335:    {/snippet}
336:    {#snippet characters()}
337:      {#if outside && npcs && player && profiles}
338:        {#key uiEpoch}
339:        <CharacterLifeCharacters bind:this={lifeCharacters} session={{ city: state, outside, npcs, bonds, player, profiles }} {locked} onpostdrafts={entries => { postDrafts = entries; }}
340:          onapply={next => { ({ city: state, outside, npcs, bonds, player, profiles } = next); saveNotice = ''; error = ''; }} />
341:        {/key}
342:      {/if}
343:    {/snippet}
344:    {#snippet reports()}
345:      {#if reportOpened}
346:        <LazyPanel panel={reportPanel} {report} difficulty={state.society!.difficulty} npcs={reportNpcs} planningWeek={state.world.week} {locked} />
347:      {/if}
348:      <button class="ledger-wax" aria-disabled={!locked} onclick={event => { if (event.detail < 2) nextLifeWeek(); }}>Plan next week</button>
349:    {/snippet}
350:    {#snippet session()}
351:  <section class="card" aria-label="Planning checkpoints">
352:    <h3>Planning checkpoint</h3>
353:    <p>Difficulty: {state.society?.difficulty === 'easy' ? 'Easy' : 'Normal'}</p>
354:    <p>Save or restore a Planning checkpoint in this browser or a JSON file.</p>
355:    <details><summary>About checkpoints</summary>
356:    <p>Save locally keeps one checkpoint in this browser profile and site, replacing the previous one; clearing site data removes it. Export a JSON file as a portable backup; Import replaces the current plan after validation. Version 14 checkpoints upgrade when loaded.</p>
357:</details>
358:    {#if locked}<p>Choose Plan next week before saving, continuing, exporting or importing.</p>{/if}
359:    <button disabled={checkpointLocked} onclick={saveLocally}>Save locally</button>
360:    <button disabled={checkpointLocked} onclick={() => continueLocally()}>Continue locally</button>
361:    <button disabled={checkpointLocked} onclick={exportCheckpoint}>Export checkpoint</button>
362:    <label for="tile-save-file">Import checkpoint</label>
363:    <input id="tile-save-file" type="file" accept=".json,application/json" disabled={checkpointLocked} onchange={importCheckpoint} />
364:    {#if saveNotice}<p role="status">{saveNotice}</p>{/if}
365:  </section>
366:
367:    {/snippet}
368:    {#snippet help()}
369:<details class="card"><summary>Getting started</summary><p>Your 100 residents are Free residents, Makers, Luminaries and Merchants, each with their own housing. Farm and Food Processor start with 2 WF each; the Market on spec-1 distributes stored Goods. Build inside the walls on plots of the matching tier, and extend the wall to open more plots.</p></details>
370:<details class="card"><summary>Weekly rules</summary><p>TRIAL: each class eats and uses Goods separately; the Bound eat last. Missing Food, Goods or housing lowers that class's satisfaction and stops its arrivals. Each class supplies 1 WF per 10 residents; Elites do not work.</p></details>
371:<details class="card"><summary>About this build</summary><p>Balance and building policies are TRIAL. Character profiles are TRIAL content. NPC life events appear in History when they occur. Household interactions are available in the NPC sheet.</p></details>
372:    {/snippet}
373:  </CharacterLifeShell>
374:  <dialog bind:this={leaveDialog} aria-labelledby="session-only-checkpoint-title" onclose={() => { leavePromptOpen = false; }}>
375:    {#if leavePromptOpen}
376:      <h2 id="session-only-checkpoint-title">Session-only checkpoint</h2>
377:      <p>{SESSION_ONLY_CHECKPOINT_MESSAGE}</p>
378:      <button onclick={exportCheckpoint}>Export checkpoint</button>
379:      <button onclick={() => { leaveDialog.close(); onexit(true); }}>Return to title</button>
380:      <button onclick={() => leaveDialog.close()}>Stay in game</button>
381:      {#if saveNotice}<p role="status">{saveNotice}</p>{/if}
382:      {#if error}<p role="alert">{error}</p>{/if}
383:    {/if}
384:  </dialog>
385:{/if}
386:
387:<style>
388:  dialog { max-width: min(420px, calc(100vw - 32px)); }
389:  dialog button { margin: 4px; }
390:  dialog::backdrop { background: rgb(0 0 0 / 65%); }
391:p{margin:8px 0;line-height:1.5}.card{margin-bottom:16px}.requirements-strip{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.requirements-strip>div{min-width:0;overflow-wrap:anywhere}.life-requirements{background:var(--bg-tertiary);padding:20px;margin-bottom:22px}.life-requirements header{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px}.requirement-heading{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px}.fulfillment-track{height:8px;background:var(--bg-primary);border-radius:4px;overflow:hidden}.fulfillment-track span{display:block;height:100%;background:var(--accent-green)}label{display:block;margin:12px 0}input{max-width:100%}@media(max-width:500px){.requirements-strip{grid-template-columns:minmax(0,1fr)}}
392:</style>
393:

## origin/main:packages/ui/src/society-view.ts

Blob 63b8a50f7cdde77b78bbca70f97135b3bcbef557; SHA256 f2db7cf428a50aea23d4f6f087fdaad654715b05d4adf7a8b9af8b9f9583093a

1:import { applyDifficulty, difficultyProfile, buildingWorkerCap, societySoldiers, garrisonSecurity, idleWatchHouse, SOCIETY_BUILDINGS, SOCIETY_PLOT_IDS, societyPlot, societyStaff, TRIAL_BUILDINGS, GOODS_STOCK_TRIAL, type TileTrialState, RING4_TRIAL, RETAINERS_HALL_TRIAL, npcBeds, type SocietyTier, type SocietyWallRing, type DifficultyId } from '@haven/core';
2:import { societyWorkforce, SOCIETY_WEEK_TRIAL as T, type SocietyNote } from '@haven/simulation';
3:export type ClassId = 'free' | 'makers' | 'luminaries' | 'merchants' | 'bound';
4:export type ColourKey = ClassId | 'none';
5:export const CLASS_LABELS: Record<ClassId,string> = {free:'Free residents',makers:'Makers',luminaries:'Luminaries',merchants:'Merchants',bound:'The Bound'};
6:const colours: Record<string,ColourKey> = {'common-housing':'free','makers-rowhouses':'makers','scholars-quarters':'luminaries','merchant-townhouses':'merchants','slave-quarters':'bound',hospital:'luminaries','town-hall':'merchants','builders-yard':'makers',academy:'luminaries','town-market':'merchants','trading-post':'merchants','counting-house':'merchants',warehouse:'makers',smithy:'makers',library:'luminaries',processor:'makers',workshop:'makers',weaver:'makers','mansion':'merchants','retainers-hall':'luminaries','guild':'makers','auction-house':'free','slave-market':'bound'};
7:export function buildingColour(typeId:string):ColourKey { return colours[typeId] ?? 'none'; }
8:export function effectLine(typeId:string,level:number):string {
9: const info=SOCIETY_BUILDINGS[typeId];
10: if(info?.reserved) return 'Not available yet';
11: const beds=npcBeds(typeId,level);
12: if(beds) return `${beds} NPC beds`;
13: if(info?.housing) {
14:  const names={...CLASS_LABELS,elite:'Elites of any group',bound:'Bound'};
15:  return `Houses ${info.housing.byLevel[level-1]} ${names[info.housing.class]}`;
16: }
17: switch(typeId) {
18: case 'tavern':return `+${level===1?T.tavernL1:T.tavernL2} satisfaction to Free residents and Makers while fed`;
19: case 'hospital': {const n=level===1?T.hospitalL1:T.hospitalL2;return `+${n} satisfaction to every class except the Bound; −${n} Desperation`;}
20: case 'town-hall':return 'Opens Ring 3; hosts an NPC manager post';
21: case 'builders-yard':return `Opens Ring 2; construction −${10*level}%`;
22: case 'academy':return `Trains up to ${T.trainingPerLevel*level} Free residents per week`;
23: case 'town-market':return `Distributes up to ${GOODS_STOCK_TRIAL.capacityPerLevelMilli*level/1000} Goods per week`;
24: case 'trading-post':return `Imports ${2*level} Luxury per week for ${3*level} Gold`;
25: case 'counting-house':return `+${10*level}% tax; opens Ring 4 when operating`;
26: default:return '';
27: }
28:}
29:export function insideTiers(city:TileTrialState) {
30: const labels:Record<SocietyTier,string>={estate:'Estates',housing:'Housing',service:'Services',specialist:'Specialist',slum:'Slum'};
31: return (Object.keys(labels) as SocietyTier[]).map(tier=>({tier,label:labels[tier],plots:SOCIETY_PLOT_IDS.filter(id=>societyPlot(id)!.tier===tier).map(tileId=>{const {ring}=societyPlot(tileId)!;return {tileId,ring,locked:ring>(city.society?.wallRing??1)};})}));
32:}
33:export function buildOptions(city:TileTrialState,tileId:string):{typeId:string;label:string;available:boolean}[] {
34: const plot=societyPlot(tileId);
35: if(plot) {
36:  if(plot.tier==='estate'||plot.ring>(city.society?.wallRing??1)) return [];
37:  return Object.entries(SOCIETY_BUILDINGS).filter(([,v])=>(v.tier===plot.tier||v.alsoTier===plot.tier)).sort((a,b)=>Number(a[1].reserved)-Number(b[1].reserved)).map(([typeId,v])=>{
38:   const single=['guild','auction-house','slave-market'].includes(typeId);
39:   const alreadyBuilt=single&&city.tiles.some(t=>t.id!==tileId&&t.building?.typeId===typeId);
40:   const label=typeId==='watch-house'&&plot.tier==='slum'?'Watch House · +5 Security in the Slum':v.reserved?`${reservedNames[typeId]} — Not available yet`:TRIAL_BUILDINGS[typeId].name;
41:   const hallLimit=typeId==='retainers-hall'&&city.tiles.filter(t=>t.building?.typeId===typeId).length>=RETAINERS_HALL_TRIAL.maxPerCity&&
42:    city.tiles.find(t=>t.id===tileId)?.building?.typeId!==typeId;
43:   return {typeId,label:alreadyBuilt?`${label} — One per city`:hallLimit?"Retainers' Hall — Two per city":label,available:!v.reserved&&!alreadyBuilt&&!hallLimit};
44:  });
45: }
46: const outside=outsidePlot(tileId);
47: if(outside&&(outside.ring>city.society!.wallRing||city.society!.outside[tileId].wild))return [];
48: if(!city.tiles.some(t=>t.id===tileId)) return [];
49: return Object.entries(TRIAL_BUILDINGS).filter(([id,d])=>id!=='market'&&!d.terrain.includes('town')).map(([typeId,d])=>({typeId,label:d.name,available:true}));
50:}
51:const reservedNames:Record<string,string>={'watch-house':'Watch House',warehouse:'Warehouse',smithy:'Smithy',library:'Library','black-market':'Black Market',arena:'Arena','drug-store':'Drug Store'};
52:export function staffPools(city:TileTrialState) {
53: const workforce=societyWorkforce(city.society!);
54: const pools={basic:{assigned:0,available:workforce.free+workforce.bound},makers:{assigned:0,available:workforce.makers},luminaries:{assigned:0,available:workforce.luminaries},merchants:{assigned:0,available:workforce.merchants}};
55: for(const {building:b} of city.tiles) if(b?.enabled) {const staff=societyStaff(b.typeId);if(staff) pools[staff].assigned+=b.workers;}
56: for(const o of Object.values(city.society!.outside)) pools.basic.assigned+=o.clearWorkers;
57: return pools;
58:}
59:export function plannedHousing(city:TileTrialState) {
60: const totals={free:0,makers:0,luminaries:0,merchants:0,elite:0,bound:0};
61: for(const {building:b} of city.tiles) if(b?.enabled) {const housing=SOCIETY_BUILDINGS[b.typeId]?.housing;if(housing) totals[housing.class]+=housing.byLevel[b.level-1];}
62: return totals;
63:}
64:const townPlotIds = SOCIETY_PLOT_IDS.filter(id=>societyPlot(id)!.tier!=='estate');
65:export const TOWN_PLOT_COUNT = townPlotIds.length;
66:export function wallStatus(city:TileTrialState):{ring:SocietyWallRing;openPlots:number;next:null|{ring:2|3|4;text:string}} {
67: const ring=city.society!.wallRing;
68: const openPlots=townPlotIds.filter(id=>societyPlot(id)!.ring<=ring).length;
69: if(ring===4) return {ring,openPlots,next:null};
70: if(ring===3) {
71:  const {goldMilli,woodMilli,ironMilli,stoneFactor}=RING4_TRIAL;
72:  return {ring,openPlots,next:{ring:4,text:`Needs an operating Counting House. Cost: ${formatMilli(goldMilli)} Gold, ${formatMilli(woodMilli)} Wood, ${formatMilli(ironMilli)} Iron, ${formatMilli(O.wallRing3StoneMilli*stoneFactor)} Stone.`}};
73: }
74: return {ring,openPlots,next:{ring:ring===1?2:3,text:ring===1?"Needs an operating Builders' Yard. Cost: 30 Gold, 20 Wood, 10 Iron.":'Needs an operating Town Hall. Cost: 60 Gold, 40 Wood, 20 Iron, 30 Stone.'}};
75:}
76:export function noteSentence(id:ClassId,note:SocietyNote,enslaved:number):string {
77: const label=CLASS_LABELS[id];
78: const sentences:Record<SocietyNote,string>={'food-short':`${label} went short of Food.`,'goods-short':`${label} went short of Goods.`,'luxury-short':`${label} Elites went short of Luxury.`,overcrowded:`${label} housing is overcrowded (−${T.overcrowding} satisfaction).`,'housing-full':`No ${label} arrived: ${label}' housing is full.`,'no-slave-room':'Debt enslavement was limited: Slave Quarters are full.','training-no-housing':`Training was limited: ${label} housing is full.`,'training-no-gold':'Training was limited: not enough Gold.',unemployed:`Some ${label} had no work, so debt pressure rose.`,'debt-enslavement':`${enslaved} ${label} fell into debt slavery.`};
79: return sentences[note];
80:}
81:export function workforceSummary(city:TileTrialState):string {
82: const pools=staffPools(city);
83: return Object.entries(pools).map(([id,p])=>`${id[0].toUpperCase()+id.slice(1)} ${p.assigned}/${p.available}`).join(' · ')+' WF assigned';
84:}
85:import { buildItemWeekContext, OUTSIDE_PLOTS, OUTSIDE_TRIAL as O, outsidePlot, type CharacterLifeSessionState, type TileTrialReport } from '@haven/core';
86:import { resolveWorkshopOperation } from '@haven/simulation';
87:import { payNpcWages } from '../../simulation/src/household-week.js';
88:import { runTileTrialWeek } from '../../simulation/src/tile-trial-week.js';
89:import { formatMilli } from './milli-format.js';
90:export function outsideRings(city:TileTrialState) {
91: return ([1,2,3] as const).map(ring=>({ring,locked:ring>city.society!.wallRing,plots:OUTSIDE_PLOTS.filter(p=>p.ring===ring).map(p=>{
92: const o=city.society!.outside[p.id],tile=city.tiles.find(t=>t.id===p.id)!,b=tile.building;
93: const good=p.terrain==='forest'?'Wood':p.terrain==='ore'?'Iron':'Stone';
94: return {tileId:p.id,terrain:tile.terrain,wild:o.wild,clear:o.wild?{progress:o.clearMilli/1000,work:O.clearWork[p.terrain]/1000}:null,
95: deposit:o.depositMilli===null?null:{good:good as 'Wood'|'Iron'|'Stone',remaining:o.depositMilli/1000,cap:o.capMilli!/1000},
96: deepShaftAllowed:ring<=city.society!.wallRing&&!o.wild&&!o.deepShaft&&o.depositMilli!>0&&!!b&&['mine','quarry'].includes(b.typeId)&&city.society!.research.completed.includes('deep-mining')};
97: })}));
98:}
99:function workshopOpening(city: TileTrialState, session?: CharacterLifeSessionState) {
100:  if (!session) return { city, context: undefined };
101:  const opening = payNpcWages(session).session;
102:  return { city: opening.city, context: buildItemWeekContext(opening) };
103:}
104:export function forecastWorkshopOperation(city: TileTrialState, session?: CharacterLifeSessionState) {
105:  try {
106:    const opening = workshopOpening(city, session);
107:    return resolveWorkshopOperation(opening.city, opening.context);
108:  } catch {
109:    // A valid checkpoint can still exceed safe arithmetic when the week is simulated.
110:    return undefined;
111:  }
112:}
113:function staffedWarehouses(city: TileTrialState) {
114:  return city.tiles.filter(({ building }) =>
115:    building?.enabled && building.typeId === 'warehouse' && building.workers === buildingWorkerCap(building.typeId, building.level));
116:}
117:function storageCapacityMilli(city: TileTrialState, session?: CharacterLifeSessionState): number {
118:  const warehouses = staffedWarehouses(city);
119:  if (!warehouses.length) return O.storage.baseMilli;
120:  try {
121:    const opening = workshopOpening(city, session);
122:    const { operatingIds } = resolveWorkshopOperation(opening.city, opening.context);
123:    if (!warehouses.some(tile => operatingIds.has(tile.id))) return O.storage.baseMilli;
124:
125:    // The week can release a funded Warehouse's workers before it caps stocks.
126:    const projected = structuredClone(opening.city);
127:    runTileTrialWeek(projected, opening.context);
128:    return staffedWarehouses(projected).reduce((capacity, tile) =>
129:      capacity + (operatingIds.has(tile.id) ? O.storage.warehousePerLevelMilli * tile.building!.level : 0),
130:      Number(O.storage.baseMilli));
131:  } catch {
132:    return O.storage.baseMilli;
133:  }
134:}
135:export function storageView(city: TileTrialState, session?: CharacterLifeSessionState) {
136: const society=city.society!,settlement=city.world.settlements[city.world.activeSettlementId!],stocks=settlement.inventory;
137: const capacity = storageCapacityMilli(city, session);
138: const amounts={Food:stocks.food,Wheat:stocks.wheat,Wood:stocks.wood,Iron:stocks.iron,Stone:society.stocksMilli.stone,Wool:society.stocksMilli.wool,Cloth:society.stocksMilli.cloth,Herbs:society.stocksMilli.herbs,Goods:city.goodsStock!.amountMilli,Luxury:society.luxuryStockMilli};
139: return Object.entries(amounts).map(([good,amount])=>({good,amount:amount/1000,capacity:capacity/1000}));
140:}
141:export function outsideReportLines(report:Readonly<TileTrialReport>):string[] {
142: const o=report.outside;if(!o)return [];
143: return [...Object.entries(o.spoiledMilli).map(([good,n])=>`${formatMilli(n)} ${good[0].toUpperCase()+good.slice(1)} spoiled: storage full.`),
144: ...o.exhausted.map(id=>`${id}: deposit exhausted; the ${TRIAL_BUILDINGS[outsidePlot(id)!.terrain==='ore'?'mine':'quarry'].name} closed and the plot is now plain.`),
145: ...o.cleared.map(id=>`${id} cleared.`),...o.researchCompleted.map(topic=>`Research completed: ${RESEARCH_LABELS[topic]}.`),...o.hospitalsIdle.map(id=>`${id}: Hospital idle, no Herbs.`)];
146:}
147:
148:import { securityTarget, crimeTarget, authorityTarget, orderBand, stressPenalty, mansionTerms,
149:  donationGoldMilli, levySatisfactionCost, type ResearchTopic, type OrderReport } from '@haven/core';
150:import {orderFacts, executeCharacterLifeCommand} from '@haven/simulation';
151:export const RESEARCH_LABELS:Record<ResearchTopic,string>={'deep-mining':'Deep Mining','watch-patrols':'Watch Patrols','barracks-drill':'Barracks Drill'};
152:const planningOrderTargets = Symbol('planning Order targets');
153:type PlanningOrderCity = TileTrialState & { [planningOrderTargets]?: OrderReport['targets'] };
154:
155:export function planningOrderCity(session: CharacterLifeSessionState): PlanningOrderCity {
156:  const { city, player } = session;
157:  if (city.phase === 'report') {
158:    // R-032: forecast the week 'Plan next week' opens, on a copy; the report keeps its own Order values.
159:    const next = executeCharacterLifeCommand(structuredClone(session), { type: 'NEXT_WEEK', expectedRevision: city.revision });
160:    const targets = next.success ? planningOrderCity(next.next)[planningOrderTargets] : undefined;
161:    return targets ? { ...city, [planningOrderTargets]: targets } : city;
162:  }
163:  if (city.phase !== 'planning') return city;
164:  const penalty = stressPenalty(player.needs, player.character.emotions.stress, city.world.week);
165:  try {
166:    const opening = payNpcWages(session).session;
167:    const terms = mansionTerms(opening);
168:    if (!terms) return city;
169:    const { levyPercent, donatedThisWeekMilli } = player.purse;
170:    const donation = donationGoldMilli(donatedThisWeekMilli, city.society!.difficulty);
171:    const draft = structuredClone(opening.city);
172:    const report = runTileTrialWeek(draft, buildItemWeekContext(opening), levySatisfactionCost(levyPercent, donation),
173:      { terms, stressPenalty: penalty });
174:    // Keep projected targets on the view copy. Commands and checkpoints use the original city.
175:    return report.order ? { ...city, [planningOrderTargets]: report.order.targets } : city;
176:  } catch {
177:    // Match the other planning forecasts when a week exceeds safe arithmetic.
178:    return city;
179:  }
180:}
181:
182:export function orderRows(city:PlanningOrderCity,mansionAuthority=0):{label:'Security'|'Crime'|'Authority';value:number;target:number;band:'Low'|'Fair'|'High'}[]{
183: const order=city.society!.order;
184: let targets=city[planningOrderTargets];
185: if(!targets){
186:  const facts=orderFacts(city,new Set(city.tiles.filter(t=>t.building?.enabled).map(t=>t.id)));
187:  facts.lawAuthority+=mansionAuthority;
188:  targets={security:securityTarget(facts),crime:crimeTarget(facts,order.security),authority:authorityTarget(facts,order.security,order.crime)};
189: }
190: return (['security','crime','authority'] as const).map(key=>({label:({security:'Security',crime:'Crime',authority:'Authority'} as const)[key],value:order[key],target:targets[key],band:orderBand(order[key])}));
191:}
192:export const ORDER_GOODS=['gold','food','wheat','wood','iron','stone','wool','cloth','herbs','goods','luxury'] as const;
193:export function orderReportLines(report:Readonly<TileTrialReport>):string[]{
194: const o=report.order;if(!o)return [];
195: const lines=(['security','crime','authority'] as const).map(key=>`${key[0].toUpperCase()+key.slice(1)} ${o.before[key]} → ${o.after[key]} (target ${o.targets[key]})`);
196: const theft=ORDER_GOODS.filter(key=>(o.theftMilli[key]??0)>0).map(key=>`−${formatMilli(o.theftMilli[key]!)} ${key[0].toUpperCase()+key.slice(1)}`);
197: if(theft.length)lines.push(`Theft: ${theft.join(', ')}`);
198: if(o.tensionAdded>0)lines.push(`Crime raised Tension by ${o.tensionAdded}.`);
199: if(o.satisfactionLost>0)lines.push(`Crime lowered satisfaction by ${o.satisfactionLost}.`);
200: if(o.taxModifierBps!==0)lines.push(`Authority ${o.before.authority}: taxes ${o.taxModifierBps>0?'+':'−'}${Math.abs(o.taxModifierBps)/100}%.`);
201: if(o.arrivalsBudgetBefore>0&&o.arrivalsBudgetAfter<o.arrivalsBudgetBefore)lines.push(`Authority ${o.before.authority}: half of the newcomers turned away.`);
202: if(o.arrivalsBudgetAfter===o.arrivalsBudgetBefore+1)lines.push(`Authority ${o.before.authority}: one more newcomer stayed.`);
203: return lines;
204:}
205:import { CRISIS_TRIAL, type CrisisCardKind, type CrisisStage } from '@haven/core';
206:export const CRISIS_CARD_COPY:Record<CrisisCardKind,{title:string;text:string}>={
207: demand:{title:'The Hungry Demand Bread',text:'Three weeks of hunger. Crowds gather at the granary and demand food.'},
208: protest:{title:'Protest in the Streets',text:'The demand went unanswered. Crowds fill the streets and shout at your gate.'},
209: rebellion:{title:'Open Rebellion',text:'The city rises against you. Feed your people within four weeks or lose Haven.'},
210:};
211:const stageNames:Record<CrisisStage,string>={none:'Calm',warning:'Warning',demand:'Demand',protest:'Protest',rebellion:'Rebellion',fallen:'Fallen'};
212:export function crisisRow(city:TileTrialState):string {
213: const c=city.society!.crisis;
214: return [`${stageNames[c.stage]} · ${c.weeksInStage} weeks`,...(c.hungerStreak?[`Hungry weeks in a row: ${c.hungerStreak}`]:[]),...(c.promise?[`Promise: ${c.promise.weeksLeft} weeks left`]:[]),...(c.stage==='rebellion'?[`Weeks left: ${CRISIS_TRIAL.finalWeeks-c.weeksInStage}`]:[])].join(' · ');
215:}
216:const signed=(n:number)=>`${n<0?'−':'+'}${Math.abs(n)}`;
217:export function crisisReportLines(report:Readonly<TileTrialReport>):string[]{
218: const c=report.crisis;if(!c)return [];
219: const stages:CrisisStage[]=['none','warning','demand','protest','rebellion','fallen'];
220: const lines:string[]=[];
221: if(c.stageBefore!==c.stageAfter)lines.push(`Unrest ${stages.indexOf(c.stageAfter)>stages.indexOf(c.stageBefore)?'rose':'eased'}: ${stageNames[c.stageBefore]} → ${stageNames[c.stageAfter]}.`);
222: if(c.hungerStreak)lines.push(`Hungry weeks in a row: ${c.hungerStreak}.`);
223: if(c.promise&&c.promise.result!=='pending')lines.push(`Promise ${c.promise.result}: Tension ${signed(c.promise.tensionDelta)}, Authority ${signed(c.promise.authorityDelta)}.`);
224: if(c.lastChoice){const a=c.lastChoice;lines.push(`Your answer last week: ${a.option[0].toUpperCase()+a.option.slice(1)}${a.option==='pay'?` (−${formatMilli(a.goldMilli)} Gold, Tension ${signed(CRISIS_TRIAL.pay[a.stage].tension)})`:''}.`);}
225: return lines;
226:}
227:
228:import { crimeChancePercent } from '@haven/core';
229:export function standingRow(city:TileTrialState):string {
230: const n=city.society!.standing;return `Standing ${n} · ${orderBand(n)}`;
231:}
232:export function crimeChanceRow(city:TileTrialState):string {
233: return `Crime events: ${crimeChancePercent(city.society!.order.crime,idleWatchHouse(city))}% a week`;
234:}
235:export const END_SCREEN_COPY:Record<'rebellion'|'assassination'|'wounds',{title:string;text:string}>={
236: wounds:{title:'Your Lord Has Died',text:'Your wounds proved fatal.'},
237: rebellion:{title:'The City Has Fallen',text:'Hunger turned Haven against you.'},
238: assassination:{title:'The Lord Is Dead',text:"An assassin's blade ended your rule."},
239:};
240:export function crimeReportLine(report:Readonly<TileTrialReport>):string {
241: const c=report.crimeEvent,e=c?.event;
242: if(!e)return 'A quiet week on the streets.';
243: if(c?.wifeSaved)return `The Wife saved the Lord. ${c.wifeSaved.name} died.`;
244: switch(e.kind){
245: case 'robbery':
246:  if(e.lossMilli===0)return `A gang tried to rob the ${e.target==='gold'?'treasury':'stores'} but took nothing.`;
247:  return `A gang robbed the ${e.target==='gold'?'treasury':'stores'}: −${formatMilli(e.lossMilli!)} ${e.target![0].toUpperCase()+e.target!.slice(1)}.`;
248: case 'smear':return `Rumours spread about the Lord: Standing −${e.standingLoss}.`;
249: case 'raid':return `A gang attacked the garrison: ${e.soldiersKilled} soldier${e.soldiersKilled===1?'':'s'} died.`;
250: case 'assassination':return e.outcome==='foiled'?'Guards stopped an assassin.':e.outcome==='wounded'?`An assassin wounded you: health −${c!.lordHealthLoss}, Standing −${e.standingLoss}, Authority −${e.authorityLoss}.`:END_SCREEN_COPY.assassination.text;
251: }
252:}
253:
254:import { LAW_CATALOG, type LawId, type SocietyClassKey } from '@haven/core';
255:export const GROUP_LABELS: Record<SocietyClassKey,string> = {free:'Free residents',makers:'Makers',luminaries:'Luminaries',merchants:'Merchants'};
256:export function lawsRow(state:TileTrialState):string { return `Laws ${state.society!.laws.active.length}/3`; }
257:export function lawEffectLine(id:LawId,difficulty:DifficultyId='normal'):string {
258: const vicePay=formatMilli(applyDifficulty(LAW_CATALOG['licensed-vice'].effect.incomeMilli??0,difficultyProfile(difficulty).lawPayBps));
259: const copy:Record<LawId,string>={curfew:'Security target +10; Free satisfaction −2','watch-levy':'Costs 1 Gold; Crime target −5','guild-charters':'Makers satisfaction +2; Merchants satisfaction −2','war-tithe':"Tax +10 %; every group's satisfaction −1",'poor-relief':'Costs 1.5 Gold; Desperation −3; Free satisfaction +2','free-assembly':'Tension −3; Authority target −5','public-punishments':'Crime target −10; Tension +2','licensed-vice':`Earns ${vicePay} Gold; Luminaries satisfaction −2`};
260: return copy[id];
261:}
262:export function lawReportLines(report:Readonly<TileTrialReport>):string[] {
263: const l=report.laws;if(!l)return [];
264: const lines=[l.inForce.length?`Laws in force: ${l.inForce.map(id=>LAW_CATALOG[id].name).join(', ')}.`:'No laws in force.',
265: ...l.costs.map(c=>`${LAW_CATALOG[c.lawId].name} cost ${formatMilli(c.goldMilli)} Gold.`),
266: ...l.unfunded.map(id=>`${LAW_CATALOG[id].name} was unfunded: no effect this week.`)];
267: if(l.incomeMilli)lines.push(`Licensed Vice earned ${formatMilli(l.incomeMilli)} Gold.`);
268: if(l.promise){const p=l.promise;lines.push(p.outcome==='kept'?`You kept your promise to the ${GROUP_LABELS[p.group]}: Authority +3.`:`You broke your promise to the ${GROUP_LABELS[p.group]}: satisfaction −10, Tension +10.`);}
269: return lines;
270:}
271:
272:export function soldiersRow(state:TileTrialState):string {
273: const n=societySoldiers(state);return `Soldiers ${n} · Garrison +${garrisonSecurity(n)} Security`;
274:}
275:export function garrisonReportLine(report:Readonly<TileTrialReport>):string {
276: const o=report.order;return o?`Garrison: ${o.soldiers} soldier${o.soldiers===1?'':'s'}, Security +${o.garrisonSecurity}.`:'';
277:}
278:

## origin/main:packages/simulation/src/npc-ntr-command.ts

Blob 3be7cce6d775f040321a343fe5767e1becf42401; SHA256 27b6765315a4ca06bd6ea3930131b3006456d12fa6ac41fc37c7b622b80a8d56

1:import {
2:  actionPointsLeft, hasWeeklyKeys, isLiveCharacterLifeSessionState, npcLevel, NPC_NTR,
3:  type CharacterLifeSessionState, type LaneId, type NtrEventKind,
4:} from '@haven/core';
5:import type { CharacterLifeCommandResult } from './character-life-command.js';
6:import { trialSafe } from './tile-trial-week.js';
7:
8:export const NTR_COMMAND_TYPES = ['NTR_CHOOSE', 'NTR_CONFRONT', 'NTR_BOUNDARY', 'NTR_LET_GO'] as const;
9:export type NtrCommandType = typeof NTR_COMMAND_TYPES[number];
10:const fail = (code: string, message: string): CharacterLifeCommandResult => ({ success: false, error: { code, message } });
11:const pending = () => fail('PENDING', 'Answer the pending refusal or notice first.');
12:
13:export function executeNtrCommand(state: CharacterLifeSessionState, raw: Record<string, unknown>): CharacterLifeCommandResult {
14:  const type = raw.type as NtrCommandType;
15:  const fields = type === 'NTR_CHOOSE' ? ['choice'] : type === 'NTR_CONFRONT' ? ['confrontationId', 'answer']
16:    : type === 'NTR_BOUNDARY' ? ['laneId', 'kind', 'allowed'] : [];
17:  if (!hasWeeklyKeys(raw, ['type', 'expectedRevision', 'npcId', ...fields]) || typeof raw.npcId !== 'string' ||
18:      (type === 'NTR_CHOOSE' && raw.choice !== 'intervene' && raw.choice !== 'peek') ||
19:      (type === 'NTR_CONFRONT' && (typeof raw.confrontationId !== 'string' || (raw.answer !== 'plead' && raw.answer !== 'allow'))) ||
20:      (type === 'NTR_BOUNDARY' && (typeof raw.laneId !== 'string' || (raw.kind !== 'harassment' && raw.kind !== 'encounter') || typeof raw.allowed !== 'boolean')))
21:    return fail('INVALID_COMMAND', 'Choose a supported NTR command and its fields.');
22:  if (raw.expectedRevision !== state.city.revision) return fail('STALE_COMMAND', 'The plan changed. Refresh the action before retrying.');
23:  if (state.city.phase !== 'planning') return fail('FORBIDDEN', 'Read the report, then choose Plan next week.');
24:  const index = state.npcs.findIndex(npc => npc.character.id === raw.npcId);
25:  if (index < 0) return fail('UNKNOWN_NPC', 'Select a known NPC.');
26:  const source = state.npcs[index], ntr = source.ntr;
27:  if (type === 'NTR_LET_GO') {
28:    if (ntr.letGo) return fail('ALREADY_LET_GO', 'She has already been let go.');
29:    if (state.player.actions.pending?.npcId === raw.npcId) return pending();
30:    if (npcLevel(ntr).tier !== 'corrupted') return fail('NOT_CORRUPTED', 'Let her go is available only at Corrupted.');
31:  } else {
32:    if (ntr.letGo) return fail('LET_GO', 'She is no longer your partner.');
33:    if (type === 'NTR_CHOOSE') {
34:      if (state.player.actions.pending) return fail('REFUSAL_OPEN', 'Answer the pending refusal first.');
35:      if (!ntr.planned || ntr.planned.week !== state.player.actions.week) return fail('NO_EVENT', 'There is no warned event.');
36:      if (ntr.choice !== null) return fail('ALREADY_CHOSEN', 'This event already has a choice.');
37:      if (actionPointsLeft(state) === 0) return fail('NO_ACTION_POINTS', 'No action points remain this week.');
38:    }
39:    if ((type === 'NTR_BOUNDARY' || (type === 'NTR_CONFRONT' && raw.answer === 'allow')) &&
40:        (state.player.actions.pending || source.household.notice !== null)) return pending();
41:    if (type === 'NTR_CONFRONT' && !ntr.confrontations.some(card => card.id === raw.confrontationId))
42:      return fail('NO_CONFRONTATION', 'Select an unanswered confrontation.');
43:    if (type === 'NTR_BOUNDARY' && !ntr.lanes.some(lane => lane.id === raw.laneId))
44:      return fail('UNKNOWN_LANE', 'Select a known lane.');
45:  }
46:  try {
47:    const next = structuredClone(state);
48:    next.npcs = next.npcs.map(npc => structuredClone(npc));
49:    const npc = next.npcs[index], owned = npc.ntr;
50:    const allow = (laneId: LaneId, kind: NtrEventKind, allowed: boolean) => {
51:      owned.boundaries[laneId] = { ...(owned.boundaries[laneId] ?? { harassment: false, encounter: false }), [kind]: allowed };
52:    };
53:    if (type === 'NTR_CHOOSE') {
54:      owned.choice = raw.choice as 'intervene' | 'peek';
55:      next.player.actions.entries.push({ seq: next.player.actions.entries.length, action: 'ntrChoose', npcId: npc.character.id, outcome: 'done' });
56:    } else if (type === 'NTR_CONFRONT') {
57:      const card = owned.confrontations.find(row => row.id === raw.confrontationId)!;
58:      if (raw.answer === 'allow') allow(card.laneId, card.kind, true);
59:      else {
60:        const lane = owned.lanes.find(row => row.id === card.laneId)!;
61:        lane.live = Math.max(lane.core, lane.live - NPC_NTR.pleas[Math.min(owned.pleas, NPC_NTR.pleas.length - 1)]);
62:        owned.pleas = trialSafe(owned.pleas + 1);
63:      }
64:      owned.confrontations = owned.confrontations.filter(row => row.id !== card.id);
65:    } else if (type === 'NTR_BOUNDARY') allow(raw.laneId as LaneId, raw.kind as NtrEventKind, raw.allowed as boolean);
66:    else {
67:      owned.letGo = true;
68:      owned.choice = null;
69:      owned.confrontations = [];
70:      if (npc.household.notice === 'request') npc.household.notice = null;
71:    }
72:    next.city.revision = trialSafe(next.city.revision + 1);
73:    if (isLiveCharacterLifeSessionState(next)) return { success: true, next };
74:  } catch { /* validation or overflow preserves the original session */ }
75:  return fail('EXECUTION_ERROR', 'The action failed validation; the original session was preserved.');
76:}
77:

## origin/main:packages/simulation/src/npc-ntr-week.ts

Blob 687d13260573ac15a948176fd3209fe0b6d9de87; SHA256 c52ab9598890074ec3edc12844b96d09adf99e45d79a2656ba2de3b7e9ab4a4f

1:import {
2:  addBody, chooseNtrRegular, isNtrEventPart, isPublic, NPC_NTR, npcLevel, npcLifeRandom, ntrPostAbsent, onRoute, P7A_TRIAL, planNtrEvent, TRIAL_BUILDINGS,
3:  type CharacterLifeSessionState, type InteractionReport, type LaneId, type NtrPlanned, type NtrTier, type NtrVenue, type WorldNpc,
4:} from '@haven/core';
5:import { trialSafe } from './tile-trial-week.js';
6:
7:type Session = CharacterLifeSessionState;
8:const clamp = (value: number) => Math.min(100, Math.max(0, Math.trunc(value)));
9:const laneOrder: LaneId[] = ['strangers', 'r1', 'r2', 'r3'];
10:function gain(meter: { live: number; core: number }, amount: number): void {
11:  meter.live = clamp(meter.live + amount);
12:  meter.core = clamp(meter.core + Math.floor(amount * NPC_NTR.coreSharePercent / 100));
13:}
14:function venueName(session: Session, npc: WorldNpc, venue: NtrVenue): string {
15:  if (venue === 'post') {
16:    const post = session.city.tiles.find(tile => tile.id === npc.postTileId)?.building;
17:    return TRIAL_BUILDINGS[post?.typeId ?? 'retainers-hall'].name;
18:  }
19:  return venue === 'slum' ? venue[0].toUpperCase() + venue.slice(1) : TRIAL_BUILDINGS[venue].name;
20:}
21:function neglected(npc: WorldNpc): boolean {
22:  const bond = Math.floor((npc.character.relationshipToPlayer.affection + npc.character.relationshipToPlayer.attraction) / 2);
23:  const thresholds = NPC_NTR.neglectThresholds;
24:  const weeks = bond >= thresholds.veryClose[0] ? thresholds.veryClose[1] : bond >= thresholds.close[0] ? thresholds.close[1] : thresholds.warm[1];
25:  return npc.interaction.weeksNeglected >= weeks;
26:}
27:function regularLane(session: Session, npc: WorldNpc, event: NtrPlanned, seed: number): LaneId {
28:  if (event.kind !== 'harassment' || event.laneId !== 'strangers' || npc.ntr.regulars.length >= NPC_NTR.regulars.max) return event.laneId;
29:  const draw = npcLifeRandom(seed, `ntr-regular:${event.week}:${npc.character.id}`);
30:  const face = draw(), socialClass = draw(), name = draw();
31:  const rules = NPC_NTR.regulars.familiarFace;
32:  const post = event.venue === 'post' ? session.city.tiles.find(tile => tile.id === npc.postTileId)?.building?.typeId : undefined;
33:  const bonus = post !== undefined && Object.hasOwn(NPC_NTR.regulars.postClassWeights, post) ? rules.postBonusPercent : 0;
34:  // Read Strangers Live before this event's gain or rerouting to a new regular.
35:  const live = npc.ntr.lanes.find(lane => lane.id === 'strangers')!.live;
36:  const percent = Math.min(rules.capPercent, rules.basePercent + live / rules.liveDivisor + bonus);
37:  if (face >= percent / 100) return event.laneId;
38:  const regular = chooseNtrRegular(session, npc, event.venue, socialClass, name);
39:  if (!regular) return event.laneId;
40:  npc.ntr.regulars = [...npc.ntr.regulars, regular];
41:  npc.ntr.lanes = [...npc.ntr.lanes, { id: regular.id, live: 0, core: 0 }].sort((a, b) => laneOrder.indexOf(a.id) - laneOrder.indexOf(b.id));
42:  return regular.id;
43:}
44:function experience(npc: WorldNpc, event: NtrPlanned, amount: number): void {
45:  const entry = { ...npc.life.sexExp[event.part] }, tiers = ['novice', 'professional', 'expert'] as const;
46:  entry.exp += amount;
47:  while (entry.level !== 'expert' && entry.exp >= P7A_TRIAL.sexExpCaps[entry.level]) {
48:    entry.exp -= P7A_TRIAL.sexExpCaps[entry.level]; entry.level = tiers[tiers.indexOf(entry.level) + 1];
49:  }
50:  entry.exp = Math.min(entry.exp, P7A_TRIAL.sexExpCaps[entry.level]);
51:  npc.life.sexExp = { ...npc.life.sexExp, [event.part]: entry };
52:}
53:function stopped(npc: WorldNpc, event: NtrPlanned, seed: number): boolean {
54:  if (npc.ntr.choice !== 'intervene') return false;
55:  const tiers: NtrTier[] = ['pure', 'curious', 'willing', 'corrupted'], rules = NPC_NTR.intervene;
56:  const percent = Math.min(rules.clamp[1], Math.max(rules.clamp[0], rules.basePercent - rules.perTierPercent * tiers.indexOf(npcLevel(npc.ntr).tier) +
57:    npc.character.relationshipToPlayer.trust / rules.trustDivisor));
58:  if (npcLifeRandom(seed, `ntr-intervene:${event.week}:${npc.character.id}`)() >= percent / 100) return false;
59:  const lane = npc.ntr.lanes.find(row => row.id === event.laneId)!;
60:  lane.live = Math.max(lane.core, clamp(lane.live + rules.successLive));
61:  return true;
62:}
63:function outcome(session: Session, npc: WorldNpc, event: NtrPlanned, seed: number, cityGain: number): { laneId: LaneId; cityGain: number; approved: boolean } {
64:  const tier = npcLevel(npc.ntr).tier;
65:  const laneId = regularLane(session, npc, event, seed), lane = npc.ntr.lanes.find(row => row.id === laneId)!;
66:  const approved = !npc.ntr.letGo && npc.ntr.boundaries[event.laneId]?.[event.kind] === true;
67:  if (approved) npc.ntr.sharing = { ...npc.ntr.sharing };
68:  const meter = approved ? npc.ntr.sharing : lane;
69:  npc.body = { ...npc.body };
70:  const how = approved ? 'shared' : 'cheating';
71:  if (event.kind === 'harassment') {
72:    const rules = NPC_NTR.outcomes.harassment;
73:    gain(meter, rules.live + (neglected(npc) ? rules.neglectLive : 0));
74:    if (tier === 'pure') npc.life.stress = clamp(npc.life.stress + rules.pureStress);
75:    npc.life.arousal = clamp(npc.life.arousal + rules.arousal);
76:    addBody(npc.body, event.part, NPC_NTR.body.harassmentParts[event.part], laneId, how);
77:  } else {
78:    const rules = NPC_NTR.outcomes.encounter, draw = npcLifeRandom(seed, `ntr-extra:${event.week}:${npc.character.id}`);
79:    const xp = draw(), extraDraw = draw(), [min, max] = rules.sexExp;
80:    gain(meter, rules.live); npc.life.arousal = 0; npc.character.needs.intimacy = 100;
81:    experience(npc, event, min + Math.floor(xp * (max - min + 1)));
82:    const key = 'sex.' + event.part + '.outsider', counters = npc.life.history.counters;
83:    npc.life.history.counters = { ...counters, [key]: trialSafe((counters[key] ?? 0) + 1) };
84:    addBody(npc.body, event.part, NPC_NTR.body.intimacyAct[event.part], laneId, how);
85:    const extra = NPC_NTR.body.extras[event.part];
86:    if (extra && extraDraw < extra[1] / 100) addBody(npc.body, event.part, extra[0], laneId, how);
87:    if (npc.life.mind < NPC_NTR.style.publicMin) npc.character.emotions.shame = clamp(npc.character.emotions.shame + rules.lightShame);
88:    else {
89:      const amount = Math.min(rules.darkCorruption, rules.cityCorruptionCapPerWeek - cityGain);
90:      session.city.society!.corruption = clamp(session.city.society!.corruption + amount); cityGain += amount;
91:    }
92:  }
93:  return { laneId, cityGain, approved };
94:}
95:
96:type Lines = NonNullable<InteractionReport['ntr']>;
97:const tiers: NtrTier[] = ['pure', 'curious', 'willing', 'corrupted'];
98:function reportEvent(session: Session, npc: WorldNpc, event: NtrPlanned, laneId: LaneId,
99:  approved: boolean, seed: number, hasFriend: boolean, lines: Lines): void {
100:  const ntr = npc.ntr, publicEvent = isPublic(npc), peek = ntr.choice === 'peek';
101:  const row = (line: Lines[number]['line'], text: string) => lines.push({ npcId: npc.character.id, line, text });
102:  const fill = (text: string, identified: boolean) => text.replaceAll('{name}', npc.character.name)
103:    .replaceAll('{venue}', venueName(session, npc, event.venue)).replaceAll('{spot}', NPC_NTR.peek.spots[event.venue])
104:    .replaceAll('{man}', identified ? ntr.regulars.find(man => man.id === laneId)?.name ?? NPC_NTR.text.stranger : NPC_NTR.text.unidentifiedMan);
105:  let discovered = approved || ntr.letGo || publicEvent, identified = discovered, covered = false, caught = false;
106:  ntr.lastView = null;
107:  if (peek) {
108:    if (!approved && !ntr.letGo && !publicEvent) {
109:      const percent = NPC_NTR.style.coverPercent + (npc.life.mind < NPC_NTR.style.publicMin ? ntr.caught * NPC_NTR.peek.coverPerCatchPercent : 0);
110:      covered = npcLifeRandom(seed, "ntr-cover:" + event.week + ":" + npc.character.id)() < percent / 100;
111:      caught = npcLifeRandom(seed, "ntr-caught:" + event.week + ":" + npc.character.id)() < NPC_NTR.peek.caughtPercent / 100;
112:      if (caught) ntr.caught = Math.min(NPC_NTR.peek.caughtMax, ntr.caught + 1);
113:    }
114:    if (!covered) {
115:      const draw = npcLifeRandom(seed, "ntr-view:" + event.week + ":" + npc.character.id), clearDraw = draw(), partDraw = draw();
116:      const clear = Object.keys(NPC_NTR.peek.views).filter(id => NPC_NTR.peek.views[id].clear);
117:      ntr.lastView = publicEvent || clearDraw < NPC_NTR.peek.clearPercent / 100
118:        ? clear[Math.floor(partDraw * clear.length)] : NPC_NTR.peek.spotCover[event.venue];
119:      const view = NPC_NTR.peek.views[ntr.lastView];
120:      discovered = true; identified = view.identifies;
121:      session.player.needs.arousal = clamp(session.player.needs.arousal + view.playerArousal);
122:      if (publicEvent) {
123:        npc.character.emotions.joy = clamp(npc.character.emotions.joy + NPC_NTR.style.showOff.joy);
124:        npc.life.stress = clamp(npc.life.stress + NPC_NTR.style.showOff.stress);
125:      }
126:    }
127:  }
128:  if (!discovered && !approved && !ntr.letGo && hasFriend &&
129:      npcLifeRandom(seed, "ntr-gossip:" + event.week + ":" + npc.character.id)() < NPC_NTR.gossip.percent / 100) {
130:    discovered = true; identified = true;
131:  }
132:  if (ntr.lastView !== null) {
133:    row('peeked', fill(NPC_NTR.text.peeked, identified));
134:    row('event', fill(NPC_NTR.text.view[ntr.lastView], identified));
135:  } else if (discovered) row('event', fill(NPC_NTR.text.event[event.kind], true));
136:  else {
137:    const draw = npcLifeRandom(seed, "ntr-excuse:" + event.week + ":" + npc.character.id)();
138:    row('excuse', fill(NPC_NTR.text.excuse[Math.floor(draw * NPC_NTR.text.excuse.length)], false));
139:  }
140:  if (caught) row('caught', fill(NPC_NTR.text.caught, identified));
141:  if (!discovered || approved || ntr.letGo) return;
142:  if (identified && !ntr.discovered.includes(laneId)) ntr.discovered = [...ntr.discovered, laneId];
143:  if (ntr.confrontations.some(card => card.week === event.week)) return;
144:  const used = new Set(ntr.confrontations.map(card => card.id));
145:  let id = 'ntr-' + event.week;
146:  for (let n = 2; used.has(id); n++) id = 'ntr-' + event.week + '-' + n;
147:  const cards = [...ntr.confrontations, { id, laneId, kind: event.kind, week: event.week }];
148:  if (cards.length > NPC_NTR.confrontationsMax) {
149:    const oldest = cards.reduce((index, card, i) => card.week < cards[index].week ? i : index, 0);
150:    cards.splice(oldest, 1);
151:  }
152:  ntr.confrontations = cards;
153:  row('confrontation', fill(NPC_NTR.text.confrontation, identified));
154:}
155:function tierBehaviour(npc: WorldNpc): void {
156:  const tier = npcLevel(npc.ntr).tier;
157:  if (tier === 'pure' || npc.ntr.letGo) return;
158:  const rules = NPC_NTR.tierBehaviour[tier], bond = npc.character.relationshipToPlayer;
159:  const floor = Math.max(0, Math.ceil(2 * NPC_NTR.gate.bondMin - bond.attraction));
160:  bond.affection = Math.max(floor, clamp(bond.affection + rules.affectionPerWeek));
161:  bond.respect = clamp(bond.respect + rules.respectPerWeek);
162:}
163:
164:// Like the other interaction steps, this mutates the caller's detached closing
165:// session. The dispatcher and standalone callers own each NPC before any write.
166:export function runNtrStep(session: Session, input: { week: number; seed: number }): InteractionReport['ntr'] {
167:  const lines: NonNullable<InteractionReport['ntr']> = [], eventWeek = input.week - 1;
168:  const ordered = [...session.npcs].sort((a, b) => a.character.id < b.character.id ? -1 : a.character.id > b.character.id ? 1 : 0);
169:  const residents = new Set(session.npcs.map(npc => npc.character.id)), friends = new Set<string>();
170:  for (const bond of session.bonds) if (bond.closeness >= NPC_NTR.gossip.closenessMin && residents.has(bond.a) && residents.has(bond.b)) {
171:    friends.add(bond.a); friends.add(bond.b);
172:  }
173:  let cityGain = 0;
174:  for (const npc of ordered) {
175:    const ntr = npc.ntr, eligible = onRoute(session, npc);
176:    let eventLane: LaneId | undefined;
177:    if (!eligible || ntr.planned !== null && !isNtrEventPart(ntr.planned.kind, ntr.planned.part)) { ntr.planned = null; ntr.choice = null; }
178:    else if (ntr.planned?.week === eventWeek) {
179:      const event = ntr.planned;
180:      if (stopped(npc, event, input.seed)) eventLane = event.laneId;
181:      else {
182:        const resolved = outcome(session, npc, event, input.seed, cityGain); eventLane = resolved.laneId; cityGain = resolved.cityGain;
183:        reportEvent(session, npc, event, eventLane, resolved.approved, input.seed, friends.has(npc.character.id), lines);
184:      }
185:      ntr.planned = null; ntr.choice = null;
186:    }
187:    if (eligible) tierBehaviour(npc);
188:    for (const lane of ntr.lanes) if (lane.id !== eventLane) lane.live = Math.max(lane.core, lane.live - NPC_NTR.settlePerWeek);
189:    if (eligible) {
190:      const tier = npcLevel(ntr).tier;
191:      if (tier !== 'pure' && tiers.indexOf(tier) > tiers.indexOf(ntr.lastTier))
192:        lines.push({ npcId: npc.character.id, line: 'tierUp', text: NPC_NTR.text.tierUp[tier].replaceAll('{name}', npc.character.name) });
193:      ntr.lastTier = tier;
194:    }
195:  }
196:  // Every outcome (including city Corruption) is final before any next-week roll.
197:  for (const npc of ordered) {
198:    const ntr = npc.ntr;
199:    if (!onRoute(session, npc) || ntr.planned !== null) continue;
200:    const draw = npcLifeRandom(input.seed, `ntr-plan:${input.week}:${npc.character.id}`);
201:    ntr.planned = planNtrEvent(session, npc, input.week, [draw(), draw(), draw(), draw(), draw()]);
202:    if (ntr.planned) {
203:      ntr.planned.absent = ntrPostAbsent(session, npc, input.week, input.seed);
204:      lines.push({ npcId: npc.character.id, line: 'warning', text: NPC_NTR.text.warning[ntr.planned.kind]
205:        .replaceAll('{name}', npc.character.name).replaceAll('{venue}', venueName(session, npc, ntr.planned.venue)) });
206:    }
207:  }
208:  return lines.length ? lines : undefined;
209:}
210:

## origin/main:packages/core/src/ntr/types.ts

Blob e1aaad152eea56ad2043f83470637d28ddd3fe6f; SHA256 1fc92ae030ddce8aa57efa84b79c35de208c1dbd2d7a2d70d05f7e294be9d12b

1:import type { SexPart } from '../world/npc-life.js';
2:
3:export type LaneId = 'strangers' | 'r1' | 'r2' | 'r3';
4:export type NtrTier = 'pure' | 'curious' | 'willing' | 'corrupted';
5:export type NtrEventKind = 'harassment' | 'encounter';
6:export type NtrVenue = 'post' | 'tavern' | 'brothel' | 'slum';
7:export interface NtrLane { id: LaneId; live: number; core: number }
8:export interface NtrRegular {
9:  id: Exclude<LaneId, 'strangers'>; name: string; socialClass: 'free' | 'makers' | 'luminaries' | 'merchants' | 'bound';
10:}
11:export interface NtrPlanned { week: number; kind: NtrEventKind; laneId: LaneId; venue: NtrVenue; part: SexPart; absent: boolean }
12:export interface NtrConfrontation { id: string; laneId: LaneId; kind: NtrEventKind; week: number }
13:export interface NpcNtr {
14:  lanes: NtrLane[]; regulars: NtrRegular[]; sharing: { live: number; core: number }; pleas: number;
15:  caught: number; lastView: string | null; planned: NtrPlanned | null; choice: 'intervene' | 'peek' | null;
16:  discovered: LaneId[]; confrontations: NtrConfrontation[]; letGo: boolean;
17:  boundaries: Partial<Record<LaneId, { harassment: boolean; encounter: boolean }>>; lastTier: NtrTier;
18:}
19:export type BodyHow = 'together' | 'cheating' | 'shared';
20:export type NpcBody = Partial<Record<string, {
21:  acts: Partial<Record<string, Partial<Record<string, number>>>>;
22:  how: { together: number; cheating: number; shared: number };
23:}>>;
24:

## origin/main:packages/core/src/ntr/rules.ts

Blob 15247f70dcbdde3815ca892d81136b1fc0de9f6f; SHA256 d39f4a8779c3622303d9fc1489904fc46505e725c3cef07c90bb615501ace536

1:import type { CharacterLifeSessionState } from '../character/types.js';
2:import type { WorldNpc } from '../world/npc.js';
3:import type { Skills } from '../trial/items.js';
4:import type { TileTrialState } from '../trial/types.js';
5:import { npcLifeRandom, type SexPart } from '../world/npc-life.js';
6:import { NPC_NTR } from './catalog.js';
7:import type { LaneId, NpcNtr, NtrPlanned, NtrRegular, NtrTier, NtrVenue } from './types.js';
8:
9:export function ntrTier(live: number): NtrTier {
10:  const tiers = NPC_NTR.tiers;
11:  return live >= tiers.corrupted ? 'corrupted' : live >= tiers.willing ? 'willing' : live >= tiers.curious ? 'curious' : 'pure';
12:}
13:export function npcLevel(ntr: NpcNtr): { tier: NtrTier; laneId: LaneId } {
14:  let lead = ntr.lanes[0];
15:  for (const lane of ntr.lanes) if (lane.live > lead.live) lead = lane;
16:  return { tier: ntrTier(lead.live), laneId: lead.id };
17:}
18:export function onRoute(session: Pick<CharacterLifeSessionState, 'city'>, npc: WorldNpc): boolean {
19:  const home = session.city.tiles.find(tile => tile.id === npc.household.home);
20:  const bond = Math.floor((npc.character.relationshipToPlayer.affection + npc.character.relationshipToPlayer.attraction) / 2);
21:  return home?.building?.typeId === 'retainers-hall' && bond >= NPC_NTR.gate.bondMin;
22:}
23:// Callers own this NPC before changing its pending state.
24:export function clearNtrPlanOutsideRoute(session: CharacterLifeSessionState, npc: WorldNpc): void {
25:  if (onRoute(session, npc)) return;
26:  npc.ntr.planned = null;
27:  npc.ntr.choice = null;
28:}
29:export function ntrPostAbsent(session: Pick<CharacterLifeSessionState, 'city'>, npc: WorldNpc, workWeek: number, seed: number): boolean {
30:  if (!onRoute(session, npc)) return false;
31:  if (npc.ntr.planned?.week === workWeek && npc.ntr.planned.kind === 'encounter') return true;
32:  const percent = npc.ntr.letGo ? NPC_NTR.letGo.skipPercent
33:    : npcLevel(npc.ntr).tier === 'corrupted' ? NPC_NTR.tierBehaviour.corrupted.skipPercent : 0;
34:  return percent > 0 && npcLifeRandom(seed, `ntr-skip:${workWeek}:${npc.character.id}`)() < percent / 100;
35:}
36:export function planChancePercent(session: CharacterLifeSessionState, npc: WorldNpc): number {
37:  const rules = NPC_NTR.plan;
38:  return Math.min(rules.capPercent, rules.tierPercent[npcLevel(npc.ntr).tier] + npc.interaction.weeksNeglected * rules.perNeglectWeekPercent +
39:    session.city.society!.corruption / rules.corruptionDivisor + npc.life.arousal / rules.arousalDivisor);
40:}
41:function weighted<T>(rows: { value: T; weight: number }[], draw: number): T | undefined {
42:  const total = rows.reduce((sum, row) => sum + row.weight, 0);
43:  if (total <= 0) return undefined;
44:  let point = draw * total;
45:  for (const row of rows) { point -= row.weight; if (point < 0) return row.value; }
46:  return rows.at(-1)?.value;
47:}
48:export function planNtrEvent(session: CharacterLifeSessionState, npc: WorldNpc, week: number,
49:  draws: readonly [number, number, number, number, number]): NtrPlanned | null {
50:  if (draws[0] >= planChancePercent(session, npc) / 100) return null;
51:  const tier = npcLevel(npc.ntr).tier;
52:  const kind = draws[1] < NPC_NTR.plan.encounterPercent[tier] / 100 ? 'encounter' : 'harassment';
53:  const lane = weighted(npc.ntr.lanes.map(value => ({ value, weight: value.live + NPC_NTR.plan.laneWeightBonus })), draws[2])!;
54:  const venues = NPC_NTR.venues.filter(venue => venue === 'slum' || session.city.tiles.some(tile => tile.building?.typeId === venue));
55:  const venue = kind === 'harassment' ? 'post' : venues[Math.floor(draws[3] * venues.length)];
56:  const parts = Object.keys(kind === 'harassment' ? NPC_NTR.body.harassmentParts : NPC_NTR.body.intimacyAct) as SexPart[];
57:  return { week, kind, laneId: lane.id, venue, part: parts[Math.floor(draws[4] * parts.length)], absent: kind === 'encounter' };
58:}
59:export function chooseNtrRegular(session: CharacterLifeSessionState, npc: WorldNpc, venue: NtrVenue,
60:  classDraw: number, nameDraw: number): NtrRegular | undefined {
61:  const ids = ['r1', 'r2', 'r3'] as const, ntr = npc.ntr;
62:  const id = ids.find(key => !ntr.regulars.some(man => man.id === key));
63:  if (!id || ntr.regulars.length >= NPC_NTR.regulars.max) return undefined;
64:  const classes = session.city.society!.classes;
65:  const population = { free: classes.free, makers: classes.makers.common + classes.makers.elite,
66:    luminaries: classes.luminaries.common + classes.luminaries.elite, merchants: classes.merchants.common + classes.merchants.elite,
67:    bound: Object.values(classes.bound).reduce((sum, count) => sum + count, 0) };
68:  const post = venue === 'post' ? session.city.tiles.find(tile => tile.id === npc.postTileId)?.building?.typeId : undefined;
69:  const weights = post !== undefined && Object.hasOwn(NPC_NTR.regulars.postClassWeights, post)
70:    ? NPC_NTR.regulars.postClassWeights[post] : NPC_NTR.regulars.classWeights[venue === 'post' ? 'slum' : venue];
71:  const socialClass = weighted((Object.keys(weights) as NtrRegular['socialClass'][]).map(value => ({ value, weight: population[value] * weights[value] })), classDraw);
72:  const names = NPC_NTR.regulars.names.filter(name => !ntr.regulars.some(man => man.name === name));
73:  if (!socialClass || !names.length) return undefined;
74:  return { id, name: names[Math.floor(nameDraw * names.length)], socialClass };
75:}
76:
77:export function styleScore(npc: WorldNpc): number {
78:  const rules = NPC_NTR.style;
79:  const preferences: Readonly<Partial<Record<string, number>>> = rules.preference;
80:  const flaws: Readonly<Partial<Record<string, number>>> = rules.flaw;
81:  return npc.life.mind + (preferences[npc.household.will.preference.id] ?? 0) + (flaws[npc.household.will.flaw.id] ?? 0) +
82:    (npc.life.mind >= rules.publicMin ? NPC_NTR.peek.stylePerCatch * npc.ntr.caught : 0);
83:}
84:export function isPublic(npc: WorldNpc): boolean { return styleScore(npc) >= NPC_NTR.style.publicMin; }
85:
86:// Both post readers pass opening city/week/seed and already-equipped skills.
87:// Prepared ItemWeekContext maps pass through their consumer unchanged.
88:export function ntrPostSkills(city: TileTrialState, npc: WorldNpc, skills: Skills): Skills | undefined {
89:  if (ntrPostAbsent({ city }, npc, city.world.week, city.world.worldMetadata.worldSeed)) return undefined;
90:  if (!npc.ntr.letGo || !onRoute({ city }, npc)) return skills;
91:  return Object.fromEntries(Object.entries(skills).map(([key, value]) =>
92:    [key, Math.floor(value * NPC_NTR.letGo.distractedBonusPercent / 100)])) as Skills;
93:}
94:

## origin/main:packages/ui/src/SoloWeekReport.svelte

Blob 2fb1a63dd4e957431ed0bbb897b64f563291964e; SHA256 c906e9d5138c61e3a3a8e2fb0c2c54fd71704ba09c6768ea96e09fa77e192737

1:<script lang="ts">
2:  import { WEEKLY_RESOURCE_KEYS, ITEM_CATALOG, type DifficultyId, type TileTrialReport } from '@haven/core';
3:  import { ITEM_GOAL_LABELS, craftWork, craftDestination, WORKSHOP_IDLE_COPY } from './items-view.js';
4:  import { garrisonReportLine, lawReportLines, crimeReportLine, crisisReportLines, outsideReportLines, orderReportLines, ORDER_GOODS } from './society-view.js';
5:  import ReportLetter from './ReportLetter.svelte';
6:  import { interactionReportGroups, interactionTraitLine, householdReportRows, npcLifeReportRows, purseReportRows, reportLetters, reportStamps } from './report-letters.js';
7:  import type { WeekReportNpcContext } from './report-letters.js';
8:  import SocietyReport from './SocietyReport.svelte';
9:  import { formatFulfillment, formatMilli } from './milli-format.js';
10:  import { formatLifeWeek } from './life-calendar.js';
11:
12:  export let report: Readonly<TileTrialReport> | null;
13:  export let npcs: readonly WeekReportNpcContext[];
14:  export let planningWeek: number;
15:  export let difficulty: DifficultyId;
16:  export let locked: boolean;
17:
18:</script>
19:
20:<section class="card weekly-report" class:crafting-report={!!report?.items.crafted?.length||!!report?.items.workshopsIdle?.length} aria-label="Weekly city report">
21:  {#if report}
22:    {@const letters = reportLetters(report)}
23:    {@const npcRows = npcLifeReportRows(report, npcs)}
24:    {@const householdRows = householdReportRows(report)}
25:    {#snippet lawsDetails()}
26:    {#if report.laws}<section aria-label="Laws" data-laws-in-force={JSON.stringify(report.laws.inForce)} data-laws-costs={JSON.stringify(report.laws.costs)} data-laws-unfunded={JSON.stringify(report.laws.unfunded)} data-laws-income-milli={report.laws.incomeMilli} data-laws-promise={JSON.stringify(report.laws.promise)}><h3>Laws</h3>{#each lawReportLines(report) as line}<p>{line}</p>{/each}</section>{/if}
27:    {/snippet}
28:    <header class="report-heading">
29:      <div><h2>{formatLifeWeek(report.week)} report</h2><p aria-hidden="true">To the Lord of Haven</p></div>
30:      <div class="report-stamps">{#each reportStamps(report) as stamp}<span data-report-stamp={stamp.label}>{stamp.label} {stamp.value}</span>{/each}</div>
31:    </header>
32:    {#if !locked}<p>Previous report · Planning is active.</p><p>Planning {formatLifeWeek(planningWeek)}.</p>{/if}
33:    <div class="letters-grid">
34:      {#each letters as letter (letter.id)}
35:        <ReportLetter {letter}>
36:          {#snippet details()}
37:            {#if letter.id === 'steward'}
38:    <section aria-label="Steward item details"><h4>Rewards</h4>
39:      <table><caption>Legendary rewards</caption><thead><tr><th scope="col">Goal</th><th scope="col">Item</th></tr></thead><tbody>{#if report.items.legendary}<tr><td>{ITEM_GOAL_LABELS[report.items.legendary.goal]}</td><td>{ITEM_CATALOG[report.items.legendary.defId].name}</td></tr>{/if}</tbody></table>
40:      {#if !report.items.legendary}<p>No Legendary reward delivered this week.</p>{/if}
41:      <table><caption>Rewards waiting</caption><thead><tr><th scope="col">Goal</th><th scope="col">Status</th></tr></thead><tbody>{#each report.items.pendingLegendary??[] as goal}<tr><td>{ITEM_GOAL_LABELS[goal]}</td><td>Make room in inventory or temporary storage.</td></tr>{/each}</tbody></table>
42:      {#if !report.items.pendingLegendary?.length}<p>No rewards waiting.</p>{/if}
43:    </section>
44:    <section>
45:      <h3>Gold and upkeep</h3>
46:      {#if report.purse}
47:        <dl aria-label="Purse report" data-testid="purse-report">
48:          {#each purseReportRows(report.purse, difficulty) as row}
49:            <div><dt>{row.label}</dt><dd>{row.value}</dd></div>
50:          {/each}
51:        </dl>
52:      {/if}
53:      <p>Tax: {formatMilli(report.taxMilli)} Gold. Upkeep covered: {formatMilli(report.upkeepPaidMilli)} Gold; unfunded: {formatMilli(report.unpaidUpkeepMilli)} Gold (no debt). Farm batch payment: {formatMilli(report.farmBatchGoldMilli)} Gold; extra Farm upkeep: {formatMilli(report.farmExtraUpkeepMilli)} Gold.</p>
54:    </section>
55:    <details>
56:      <summary>How this is calculated</summary>
57:      <p>Stock change is closing stock minus opening stock for this resolved week. It is not gross production or a forecast.</p>
58:      <p>TRIAL: each class eats and uses Goods separately; the Bound eat last. Missing Food, Goods or housing lowers that class's satisfaction and stops its arrivals. Each class supplies 1 WF per 10 residents; Elites do not work.</p>
59:      {#if report.immigration}<p>Immigration target: {report.immigration.target}. Useful worker slots: {report.immigration.usefulWorkerSlots}. Renewable Food: {formatMilli(report.immigration.renewableFoodMilli)}. Reason: {report.immigration.reason}.</p>{/if}
60:    </details>
61:              {#if !letters.some(item => item.id === 'council')}{@render lawsDetails()}{/if}
62:            {:else if letter.id === 'quartermaster'}
63:    <section aria-label="Quartermaster item details"><h4>Items this week</h4>
64:      <table><caption>Materials this week</caption><thead><tr><th scope="col">Plot</th><th scope="col">Material</th><th scope="col">Outcome</th></tr></thead><tbody>{#each report.items.materials as material}<tr><td>{material.tileId}</td><td>{ITEM_CATALOG[material.materialId].name}</td><td>{material.lost?'Lost: stack full (999)':'Kept'}</td></tr>{/each}</tbody></table>
65:      {#if !report.items.materials.length}<p>No materials found.</p>{/if}
66:      <table><caption>Item found</caption><thead><tr><th scope="col">Item</th><th scope="col">Outcome</th></tr></thead><tbody>{#if report.items.found}<tr><td>{ITEM_CATALOG[report.items.found.defId].name}</td><td>{report.items.found.lost?'Lost: inventory and temporary storage full':report.items.found.stored?'Temporary storage':'Inventory'}</td></tr>{/if}</tbody></table>
67:      {#if !report.items.found}<p>No item found.</p>{/if}
68:      <table><caption>Expired items</caption><thead><tr><th scope="col">Item</th></tr></thead><tbody>{#each report.items.expired as id}<tr><td>{ITEM_CATALOG[id].name}</td></tr>{/each}</tbody></table>
69:      {#if !report.items.expired.length}<p>No items expired.</p>{/if}
70:      {#if report.items.crafted?.length}
71:        <table><caption>Workshop output</caption><thead><tr><th scope="col">Plot</th><th scope="col">Work</th><th scope="col">Output</th><th scope="col">Destination</th></tr></thead><tbody>
72:          {#each report.items.crafted as output}<tr><td>{output.tileId}</td><td>{craftWork(output)}</td><td>{ITEM_CATALOG[output.output].name}</td><td>{craftDestination(output.place)}</td></tr>{/each}
73:        </tbody></table>
74:      {/if}
75:      {#if report.items.workshopsIdle?.length}
76:        <table><caption>Idle workshops</caption><thead><tr><th scope="col">Plot</th><th scope="col">Status</th></tr></thead><tbody>
77:          {#each report.items.workshopsIdle as tileId}<tr><td>{tileId}</td><td>{WORKSHOP_IDLE_COPY}</td></tr>{/each}
78:        </tbody></table>
79:      {/if}
80:      <dl role="group" aria-label="Recovery this week"><div><dt>Hospital operated</dt><dd>{report.items.hospitalOperated?'Yes':'No'}</dd></div><div><dt>Regeneration</dt><dd>+{report.items.regen}</dd></div></dl>
81:    </section>
82:    <section>
83:      <h3>Needs and services</h3>
84:      <p>Food consumed: {formatMilli(report.foodConsumedMilli)} / {formatMilli(report.foodDemandMilli)} · {formatFulfillment(report.foodConsumedMilli, report.foodDemandMilli)}.</p>
85:      <p>Food unmet: {formatMilli(report.foodDemandMilli - report.foodConsumedMilli)}.</p>
86:      <p data-testid="trial-goods">Goods service: {formatMilli(report.goods.servedMilli)} / {formatMilli(report.goods.demandMilli)} · {formatFulfillment(report.goods.servedMilli, report.goods.demandMilli)}. Materials used once: {formatMilli(report.goods.woodUsed)} Wood, {formatMilli(report.goods.ironUsed)} Iron. Revenue: {formatMilli(report.goods.revenueMilli)} Gold.</p>
87:      {#if report.goodsStock}<p data-testid="goods-stock-flow">Goods stock: opening {formatMilli(report.goodsStock.openingMilli)} · produced {formatMilli(report.goodsStock.producedMilli)} · distributed {formatMilli(report.goodsStock.distributedMilli)} · closing {formatMilli(report.goodsStock.closingMilli)}. Demand {formatMilli(report.goodsStock.demandMilli)}; unmet {formatMilli(report.goodsStock.unmetMilli)}; capacity {formatMilli(report.goodsStock.capacityMilli)}; limited by {report.goodsStock.limitedBy}.</p>{/if}
88:      <p>Goods unmet: {formatMilli(report.goods.demandMilli - report.goods.servedMilli)}.</p>
89:    </section>
90:    <!-- svelte-ignore a11y_no_noninteractive_tabindex (Keyboard users must be able to scroll the table.) -->
91:    <div class="ledger" role="region" aria-label="Weekly stock ledger scroll area" tabindex="0">
92:      <table>
93:        <caption>Weekly stock ledger</caption>
94:        <thead><tr>{#each ['Stock', 'Before', 'Stock change', 'After'] as column}<th scope="col">{column}</th>{/each}</tr></thead>
95:        <tbody>
96:          {#each WEEKLY_RESOURCE_KEYS as key}<tr><th scope="row">{key}</th><td>{formatMilli(report.before[key])}</td><td>{formatMilli(report.after[key] - report.before[key])}</td><td>{formatMilli(report.after[key])}</td></tr>{/each}
97:        </tbody>
98:      </table>
99:    </div>
100:    <details>
101:      <summary>Building activity</summary>
102:      {#if report.activities.length}<ul>{#each report.activities as activity}<li>{activity}</li>{/each}</ul>
103:      {:else}<p>No building activity recorded.</p>{/if}
104:    </details>
105:    {#if report.outside}<section aria-label="Outside report"><h3>Outside</h3>
106:      {#each outsideReportLines(report) as line}<p>{line}</p>{/each}
107:      <dl>{#each Object.entries(report.outside.producedMilli) as [good,amount]}<div><dt>{good} produced</dt><dd data-outside-produced={good}>{formatMilli(amount)}</dd></div>{/each}
108:      {#each Object.entries(report.outside.stocksBefore) as [good,amount]}<div><dt>{good} stock before / after</dt><dd data-outside-stock={good}>{formatMilli(amount)} / {formatMilli(report.outside.stocksAfter[good as keyof typeof report.outside.stocksAfter])}</dd></div>{/each}</dl>
109:    </section>{/if}
110:            {:else if letter.id === 'census'}
111:    <section>
112:      <h3>Population and happiness</h3>
113:      {#if report.immigration}<p data-testid="trial-immigration">Population: {report.immigration.populationBefore} → {report.immigration.populationAfter} · {report.immigration.arrivals} arrivals · Available next week.</p>{/if}
114:      <p>Happiness: {report.happinessBefore} → {report.happinessAfter}.</p>
115:    </section>
116:    {#if report.society}<SocietyReport {report} />{/if}
117:            {:else if letter.id === 'captain'}
118:    {#if report.order}<section aria-label="Order" data-order-soldiers={report.order.soldiers} data-order-garrison-security={report.order.garrisonSecurity}><h3>Order</h3>
119:      <p>{garrisonReportLine(report)}</p>
120:      {#each orderReportLines(report) as line,i}<p data-order-value={i<3?['security','crime','authority'][i]:undefined}>{line}</p>{/each}
121:      <details><summary>Order calculation</summary><dl>
122:      {#each ORDER_GOODS as good}{#if report.order.theftMilli[good]}<div><dt>{good} stolen</dt><dd data-order-theft={good}>{formatMilli(report.order.theftMilli[good]!)}</dd></div>{/if}{/each}
123:      {#each ['taxModifierBps','taxDeltaMilli','arrivalsBudgetBefore','arrivalsBudgetAfter','tensionAdded','satisfactionLost'] as key}<div><dt>{key}</dt><dd data-order-detail={key}>{report.order[key as 'taxModifierBps']}</dd></div>{/each}
124:      </dl></details></section>{/if}
125:    {#if report.crimeEvent}<section aria-label="Crime" data-crime-standing-before={report.crimeEvent.standingBefore} data-crime-standing-after={report.crimeEvent.standingAfter} data-crime-chance-percent={report.crimeEvent.chancePercent} data-crime-lord-health-loss={report.crimeEvent.lordHealthLoss} data-crime-kind={report.crimeEvent.event?.kind ?? ''} data-crime-severity={report.crimeEvent.event?.severity ?? ''} data-crime-target={report.crimeEvent.event?.target ?? ''} data-crime-loss-milli={report.crimeEvent.event?.lossMilli ?? ''} data-crime-soldiers-killed={report.crimeEvent.event?.soldiersKilled ?? ''} data-crime-outcome={report.crimeEvent.event?.outcome ?? ''} data-crime-standing-loss={report.crimeEvent.event?.standingLoss ?? ''} data-crime-authority-loss={report.crimeEvent.event?.authorityLoss ?? ''}><h3>Crime</h3><p>{crimeReportLine(report)}</p></section>{/if}
126:            {:else if letter.id === 'council'}
127:              {@render lawsDetails()}
128:            {:else if letter.id === 'streets'}
129:    {#if report.crisis}<section aria-label="Crisis" data-crisis-stage-before={report.crisis.stageBefore} data-crisis-stage-after={report.crisis.stageAfter} data-crisis-hungry={report.crisis.hungry} data-crisis-hunger-streak={report.crisis.hungerStreak} data-crisis-calm-streak={report.crisis.calmStreak} data-crisis-weeks-in-stage={report.crisis.weeksInStage} data-crisis-card-opened={report.crisis.cardOpened ?? ''} data-crisis-tension-before={report.crisis.tensionBefore} data-crisis-tension-after={report.crisis.tensionAfter}>
130:      <h3>Crisis</h3>{#each crisisReportLines(report) as line}<p>{line}</p>{/each}
131:      {#if report.crisis.promise}<p data-crisis-promise data-crisis-stage={report.crisis.promise.stage} data-crisis-result={report.crisis.promise.result} data-crisis-tension={report.crisis.promise.tensionDelta} data-crisis-authority={report.crisis.promise.authorityDelta}>Promise: {report.crisis.promise.result}</p>{/if}
132:      {#if report.crisis.lastChoice}<p data-crisis-choice data-crisis-stage={report.crisis.lastChoice.stage} data-crisis-option={report.crisis.lastChoice.option} data-crisis-gold={report.crisis.lastChoice.goldMilli}>Answer: {report.crisis.lastChoice.option}</p>{/if}
133:    </section>{/if}
134:            {/if}
135:          {/snippet}
136:        </ReportLetter>
137:      {/each}
138:    </div>
139:    {#if householdRows.length}
140:      <section aria-label="Household activity">
141:        <h3>Household activity</h3>
142:        <ul>
143:          {#each householdRows as row}
144:            <li data-household-kind={row.kind}><span>{row.label}</span> · <strong>{row.value}</strong></li>
145:          {/each}
146:        </ul>
147:      </section>
148:    {/if}
149:    {#if npcRows.length}
150:      <section class="ledger-parchment npc-life-notes" aria-labelledby="npc-life-report-title">
151:        <h3 id="npc-life-report-title">NPC life</h3>
152:        <ul>
153:          {#each npcRows as row}
154:            <li data-npc-life-kind={row.kind} data-npc-id={row.npcId}><span>{row.label}</span> · <strong>{row.name}</strong></li>
155:          {/each}
156:        </ul>
157:      </section>
158:    {/if}
159:    {@const interactions = interactionReportGroups(report, npcs)}
160:    {@const traitLine = interactionTraitLine(report)}
161:      {#if interactions.length || traitLine}<section aria-label="With your household"><h3>With your household</h3>
162:        {#each interactions as group}<div data-npc-id={group.npcId}><h4>{group.name}</h4><ul>{#each group.lines as line}<li>{line}</li>{/each}</ul></div>{/each}
163:        {#if traitLine}<p>{traitLine}</p>{/if}
164:      </section>{/if}
165:    <p aria-hidden="true" class="signature">Your steward</p>
166:  {:else}
167:    <p>No resolved week yet</p>
168:  {/if}
169:</section>
170:
171:<style>
172:  section { min-width: 0; overflow-wrap: anywhere; }
173:  .card { margin-bottom: 16px; }
174:  h2 { font-size: 1.2rem; margin-bottom: 12px; } h3 { font-size: 1.1rem; margin-top: 16px; }
175:  p { margin: 8px 0; line-height: 1.4; }
176:  .ledger { overflow-x: auto; padding: 8px; }
177:  table { width: 100%; border-collapse: collapse; }
178:  caption { text-align: left; font-weight: bold; margin-bottom: 12px; }
179:  th, td { padding: 8px; text-align: right; border-bottom: 1px solid var(--border-color); min-width: 6rem; max-width: 10rem; }
180:  section[aria-label='Steward item details'] table,
181:  section[aria-label='Quartermaster item details'] table { table-layout: fixed; }
182:  section[aria-label='Steward item details'] :is(th, td),
183:  section[aria-label='Quartermaster item details'] :is(th, td) { min-width: 0; max-width: none; overflow-wrap: anywhere; }
184:  th:first-child { text-align: left; }
185:  details { margin: 8px 0; } .weekly-report summary { cursor: pointer; min-width: 44px; min-height: 44px; padding-block: 10px; }
186:  ul { padding-left: 1.5rem; }
187:  :focus-visible { outline: 3px solid var(--accent-blue); outline-offset: 3px; scroll-margin-block: 8px; }
188:  .report-heading { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 16px; align-items: start; }
189:  .report-stamps { display: flex; flex-wrap: wrap; gap: 8px; font-variant-numeric: tabular-nums; }
190:  .report-stamps span { border: calc(2 * var(--px)) solid var(--brass-edge); padding: 8px; }
191:  .letters-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr)); gap: 16px; margin-block: 16px; }
192:  .crafting-report .letters-grid { grid-template-columns: minmax(0, 1fr); }
193:  .npc-life-notes { margin-block: 16px; padding: 12px; }
194:  .npc-life-notes h3 { margin-top: 0; }
195:  .npc-life-notes li { overflow-wrap: anywhere; }
196:  .signature { text-align: right; }
197:  @media (max-width: 750px) { .letters-grid { grid-template-columns: minmax(0, 1fr); } .report-heading { display: block; } }
198:</style>
199:

## origin/main:packages/ui/src/report-letters.ts

Blob f90b3c1c52087a30e9f760fbd45390dacc88cc21; SHA256 cdc924eea572e1475c0a9192974414cad0d7127f37334e26959b3f1bf724838c

1:import { applyDifficulty, difficultyProfile, NPC_BONDS, NPC_HOBBIES, type DifficultyId, type PurseWeekReport, type NpcIntent, type NpcSecret, type NpcStatus } from '@haven/core';
2:import type { CrisisStage, LawWeekReport, TileTrialReport } from '@haven/core';
3:import { formatFulfillment, formatMilli } from './milli-format.js';
4:import { homeRobberyReportText, INTERACTION_LABELS, INTERACTION_OUTCOMES, signedMilli } from './report-labels.js';
5:import { CLASS_LABELS, crimeReportLine, crisisReportLines, garrisonReportLine, lawReportLines, orderReportLines, type ClassId } from './society-view.js';
6:
7:export type LetterId = 'steward' | 'quartermaster' | 'census' | 'captain' | 'council' | 'streets';
8:export type Seal = 'Bad' | 'Watch' | 'News';
9:export interface LetterRow { label: string; value: string; tone: 'gain' | 'loss' | 'muted' }
10:export interface ReportLetterView { id: LetterId; sender: string; seal: Seal; headline: string; rows: LetterRow[] }
11:
12:type Headline = [headline: string, seal: Seal];
13:
14:const stages: readonly CrisisStage[] = ['none', 'warning', 'demand', 'protest', 'rebellion', 'fallen'];
15:const stageNames: Record<CrisisStage, string> = {
16:  none: 'Calm', warning: 'Warning', demand: 'Demand', protest: 'Protest', rebellion: 'Rebellion', fallen: 'Fallen',
17:};
18:
19:function stewardHeadline(report: Readonly<TileTrialReport>): Headline {
20:  if (report.unpaidUpkeepMilli > 0) return ['Upkeep went unpaid', 'Bad'];
21:  if (report.after.gold < report.before.gold) return ['The treasury shrank', 'Bad'];
22:  if (report.after.gold > report.before.gold) return ['The treasury grew', 'News'];
23:  return ['The treasury held', 'News'];
24:}
25:
26:function quartermasterHeadline(report: Readonly<TileTrialReport>): Headline {
27:  if (report.foodConsumedMilli < report.foodDemandMilli) return ['Food ran short', 'Bad'];
28:  if (report.goods.servedMilli < report.goods.demandMilli) return ['Goods ran short', 'Watch'];
29:  if (Object.values(report.outside?.spoiledMilli ?? {}).some(amount => amount > 0)) return ['Some stores spoiled', 'Watch'];
30:  return ['The stores are full', 'News'];
31:}
32:
33:function censusHeadline(report: Readonly<TileTrialReport>): Headline {
34:  const immigration = report.immigration;
35:  if (immigration && immigration.populationAfter < immigration.populationBefore) return ['People left the city', 'Bad'];
36:  if (immigration && immigration.arrivals > 0) {
37:    return [immigration.arrivals === 1 ? 'One newcomer stayed' : `${immigration.arrivals} newcomers stayed`, 'News'];
38:  }
39:  const order = report.order;
40:  if (order && order.arrivalsBudgetBefore > 0 && order.arrivalsBudgetAfter < order.arrivalsBudgetBefore) {
41:    return ['Newcomers were turned away', 'Watch'];
42:  }
43:  return ['The census is unchanged', 'News'];
44:}
45:
46:function captainHeadline(report: Readonly<TileTrialReport>): Headline {
47:  const event = report.crimeEvent?.event;
48:  const order = report.order;
49:  if (report.crimeEvent?.wifeSaved) return ['The Wife saved the Lord', 'Bad'];
50:  if (event?.kind === 'assassination' && event.outcome === 'wounded') return ['An assassin struck the Lord', 'Bad'];
51:  if (event?.kind === 'raid') return ['The garrison was attacked', 'Bad'];
52:  if (order && order.after.crime >= 67) return ['Crime rules the streets', 'Bad'];
53:  if (event?.kind === 'robbery' && (event.lossMilli ?? 0) > 0) return ['Thieves struck', 'Watch'];
54:  if (event?.kind === 'smear') return ['Rumours spread', 'Watch'];
55:  if (order && order.after.crime > order.before.crime) return ['Crime is creeping up', 'Watch'];
56:  if (Object.values(order?.theftMilli ?? {}).some(amount => amount > 0)) return ['Thieves took from the stores', 'Watch'];
57:  if (event?.kind === 'assassination' && event.outcome === 'foiled') return ['Guards stopped an assassin', 'News'];
58:  return ['The streets are quiet', 'News'];
59:}
60:
61:function councilHeadline(laws: Readonly<LawWeekReport>): Headline {
62:  if (laws.promise?.outcome === 'broken') return ['A promise was broken', 'Bad'];
63:  if (laws.unfunded.length > 0) return ['A law went unfunded', 'Watch'];
64:  if (laws.promise?.outcome === 'kept') return ['A promise was kept', 'News'];
65:  return [laws.inForce.length === 1 ? 'One law in force' : `${laws.inForce.length} laws in force`, 'News'];
66:}
67:
68:function streetsHeadline(report: Readonly<TileTrialReport>): Headline {
69:  const crisis = report.crisis;
70:  if (crisis) {
71:    const change = stages.indexOf(crisis.stageAfter) - stages.indexOf(crisis.stageBefore);
72:    if (change > 0) return [`Unrest rose to ${stageNames[crisis.stageAfter]}`, 'Bad'];
73:    if (change < 0) return [`Unrest eased to ${stageNames[crisis.stageAfter]}`, 'News'];
74:  }
75:  const tensionAfter = report.society?.tensionAfter ?? crisis?.tensionAfter;
76:  if (tensionAfter !== undefined && tensionAfter >= 50) return ['Anger is growing', 'Watch'];
77:  return ['The streets are calm', 'News'];
78:}
79:
80:function letter(id: LetterId, sender: string, [headline, seal]: Headline): ReportLetterView {
81:  return { id, sender, headline, seal, rows: [] };
82:}
83:
84:function direction(before: number, after: number, lowerIsBetter = false): LetterRow['tone'] {
85:  return before === after ? 'muted' : (after > before) !== lowerIsBetter ? 'gain' : 'loss';
86:}
87:
88:const materialOrder = ['wood', 'iron', 'stone', 'wool', 'herbs', 'cloth'] as const;
89:
90:function letterRows(report: Readonly<TileTrialReport>, id: LetterId): LetterRow[] {
91:  const rows: LetterRow[] = [];
92:  const value = (label: string, text: string, tone: LetterRow['tone']) => rows.push({ label, value: text, tone });
93:  const sentence = (text: string, tone: LetterRow['tone']) => value(text, '', tone);
94:  const pair = (label: string, before: number, after: number, lowerIsBetter = false) =>
95:    value(label, `${before} → ${after}`, direction(before, after, lowerIsBetter));
96:  switch (id) {
97:    case 'steward': {
98:      rows.push(...itemReportRows(report.items,'steward'));
99:      value('Gold', `${formatMilli(report.before.gold)} → ${formatMilli(report.after.gold)}`, direction(report.before.gold, report.after.gold));
100:      value('Tax', signedMilli(report.taxMilli), report.taxMilli > 0 ? 'gain' : 'muted');
101:      value('Upkeep paid', signedMilli(-report.upkeepPaidMilli), report.upkeepPaidMilli > 0 ? 'loss' : 'muted');
102:      if (report.unpaidUpkeepMilli > 0) value('Unpaid upkeep', formatMilli(report.unpaidUpkeepMilli), 'loss');
103:      if (report.householdUpkeep) {
104:        const { paidMilli, unpaidMilli } = report.householdUpkeep;
105:        const unpaid = unpaidMilli > 0 ? ` · ${formatMilli(unpaidMilli)} Gold unpaid` : '';
106:        value('Household upkeep', `${formatMilli(paidMilli)} Gold paid${unpaid}`, paidMilli || unpaidMilli ? 'loss' : 'muted');
107:      }
108:      if (report.mansion) {
109:        const { comfortSupply, comfortNeed, upkeepMilli, upkeepPaid, authority, stress, arousal, lust, lustPoints, lustRequirement, graceActive } = report.mansion;
110:        const upkeep = formatMilli(upkeepMilli) + ' Gold ' + (upkeepPaid ? 'paid' : 'unpaid');
111:        value('Mansion', `Comfort ${comfortSupply} / ${comfortNeed} · Upkeep ${upkeep} · Authority +${authority}`,
112:          !upkeepPaid || comfortSupply < comfortNeed ? 'loss' : authority ? 'gain' : 'muted');
113:        value('Needs', `Stress ${stress.before} → ${stress.after} · Arousal ${arousal.before} → ${arousal.after} · Lust ${lust} · Points ${lustPoints} / ${lustRequirement} · Grace ${graceActive ? 'active' : 'ended'}`,
114:          direction(stress.before, stress.after, true));
115:      }
116:      const stolen = report.order?.theftMilli.gold;
117:      if (stolen !== undefined && stolen > 0) value('Gold stolen', signedMilli(-stolen), 'loss');
118:      break;
119:    }
120:    case 'quartermaster': {
121:      rows.push(...itemReportRows(report.items,'quartermaster'));
122:      value('Food eaten', `${formatMilli(report.foodConsumedMilli)} of ${formatMilli(report.foodDemandMilli)}`, report.foodConsumedMilli < report.foodDemandMilli ? 'loss' : 'muted');
123:      value('Goods served', `${formatMilli(report.goods.servedMilli)} of ${formatMilli(report.goods.demandMilli)}`, report.goods.servedMilli < report.goods.demandMilli ? 'loss' : 'muted');
124:      if (report.outside) {
125:        const produced = materialOrder.filter(key => report.outside!.producedMilli[key] > 0)
126:          .map(key => `${key[0].toUpperCase() + key.slice(1)} ${signedMilli(report.outside!.producedMilli[key])}`);
127:        if (produced.length) value('Materials produced', produced.join(' · '), 'gain');
128:        const spoiled = Object.entries(report.outside.spoiledMilli).filter(([, amount]) => amount > 0)
129:          .map(([key, amount]) => `${key[0].toUpperCase() + key.slice(1)} ${signedMilli(-amount)}`);
130:        if (spoiled.length) value('Spoiled', spoiled.join(' · '), 'loss');
131:      }
132:      break;
133:    }
134:    case 'census': {
135:      const immigration = report.immigration;
136:      if (immigration) value('Population', `${immigration.populationBefore} → ${immigration.populationAfter} · ${immigration.arrivals} arrivals · Available next week.`, direction(immigration.populationBefore, immigration.populationAfter));
137:      if (report.society) for (const key of Object.keys(CLASS_LABELS) as ClassId[]) {
138:        const group = report.society.classes[key];
139:        pair(CLASS_LABELS[key], group.satisfactionBefore, group.satisfactionAfter);
140:      }
141:      break;
142:    }
143:    case 'captain': {
144:      const order = report.order;
145:      if (order) {
146:        pair('Security', order.before.security, order.after.security);
147:        pair('Crime', order.before.crime, order.after.crime, true);
148:        pair('Authority', order.before.authority, order.after.authority);
149:        sentence(garrisonReportLine(report), 'muted');
150:      }
151:      if (report.crimeEvent) {
152:        const event = report.crimeEvent.event;
153:        const tone = event?.kind === 'assassination' ? event.outcome === 'foiled' ? 'gain' : 'loss'
154:          : event?.kind === 'raid' || event?.kind === 'smear' || (event?.kind === 'robbery' && (event.lossMilli ?? 0) > 0) ? 'loss' : 'muted';
155:        sentence(crimeReportLine(report), tone);
156:      }
157:      if (order && order.taxModifierBps !== 0) {
158:        // Fixed helper order: three metrics, optional theft, tension and satisfaction, then tax.
159:        const taxIndex = 3 + Number(Object.values(order.theftMilli).some(amount => amount > 0))
160:          + Number(order.tensionAdded > 0) + Number(order.satisfactionLost > 0);
161:        sentence(orderReportLines(report)[taxIndex], order.taxModifierBps > 0 ? 'gain' : 'loss');
162:      }
163:      break;
164:    }
165:    case 'council': {
166:      const laws = report.laws;
167:      if (!laws) break;
168:      // Match the helper's fixed data-driven order; never infer tone from its copy.
169:      const tones: LetterRow['tone'][] = ['muted', ...laws.costs.map(() => 'loss' as const), ...laws.unfunded.map(() => 'loss' as const)];
170:      if (laws.incomeMilli) tones.push('gain');
171:      if (laws.promise) tones.push(laws.promise.outcome === 'kept' ? 'gain' : 'loss');
172:      lawReportLines(report).forEach((line, index) => sentence(line, tones[index]));
173:      break;
174:    }
175:    case 'streets': {
176:      const snapshot = report.society ?? report.crisis;
177:      if (snapshot) pair('Tension', snapshot.tensionBefore, snapshot.tensionAfter, true);
178:      if (report.society) pair('Desperation', report.society.desperationBefore, report.society.desperationAfter, true);
179:      const crisis = report.crisis;
180:      if (crisis) {
181:        const lines = crisisReportLines(report);
182:        const changed = crisis.stageBefore !== crisis.stageAfter;
183:        if (changed) sentence(lines[0], stages.indexOf(crisis.stageAfter) > stages.indexOf(crisis.stageBefore) ? 'loss' : 'gain');
184:        if (crisis.hungerStreak > 0) sentence(lines[Number(changed)], 'loss');
185:      }
186:      break;
187:    }
188:  }
189:  return rows;
190:}
191:
192:export function reportLetters(report: Readonly<TileTrialReport>): ReportLetterView[] {
193:  const letters = [
194:    letter('steward', 'Your steward', stewardHeadline(report)),
195:    letter('quartermaster', 'Quartermaster', quartermasterHeadline(report)),
196:    // Happiness is required report data and belongs to Census Details.
197:    letter('census', 'Census clerk', censusHeadline(report)),
198:  ];
199:  if (report.order || report.crimeEvent) letters.push(letter('captain', 'Captain of the watch', captainHeadline(report)));
200:  const laws = report.laws;
201:  if (laws && (laws.inForce.length > 0 || laws.unfunded.length > 0 || laws.promise)) {
202:    letters.push(letter('council', 'Clerk of the Council', councilHeadline(laws)));
203:  }
204:  if (report.society || report.crisis) letters.push(letter('streets', 'Word from the streets', streetsHeadline(report)));
205:  return letters.map(item => {
206:    const candidates = letterRows(report, item.id);
207:    // Spec §6.1 four-row amendment: reserve actual crime events, then prioritise city-relative tone.
208:    const selected = new Set<number>();
209:    if (item.id === 'captain' && report.crimeEvent?.event) selected.add(report.order ? 4 : 0);
210:    if (item.id === 'steward') {
211:      candidates.forEach((row, index) => {
212:        if (row.label === 'Household upkeep' || row.label === 'Mansion' || row.label === 'Needs') selected.add(index);
213:      });
214:    }
215:    for (const tone of ['loss', 'gain', 'muted'] as const) {
216:      candidates.forEach((row, index) => {
217:        if (selected.size < 4 && row.tone === tone) selected.add(index);
218:      });
219:    }
220:    return { ...item, rows: candidates.filter((_, index) => selected.has(index)) };
221:  });
222:}
223:
224:export function householdReportRows(report: Readonly<Pick<TileTrialReport, 'household'>>) {
225:  const household = report.household;
226:  if (!household) return [];
227:  return [
228:    ...household.bought.map(value => ({ kind: 'bought', label: 'Recruited', value })),
229:    ...household.sold.map(value => ({ kind: 'sold', label: 'Sold', value })),
230:    ...household.released.map(value => ({ kind: 'released', label: 'Released', value })),
231:    ...household.lotsToRivals.map(({ source, priceMilli }) => ({
232:      kind: 'lotsToRivals', label: 'Lot sold to a rival',
233:      value: `${source === 'auction-house' ? 'Auction House' : 'Slave Market'} · ${formatMilli(priceMilli)} Gold`,
234:    })),
235:    ...(household.wagesPaidMilli ? [{ kind: 'wagesPaidMilli', label: 'Wages paid', value: formatMilli(household.wagesPaidMilli) + ' Gold' }] : []),
236:    ...household.unpaid.map(value => ({ kind: 'unpaid', label: 'Wage unpaid', value })),
237:    ...household.notices.map(value => ({ kind: 'notices', label: 'Contract notice', value })),
238:    ...household.left.map(value => ({ kind: 'left', label: 'Left', value })),
239:  ];
240:}
241:
242:export function npcLifeReportRows(
243:  report: Readonly<TileTrialReport>,
244:  npcs: readonly WeekReportNpcContext[],
245:) {
246:  const life = report.npcLife;
247:  if (!life) return [];
248:  const names = new Map(npcs.map(({ character }) => [character.id, character.name]));
249:  const kinds = [['exhausted', 'Exhausted'], ['recovered', 'Recovered'], ['birthdays', 'Birthday']] as const;
250:  return kinds.flatMap(([kind, label]) =>
251:    life[kind].map(npcId => ({ kind, label, npcId, name: names.get(npcId) ?? 'Unknown NPC' })));
252:}
253:
254:export function reportStamps(report: Readonly<TileTrialReport>): { label: 'Food' | 'Goods' | 'Happiness'; value: string }[] {
255:  const happinessDelta = report.happinessAfter - report.happinessBefore;
256:  return [
257:    { label: 'Food', value: formatFulfillment(report.foodConsumedMilli, report.foodDemandMilli) },
258:    { label: 'Goods', value: formatFulfillment(report.goods.servedMilli, report.goods.demandMilli) },
259:    { label: 'Happiness', value: `${happinessDelta > 0 ? '+' : happinessDelta < 0 ? '−' : ''}${Math.abs(happinessDelta)}` },
260:  ];
261:}
262:import { itemReportRows } from './items-view.js';
263:export function purseReportRows(purse: Readonly<PurseWeekReport>, difficulty: DifficultyId) {
264:  const { levyPercent, levyDueMilli, levyPaidMilli, donationsMilli, donationGoldMilli, moneyAfterMilli } = purse;
265:  const credited = applyDifficulty(levyPaidMilli, difficultyProfile(difficulty).levyMoneyBps);
266:  const shortfall = levyDueMilli - levyPaidMilli;
267:  return [
268:    { label: 'Levy', value: signedMilli(credited) + ' Money · ' + levyPercent + '% · ' +
269:      formatMilli(levyPaidMilli) + ' of ' + formatMilli(levyDueMilli) + ' Gold paid' +
270:      (shortfall ? ' · ' + formatMilli(shortfall) + ' Gold shortfall' : '') },
271:    { label: 'Donation', value: `${signedMilli(-donationsMilli)} Money · ${signedMilli(donationGoldMilli)} Gold` },
272:    { label: 'Money after', value: formatMilli(moneyAfterMilli) + ' Money' },
273:    ...(purse.robbery ? [{ label: 'Robbery', value: homeRobberyReportText(purse.robbery) }] : []),
274:  ];
275:}
276:
277:export interface WeekReportNpcContext {
278:  character: { id: string; name: string };
279:  household?: { status: NpcStatus };
280:  secret?: Pick<NpcSecret, 'id'> | null;
281:  intent?: Pick<NpcIntent, 'id' | 'week' | 'hobby' | 'factors'> | null;
282:}
283:
284:export function interactionReportGroups(report: Readonly<Pick<TileTrialReport, 'interactions'> & { week?: number }>, npcs: readonly WeekReportNpcContext[]) {
285:  const names = new Map(npcs.map(({ character }) => [character.id, character.name]));
286:  const contexts = new Map(npcs.map(npc => [npc.character.id, npc]));
287:  const groups = new Map<string, { npcId: string; name: string; lines: string[] }>();
288:  const add = (npcId: string, line: string) => {
289:    let group = groups.get(npcId);
290:    if (!group) { group = { npcId, name: names.get(npcId) ?? 'Unknown NPC', lines: [] }; groups.set(npcId, group); }
291:    group.lines.push(line);
292:  };
293:  for (const row of report.interactions?.actions ?? []) if (row.action !== 'training') add(row.npcId, INTERACTION_LABELS[row.action] + ' · ' + INTERACTION_OUTCOMES[row.outcome]);
294:  for (const id of report.interactions?.requests ?? []) add(id, 'Request made');
295:  for (const id of report.interactions?.expired ?? []) add(id, 'Request expired');
296:  for (const id of report.interactions?.unasked ?? []) add(id, 'Wanted you; did not ask.');
297:  const bondLines = { friend: 'now Friend.', closeFriend: 'now Close friend.', rival: 'now Rival.', lovers: 'now Lover.', loversEnded: 'no longer Lover.' };
298:  for (const row of report.interactions?.bonds ?? []) {
299:    add(row.a, (names.get(row.b) ?? 'Unknown NPC') + ' — ' + bondLines[row.kind]);
300:    add(row.b, (names.get(row.a) ?? 'Unknown NPC') + ' — ' + bondLines[row.kind]);
301:  }
302:  for (const row of report.interactions?.arcs ?? []) {
303:    const status = contexts.get(row.npcId)?.household?.status;
304:    if (!status) { add(row.npcId, 'Bond arc — now stage ' + row.stage + '.'); continue; }
305:    const template = NPC_BONDS.arcs.templates[status];
306:    const stage = row.stage === 0 ? 'Not started' : template.stages[row.stage - 1];
307:    add(row.npcId, template.name + ' — now ' + (stage.includes('|') ? stage.split('|')[row.road === 'dark' ? 1 : 0] : stage) + '.');
308:  }
309:  for (const id of report.interactions?.secrets ?? []) {
310:    const secret = contexts.get(id)?.secret;
311:    add(id, secret ? NPC_BONDS.secrets.reveal[secret.id] : 'Secret revealed.');
312:  }
313:  const intentLines = { rest: 'Rested', hobby: 'Pursued a hobby', seekPlayer: 'Wanted you', socialise: 'Socialised', seekNpcPartner: 'Sought her NPC partner', seekMan: 'Sought a man in the city' };
314:  for (const npc of npcs) {
315:    const intent = npc.intent;
316:    if (!intent || report.week === undefined || intent.week !== report.week + 1) continue;
317:    const hobby = intent.id === 'hobby' && intent.hobby ? ' — ' + NPC_HOBBIES[intent.hobby].name : '';
318:    add(npc.character.id, intentLines[intent.id] + hobby + ': ' + intent.factors.join(', ') + '.');
319:  }
320:  return [...groups.keys()].sort().map(id => groups.get(id)!);
321:}
322:
323:export function interactionTraitLine(report: Readonly<Pick<TileTrialReport, 'interactions'>>): string | null {
324:  const trait = report.interactions?.trait;
325:  return trait ? 'Lord trait: ' + NPC_BONDS.lordTraits[trait.road].name + ' — Tier ' + trait.tier + '.' : null;
326:}
327:

## origin/main:packages/ui/src/__tests__/report-letters.test.ts

Blob 5b6d2f8c03c1ce299adaeb7f5d88bdc03c1f9e38; SHA256 c51e5898e807d43ba9ce49e97ea204c6bf53bb29868fd6fe9f86663070bd4436

1:import { describe, expect, expectTypeOf, it } from 'vitest';
2:import type { CrisisStage, TileTrialReport } from '@haven/core';
3:import type { LifeDestination, LifeWindow } from '../character-life-navigation.js';
4:import { CLASS_LABELS, crimeReportLine, crisisReportLines, garrisonReportLine, lawReportLines, orderReportLines, type ClassId } from '../society-view.js';
5:import { npcLifeReportRows, reportLetters, reportStamps, type LetterId, type LetterRow, type ReportLetterView, type Seal } from '../report-letters.js';
6:
7:function report(overrides: Partial<TileTrialReport> = {}): TileTrialReport {
8:  return {
9:    items: { materials: [], found: null, expired: [], legendary: null, hospitalOperated: false, regen: 0 },
10:    week: 1,
11:    before: { gold: 10000, food: 2000, wheat: 0, wood: 0, iron: 0 },
12:    after: { gold: 10000, food: 1000, wheat: 0, wood: 0, iron: 0 },
13:    taxMilli: 1000, farmBatchGoldMilli: 0, farmExtraUpkeepMilli: 0,
14:    upkeepPaidMilli: 1000, unpaidUpkeepMilli: 0,
15:    foodDemandMilli: 1000, foodConsumedMilli: 1000,
16:    happinessBefore: 50, happinessAfter: 50,
17:    goods: { demandMilli: 1000, servedMilli: 1000, fulfillmentBps: 10000, woodUsed: 0, ironUsed: 0, revenueMilli: 0 },
18:    activities: [], ...overrides,
19:  };
20:}
21:
22:function order(overrides: Partial<NonNullable<TileTrialReport['order']>> = {}): NonNullable<TileTrialReport['order']> {
23:  return {
24:    before: { security: 50, crime: 20, authority: 50 },
25:    after: { security: 50, crime: 20, authority: 50 },
26:    targets: { security: 50, crime: 20, authority: 50 },
27:    soldiers: 6, garrisonSecurity: 3, theftMilli: {}, tensionAdded: 0,
28:    satisfactionLost: 0, taxModifierBps: 0, taxDeltaMilli: 0,
29:    arrivalsBudgetBefore: 2, arrivalsBudgetAfter: 2, ...overrides,
30:  };
31:}
32:
33:function immigration(overrides: Partial<NonNullable<TileTrialReport['immigration']>> = {}): NonNullable<TileTrialReport['immigration']> {
34:  return {
35:    populationBefore: 100, populationAfter: 100, arrivals: 0, target: 100,
36:    usefulWorkerSlots: 10, renewableFoodMilli: 1000, reason: 'arrivals', ...overrides,
37:  };
38:}
39:
40:function outside(spoiledMilli: NonNullable<TileTrialReport['outside']>['spoiledMilli'] = {}): NonNullable<TileTrialReport['outside']> {
41:  return {
42:    producedMilli: { wood: 0, iron: 0, stone: 0, wool: 0, herbs: 0, cloth: 0 },
43:    stocksBefore: { stone: 0, wool: 0, cloth: 0, herbs: 0 },
44:    stocksAfter: { stone: 0, wool: 0, cloth: 0, herbs: 0 },
45:    hospitalsIdle: [], cleared: [], researchCompleted: [], exhausted: [], spoiledMilli,
46:  };
47:}
48:
49:function crime(event: NonNullable<TileTrialReport['crimeEvent']>['event']): NonNullable<TileTrialReport['crimeEvent']> {
50:  return { standingBefore: 50, standingAfter: 50, chancePercent: 5, lordHealthLoss: 0, event };
51:}
52:
53:function laws(overrides: Partial<NonNullable<TileTrialReport['laws']>> = {}): NonNullable<TileTrialReport['laws']> {
54:  return { inForce: [], costs: [], unfunded: [], incomeMilli: 0, promise: null, ...overrides };
55:}
56:
57:function crisis(overrides: Partial<NonNullable<TileTrialReport['crisis']>> = {}): NonNullable<TileTrialReport['crisis']> {
58:  return {
59:    stageBefore: 'none', stageAfter: 'none', hungry: false, hungerStreak: 0,
60:    calmStreak: 0, weeksInStage: 0, promise: null, cardOpened: null,
61:    lastChoice: null, tensionBefore: 0, tensionAfter: 0, ...overrides,
62:  };
63:}
64:
65:function society(tensionAfter = 0): NonNullable<TileTrialReport['society']> {
66:  const residentClass = () => ({
67:    foodBps: 10000, goodsBps: 10000, luxuryBps: null,
68:    satisfactionBefore: 50, satisfactionAfter: 50, arrivals: 0, trained: 0,
69:    enslaved: 0, debtBefore: null, debtAfter: null, notes: [],
70:  });
71:  return {
72:    classes: { free: residentClass(), makers: residentClass(), luminaries: residentClass(), merchants: residentClass(), bound: residentClass() },
73:    eliteArrived: null, desperationBefore: 0, desperationAfter: 0,
74:    tensionBefore: 0, tensionAfter, corruptionAfter: 0,
75:  };
76:}
77:
78:function expectHeadline(input: Readonly<TileTrialReport>, id: LetterId, headline: string, seal: Seal): void {
79:  expect(reportLetters(input).find(letter => letter.id === id)).toMatchObject({ id, headline, seal });
80:}
81:
82:describe('NPC life report rows', () => {
83:  const npcs = [
84:    { character: { id: 'npc_a', name: 'Varen Ashfen' } },
85:    { character: { id: 'npc_b', name: 'Sela Greyfen' } },
86:    { character: { id: 'npc_c', name: 'Tamar Reedholt' } },
87:  ];
88:
89:  it('keeps every event in category and NPC order and leaves the report and letters intact', () => {
90:    const input = report({ npcLife: { exhausted: ['npc_b', 'npc_a'], recovered: ['npc_c'], birthdays: ['npc_a'] } });
91:    const before = structuredClone(input);
92:    expect(npcLifeReportRows(input, npcs)).toEqual([
93:      { kind: 'exhausted', label: 'Exhausted', npcId: 'npc_b', name: 'Sela Greyfen' },
94:      { kind: 'exhausted', label: 'Exhausted', npcId: 'npc_a', name: 'Varen Ashfen' },
95:      { kind: 'recovered', label: 'Recovered', npcId: 'npc_c', name: 'Tamar Reedholt' },
96:      { kind: 'birthdays', label: 'Birthday', npcId: 'npc_a', name: 'Varen Ashfen' },
97:    ]);
98:    expect(input).toEqual(before);
99:    expect(reportLetters(input)).toEqual(reportLetters(report()));
100:    expect(reportStamps(input)).toEqual(reportStamps(report()));
101:  });
102:
103:  it('omits absent and empty notes and keeps the event id when a name is unresolved', () => {
104:    expect(npcLifeReportRows(report(), npcs)).toEqual([]);
105:    expect(npcLifeReportRows(report({ npcLife: { exhausted: [], recovered: [], birthdays: [] } }), npcs)).toEqual([]);
106:    const input = report({ npcLife: { exhausted: [], recovered: [], birthdays: ['npc_unknown'] } });
107:    expect(npcLifeReportRows(input, npcs)).toEqual([
108:      { kind: 'birthdays', label: 'Birthday', npcId: 'npc_unknown', name: 'Unknown NPC' },
109:    ]);
110:  });
111:});
112:
113:describe('approved letter contracts and ordering', () => {
114:  it('exposes the Decision 8 types', () => {
115:    expectTypeOf<LetterId>().toEqualTypeOf<'steward' | 'quartermaster' | 'census' | 'captain' | 'council' | 'streets'>();
116:    expectTypeOf<Seal>().toEqualTypeOf<'Bad' | 'Watch' | 'News'>();
117:    expectTypeOf<LetterRow>().toEqualTypeOf<{ label: string; value: string; tone: 'gain' | 'loss' | 'muted' }>();
118:    expectTypeOf(reportLetters).toEqualTypeOf<(report: Readonly<TileTrialReport>) => ReportLetterView[]>();
119:    expectTypeOf(reportStamps).toEqualTypeOf<(report: Readonly<TileTrialReport>) => { label: 'Food' | 'Goods' | 'Happiness'; value: string }[]>();
120:  });
121:
122:  it('keeps all six letters in spec order with their exact senders', () => {
123:    const input = report({ immigration: immigration(), order: order(), laws: laws({ inForce: ['curfew'] }), society: society() });
124:    expect(reportLetters(input).map(({ id, sender }) => ({ id, sender }))).toEqual([
125:      { id: 'steward', sender: 'Your steward' },
126:      { id: 'quartermaster', sender: 'Quartermaster' },
127:      { id: 'census', sender: 'Census clerk' },
128:      { id: 'captain', sender: 'Captain of the watch' },
129:      { id: 'council', sender: 'Clerk of the Council' },
130:      { id: 'streets', sender: 'Word from the streets' },
131:    ]);
132:  });
133:
134:  it('omits absent optional letters without disturbing the remaining order', () => {
135:    expect(reportLetters(report({ immigration: immigration() })).map(letter => letter.id)).toEqual(['steward', 'quartermaster', 'census']);
136:  });
137:
138:  it('keeps a crime-only Captain without inventing an Order snapshot', () => {
139:    expectHeadline(report({ crimeEvent: crime(null) }), 'captain', 'The streets are quiet', 'News');
140:  });
141:
142:  it('does not mutate the report and returns independent projections', () => {
143:    const input = report({ immigration: immigration(), order: order(), laws: laws({ inForce: ['curfew'] }), society: society() });
144:    const before = structuredClone(input);
145:    const first = reportLetters(input);
146:    const stamps = reportStamps(input);
147:    first[0].headline = 'changed by caller';
148:    stamps[0].value = 'changed by caller';
149:    expect(input).toEqual(before);
150:    expectHeadline(input, 'steward', 'The treasury held', 'News');
151:    expect(reportStamps(input)[0]).toEqual({ label: 'Food', value: '100%' });
152:  });
153:});
154:
155:describe('Steward first-match headlines', () => {
156:  it.each([
157:    [1, 9999, 'Upkeep went unpaid', 'Bad'],
158:    [1, 10001, 'Upkeep went unpaid', 'Bad'],
159:    [0, 9999, 'The treasury shrank', 'Bad'],
160:    [0, 10001, 'The treasury grew', 'News'],
161:    [0, 10000, 'The treasury held', 'News'],
162:  ] as const)('unpaid %i, closing Gold %i → %s', (unpaidUpkeepMilli, gold, headline, seal) => {
163:    const input = report({ unpaidUpkeepMilli });
164:    input.after.gold = gold;
165:    expectHeadline(input, 'steward', headline, seal);
166:  });
167:});
168:
169:describe('Quartermaster first-match headlines', () => {
170:  it('puts a one-milli Food shortfall ahead of Goods and spoilage', () => {
171:    const input = report({ foodConsumedMilli: 999, outside: outside({ food: 1 }) });
172:    input.goods.servedMilli = 999;
173:    expectHeadline(input, 'quartermaster', 'Food ran short', 'Bad');
174:  });
175:  it('puts a one-milli Goods shortfall ahead of spoilage when Food is full', () => {
176:    const input = report({ outside: outside({ food: 1 }) });
177:    input.goods.servedMilli = 999;
178:    expectHeadline(input, 'quartermaster', 'Goods ran short', 'Watch');
179:  });
180:  it.each(['food', 'goods', 'herbs'] as const)('recognises positive %s spoilage', good => {
181:    expectHeadline(report({ outside: outside({ [good]: 1 }) }), 'quartermaster', 'Some stores spoiled', 'Watch');
182:  });
183:  it.each([undefined, outside(), outside({ food: 0, herbs: 0 })])('treats no positive spoilage as full stores', outsideReport => {
184:    expectHeadline(report({ outside: outsideReport }), 'quartermaster', 'The stores are full', 'News');
185:  });
186:  it('treats zero demand and zero consumption as no shortage', () => {
187:    const input = report({ foodDemandMilli: 0, foodConsumedMilli: 0 });
188:    input.goods.demandMilli = 0;
189:    input.goods.servedMilli = 0;
190:    expectHeadline(input, 'quartermaster', 'The stores are full', 'News');
191:  });
192:});
193:
194:describe('Census first-match headlines', () => {
195:  it('puts population loss ahead of arrivals and turned-away newcomers', () => {
196:    expectHeadline(report({ immigration: immigration({ populationAfter: 99, arrivals: 2 }), order: order({ arrivalsBudgetAfter: 1 }) }), 'census', 'People left the city', 'Bad');
197:  });
198:  it.each([[1, 'One newcomer stayed'], [2, '2 newcomers stayed']] as const)('uses %i arrivals rather than net population growth', (arrivals, headline) => {
199:    expectHeadline(report({ immigration: immigration({ arrivals }), order: order({ arrivalsBudgetAfter: 1 }) }), 'census', headline, 'News');
200:  });
201:  it('uses the existing authority-budget reduction predicate for turned away', () => {
202:    expectHeadline(report({ immigration: immigration(), order: order({ arrivalsBudgetAfter: 1 }) }), 'census', 'Newcomers were turned away', 'Watch');
203:  });
204:  it.each(['food-shortage', 'no-capacity', 'target-unfunded'] as const)('does not invent turned-away newcomers from %s', reason => {
205:    expectHeadline(report({ immigration: immigration({ reason }) }), 'census', 'The census is unchanged', 'News');
206:  });
207:  it.each([[0, 0], [2, 2], [2, 3]])('does not call budget %i → %i a reduction', (arrivalsBudgetBefore, arrivalsBudgetAfter) => {
208:    expectHeadline(report({ immigration: immigration(), order: order({ arrivalsBudgetBefore, arrivalsBudgetAfter }) }), 'census', 'The census is unchanged', 'News');
209:  });
210:});
211:
212:describe('Captain first-match headlines', () => {
213:  const wounded = crime({ kind: 'assassination', severity: 'severe', outcome: 'wounded', standingLoss: 10, authorityLoss: 5 });
214:  const foiled = crime({ kind: 'assassination', severity: 'minor', outcome: 'foiled' });
215:  const raid = crime({ kind: 'raid', severity: 'serious', soldiersKilled: 1 });
216:  const robbery = crime({ kind: 'robbery', severity: 'minor', target: 'gold', lossMilli: 1 });
217:  const smear = crime({ kind: 'smear', severity: 'minor', standingLoss: 5 });
218:  const killed = crime({ kind: 'assassination', severity: 'severe', outcome: 'killed', standingLoss: 10, authorityLoss: 5 });
219:  const highCrime = order({ after: { security: 50, crime: 67, authority: 50 }, theftMilli: { food: 1 } });
220:  const risingCrime = order({ after: { security: 50, crime: 21, authority: 50 }, theftMilli: { food: 1 } });
221:  const stolen = order({ theftMilli: { luxury: 1 } });
222:
223:  it.each([
224:    ['wounded before high Crime', highCrime, wounded, 'An assassin struck the Lord', 'Bad'],
225:    ['raid before high Crime', highCrime, raid, 'The garrison was attacked', 'Bad'],
226:    ['high Crime before robbery', highCrime, robbery, 'Crime rules the streets', 'Bad'],
227:    ['high Crime before smear', highCrime, smear, 'Crime rules the streets', 'Bad'],
228:    ['robbery before rising Crime and theft', risingCrime, robbery, 'Thieves struck', 'Watch'],
229:    ['smear before rising Crime and theft', risingCrime, smear, 'Rumours spread', 'Watch'],
230:    ['rising Crime before theft and foiled', risingCrime, foiled, 'Crime is creeping up', 'Watch'],
231:    ['theft before foiled', stolen, foiled, 'Thieves took from the stores', 'Watch'],
232:    ['foiled otherwise', order(), foiled, 'Guards stopped an assassin', 'News'],
233:    ['quiet with a null event', order(), crime(null), 'The streets are quiet', 'News'],
234:    ['quiet with an absent event wrapper', order(), undefined, 'The streets are quiet', 'News'],
235:    ['killed reaches high Crime rule', highCrime, killed, 'Crime rules the streets', 'Bad'],
236:    ['killed has no invented rule', order(), killed, 'The streets are quiet', 'News'],
237:  ] as const)('%s', (_name, orderReport, crimeEvent, headline, seal) => {
238:    expectHeadline(report({ order: orderReport, crimeEvent }), 'captain', headline, seal);
239:  });
240:
241:  it.each([[66, 'The streets are quiet', 'News'], [67, 'Crime rules the streets', 'Bad']] as const)('checks Crime after at %i', (crimeAfter, headline, seal) => {
242:    expectHeadline(report({ order: order({ before: { security: 50, crime: 90, authority: 50 }, after: { security: 50, crime: crimeAfter, authority: 50 } }) }), 'captain', headline, seal);
243:  });
244:  it.each([
245:    [order(), 'The streets are quiet', 'News'],
246:    [risingCrime, 'Crime is creeping up', 'Watch'],
247:    [stolen, 'Thieves took from the stores', 'Watch'],
248:  ] as const)('lets zero-loss robbery continue to later rules', (orderReport, headline, seal) => {
249:    expectHeadline(report({ order: orderReport, crimeEvent: crime({ kind: 'robbery', severity: 'minor', target: 'food', lossMilli: 0 }) }), 'captain', headline, seal);
250:  });
251:  it('treats zero theft as quiet', () => {
252:    expectHeadline(report({ order: order({ theftMilli: { gold: 0, food: 0 } }) }), 'captain', 'The streets are quiet', 'News');
253:  });
254:});
255:
256:describe('Council first-match headlines and explicit presence', () => {
257:  it('puts a broken promise ahead of an unfunded law', () => {
258:    expectHeadline(report({ laws: laws({ unfunded: ['watch-levy'], promise: { group: 'free', lawId: 'curfew', outcome: 'broken' } }) }), 'council', 'A promise was broken', 'Bad');
259:  });
260:  it('puts an unfunded law ahead of a kept promise', () => {
261:    expectHeadline(report({ laws: laws({ unfunded: ['watch-levy'], promise: { group: 'free', lawId: 'curfew', outcome: 'kept' } }) }), 'council', 'A law went unfunded', 'Watch');
262:  });
263:  it('keeps a promise-only Council letter', () => {
264:    expectHeadline(report({ laws: laws({ promise: { group: 'makers', lawId: 'curfew', outcome: 'kept' } }) }), 'council', 'A promise was kept', 'News');
265:  });
266:  it('keeps an unfunded-only Council letter', () => {
267:    expectHeadline(report({ laws: laws({ unfunded: ['watch-levy'] }) }), 'council', 'A law went unfunded', 'Watch');
268:  });
269:  it.each([
270:    [laws({ inForce: ['curfew'] }), 'One law in force'],
271:    [laws({ inForce: ['curfew', 'free-assembly'] }), '2 laws in force'],
272:  ] as const)('uses the correct law count headline', (lawsReport, headline) => {
273:    expectHeadline(report({ laws: lawsReport }), 'council', headline, 'News');
274:  });
275:  it.each([undefined, laws()])('omits Council when nothing applies; parity location is deferred', lawsReport => {
276:    expect(reportLetters(report({ laws: lawsReport })).some(letter => letter.id === 'council')).toBe(false);
277:  });
278:});
279:
280:describe('Streets first-match headlines and resolved snapshots', () => {
281:  it.each([
282:    ['none', 'warning', 'Unrest rose to Warning', 'Bad'],
283:    ['warning', 'demand', 'Unrest rose to Demand', 'Bad'],
284:    ['demand', 'protest', 'Unrest rose to Protest', 'Bad'],
285:    ['protest', 'rebellion', 'Unrest rose to Rebellion', 'Bad'],
286:    ['rebellion', 'fallen', 'Unrest rose to Fallen', 'Bad'],
287:    ['fallen', 'rebellion', 'Unrest eased to Rebellion', 'News'],
288:    ['rebellion', 'protest', 'Unrest eased to Protest', 'News'],
289:    ['protest', 'demand', 'Unrest eased to Demand', 'News'],
290:    ['demand', 'warning', 'Unrest eased to Warning', 'News'],
291:    ['warning', 'none', 'Unrest eased to Calm', 'News'],
292:  ] as const)('%s → %s wins over high Tension', (stageBefore: CrisisStage, stageAfter: CrisisStage, headline, seal) => {
293:    expectHeadline(report({ crisis: crisis({ stageBefore, stageAfter, tensionAfter: 90 }), society: society(90) }), 'streets', headline, seal);
294:  });
295:  it.each([[49, 'The streets are calm', 'News'], [50, 'Anger is growing', 'Watch']] as const)('uses society-only Tension after at %i', (tensionAfter, headline, seal) => {
296:    const societyReport = society(tensionAfter);
297:    societyReport.tensionBefore = 90;
298:    expectHeadline(report({ society: societyReport }), 'streets', headline, seal);
299:  });
300:  it.each([[49, 'The streets are calm', 'News'], [50, 'Anger is growing', 'Watch']] as const)('falls back to crisis-only Tension after at %i', (tensionAfter, headline, seal) => {
301:    expectHeadline(report({ crisis: crisis({ tensionBefore: 90, tensionAfter }) }), 'streets', headline, seal);
302:  });
303:  it.each([[0, 90, 'The streets are calm', 'News'], [50, 0, 'Anger is growing', 'Watch']] as const)('prefers final society Tension %i over crisis %i', (finalTension, crisisTension, headline, seal) => {
304:    expectHeadline(report({ society: society(finalTension), crisis: crisis({ tensionAfter: crisisTension }) }), 'streets', headline, seal);
305:  });
306:  it('keeps Streets when all available Tension and Desperation values are zero', () => {
307:    expectHeadline(report({ society: society() }), 'streets', 'The streets are calm', 'News');
308:  });
309:});
310:
311:describe('summary stamps', () => {
312:  it('uses consumption and service, not closing stocks or Goods production', () => {
313:    const input = report({ foodConsumedMilli: 1, foodDemandMilli: 3, happinessAfter: 55,
314:      goodsStock: { openingMilli: 5000, producedMilli: 9000, distributedMilli: 7000, closingMilli: 7000, demandMilli: 7000, unmetMilli: 0, capacityMilli: 10000, limitedBy: 'none' } });
315:    input.goods.servedMilli = 51;
316:    input.goods.demandMilli = 1000;
317:    expect(reportStamps(input)).toEqual([
318:      { label: 'Food', value: '33.33%' },
319:      { label: 'Goods', value: '5.1%' },
320:      { label: 'Happiness', value: '+5' },
321:    ]);
322:  });
323:  it('preserves No demand for both Food and Goods', () => {
324:    const input = report({ foodConsumedMilli: 0, foodDemandMilli: 0 });
325:    input.goods.servedMilli = 0;
326:    input.goods.demandMilli = 0;
327:    expect(reportStamps(input)).toEqual([
328:      { label: 'Food', value: 'No demand' },
329:      { label: 'Goods', value: 'No demand' },
330:      { label: 'Happiness', value: '0' },
331:    ]);
332:  });
333:  it('preserves Unavailable for invalid fulfillment inputs', () => {
334:    const input = report({ foodConsumedMilli: -1 });
335:    input.goods.servedMilli = input.goods.demandMilli + 1;
336:    expect(reportStamps(input).slice(0, 2)).toEqual([
337:      { label: 'Food', value: 'Unavailable' }, { label: 'Goods', value: 'Unavailable' },
338:    ]);
339:  });
340:  it.each([[50, 51, '+1'], [50, 49, '−1'], [50, 50, '0'], [0, 100, '+100'], [100, 0, '−100']] as const)('formats Happiness %i → %i in plain units', (happinessBefore, happinessAfter, value) => {
341:    expect(reportStamps(report({ happinessBefore, happinessAfter }))[2]).toEqual({ label: 'Happiness', value });
342:  });
343:});
344:
345:function rows(input: TileTrialReport, id: LetterId): LetterRow[] {
346:  return reportLetters(input).find(letter => letter.id === id)!.rows;
347:}
348:
349:// Each case catches a missing row, wrong units/sign, incorrect city tone, or a lost optional value.
350:describe('Steward rows', () => {
351:  it.each([[9999, '10 → 9.999', 'loss'], [10000, '10 → 10', 'muted'], [10001, '10 → 10.001', 'gain']] as const)('Gold closing %i', (gold, value, tone) => {
352:    const input = report(); input.after.gold = gold;
353:    expect(rows(input, 'steward')[0]).toEqual({ label: 'Gold', value, tone });
354:  });
355:  it.each([[-1, '−0.001', 'muted'], [0, '0', 'muted'], [1, '+0.001', 'gain']] as const)('Tax %i', (taxMilli, value, tone) => {
356:    expect(rows(report({ taxMilli }), 'steward')[1]).toEqual({ label: 'Tax', value, tone });
357:  });
358:  it.each([[0, '0', 'muted'], [1, '−0.001', 'loss']] as const)('Upkeep paid %i', (upkeepPaidMilli, value, tone) => {
359:    expect(rows(report({ upkeepPaidMilli }), 'steward')[2]).toEqual({ label: 'Upkeep paid', value, tone });
360:  });
361:  it.each([0, 1])('Unpaid upkeep %i', unpaidUpkeepMilli => {
362:    expect(rows(report({ unpaidUpkeepMilli }), 'steward').filter(row => row.label === 'Unpaid upkeep')).toEqual(unpaidUpkeepMilli ? [{ label: 'Unpaid upkeep', value: '0.001', tone: 'loss' }] : []);
363:  });
364:  it.each([undefined, 0, 1])('Gold stolen %s uses only Order theft', amount => {
365:    const input = report({ order: amount === undefined ? undefined : order({ theftMilli: { gold: amount, food: 1000 } }), crimeEvent: crime({ kind: 'robbery', severity: 'minor', target: 'gold', lossMilli: 9000 }) });
366:    expect(rows(input, 'steward').filter(row => row.label === 'Gold stolen')).toEqual(amount ? [{ label: 'Gold stolen', value: '−0.001', tone: 'loss' }] : []);
367:  });
368:  it('keeps the four losses in a worst week and drops Tax', () => {
369:    const input = report({ unpaidUpkeepMilli: 1, order: order({ theftMilli: { gold: 1 } }) });
370:    input.after.gold = 0;
371:    expect(rows(input, 'steward').map(row => row.label)).toEqual(['Gold', 'Upkeep paid', 'Unpaid upkeep', 'Gold stolen']);
372:    expect(rows(input, 'steward').every(row => row.tone === 'loss')).toBe(true);
373:  });
374:});
375:
376:describe('Quartermaster rows', () => {
377:  it.each([[0, 0, '0 of 0', 'muted'], [0, 1, '0 of 0.001', 'loss'], [1, 1, '0.001 of 0.001', 'muted']] as const)('Food %i of %i', (foodConsumedMilli, foodDemandMilli, value, tone) => {
378:    expect(rows(report({ foodConsumedMilli, foodDemandMilli }), 'quartermaster')[0]).toEqual({ label: 'Food eaten', value, tone });
379:  });
380:  it.each([[0, 0, '0 of 0', 'muted'], [0, 1, '0 of 0.001', 'loss'], [1, 1, '0.001 of 0.001', 'muted']] as const)('Goods %i of %i', (servedMilli, demandMilli, value, tone) => {
381:    const input = report(); Object.assign(input.goods, { servedMilli, demandMilli });
382:    expect(rows(input, 'quartermaster')[1]).toEqual({ label: 'Goods served', value, tone });
383:  });
384:  it.each([undefined, outside()])('omits absent or zero production and spoilage', outsideReport => {
385:    expect(rows(report({ outside: outsideReport }), 'quartermaster').map(row => row.label)).toEqual(['Food eaten', 'Goods served']);
386:  });
387:  it('lists each produced material in type order even when insertion order differs', () => {
388:    const o = outside(); o.producedMilli = { cloth: 6000, herbs: 5000, wool: 4000, stone: 3000, iron: 2000, wood: 1 };
389:    expect(rows(report({ outside: o }), 'quartermaster')[2]).toEqual({ label: 'Materials produced', value: 'Wood +0.001 · Iron +2 · Stone +3 · Wool +4 · Herbs +5 · Cloth +6', tone: 'gain' });
390:  });
391:  it('omits zero materials within production', () => {
392:    const o = outside(); o.producedMilli.iron = 1;
393:    expect(rows(report({ outside: o }), 'quartermaster')[2]).toEqual({ label: 'Materials produced', value: 'Iron +0.001', tone: 'gain' });
394:  });
395:  it('lists individual positive spoilage entries without adding unlike resources', () => {
396:    expect(rows(report({ outside: outside({ wood: 1, iron: 2000, food: 0 }) }), 'quartermaster')[2]).toEqual({ label: 'Spoiled', value: 'Wood −0.001 · Iron −2', tone: 'loss' });
397:  });
398:});
399:
400:describe('Census rows', () => {
401:  it('keeps a legacy Census with zero rows and a headline', () => {
402:    expect(reportLetters(report()).find(letter => letter.id === 'census')).toMatchObject({ headline: 'The census is unchanged', rows: [] });
403:  });
404:  it.each([[0, 'loss'], [1, 'muted'], [2, 'gain']] as const)('Population after %i', (populationAfter, tone) => {
405:    expect(rows(report({ immigration: immigration({ populationBefore: 1, populationAfter, arrivals: 0 }) }), 'census')).toEqual([{ label: 'Population', value: `1 → ${populationAfter} · 0 arrivals · Available next week.`, tone }]);
406:  });
407:  it('keeps arrivals in the single unchanged immigration value', () => {
408:    expect(rows(report({ immigration: immigration({ populationBefore: 0, populationAfter: 1, arrivals: 1 }) }), 'census')).toEqual([{ label: 'Population', value: '0 → 1 · 1 arrivals · Available next week.', tone: 'gain' }]);
409:  });
410:  it.each(Object.keys(CLASS_LABELS) as ClassId[])('retains every %s satisfaction pair including zero', id => {
411:    const s = society(); s.classes[id].satisfactionBefore = 0; s.classes[id].satisfactionAfter = 1;
412:    const result = rows(report({ society: s }), 'census');
413:    const selected = (Object.keys(CLASS_LABELS) as ClassId[]).filter(candidate => candidate === id || candidate !== 'bound' && (id !== 'bound' || candidate !== 'merchants'));
414:    expect(result.map(row => row.label)).toEqual(selected.map(candidate => CLASS_LABELS[candidate]));
415:    expect(result.find(row => row.label === CLASS_LABELS[id])).toEqual({ label: CLASS_LABELS[id], value: '0 → 1', tone: 'gain' });
416:  });
417:  it.each([[49, 'loss'], [50, 'muted'], [51, 'gain']] as const)('satisfaction after %i', (after, tone) => {
418:    const s = society(); s.classes.free.satisfactionAfter = after;
419:    expect(rows(report({ society: s }), 'census')[0]).toEqual({ label: 'Free residents', value: `50 → ${after}`, tone });
420:  });
421:  it('breaks muted ties by candidate order and displays Population first', () => {
422:    expect(rows(report({ society: society(), immigration: immigration() }), 'census').map(row => row.label)).toEqual(['Population', 'Free residents', 'Makers', 'Luminaries']);
423:  });
424:  it('keeps a falling Bound pair over gains and muted classes in class order', () => {
425:    const s = society(); s.classes.bound.satisfactionAfter = 49;
426:    s.classes.makers.satisfactionAfter = 51; s.classes.merchants.satisfactionAfter = 51;
427:    expect(rows(report({ society: s }), 'census').map(row => [row.label, row.tone])).toEqual([
428:      ['Free residents', 'muted'], ['Makers', 'gain'], ['Merchants', 'gain'], ['The Bound', 'loss'],
429:    ]);
430:  });
431:});
432:
433:describe('Captain rows', () => {
434:  it.each(['security', 'crime', 'authority'] as const)('%s directions use city benefit', metric => {
435:    for (const delta of [-1, 0, 1]) {
436:      const o = order(); o.after[metric] = o.before[metric] + delta;
437:      const label = metric[0].toUpperCase() + metric.slice(1);
438:      const tone = delta === 0 ? 'muted' : (metric === 'crime' ? delta < 0 : delta > 0) ? 'gain' : 'loss';
439:      expect(rows(report({ order: o }), 'captain').find(row => row.label === label)).toEqual({ label, value: `${o.before[metric]} → ${o.after[metric]}`, tone });
440:    }
441:  });
442:  it('keeps zero Order metrics and the unchanged garrison sentence', () => {
443:    const input = report({ order: order({ before: { security: 0, crime: 0, authority: 0 }, after: { security: 0, crime: 0, authority: 0 }, soldiers: 0, garrisonSecurity: 0 }) });
444:    expect(rows(input, 'captain')).toEqual([
445:      { label: 'Security', value: '0 → 0', tone: 'muted' }, { label: 'Crime', value: '0 → 0', tone: 'muted' }, { label: 'Authority', value: '0 → 0', tone: 'muted' },
446:      { label: garrisonReportLine(input), value: '', tone: 'muted' },
447:    ]);
448:  });
449:  it.each([
450:    [null, 'muted'],
451:    [{ kind: 'robbery', severity: 'minor', target: 'gold', lossMilli: 0 }, 'muted'],
452:    [{ kind: 'robbery', severity: 'minor', target: 'gold', lossMilli: 1 }, 'loss'],
453:    [{ kind: 'raid', severity: 'serious', soldiersKilled: 1 }, 'loss'],
454:    [{ kind: 'smear', severity: 'minor', standingLoss: 1 }, 'loss'],
455:    [{ kind: 'assassination', severity: 'severe', outcome: 'wounded', standingLoss: 1, authorityLoss: 1 }, 'loss'],
456:    [{ kind: 'assassination', severity: 'severe', outcome: 'killed' }, 'loss'],
457:    [{ kind: 'assassination', severity: 'minor', outcome: 'foiled' }, 'gain'],
458:  ] as const)('uses the complete helper sentence and event tone: %j', (event, tone) => {
459:    const input = report({ crimeEvent: crime(event) });
460:    expect(rows(input, 'captain')).toEqual([{ label: crimeReportLine(input), value: '', tone }]);
461:  });
462:  it.each([-1, 0, 1])('Authority tax modifier %i reuses the helper slot', taxModifierBps => {
463:    const input = report({ order: order({ taxModifierBps, theftMilli: { gold: 1 }, tensionAdded: 1, satisfactionLost: 1, arrivalsBudgetAfter: 1 }), crimeEvent: crime(null) });
464:    const result = rows(input, 'captain');
465:    expect(result.slice(0, 3).map(row => row.label)).toEqual(['Security', 'Crime', 'Authority']);
466:    expect(result.slice(3)).toEqual(taxModifierBps === 0
467:      ? [{ label: garrisonReportLine(input), value: '', tone: 'muted' }]
468:      : [{ label: orderReportLines(input)[6], value: '', tone: taxModifierBps > 0 ? 'gain' : 'loss' }]);
469:    expect(result.some(row => row.label === crimeReportLine(input))).toBe(false);
470:  });
471:  it.each([
472:    { kind: 'raid', severity: 'serious', soldiersKilled: 1 },
473:    { kind: 'assassination', severity: 'severe', outcome: 'wounded', standingLoss: 1, authorityLoss: 1 },
474:    { kind: 'assassination', severity: 'minor', outcome: 'foiled' },
475:  ] as const)('reserves the event sentence even against four losses: %j', event => {
476:    const input = report({ order: order({ after: { security: 49, crime: 21, authority: 49 }, taxModifierBps: -1 }), crimeEvent: crime(event) });
477:    expect(rows(input, 'captain')).toEqual([
478:      { label: 'Security', value: '50 → 49', tone: 'loss' },
479:      { label: 'Crime', value: '20 → 21', tone: 'loss' },
480:      { label: 'Authority', value: '50 → 49', tone: 'loss' },
481:      { label: crimeReportLine(input), value: '', tone: event.kind === 'assassination' && event.outcome === 'foiled' ? 'gain' : 'loss' },
482:    ]);
483:  });
484:});
485:
486:describe('Council rows', () => {
487:  it('keeps the first four losses in helper order ahead of income and promise', () => {
488:    const input = report({ laws: laws({ inForce: ['curfew', 'licensed-vice'], costs: [{ lawId: 'watch-levy', goldMilli: 1 }, { lawId: 'poor-relief', goldMilli: 1500 }], unfunded: ['watch-levy', 'poor-relief'], incomeMilli: 1, promise: { group: 'free', lawId: 'curfew', outcome: 'kept' } }) });
489:    expect(rows(input, 'council')).toEqual(lawReportLines(input).slice(1, 5).map(label => ({ label, value: '', tone: 'loss' })));
490:  });
491:  it('leaves a later broken promise in Details when four earlier losses fill the summary', () => {
492:    const input = report({ laws: laws({ inForce: ['curfew'], costs: [{ lawId: 'watch-levy', goldMilli: 1 }, { lawId: 'poor-relief', goldMilli: 1 }], unfunded: ['watch-levy', 'poor-relief'], promise: { group: 'free', lawId: 'curfew', outcome: 'broken' } }) });
493:    expect(rows(input, 'council')).toEqual(lawReportLines(input).slice(1, 5).map(label => ({ label, value: '', tone: 'loss' })));
494:    expectHeadline(input, 'council', 'A promise was broken', 'Bad');
495:  });
496:  it.each(['kept', 'broken'] as const)('promise-only %s keeps No laws sentence', outcome => {
497:    const input = report({ laws: laws({ promise: { group: 'free', lawId: 'curfew', outcome } }) });
498:    expect(rows(input, 'council')).toEqual([{ label: lawReportLines(input)[0], value: '', tone: 'muted' }, { label: lawReportLines(input)[1], value: '', tone: outcome === 'kept' ? 'gain' : 'loss' }]);
499:  });
500:  it('does not pad a single free-law row', () => {
501:    const input = report({ laws: laws({ inForce: ['curfew'] }) });
502:    expect(rows(input, 'council')).toEqual([{ label: lawReportLines(input)[0], value: '', tone: 'muted' }]);
503:  });
504:  it('omits zero income and absent promise without losing a zero cost', () => {
505:    const input = report({ laws: laws({ inForce: ['curfew'], costs: [{ lawId: 'watch-levy', goldMilli: 0 }] }) });
506:    expect(rows(input, 'council')).toEqual([{ label: lawReportLines(input)[0], value: '', tone: 'muted' }, { label: lawReportLines(input)[1], value: '', tone: 'loss' }]);
507:  });
508:});
509:
510:describe('Streets rows', () => {
511:  it.each([[0, 'muted'], [1, 'loss']] as const)('zero-based Tension and Desperation after %i', (after, tone) => {
512:    const s = society(after); s.desperationAfter = after;
513:    expect(rows(report({ society: s }), 'streets')).toEqual([{ label: 'Tension', value: `0 → ${after}`, tone }, { label: 'Desperation', value: `0 → ${after}`, tone }]);
514:  });
515:  it('uses final society pairs and marks decreases as gains', () => {
516:    const s = society(); s.tensionBefore = 1; s.desperationBefore = 1;
517:    expect(rows(report({ society: s, crisis: crisis({ tensionBefore: 90, tensionAfter: 99 }) }), 'streets')).toEqual([{ label: 'Tension', value: '1 → 0', tone: 'gain' }, { label: 'Desperation', value: '1 → 0', tone: 'gain' }]);
518:  });
519:  it('keeps a single crisis-only pair without inventing Desperation', () => {
520:    expect(rows(report({ crisis: crisis() }), 'streets')).toEqual([{ label: 'Tension', value: '0 → 0', tone: 'muted' }]);
521:  });
522:  it.each([['none', 'warning', 'loss'], ['warning', 'none', 'gain']] as const)('stage %s to %s reuses helper output', (stageBefore, stageAfter, tone) => {
523:    const input = report({ crisis: crisis({ stageBefore, stageAfter }) });
524:    expect(rows(input, 'streets')[1]).toEqual({ label: crisisReportLines(input)[0], value: '', tone });
525:  });
526:  it.each([0, 1])('hungry weeks %i picks the data-selected helper line', hungerStreak => {
527:    const input = report({ crisis: crisis({ hungerStreak, promise: { stage: 'demand', result: 'kept', tensionDelta: -1, authorityDelta: 1 }, lastChoice: { stage: 'demand', option: 'refuse', goldMilli: 0 } }) });
528:    expect(rows(input, 'streets').slice(1)).toEqual(hungerStreak ? [{ label: crisisReportLines(input)[0], value: '', tone: 'loss' }] : []);
529:  });
530:  it('keeps stage then hunger while leaving promise and answer in Details', () => {
531:    const input = report({ crisis: crisis({ stageAfter: 'warning', hungerStreak: 1 }) });
532:    expect(rows(input, 'streets').slice(1)).toEqual(crisisReportLines(input).map(label => ({ label, value: '', tone: 'loss' })));
533:  });
534:});
535:
536:it('caps every letter at four rows for a worst-case report without mutating its Details data', () => {
537:  const o = outside({ wood: 1 }); o.producedMilli.iron = 1;
538:  const input = report({ unpaidUpkeepMilli: 1, outside: o, immigration: immigration(), society: society(1),
539:    order: order({ theftMilli: { gold: 1 }, taxModifierBps: -1 }),
540:    crimeEvent: crime({ kind: 'raid', severity: 'serious', soldiersKilled: 1 }),
541:    laws: laws({ inForce: ['curfew'], costs: [{ lawId: 'watch-levy', goldMilli: 1 }, { lawId: 'poor-relief', goldMilli: 1 }], unfunded: ['watch-levy', 'poor-relief'], incomeMilli: 1, promise: { group: 'free', lawId: 'curfew', outcome: 'broken' } }),
542:    crisis: crisis({ stageAfter: 'warning', hungerStreak: 1 }),
543:  });
544:  const original = structuredClone(input);
545:  const letters = reportLetters(input);
546:  expect(letters).toHaveLength(6);
547:  for (const letter of letters) expect(letter.rows.length, letter.id).toBeLessThanOrEqual(4);
548:  expect(input).toEqual(original);
549:});
550:
551:it('B2 keeps Report as a destination and excludes it from modal windows', () => {
552:  expectTypeOf<LifeWindow>().toEqualTypeOf<'information' | 'player' | 'population' | null>();
553:  expectTypeOf<Extract<LifeDestination, 'reports'>>().toEqualTypeOf<'reports'>();
554:});
555:
556:it('renders one Household upkeep row with paid and optional unpaid amounts', () => {
557:  const charges = (paidMilli: number, unpaidMilli: number) =>
558:    rows(report({ householdUpkeep: { paidMilli, unpaidMilli } }), 'steward')
559:      .filter(row => row.label === 'Household upkeep');
560:  expect(charges(3000, 0)).toStrictEqual([{ label: 'Household upkeep', value: '3 Gold paid', tone: 'loss' }]);
561:  expect(charges(1000, 2000)).toStrictEqual([{ label: 'Household upkeep', value: '1 Gold paid · 2 Gold unpaid', tone: 'loss' }]);
562:  expect(charges(0, 3000)).toStrictEqual([{ label: 'Household upkeep', value: '0 Gold paid · 3 Gold unpaid', tone: 'loss' }]);
563:  expect(rows(report(), 'steward').filter(row => row.label === 'Household upkeep')).toStrictEqual([]);
564:});
565:

## origin/main:packages/ui/src/CharacterLifeCharacters.svelte

Blob acf857287d876706d45d0a90b40a840094a5caec; SHA256 ad27b540d420ff6124268beff5deb944a3d55417573dbe975af472b99be9fed0

1:<script lang="ts">
2:  import LazyPanel from './LazyPanel.svelte';
3:  import { EquipmentView, RolePicker } from './lazy-panel.js';
4:  import HouseholdNotice from './HouseholdNotice.svelte';
5:  import { tick } from 'svelte';
6:  import { departureReason } from './acquisition-view.js';
7:  import { homeBeds, managerSlotTileIds, MANSION_TILE_ID, npcAge, npcTrainingSkill, PLAYER_CHARACTER_ID, TRIAL_BUILDINGS,
8:    type CharacterLifeSessionState, type CharacterView, type MansionRole, type SexPart } from '@haven/core';
9:  import { executeCharacterLifeCommand } from '@haven/simulation';
10:  import CharacterProfile from './CharacterProfile.svelte';
11:  import type { CharacterArea, PostDraftEntry } from './character-life-navigation.js';
12:
13:  export let session: CharacterLifeSessionState;
14:  export let locked: boolean;
15:  export let onapply: (next: CharacterLifeSessionState) => void;
16:  export let onpostdrafts: (entries: PostDraftEntry[]) => void;
17:  let requestedCharacterId = PLAYER_CHARACTER_ID;
18:  let areas: Record<string, CharacterArea> = {};
19:  let drafts: Record<string, string> = {};
20:  let assignError: { npcId: string; message: string } | null = null;
21:  $: slots = managerSlotTileIds(session.city);
22:  $: held = new Set(session.npcs.map(npc => npc.postTileId));
23:  $: freeSlots = slots.filter(id => !held.has(id));
24:  $: roster = [
25:    { id: PLAYER_CHARACTER_ID, name: 'You', role: 'Leader of Haven', npc: null },
26:    ...session.npcs.map(npc => ({ id: npc.character.id, name: npc.character.name, role: postLabel(npc.postTileId), npc })),
27:  ];
28:  $: selectedCharacterId = roster.some(person => person.id === requestedCharacterId) ? requestedCharacterId : PLAYER_CHARACTER_ID;
29:  $: selectedIndex = roster.findIndex(person => person.id === selectedCharacterId);
30:  $: npc = session.npcs.find(person => person.character.id === selectedCharacterId);
31:  $: view = (npc ? {
32:    character: { ...npc.character, age: npcAge(npc.life, session.city.world.week) },
33:    profile: session.profiles.find(profile => profile.id === npc.character.id)!,
34:    role: 'npc', postBuildingName: npc.postTileId ? buildingName(npc.postTileId) : null,
35:  } : { character: session.player.character, profile: session.player.profile, role: 'player', postBuildingName: null }) satisfies CharacterView;
36:  $: displayedPost = drafts[selectedCharacterId] ?? freeSlots[0] ?? '';
37:  $: npcHome = npc ? session.city.tiles.find(tile => tile.id === npc.household.home) : undefined;
38:  $: inHall = npcHome?.building?.typeId === 'retainers-hall';
39:  $: hallIds = new Set(session.npcs.filter(person => session.city.tiles.some(tile =>
40:    tile.id === person.household.home && tile.building?.typeId === 'retainers-hall')).map(person => person.character.id));
41:  $: if (Object.keys(drafts).some(id => !hallIds.has(id))) {
42:    drafts = Object.fromEntries(Object.entries(drafts).filter(([id]) => hallIds.has(id)));
43:  }
44:  $: onpostdrafts(session.npcs.filter(person => hallIds.has(person.character.id) && Object.hasOwn(drafts, person.character.id))
45:    .map(person => ({ npcId: person.character.id, name: person.character.name })));
46:
47:  function buildingName(tileId: string) {
48:    return TRIAL_BUILDINGS[session.city.tiles.find(tile => tile.id === tileId)?.building?.typeId ?? '']?.name ?? 'Locked';
49:  }
50:  function slotName(tileId: string) { return `Manager — ${buildingName(tileId)} (${tileId})`; }
51:  function postLabel(tileId: string | null) { return tileId ? slotName(tileId) : 'Unassigned'; }
52:  export function openWork(npcId: string): void {
53:    if (!session.npcs.some(npc => npc.character.id === npcId)) return;
54:    requestedCharacterId = npcId;
55:    areas[npcId] = 'work';
56:  }
57:  let playerButton: HTMLButtonElement;
58:  const rosterButtons: Record<string, HTMLButtonElement> = {};
59:  let noticeError: { npcId: string; message: string } | null = null;
60:
61:  function assignRole(npcId: string, role: MansionRole | null): string | null {
62:    const result = executeCharacterLifeCommand(session, { type: 'SET_ROLE', expectedRevision: session.city.revision, npcId, role });
63:    if (!result.success) return result.error.message;
64:    onapply(result.next);
65:    return null;
66:  }
67:
68:  let interactionError: { npcId: string; message: string } | null = null;
69:  function interact(type: string, fields: Record<string, unknown> = {}): boolean {
70:    const result = executeCharacterLifeCommand(session, { type, expectedRevision: session.city.revision, ...fields });
71:    interactionError = result.success ? null : { npcId: selectedCharacterId, message: result.error.message };
72:    if (result.success) onapply(result.next);
73:    return result.success;
74:  }
75:  function answer(npcId: string, choice: string, part?: SexPart): boolean {
76:    const result = executeCharacterLifeCommand(session, {
77:      type: 'ANSWER_NOTICE', expectedRevision: session.city.revision, npcId, choice, ...(part === undefined ? {} : { part }),
78:    });
79:    noticeError = result.success ? null : { npcId, message: result.error.message };
80:    if (!result.success) return false;
81:    if (choice === 'release' && selectedCharacterId === npcId) requestedCharacterId = PLAYER_CHARACTER_ID;
82:    onapply(result.next);
83:    return true;
84:  }
85:  async function release(npcId: string, reason: string) {
86:    if (reason) return;
87:    const result = executeCharacterLifeCommand(session, { type: 'RELEASE_NPC', expectedRevision: session.city.revision, npcId });
88:    if (!result.success) { assignError = { npcId, message: result.error.message }; return; }
89:    assignError = null;
90:    requestedCharacterId = PLAYER_CHARACTER_ID;
91:    onapply(result.next);
92:    await tick();
93:    playerButton.focus();
94:  }
95:  function run(type: 'ASSIGN_NPC' | 'UNASSIGN_NPC', npcId: string) {
96:    const fields = type === 'ASSIGN_NPC' ? { tileId: displayedPost } : {};
97:    const result = executeCharacterLifeCommand(session, { type, expectedRevision: session.city.revision, npcId, ...fields });
98:    delete drafts[npcId];
99:    drafts = { ...drafts };
100:    assignError = result.success ? null : { npcId, message: result.error.message };
101:    if (result.success) onapply(result.next);
102:  }
103:</script>
104:
105:<nav class="roster" aria-label="Character roster">
106:  {#each roster as person (person.id)}
107:    {#if person.id === PLAYER_CHARACTER_ID}
108:      <button bind:this={playerButton} data-testid={`character-${person.id}`} aria-pressed={selectedCharacterId === person.id}
109:        onclick={() => { requestedCharacterId = person.id; }}>{person.name} · {person.role}</button>
110:    {:else}
111:      <div class="roster-entry">
112:        <button bind:this={rosterButtons[person.id]} data-testid={`character-${person.id}`} aria-pressed={selectedCharacterId === person.id}
113:          onclick={() => { requestedCharacterId = person.id; }}>{person.name} · {person.role}</button>
114:        {#if person.npc?.household.notice}
115:          <HouseholdNotice {session} city={session.city} npc={person.npc} {locked}
116:            onanswer={(choice, part) => answer(person.id, choice, part)} onanswered={choice => (choice === 'release' ? playerButton : rosterButtons[person.id] ?? playerButton).focus()} />
117:          {#if noticeError?.npcId === person.id}<p role="alert">{noticeError.message}</p>{/if}
118:        {/if}
119:      </div>
120:    {/if}
121:  {/each}
122:</nav>
123:{#if session.npcs.length === 0}<p>No NPCs yet. Find recruits at the Guild, Auction House or Slave Market.</p>{/if}
124:<section class="card" aria-label="Character window" data-character-id={selectedCharacterId}>
125:  <header>
126:    <h3>{view.character.name}</h3>
127:    <p>{npc ? postLabel(npc.postTileId) : 'You · Leader of Haven'}</p>
128:    <button disabled={selectedIndex === 0} onclick={() => { requestedCharacterId = roster[selectedIndex - 1].id; }}>Previous</button>
129:    <button disabled={selectedIndex === roster.length - 1} onclick={() => { requestedCharacterId = roster[selectedIndex + 1].id; }}>Next</button>
130:  </header>
131:  {#if interactionError?.npcId === selectedCharacterId}<p role="alert">{interactionError.message}</p>{/if}
132:  {#key selectedCharacterId}
133:    <CharacterProfile {session} oncommand={interact} {view} {npc} traitIds={npc?.traits ?? []} relationship={npc?.character.relationshipToPlayer ?? null}
134:      area={areas[selectedCharacterId] ?? 'description'} onarea={area => { areas[selectedCharacterId] = area; }}>
135:      {#snippet notice()}
136:        {#if npc?.household.home === MANSION_TILE_ID}
137:          {@const id = npc.character.id}
138:          <LazyPanel panel={RolePicker} city={session.city} npcs={session.npcs} {npc} {locked} onassign={(role: MansionRole | null) => assignRole(id, role)} />
139:        {/if}
140:        {#if npc?.household.notice}
141:          {@const id = npc.character.id}
142:          <HouseholdNotice {session} city={session.city} {npc} {locked}
143:            onanswer={(choice, part) => answer(id, choice, part)} onanswered={choice => (choice === 'release' ? playerButton : rosterButtons[id] ?? playerButton).focus()} />
144:        {/if}
145:      {/snippet}
146:      {#snippet inventory()}<LazyPanel panel={EquipmentView} {session} characterId={selectedCharacterId} {locked} {onapply} />{/snippet}
147:      {#snippet work()}
148:        {#if npc}
149:          <p data-testid={`npc-post-${npc.character.id}`}>Post: {postLabel(npc.postTileId)}</p>
150:          {#if npcTrainingSkill(npc)}<p>Training {npcTrainingSkill(npc)} this week.{npc.postTileId ? ' City post reserved; inactive until next week.' : ''}</p>{/if}
151:          {#if npcHome?.building && homeBeds(session.city, npcHome.id)}
152:            <p>Home: {buildingName(npcHome.id)} ({npcHome.id}).</p>
153:          {/if}
154:          {#if npc.life.working}
155:            <p>NPC post skills apply at End Week.</p>
156:          {:else}
157:            <p>Not working{npc.postTileId ? ' · Post inactive at End Week.' : ''}</p>
158:          {/if}
159:          {#if assignError?.npcId === npc.character.id}<p id="life-assign-error" role="alert">{assignError.message}</p>{/if}
160:          {#if !inHall}
161:            <p>Only Retainers' Hall residents can hold a city post.</p>
162:          {:else if npc.postTileId}
163:            <button disabled={locked} aria-describedby={assignError?.npcId === npc.character.id ? 'life-assign-error' : undefined}
164:              onclick={() => run('UNASSIGN_NPC', npc.character.id)}>Unassign</button>
165:          {:else if freeSlots.length || Object.hasOwn(drafts, npc.character.id)}
166:            <label for={`npc-slot-${npc.character.id}`}>Manager post for {npc.character.name}</label>
167:            <select id={`npc-slot-${npc.character.id}`} value={displayedPost} disabled={locked}
168:              aria-describedby={assignError?.npcId === npc.character.id ? 'life-assign-error' : undefined}
169:              onchange={event => { drafts[npc.character.id] = event.currentTarget.value; }}>
170:              {#if !freeSlots.includes(displayedPost)}<option value={displayedPost}>Unavailable — {slotName(displayedPost)}</option>{/if}
171:              {#each freeSlots as id}<option value={id}>{slotName(id)}</option>{/each}
172:            </select>
173:            <button disabled={locked} aria-describedby={assignError?.npcId === npc.character.id ? 'life-assign-error' : undefined}
174:              onclick={() => run('ASSIGN_NPC', npc.character.id)}>Assign</button>
175:          {/if}
176:          {#if inHall && !npc.postTileId && !freeSlots.length}<p>No free manager post. Build a Farm, Processor, Logging Camp, Mine, Workshop or Market.</p>{/if}
177:          {@const reason = departureReason(session.city, npc, locked, false)}
178:          <button type="button" data-acquisition-action="RELEASE_NPC" aria-disabled={!!reason}
179:            aria-describedby={reason ? 'npc-release-reason' : undefined}
180:            onclick={() => release(npc!.character.id, reason)}>Release</button>
181:          {#if reason}<p id="npc-release-reason">{reason}</p>{/if}
182:        {/if}
183:      {/snippet}
184:    </CharacterProfile>
185:  {/key}
186:</section>
187:
188:<style>
189:  section, header, .roster, .roster-entry { min-width: 0; overflow-wrap: anywhere; }
190:  .roster { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }
191:  h3 { margin: 0; } p { margin: 8px 0; }
192:  select, button { font: inherit; border-radius: 6px; padding: 10px; border: 1px solid var(--border-color); max-width: 100%; }
193:  select { color: var(--text-main); background: var(--bg-tertiary); }
194:  button { background: var(--accent-green); color: #000; cursor: pointer; margin: 4px 4px 4px 0; }
195:  button:disabled { opacity: .5; cursor: default; }
196:  [aria-pressed='true'] { border: 3px solid var(--text-main); font-weight: bold; }
197:  label { display: block; margin: 8px 0 4px; }
198:  [role='alert'] { padding: 12px; border-left: 3px solid var(--accent-red); }
199:  :focus-visible { outline: 3px solid var(--accent-blue); outline-offset: 3px; }
200:</style>
201:

## origin/main:packages/core/src/character/types.ts

Blob 23651b6c1233ed316b91b594a89052914420b17f; SHA256 664f42c8bf7247470ae89f574175c45c3f21f2ff00a7688a8ba10176003f0176

1:import type { LordRoad } from '../bonds/types.js';
2:import type { PlayerNeeds } from '../mansion/types.js';
3:import type { PlayerActionLog } from '../interaction/types.js';
4:import type { NamedCharacter } from '../domain/character.js';
5:import type { NpcWorldSessionState } from '../world/npc.js';
6:
7:export type Pronouns = 'she' | 'he' | 'they';
8:export type Disclosure = 'known' | 'unknown';
9:// The current name stays `character.name`; birthplace, origin and current location are separate fields.
10:export interface CharacterIdentity {
11:  birthName: string | null; label: string | null; pronouns: Pronouns;
12:  birthplaceId: string; origin: { regionId: string; upbringing: string }; currentLocationId: string;
13:  biography: string | null;
14:}
15:// intimacyKnowledge exists only when age >= 18.
16:export interface CharacterTraitAxes { attractiveness: number; learningAptitude: number; warmth: number; intimacyKnowledge?: number }
17:export interface CharacterAppearance {
18:  presentation: 'feminine' | 'masculine' | 'androgynous'; skinTone: string; eyeColor: string;
19:  hair: { color: string; length: string; texture: string; style: string };
20:  face: { shape: string; features: string[] }; build: string; heightCm: number; weightKg: number;
21:  measurements?: { chestCm: number; waistCm: number; hipsCm: number; disclosure: Disclosure };
22:  outfit: string; // outfit id or 'role_default'
23:}
24:export interface PrivateAdultMetadata { intimateHistory: { value: 'none' | 'some'; disclosure: Disclosure } }
25:// `private` exists only when age >= 18.
26:export interface CharacterProfile { id: string; identity: CharacterIdentity; traits: CharacterTraitAxes; appearance: CharacterAppearance; private?: PrivateAdultMetadata }
27:export interface HomeRobberyCard { id: string; week: number; excessMilli: number }
28:export interface PlayerPurse {
29:  moneyMilli: number;
30:  levyPercent: number;
31:  donatedThisWeekMilli: number;
32:  robbery: HomeRobberyCard | null;
33:}
34:export interface PlayerCharacter { character: NamedCharacter; profile: CharacterProfile; purse: PlayerPurse; needs: PlayerNeeds; actions: PlayerActionLog; road: LordRoad }
35:export interface CharacterLifeSessionState extends NpcWorldSessionState { player: PlayerCharacter; profiles: CharacterProfile[] }
36:

## origin/main:packages/ui/src/lazy-panel.ts

Blob 35a3b77aefe0dc0c947965148b4ad8035802f9a0; SHA256 61ca76578739850956872b0223c5fc8fb12914f2fc82f612a3baec226d867fa1

1:import type { Component } from 'svelte';
2:import { errorLog } from './error-log.js';
3:
4:export type PanelLoader = {
5:  readonly name: string;
6:  load(): Promise<Component<any>>;
7:  current(): Component<any> | undefined;
8:};
9:
10:export function lazyPanel(name: string, load: () => Promise<{ default: Component<any> }>): PanelLoader {
11:  let component: Component<any> | undefined;
12:  let pending: Promise<Component<any>> | undefined;
13:  return {
14:    name,
15:    current: () => component,
16:    load() {
17:      if (component) return Promise.resolve(component);
18:      if (!pending) {
19:        pending = load().then(module => {
20:          component = module.default;
21:          return component;
22:        }).catch(error => {
23:          pending = undefined;
24:          errorLog.record('RUNTIME', 'PANEL_LOAD_FAILED');
25:          throw error;
26:        });
27:      }
28:      return pending;
29:    },
30:  };
31:}
32:
33:export const MansionPanel = lazyPanel('MansionPanel', () => import('./MansionPanel.svelte'));
34:export const MarketPanel = lazyPanel('MarketPanel', () => import('./MarketPanel.svelte'));
35:export const WorkshopPanel = lazyPanel('WorkshopPanel', () => import('./WorkshopPanel.svelte'));
36:export const NpcSheet = lazyPanel('NpcSheet', () => import('./NpcSheet.svelte'));
37:export const EquipmentView = lazyPanel('EquipmentView', () => import('./EquipmentView.svelte'));
38:export const RolePicker = lazyPanel('RolePicker', () => import('./RolePicker.svelte'));
39:export const AcquisitionPanel = lazyPanel('AcquisitionPanel', () => import('./AcquisitionPanel.svelte'));
40:export const SoloWeekReport = lazyPanel('SoloWeekReport', () => import('./SoloWeekReport.svelte'));
41:

## origin/main:packages/ui/src/CharacterProfile.svelte

Blob 54a162b7bf942037a147d80b99931934aeeebb0c; SHA256 2dbf8626ab6912373f9821c4c28b2bf8c2f578256dd1caacfbd3df64a101e4d6

1:<script lang="ts">
2:  import LazyPanel from './LazyPanel.svelte';
3:  import { NpcSheet } from './lazy-panel.js';
4:  import { lordTraitView } from './lord-trait-view.js';
5:  import type { Snippet } from 'svelte';
6:  import type { CharacterArea } from './character-life-navigation.js';
7:  import {
8:    describeLong, describeShort, npcAgeTitle, profileRows, REQUIRED_EMOTIONS, REQUIRED_NEEDS, REQUIRED_RELATIONSHIP, REQUIRED_SKILLS, WORLD_TRAITS,
9:    type CharacterView, type CharacterLifeSessionState, type Relationship8D, type WorldNpc,
10:  } from '@haven/core';
11:
12:  export let session: CharacterLifeSessionState | undefined = undefined;
13:  export let oncommand: ((type: string, fields?: Record<string, unknown>) => boolean) | undefined = undefined;
14:  export let view: CharacterView;
15:  export let npc: WorldNpc | undefined = undefined;
16:  export let traitIds: string[] = [];
17:  export let relationship: Relationship8D | null = null;
18:  export let area: CharacterArea = 'description';
19:  export let onarea: (area: CharacterArea) => void = () => {};
20:  export let work: Snippet | undefined = undefined;
21:  export let inventory: Snippet | undefined = undefined;
22:  export let notice: Snippet | undefined = undefined;
23:  const title = (key: string) => key[0].toUpperCase() + key.slice(1);
24:  const tabs: { id: CharacterArea; label: string }[] = [
25:    { id: 'description', label: 'Description' }, { id: 'inventory', label: 'Inventory' },
26:    { id: 'work', label: 'Work' }, { id: 'relations', label: 'Relations' },
27:  ];
28:  const buttons: HTMLButtonElement[] = [];
29:  $: c = view.character;
30:  $: id = `profile-${c.id}`;
31:  $: history = view.profile.private?.intimateHistory;
32:  $: traits = traitIds.map(id => WORLD_TRAITS.find(trait => trait.id === id));
33:  $: lord = session && view.role === 'player' ? lordTraitView(session.player.road) : null;
34:
35:  function selectArea(next: CharacterArea) { area = next; onarea(next); }
36:
37:  function onTabKey(event: KeyboardEvent) {
38:    const tab = tabs.findIndex(t => t.id === area);
39:    const next = ({ ArrowRight: tab + 1, ArrowLeft: tab - 1, Home: 0, End: tabs.length - 1 } as Record<string, number>)[event.key];
40:    if (next === undefined) return;
41:    event.preventDefault();
42:    const index = (next + tabs.length) % tabs.length;
43:    selectArea(tabs[index].id);
44:    buttons[index].focus();
45:  }
46:</script>
47:
48:<div class="profile">
49:  {#if area !== 'inventory'}<div class="full-body" role="group" aria-label="Full-body character display">
50:    <p>Character artwork unavailable.</p>
51:  </div>{/if}
52:  <div role="tablist" aria-label={`${c.name} profile`}>
53:    {#each tabs as tab, i}
54:      <button bind:this={buttons[i]} id={`${id}-tab-${tab.id}`} role="tab" aria-selected={area === tab.id} aria-controls={`${id}-panel`} tabindex={area === tab.id ? 0 : -1}
55:        onclick={() => selectArea(tab.id)} onkeydown={onTabKey}>{tab.label}</button>
56:    {/each}
57:  </div>
58:  <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${area}`}>
59:    {#if area === 'description'}
60:      {#snippet description()}
61:        <p data-testid={`${id}-short`}><strong>{describeShort(view)}</strong></p>
62:        <p data-testid={`${id}-long`}>{describeLong(view)}</p>
63:        <h4>Identity and appearance</h4>
64:        {#if npc}<p>Age {c.age} · {npcAgeTitle(c.age)} · Background: {c.occupation} · {c.socialClass} · {c.legalStatus.replace('_', ' ')}</p>{/if}
65:        <dl data-character-identity>
66:          {#each profileRows(view) as row}<div><dt>{row.label}</dt><dd>{row.value}</dd></div>{/each}
67:          {#each traits as trait, i}<div><dt>{trait?.name ?? traitIds[i]}</dt><dd>{trait?.summary ?? ''}</dd></div>{/each}
68:        </dl>
69:        {#if lord}<section aria-label="Lord road">
70:          <p>Lord trait: {lord.name}</p>
71:          {#if lord.tier !== null}<p>Tier {lord.tier}</p>{/if}
72:          {#if lord.benefit}<p>{lord.benefit}</p>{/if}
73:          {#if lord.downside}<p>{lord.downside}</p>{/if}
74:          <p>{lord.counts}</p>
75:        </section>{/if}
76:        <details><summary>Attributes</summary>
77:          {#if !npc}<p>Health {c.health}</p>{/if}
78:          <p>Needs: {REQUIRED_NEEDS.map(k => `${title(k)} ${c.needs[k]}`).join(' · ')}</p>
79:          <p>Emotions: {REQUIRED_EMOTIONS.filter(k => !npc || k !== 'stress').map(k => `${title(k)} ${c.emotions[k]}`).join(' · ')}</p>
80:        </details>
81:        {#if !npc}
82:          <details><summary>Skills</summary><p>Skills: {REQUIRED_SKILLS.map(k => `${title(k)} ${c.skills[k]}`).join(' · ')}</p></details>
83:          <details><summary>History</summary><p>No memories yet.</p></details>
84:        {/if}
85:        {#if c.age >= 18}
86:          <details>
87:            <summary>Private (adult)</summary>
88:            <p>Intimacy Knowledge: {view.profile.traits.intimacyKnowledge ?? 'Not recorded'}</p>
89:            <p>Intimate history: {!history ? 'Not recorded' : history.disclosure === 'unknown' ? 'Unknown' : title(history.value)}</p>
90:          </details>
91:        {/if}
92:      {/snippet}
93:      {#if npc}<LazyPanel panel={NpcSheet} {npc} {session} {oncommand} age={c.age} {description} {notice} />{:else}{@render description()}{/if}
94:    {:else if area === 'inventory'}
95:      {#if inventory}{@render inventory()}{/if}
96:    {:else if area === 'work'}
97:      {#if view.role === 'player'}
98:        <p>Leader of Haven.</p>
99:        <p>Player work is not available yet.</p>
100:      {:else if work}{@render work()}{/if}
101:    {:else if view.role === 'npc' && relationship}
102:      <p>Toward you:</p>
103:      <dl>{#each REQUIRED_RELATIONSHIP as k}<div><dt>{title(k)}</dt><dd>{relationship[k]}</dd></div>{/each}</dl>
104:    {:else}
105:      <p>Your own relationships are not tracked yet. Open a person to see how they regard you.</p>
106:    {/if}
107:  </div>
108:</div>
109:
110:<style>
111:  /* Long unbroken names and labels wrap inside the card instead of widening it. */
112:  .profile { margin: 8px 0; min-width: 0; overflow-wrap: anywhere; } [role='tablist'] { display: flex; flex-wrap: wrap; gap: 4px; }
113:  .full-body { box-sizing: border-box; display: grid; place-items: center; width: min(100%, 15rem); min-height: 22.5rem; margin: 0 auto 12px; padding: 16px; border: 1px dashed var(--border-color); border-radius: 6px; background: var(--bg-tertiary); text-align: center; }
114:  button { font: inherit; border-radius: 6px; padding: 6px 8px; border: 1px solid var(--border-color); background: var(--bg-tertiary); color: var(--text-main); cursor: pointer; }
115:  [role='tab'][aria-selected='true'] { background: var(--accent-green); color: #000; }
116:  dl { display: grid; gap: 4px; margin: 8px 0; } dl div { display: flex; gap: 8px; } dt { color: var(--text-muted); min-width: 9rem; } dd { margin: 0; min-width: 0; }
117:  p { margin: 8px 0; } :focus-visible { outline: 3px solid var(--accent-blue); outline-offset: 3px; }
118:  :global([data-testid='life-shell']) [role='tab'][aria-selected='true'] { font-weight: bold; }
119:  :global([data-testid='life-shell']) dl div { flex-wrap: wrap; min-width: 0; }
120:  :global([data-testid='life-shell']) dt { min-width: min(9rem, 100%); }
121:</style>
122:

## origin/main:tests/e2e/first-download.spec.ts

Blob b948730cf0ec03bce9f3ff42dc75f89fa3f2324f; SHA256 02e299540055d98486c85c5e19ce35e02717d915743f676e2e5049490ceae8b3

1:import { readdir, readFile } from 'node:fs/promises';
2:import { gzipSync } from 'node:zlib';
3:import { expect, test, type Page } from '@playwright/test';
4:import { executeCharacterLifeCommand } from '../../packages/simulation/src/character-life-command.ts';
5:import { exportLife, go, importLife, keyActivate, makeLifeWithNpcs } from './character-life-navigation.helpers.ts';
6:
7:// R-033: the 250 KB budget counts the first download (owner: "Lần tải đầu").
8:const BUDGET = 250_000;
9:const failed = 'Could not load this panel.';
10:// The eight panels load when opened; HEADROOM-01 keeps the next-week control eager.
11:const PANELS = ['MansionPanel', 'MarketPanel', 'WorkshopPanel', 'NpcSheet', 'EquipmentView', 'RolePicker', 'AcquisitionPanel', 'SoloWeekReport'];
12:// CharacterCreation and CityFallen retain their eager recovery controls (R-033 Correction 3).
13:const EAGER = ['CharacterCreation', 'CityFallen'];
14:const chunk = (component: string) => new RegExp(`^assets/${component}-[^/]+[.]js$`);
15:
16:async function firstDownload() {
17:  const html = await readFile('packages/ui/dist/index.html', 'utf8');
18:  const tags = html.match(/<(script|link)\b[^>]*>/g) ?? [];
19:  const files = tags.flatMap(tag => {
20:    const url = /\s(?:src|href)="\/(assets\/[^"]+\.(?:js|css))"/.exec(tag)?.[1];
21:    if (!url) return [];
22:    if (tag.startsWith('<script')) return /\stype="module"/.test(tag) ? [url] : [];
23:    return /\srel="(?:modulepreload|stylesheet)"/.test(tag) ? [url] : [];
24:  });
25:  let gzip = 0;
26:  for (const file of files) gzip += gzipSync(await readFile(`packages/ui/dist/${file}`)).length;
27:  return { files: files.sort(), gzip };
28:}
29:
30:function watchAssets(page: Page) {
31:  const requested = new Set<string>();
32:  page.on('request', request => {
33:    const path = new URL(request.url()).pathname.slice(1);
34:    if (/^assets\/[^/]+\.(?:js|css)$/.test(path)) requested.add(path);
35:  });
36:  return requested;
37:}
38:
39:const loaded = (requested: Set<string>, component: string) => [...requested].some(path => chunk(component).test(path));
40:
41:async function startGame(page: Page) {
42:  const requested = watchAssets(page);
43:  await page.goto('/');
44:  await importLife(page, makeLifeWithNpcs());
45:  await page.waitForLoadState('networkidle');
46:  return requested;
47:}
48:
49:test('the first download is under 250,000 B gzip', async () => {
50:  const { files, gzip } = await firstDownload();
51:  test.info().annotations.push({ type: 'first-download', description: `${gzip} B gzip: ${files.join(', ')}` });
52:  expect(files.length).toBeGreaterThan(0);
53:  const assets = (await readdir('packages/ui/dist/assets')).map(name => `assets/${name}`);
54:  for (const component of PANELS) {
55:    expect.soft(assets.some(path => chunk(component).test(path)), `${component} has its own file`).toBe(true);
56:    expect(files.some(path => chunk(component).test(path)), `${component} is not in the first download`).toBe(false);
57:  }
58:  for (const component of EAGER) expect(assets.some(path => chunk(component).test(path)), `${component} has no file of its own`).toBe(false);
59:  expect.soft(gzip).toBeLessThan(BUDGET);
60:});
61:
62:test('the game screen requests no file beyond the first download until a panel opens', async ({ page }) => {
63:  const requested = await startGame(page);
64:  expect([...requested].sort()).toEqual((await firstDownload()).files);
65:  for (const component of PANELS) expect(loaded(requested, component), `${component} requested at start-up`).toBe(false);
66:});
67:
68:test('opening a panel loads its own file', async ({ page }) => {
69:  const requested = await startGame(page);
70:  await go(page, 'city');
71:  expect(loaded(requested, 'MansionPanel')).toBe(false);
72:  await keyActivate(page, page.getByTestId('trial-tile-estate-1'));
73:  await expect(page.getByRole('region', { name: 'Mansion rooms' })).toBeVisible();
74:  expect(loaded(requested, 'MansionPanel')).toBe(true);
75:  await go(page, 'session');
76:  await page.getByRole('button', { name: 'Options', exact: true }).click();
77:  await expect(page.getByRole('region', { name: 'Error log', exact: true })).toBeVisible();
78:  await expect(page.getByText(failed)).toHaveCount(0);
79:  expect(loaded(requested, 'SoloWeekReport')).toBe(false);
80:  await go(page, 'reports');
81:  await expect(page.getByRole('region', { name: 'Weekly city report', exact: true }).getByText('No resolved week yet', { exact: true })).toBeVisible();
82:  expect(loaded(requested, 'SoloWeekReport')).toBe(true);
83:});
84:
85:test('a panel that fails to load shows a message, logs once and the game keeps working', async ({ page }) => {
86:  await page.route('**/assets/MansionPanel-*.js', route => route.abort());
87:  await startGame(page);
88:  await go(page, 'city');
89:  await keyActivate(page, page.getByTestId('trial-tile-estate-1'));
90:  await expect(page.getByText(failed)).toBeVisible();
91:  await go(page, 'session');
92:  await page.getByRole('button', { name: 'Options', exact: true }).click();
93:  const log = page.getByRole('region', { name: 'Error log', exact: true });
94:  const entry = log.getByRole('listitem').filter({ hasText: 'PANEL_LOAD_FAILED' });
95:  await expect(entry).toHaveCount(1);
96:  await expect(entry).toContainText(/Occurrences: 1 ·/);
97:  await go(page, 'reports');
98:  await page.getByTestId('life-end-week').click();
99:  await expect(page.getByRole('heading', { name: 'Week 1 · Year 1 report', exact: true })).toBeVisible();
100:  await page.getByRole('button', { name: 'Plan next week', exact: true }).click();
101:  await expect(page.getByTestId('life-end-week')).toHaveText('End Week');
102:});
103:
104:test('a report file that fails to load logs once and leaves next week saving and End Week usable', async ({ page }) => {
105:  let reportRequests = 0;
106:  await page.route('**/assets/SoloWeekReport-*.js', async route => {
107:    reportRequests++;
108:    await route.abort();
109:  });
110:  await startGame(page);
111:  await go(page, 'session');
112:  await page.getByRole('button', { name: 'Options', exact: true }).click();
113:  const options = page.getByRole('dialog', { name: 'Options', exact: true });
114:  await options.getByLabel('Autosave', { exact: true }).uncheck();
115:  await expect(options.getByLabel('Autosave', { exact: true })).not.toBeChecked();
116:  await options.getByRole('button', { name: 'Close', exact: true }).click();
117:  const initial = await exportLife(page);
118:  const ended = executeCharacterLifeCommand(initial, {
119:    type: 'END_WEEK', expectedRevision: initial.city.revision, expectedWeek: initial.city.world.week,
120:  });
121:  expect(ended.success).toBe(true);
122:  if (!ended.success) throw Error(ended.error.message);
123:  await go(page, 'city');
124:  await keyActivate(page, page.getByTestId('life-end-week'));
125:  const reports = page.locator('[data-life-view="reports"]');
126:  await expect(reports).toBeVisible();
127:  await expect(reports.getByRole('alert')).toHaveText(failed);
128:  const firstLoadRequests = reportRequests;
129:  expect(firstLoadRequests).toBeGreaterThan(0);
130:  await expect(page.locator('#life-reports-heading')).toBeFocused();
131:  const nextWeek = reports.getByRole('button', { name: 'Plan next week', exact: true });
132:  await expect(nextWeek).toHaveAttribute('aria-disabled', 'false');
133:  const planned = executeCharacterLifeCommand(ended.next, {
134:    type: 'NEXT_WEEK', expectedRevision: ended.next.city.revision,
135:  });
136:  expect(planned.success).toBe(true);
137:  if (!planned.success) throw Error(planned.error.message);
138:  await keyActivate(page, nextWeek);
139:  await page.keyboard.press('Enter');
140:  await expect(nextWeek).toBeFocused();
141:  await expect(nextWeek).toHaveAttribute('aria-disabled', 'true');
142:  await expect(page.getByTestId('life-end-week')).toHaveText('End Week');
143:  expect(await exportLife(page)).toStrictEqual(planned.next);
144:  const checkpoints = page.getByRole('region', { name: 'Planning checkpoints', exact: true });
145:  const save = checkpoints.getByRole('button', { name: 'Save locally', exact: true });
146:  await expect(save).toBeEnabled();
147:  await save.click();
148:  await expect(checkpoints.getByRole('status')).toHaveText('Saved in this browser.');
149:  expect(await exportLife(page)).toStrictEqual(planned.next);
150:  const { version } = JSON.parse(await readFile('packages/ui/package.json', 'utf8'));
151:  async function expectOnePanelError() {
152:    const log = page.getByRole('region', { name: 'Error log', exact: true });
153:    await expect(log).toBeVisible();
154:    const entry = log.getByRole('listitem');
155:    await expect(entry).toHaveCount(1);
156:    const paragraphs = entry.locator(':scope > p');
157:    await expect(paragraphs).toHaveCount(5);
158:    await expect(paragraphs.nth(0)).toHaveText('exception · PANEL_LOAD_FAILED');
159:    await expect(paragraphs.nth(1)).toHaveText('A game panel could not be loaded. Reload the game or download this log for review.');
160:    await expect(paragraphs.nth(2)).toHaveText('weekly · RUNTIME · Week 2');
161:    await expect(paragraphs.nth(4)).toHaveText(`Occurrences: 1 · App version: ${version} · Build unavailable`);
162:    const times = paragraphs.nth(3).locator('time');
163:    await expect(times).toHaveCount(2);
164:    const timestamps = await times.allTextContents();
165:    expect(timestamps[0]).toBe(timestamps[1]);
166:    for (const [index, timestamp] of timestamps.entries()) {
167:      expect(Number.isFinite(Date.parse(timestamp))).toBe(true);
168:      expect(new Date(timestamp).toISOString()).toBe(timestamp);
169:      await expect(times.nth(index)).toHaveAttribute('datetime', timestamp);
170:    }
171:    await expect(paragraphs.nth(3)).toHaveText(`First UTC: ${timestamps[0]}Last UTC: ${timestamps[1]}`);
172:    return paragraphs.allTextContents();
173:  }
174:  await page.getByRole('button', { name: 'Options', exact: true }).click();
175:  const firstEntry = await expectOnePanelError();
176:  await options.getByRole('button', { name: 'Close', exact: true }).click();
177:  const secondEnd = executeCharacterLifeCommand(planned.next, {
178:    type: 'END_WEEK', expectedRevision: planned.next.city.revision, expectedWeek: planned.next.city.world.week,
179:  });
180:  expect(secondEnd.success).toBe(true);
181:  if (!secondEnd.success) throw Error(secondEnd.error.message);
182:  await go(page, 'city');
183:  await keyActivate(page, page.getByTestId('life-end-week'));
184:  await expect(page.getByTestId('life-shell')).toHaveAttribute('data-revision', String(secondEnd.next.city.revision));
185:  await expect(page.locator('aside [data-life-nav-zone="top"] > p').first()).toHaveText('Week 3 · Year 1 · Report');
186:  await expect(nextWeek).toHaveAttribute('aria-disabled', 'false');
187:  await expect(reports.getByRole('alert')).toHaveText(failed);
188:  expect(reportRequests).toBe(firstLoadRequests);
189:  await go(page, 'session');
190:  await page.getByRole('button', { name: 'Options', exact: true }).click();
191:  expect(await expectOnePanelError()).toStrictEqual(firstEntry);
192:  await options.getByRole('button', { name: 'Close', exact: true }).click();
193:});
194:
195:for (const [name, move, reject] of [
196:  ['a held report load focuses its heading after loading at 1280px', 'steady', false],
197:  ['a held report load keeps the next-week control focused at 1280px', 'control', false],
198:  ['a held report load keeps body focus after success at 1280px', 'body', false],
199:  ['a held report load keeps body focus after failure at 1280px', 'body', true],
200:] as const) {
201:  test(name, async ({ page }) => {
202:    await page.setViewportSize({ width: 1280, height: 900 });
203:    await startGame(page);
204:    let reportRequests = 0;
205:    let release!: () => void;
206:    const held = new Promise<void>(resolve => { release = resolve; });
207:    await page.route('**/assets/SoloWeekReport-*.js', async route => {
208:      reportRequests++;
209:      await held;
210:      if (reject) await route.abort();
211:      else await route.continue();
212:    });
213:    try {
214:      const opener = page.locator('#life-nav-report');
215:      await keyActivate(page, opener);
216:      await expect.poll(() => reportRequests).toBe(1);
217:      const reports = page.locator('[data-life-view="reports"]');
218:      const loading = reports.getByRole('status');
219:      const region = reports.getByRole('region', { name: 'Weekly city report', exact: true });
220:      const nextWeek = reports.getByRole('button', { name: 'Plan next week', exact: true });
221:      const heading = page.locator('#life-reports-heading');
222:      await expect(reports).toBeVisible();
223:      await expect(loading).toHaveText('Loading…');
224:      await expect(region).toHaveCount(0);
225:      await expect(nextWeek).toBeVisible();
226:      await expect(nextWeek).toHaveAttribute('aria-disabled', 'true');
227:      await expect(opener).toBeFocused();
228:      await expect(heading).not.toBeFocused();
229:      if (move === 'control') {
230:        await page.keyboard.press('Tab');
231:        await expect(nextWeek).toBeFocused();
232:      } else if (move === 'body') {
233:        await loading.click();
234:        expect(await page.evaluate(() => document.activeElement === document.body)).toBe(true);
235:      }
236:      release();
237:      if (reject) await expect(reports.getByRole('alert')).toHaveText(failed);
238:      else {
239:        await expect(region.getByText('No resolved week yet', { exact: true })).toBeVisible();
240:        await expect(region).toBeVisible();
241:      }
242:      expect(reportRequests).toBe(1);
243:      if (move === 'steady') await expect(heading).toBeFocused();
244:      else {
245:        if (move === 'control') await expect(nextWeek).toBeFocused();
246:        else expect(await page.evaluate(() => document.activeElement === document.body)).toBe(true);
247:        await expect(heading).not.toBeFocused();
248:      }
249:      if (reject) {
250:        await expect(nextWeek).toBeVisible();
251:        await expect(nextWeek).toHaveAttribute('aria-disabled', 'true');
252:      }
253:    } finally {
254:      release();
255:    }
256:  });
257:}
258:
259:test('a held report load keeps focus inside the Information dialog at 1280px', async ({ page }) => {
260:  await page.setViewportSize({ width: 1280, height: 900 });
261:  await startGame(page);
262:  let reportRequests = 0;
263:  let release!: () => void;
264:  const held = new Promise<void>(resolve => { release = resolve; });
265:  await page.route('**/assets/SoloWeekReport-*.js', async route => {
266:    reportRequests++;
267:    await held;
268:    await route.continue();
269:  });
270:  try {
271:    await keyActivate(page, page.locator('#life-nav-report'));
272:    await expect.poll(() => reportRequests).toBe(1);
273:    const nav = page.getByRole('navigation', { name: 'Main', exact: true });
274:    await keyActivate(page, nav.getByRole('button', { name: 'Information', exact: true }));
275:    const dialog = page.getByRole('dialog', { name: 'Information', exact: true });
276:    await expect(dialog).toBeVisible();
277:    await expect.poll(() => dialog.evaluate(node => node.contains(document.activeElement))).toBe(true);
278:    release();
279:    const reports = page.locator('[data-life-view="reports"]');
280:    await expect(reports.getByRole('region', { name: 'Weekly city report', exact: true })).toBeVisible();
281:    expect(reportRequests).toBe(1);
282:    await expect(dialog).toBeVisible();
283:    await expect.poll(() => dialog.evaluate(node => node.contains(document.activeElement))).toBe(true);
284:    await expect(page.locator('#life-reports-heading')).not.toBeFocused();
285:    await expect(page.getByText(failed, { exact: true })).toHaveCount(0);
286:  } finally {
287:    release();
288:  }
289:});
290:
291:test('a held report load followed by End Week uses the resolved report and focus at 1280px', async ({ page }) => {
292:  await page.setViewportSize({ width: 1280, height: 900 });
293:  await startGame(page);
294:  const initial = await exportLife(page);
295:  const ended = executeCharacterLifeCommand(initial, {
296:    type: 'END_WEEK', expectedRevision: initial.city.revision, expectedWeek: initial.city.world.week,
297:  });
298:  expect(ended.success).toBe(true);
299:  if (!ended.success) throw Error(ended.error.message);
300:  let reportRequests = 0;
301:  let release!: () => void;
302:  const held = new Promise<void>(resolve => { release = resolve; });
303:  await page.route('**/assets/SoloWeekReport-*.js', async route => {
304:    reportRequests++;
305:    await held;
306:    await route.continue();
307:  });
308:  try {
309:    await keyActivate(page, page.locator('#life-nav-report'));
310:    await expect.poll(() => reportRequests).toBe(1);
311:    await go(page, 'city');
312:    await keyActivate(page, page.getByTestId('life-end-week'));
313:    await expect(page.getByTestId('life-shell')).toHaveAttribute('data-revision', String(ended.next.city.revision));
314:    release();
315:    const reports = page.locator('[data-life-view="reports"]');
316:    await expect(reports.getByRole('heading', { name: /^Week .* report$/ })).toBeVisible();
317:    await expect(page.getByTestId('life-shell')).toHaveAttribute('data-revision', String(ended.next.city.revision));
318:    expect(reportRequests).toBe(1);
319:    await expect(reports.getByRole('button', { name: 'Plan next week', exact: true })).toHaveAttribute('aria-disabled', 'false');
320:    await expect(page.locator('#life-reports-heading')).toBeFocused();
321:    await expect(page.getByText(failed, { exact: true })).toHaveCount(0);
322:  } finally {
323:    release();
324:  }
325:});
326:

## origin/main:packages/ui/src/__tests__/npc-actions-view.test.ts

Blob d057f2324658263026ce9aad27da1c5222185c27; SHA256 486ad8ac145e45fb330c58609fb01022415ad474bc9c7f04bedf895472fd9c87

1:import { expect, it } from 'vitest';
2:import * as core from '@haven/core';
3:import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
4:import { executeCharacterLifeCommand } from '../../../simulation/src/character-life-command.js';
5:import * as commandRules from '../../../simulation/src/npc-interaction-command.js';
6:import { populate, stock, town } from '../../../simulation/src/__tests__/acquisition-fixture.js';
7:import { buildNpcSheetView } from '../npc-sheet-view.js';
8:import * as letters from '../report-letters.js';
9:
10:type S = core.CharacterLifeSessionState;
11:type N = core.WorldNpc;
12:type Button = { action: core.InteractionAction; enabled: boolean; reason: string | null; band?: string; factors?: string[] };
13:type View = { left: number; budget: number; buttons: Button[]; refusal: { canForce: boolean; forceBand: string } | null };
14:type Choice = { enabled: boolean; reason: string | null };
15:type Requests = { parts: { id: core.SexPart; label: string }[]; accept: Choice; decline: Choice };
16:type Group = { npcId: string; name: string; lines: string[] };
17:const actionModules = import.meta.glob<{ npcActionsView(s: S, id: string): View }>('../npc-actions-view.ts', { eager: true });
18:const requestModules = import.meta.glob<{ requestActionsView(s: S, id: string): Requests }>('../npc-request-view.ts', { eager: true });
19:const parts = [{ id: 'hand', label: 'Hand' }, { id: 'mouth', label: 'Mouth' }, { id: 'breast', label: 'Breast' }, { id: 'vagina', label: 'Vagina' }, { id: 'ass', label: 'Ass' }] as const;
20:const npc = (s: S, i = 0) => s.npcs[i];
21:function bytes(s: S) { const r = serializeCharacterLifeSave(s); expect(r.success, 'Fixture exports through real codec').toBe(true); if (!r.success) throw Error(r.error.message); return r.text; }
22:function imported(s: S): S { const r = deserializeCharacterLifeSave(bytes(s)); expect(r.success, 'Fixture imports through real codec').toBe(true); if (!r.success) throw Error(r.error.message); expect(r.state).toStrictEqual(s); return r.state; }
23:function call(s: S, type: string, fields: Record<string, unknown> = {}) { return executeCharacterLifeCommand(s, { type, expectedRevision: s.city.revision, ...fields }); }
24:function ok(s: S, type: string, fields: Record<string, unknown> = {}) { const r = call(s, type, fields); expect(r.success, `${type} setup succeeds${r.success ? '' : ': ' + r.error.code}`).toBe(true); if (!r.success) throw Error(r.error.message); return r; }
25:function normalize(n: N, name: string) {
26:  n.character.name = name; Object.assign(n.household, { home: 'estate-2', room: null, role: null, training: null, obedience: 40, notice: null });
27:  n.household.contract = n.household.status === 'servant' ? { weeksLeft: 100, wageMilli: 1000, unpaidWeeks: 0, stressHits: 0 } : null;
28:  n.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
29:  for (const k of core.REQUIRED_RELATIONSHIP) n.character.relationshipToPlayer[k] = 0;
30:  Object.assign(n.character.relationshipToPlayer, { affection: 60, attraction: 20, trust: 40 });
31:  Object.assign(n.character.emotions, { shame: 0, jealousy: 0 });
32:  Object.assign(n.life, { mind: 50, stress: 20, working: true, lust: 20, arousal: 0 });
33:  n.life.history = { counters: {}, recent: [] }; n.interaction = core.createNpcInteraction(); n.postTileId = null;
34:}
35:function fixture(count = 1): S {
36:  let s = town(42); populate(s, Array<string>(count).fill('estate-2'));
37:  Object.assign(stock(s), { gold: 1000000, food: 1000000, wheat: 1000000, wood: 1000000, iron: 1000000 });
38:  s.city.society!.stocksMilli = { stone: 1000000, wool: 1000000, cloth: 1000000, herbs: 1000000 };
39:  s.player.actions = { week: s.city.world.week, entries: [], pending: null };
40:  s.npcs.forEach((n, i) => normalize(n, i === 0 ? 'Rhea' : 'Sela'));
41:  s = ok(s, 'BUILD', { tileId: 'service-1', typeId: 'tavern' }).next;
42:  s = ok(s, 'SET_WORKERS', { tileId: 'service-1', workers: core.buildingWorkerCap('tavern', 1) }).next;
43:  npc(s).postTileId = 'field-1'; s.city.society!.items.storage = [{ item: { id: 1, defId: 'common-ring' }, expiresWeek: s.city.world.week + 2 }];
44:  s.city.society!.items.nextItemId = 2; return imported(s);
45:}
46:function slave(s = fixture()): S { const g = core.generateNpc(42, 1, 'slave-market', 0); s.npcs[0] = g.npc; s.profiles[0] = g.profile; normalize(npc(s), 'Rhea'); npc(s).postTileId = 'field-1'; return imported(s); }
47:function zero(): S { const s = slave(); for (const k of core.REQUIRED_RELATIONSHIP) npc(s).character.relationshipToPlayer[k] = 0; npc(s).household.obedience = 0; npc(s).life.stress = 0; npc(s).life.lust = 0; return imported(s); }
48:function pending(s = fixture(), action: 'date' | 'intimacy' = 'date', part: core.SexPart | null = null): S {
49:  s.player.actions.entries = [{ seq: 0, action, npcId: npc(s).character.id, outcome: 'refused' }];
50:  s.player.actions.pending = { seq: 0, npcId: npc(s).character.id, action, part }; return imported(s);
51:}
52:function full(s: S) { s.player.actions.entries = Array.from({ length: 5 }, (_, seq) => ({ seq, action: 'talk' as const, npcId: npc(s).character.id, outcome: 'done' as const })); return imported(s); }
53:function project(s: S, id = npc(s).character.id): View { const m = actionModules['../npc-actions-view.ts']; expect(m, 'NPC actions view is required').toBeDefined(); return m.npcActionsView(s, id); }
54:function request(s: S, id = npc(s).character.id): Requests { const m = requestModules['../npc-request-view.ts']; expect(m, 'NPC request view is required').toBeDefined(); return m.requestActionsView(s, id); }
55:function button(v: View, action: core.InteractionAction) { const b = v.buttons.find(x => x.action === action); expect(b).toBeDefined(); return b!; }
56:function expected(s: S): View { return { left: core.actionPointsLeft(s), budget: 5, buttons: core.INTERACTION_ACTIONS.map(action => ({ action, enabled: true, reason: null, ...((action === 'date' || action === 'intimacy') ? { band: core.consentChance(s, npc(s), action).band, factors: core.consentChance(s, npc(s), action).factors } : {}) })), refusal: null }; }
57:function denied(s: S, action: core.InteractionAction, reason: string): Button { return { ...button(expected(s), action), enabled: false, reason }; }
58:function groups(r: Readonly<core.TileTrialReport>, names: readonly { character: { id: string; name: string } }[]): Group[] { const fn: unknown = Reflect.get(letters, 'interactionReportGroups'); expect(typeof fn, 'interactionReportGroups export is required').toBe('function'); return (fn as (r: Readonly<core.TileTrialReport>, n: typeof names) => Group[])(r, names); }
59:function report(interactions?: core.InteractionReport): core.TileTrialReport { return { week: 1, before: { gold: 10000, food: 2000, wheat: 0, wood: 0, iron: 0 }, after: { gold: 10000, food: 1000, wheat: 0, wood: 0, iron: 0 }, taxMilli: 1000, farmBatchGoldMilli: 0, farmExtraUpkeepMilli: 0, upkeepPaidMilli: 1000, unpaidUpkeepMilli: 0, foodDemandMilli: 1000, foodConsumedMilli: 1000, happinessBefore: 50, happinessAfter: 50, goods: { demandMilli: 1000, servedMilli: 1000, fulfillmentBps: 10000, woodUsed: 0, ironUsed: 0, revenueMilli: 0 }, items: { materials: [], found: null, expired: [], legendary: null, hospitalOperated: false, regen: 0 }, activities: [], ...(interactions ? { interactions } : {}) }; }
60:
61:it('projects all seven actions in the approved order without changing the session', () => { // A001
62:  const s = fixture(), before = bytes(s); const v = project(s);
63:  expect(v).toStrictEqual({ left: 5, budget: 5, buttons: [
64:    { action: 'talk', enabled: true, reason: null }, { action: 'gift', enabled: true, reason: null },
65:    { action: 'date', enabled: true, reason: null, band: 'Likely', factors: ['affection', 'attraction', 'Lust'] },
66:    { action: 'intimacy', enabled: true, reason: null, band: 'Likely', factors: ['affection', 'Intimacy', 'attraction'] },
67:    { action: 'praise', enabled: true, reason: null }, { action: 'discipline', enabled: true, reason: null }, { action: 'orderRest', enabled: true, reason: null },
68:  ], refusal: null }); expect(project(s)).toStrictEqual(v); expect(bytes(s)).toBe(before);
69:});
70:it('reads the five point budget and counts training as one action', () => { // A002
71:  const s = fixture(); s.player.actions.entries = [{ seq: 0, action: 'training', npcId: null, outcome: 'done' }, { seq: 1, action: 'talk', npcId: npc(s).character.id, outcome: 'done' }];
72:  const loaded = imported(s), before = bytes(loaded); expect(project(loaded)).toStrictEqual({ ...expected(loaded), left: 3, budget: 5 }); expect(bytes(loaded)).toBe(before);
73:});
74:it('disables every action when no points remain', () => { // A003
75:  const s = full(fixture()); expect(project(s)).toStrictEqual({ ...expected(s), left: 0, buttons: core.INTERACTION_ACTIONS.map(a => denied(s, a, 'No action points remain this week.')) });
76:});
77:it('uses the report phase reason before pending and point checks', () => { // A004
78:  const s = ok(fixture(), 'END_WEEK', { expectedWeek: 2 }).next; expect(core.isLiveCharacterLifeSessionState(s)).toBe(true); const before = JSON.stringify(s);
79:  expect(project(s)).toStrictEqual({ ...expected(s), buttons: core.INTERACTION_ACTIONS.map(a => denied(s, a, 'Read the report, then choose Plan next week.')) }); expect(JSON.stringify(s)).toBe(before);
80:});
81:it('disables every new action while any refusal is pending', () => { // A005
82:  const s = pending(fixture(2)); expect(project(s, npc(s, 1).character.id)).toStrictEqual({ ...expected(s), left: 4, buttons: core.INTERACTION_ACTIONS.map(a => denied(s, a, 'Answer the pending refusal first.')), refusal: { canForce: true, forceBand: 'Uncertain' } });
83:});
84:it('locks Date and Intimacy before checking the remaining budget', () => { // A006
85:  const s = fixture(); npc(s).interaction.consentLocked = true;
86:  for (const state of [imported(s), full(structuredClone(s))]) { const v = project(state); for (const a of core.INTERACTION_ACTIONS) expect(button(v, a)).toStrictEqual(a === 'date' || a === 'intimacy' ? denied(state, a, 'She refuses you until the week ends') : core.actionPointsLeft(state) === 0 ? denied(state, a, 'No action points remain this week.') : button(expected(state), a)); }
87:});
88:it('reads the real Tavern guard for Date', () => { // A007
89:  for (const setting of ['missing', 'disabled', 'understaffed', 'ready'] as const) {
90:    const s = fixture(), tile = s.city.tiles.find(t => t.id === 'service-1')!;
91:    if (setting === 'missing') tile.building = null; else if (setting === 'disabled') Object.assign(tile.building!, { enabled: false, workers: 0 }); else if (setting === 'understaffed') tile.building!.workers = 1;
92:    const state = imported(s), before = bytes(state); expect(button(project(state), 'date')).toStrictEqual(setting === 'ready' ? button(expected(state), 'date') : denied(state, 'date', 'An operating Tavern is required for a Date.')); expect(bytes(state)).toBe(before);
93:  }
94:});
95:it('reads actual storage identity for Gift', () => { // A008
96:  const s = fixture(); s.city.society!.items.inventory = [s.city.society!.items.storage[0].item]; s.city.society!.items.storage = [];
97:  const state = imported(s), before = bytes(state); expect(button(project(state), 'gift')).toStrictEqual(denied(state, 'gift', 'Select an item in storage.')); expect(bytes(state)).toBe(before);
98:  const ready = fixture(); expect(project(ready)).toStrictEqual(expected(ready));
99:});
100:it('checks already resting before the city post', () => { // A009
101:  const s = fixture(); npc(s).postTileId = null; npc(s).interaction.orderedRest = true;
102:  expect(button(project(imported(s)), 'orderRest')).toStrictEqual(denied(s, 'orderRest', 'This NPC is already resting this week.'));
103:  npc(s).interaction.orderedRest = false; expect(button(project(imported(s)), 'orderRest')).toStrictEqual(denied(s, 'orderRest', 'This NPC has no city post.'));
104:  npc(s).postTileId = 'field-1'; expect(project(imported(s))).toStrictEqual(expected(s));
105:});
106:it('returns the core consent bands at all four edges', () => { // A010
107:  for (const [value, band] of [[39, 'Unlikely'], [40, 'Uncertain'], [69, 'Uncertain'], [70, 'Likely']] as const) {
108:    const s = zero(); npc(s).character.relationshipToPlayer.affection = value; const state = imported(s);
109:    expect(button(project(state), 'date')).toStrictEqual({ action: 'date', enabled: true, reason: null, band, factors: ['affection'] }); expect(Object.hasOwn(button(project(state), 'date'), 'percent')).toBe(false);
110:  }
111:});
112:it('returns three largest core factors in stable order', () => { // A011
113:  const s = zero(); Object.assign(npc(s).character.relationshipToPlayer, { affection: 40, attraction: 40, resentment: 20 }); npc(s).life.stress = 40; npc(s).character.emotions.jealousy = 40;
114:  expect(button(project(imported(s)), 'date')).toStrictEqual({ action: 'date', enabled: true, reason: null, band: 'Unlikely', factors: ['affection', 'attraction', 'Stress'] });
115:  expect(button(project(zero()), 'date')).toStrictEqual({ action: 'date', enabled: true, reason: null, band: 'Unlikely', factors: [] });
116:});
117:it('computes the Intimacy view through the same core helper', () => { // A012
118:  for (const trait of ['privacy', 'novelty']) {
119:    const s = fixture(); npc(s).household.will.preference = { id: trait, strength: 100 }; npc(s).interaction.lastActionWeek.intimacy = s.player.actions.week - 1;
120:    if (trait === 'privacy') { Object.assign(npc(s).household, { home: 'estate-1', room: 'room-3' }); npc(s).postTileId = null; }
121:    const state = imported(s), chance = core.consentChance(state, npc(state), 'intimacy'), before = bytes(state);
122:    expect(button(project(state), 'intimacy')).toStrictEqual({ action: 'intimacy', enabled: true, reason: null, band: chance.band, factors: chance.factors }); expect(bytes(state)).toBe(before);
123:  }
124:});
125:it('shows the pending target force band for Slave and Servant only', () => { // A013
126:  for (const status of ['slave', 'servant', 'lifelong'] as const) {
127:    let s = fixture(2); if (status === 'slave') s = slave(s); else if (status === 'lifelong') { npc(s).household.status = status; npc(s).household.contract = null; }
128:    s = pending(s); npc(s, 1).household.obedience = 0;
129:    expect(project(imported(s), npc(s, 1).character.id).refusal).toStrictEqual({ canForce: status !== 'lifelong', forceBand: 'Uncertain' });
130:  }
131:});
132:it('keeps Accept reachable for locked and orphan pending targets', () => { // A014
133:  const s = pending(); npc(s).interaction.consentLocked = true; const locked = imported(s);
134:  expect(project(locked).refusal).toStrictEqual({ canForce: false, forceBand: 'Uncertain' });
135:  const guard: unknown = Reflect.get(commandRules, 'refusalAnswerAvailability'); expect(typeof guard).toBe('function');
136:  expect((guard as (s: S, c: string) => unknown)(locked, 'force')).toStrictEqual({ code: 'NPC_LOCKED', message: 'She refuses you until the week ends' });
137:  const orphan = pending(); orphan.player.actions.pending!.npcId = 'missing'; orphan.player.actions.entries[0].npcId = 'missing';
138:  const state = imported(orphan); expect(project(state).refusal).toStrictEqual({ canForce: false, forceBand: 'Unavailable' });
139:  for (const input of [locked, state]) { const next = ok(input, 'ANSWER_REFUSAL', { choice: 'accept' }).next; expect(next.player.actions.entries.length).toBe(1); expect(core.actionPointsLeft(next)).toBe(4); expect(next.player.actions.pending).toBe(null); }
140:});
141:it('does not invent a refusal card after the answer', () => { // A015
142:  expect(project(fixture()).refusal).toBe(null);
143:  for (const choice of ['accept', 'force']) { const s = pending(), next = ok(s, 'ANSWER_REFUSAL', { choice }).next; expect(project(next).refusal).toBe(null); expect(next.player.actions.entries.length).toBe(1); expect(core.actionPointsLeft(next)).toBe(4); }
144:});
145:it('keeps imported values and random streams untouched', () => { // A016
146:  const s = fixture(); npc(s).character.relationshipToPlayer.affection = 61; const state = imported(s), before = bytes(state);
147:  const snapshot = () => ({ npc: core.generateNpc(42, 1, 'guild', 0), roll: core.actionRoll(42, state.player.actions.week, 0, 'consent') }); const random = snapshot();
148:  const v = project(state); expect(v).toStrictEqual(expected(state)); expect(project(state)).toStrictEqual(v); expect(bytes(state)).toBe(before); expect(snapshot()).toStrictEqual(random);
149:});
150:it('projects the five request parts in the approved order', () => { // A017
151:  const s = fixture(); npc(s).household.notice = 'request'; const state = imported(s), before = bytes(state);
152:  expect(request(state)).toStrictEqual({ parts: [...parts], accept: { enabled: true, reason: null }, decline: { enabled: true, reason: null } }); expect(bytes(state)).toBe(before);
153:});
154:it('disables request Accept at zero points but keeps Refuse free', () => { // A018
155:  const s = full(fixture()); npc(s).household.notice = 'request';
156:  expect(request(imported(s))).toStrictEqual({ parts: [...parts], accept: { enabled: false, reason: 'No action points remain this week.' }, decline: { enabled: true, reason: null } });
157:});
158:it('respects target and cross NPC pending request guards', () => { // A019
159:  const s = pending(fixture(2)); npc(s).household.notice = 'request'; npc(s, 1).household.notice = 'request'; const state = imported(s), reason = 'Answer the pending refusal first.';
160:  expect(request(state)).toStrictEqual({ parts: [...parts], accept: { enabled: false, reason }, decline: { enabled: false, reason } });
161:  expect(request(state, npc(s, 1).character.id)).toStrictEqual({ parts: [...parts], accept: { enabled: false, reason }, decline: { enabled: true, reason: null } });
162:});
163:it('locks request Accept without blocking Refuse', () => { // A020
164:  const s = fixture(); npc(s).household.notice = 'request'; npc(s).interaction.consentLocked = true;
165:  expect(request(imported(s))).toStrictEqual({ parts: [...parts], accept: { enabled: false, reason: 'She refuses you until the week ends' }, decline: { enabled: true, reason: null } });
166:});
167:it('projects request report phase availability without changing the report', () => { // A021
168:  const s = fixture(); npc(s).life.arousal = 90; const r = ok(imported(s), 'END_WEEK', { expectedWeek: s.city.world.week }), state = r.next;
169:  expect(core.isLiveCharacterLifeSessionState(state)).toBe(true); expect(npc(state).household.notice).toBe('request'); const before = JSON.stringify(r);
170:  expect(request(state)).toStrictEqual({ parts: [...parts], accept: { enabled: false, reason: 'Read the report, then choose Plan next week.' }, decline: { enabled: false, reason: 'Read the report, then choose Plan next week.' } }); expect(JSON.stringify(r)).toBe(before);
171:});
172:it('does not invent a request when the notice has gone', () => { // A022
173:  const s = fixture(), before = bytes(s); expect(request(s)).toStrictEqual({ parts: [...parts], accept: { enabled: false, reason: 'That NPC has no pending notice.' }, decline: { enabled: false, reason: 'That NPC has no pending notice.' } }); expect(bytes(s)).toBe(before);
174:});
175:it('shares request availability with the real answer dispatcher', () => { // A023
176:  const s = fixture(); npc(s).household.notice = 'request'; const state = imported(s), before = bytes(state); expect(request(state)).toStrictEqual({ parts: [...parts], accept: { enabled: true, reason: null }, decline: { enabled: true, reason: null } });
177:  for (const { id: part } of parts) expect(call(state, 'ANSWER_NOTICE', { npcId: npc(state).character.id, choice: 'accept', part }).success).toBe(true);
178:  expect(call(state, 'ANSWER_NOTICE', { npcId: npc(state).character.id, choice: 'decline' }).success).toBe(true);
179:  const blocked = full(structuredClone(state)), encoded = bytes(blocked); expect(request(blocked).accept).toStrictEqual({ enabled: false, reason: 'No action points remain this week.' });
180:  expect(call(blocked, 'ANSWER_NOTICE', { npcId: npc(blocked).character.id, choice: 'accept', part: 'hand' })).toStrictEqual({ success: false, error: { code: 'NO_ACTION_POINTS', message: 'No action points remain this week.' } }); expect(bytes(blocked)).toBe(encoded); expect(bytes(state)).toBe(before);
181:});
182:it('projects every jealousy band boundary from the approved data', () => { // A024
183:  for (const [value, band] of [[0, 'Low'], [39, 'Low'], [40, 'Moderate'], [69, 'Moderate'], [70, 'High'], [100, 'High']] as const) { const s = fixture(); npc(s).character.emotions.jealousy = value; const state = imported(s), before = bytes(state); expect(Reflect.get(buildNpcSheetView(npc(state)), 'jealousy')).toStrictEqual({ value, band }); expect(bytes(state)).toBe(before); }
184:});
185:it('projects exact weeks without attention including zero', () => { // A025
186:  for (const value of [0, 3, 100]) { const s = fixture(); npc(s).interaction.weeksNeglected = value; const state = imported(s), before = bytes(state); expect(Reflect.get(buildNpcSheetView(npc(state)), 'weeksNeglected')).toBe(value); expect(bytes(state)).toBe(before); }
187:});
188:it('preserves the existing profile while adding attention fields', () => { // A026
189:  const s = fixture(), baseline = structuredClone(buildNpcSheetView(npc(s))); npc(s).character.emotions.jealousy = 45; npc(s).interaction.weeksNeglected = 3;
190:  const v = buildNpcSheetView(npc(imported(s))); expect(Reflect.get(v, 'jealousy')).toStrictEqual({ value: 45, band: 'Moderate' }); expect(Reflect.get(v, 'weeksNeglected')).toBe(3);
191:  const old = (value: object) => Object.fromEntries(Object.entries(value).filter(([key]) => !['jealousy', 'weeksNeglected'].includes(key))); expect(old(v)).toStrictEqual(old(baseline));
192:});
193:it('groups actions requests and expiries by NPC id with opening names', () => { // A027
194:  const input = report({ actions: [{ npcId: 'b', action: 'talk', outcome: 'done' }, { npcId: 'a', action: 'date', outcome: 'refusalAccepted' }, { npcId: 'b', action: 'intimacy', outcome: 'forced' }], requests: ['c', 'b'], expired: ['a'] });
195:  const names = [{ character: { id: 'b', name: 'Sela' } }, { character: { id: 'a', name: 'Rhea' } }, { character: { id: 'c', name: 'Tamar' } }], before = JSON.stringify({ input, names });
196:  Object.freeze(input.interactions!.actions); Object.freeze(input.interactions!.requests); Object.freeze(input.interactions!.expired); Object.freeze(input.interactions); Object.freeze(input); names.forEach(n => { Object.freeze(n.character); Object.freeze(n); }); Object.freeze(names);
197:  expect(groups(input, names)).toStrictEqual([{ npcId: 'a', name: 'Rhea', lines: ['Date · Refusal accepted', 'Request expired'] }, { npcId: 'b', name: 'Sela', lines: ['Talk · Done', 'Intimacy · Forced', 'Request made'] }, { npcId: 'c', name: 'Tamar', lines: ['Request made'] }]); expect(JSON.stringify({ input, names })).toBe(before);
198:});
199:it('renders every saved action outcome as exact short copy', () => { // A028
200:  const names = [{ character: { id: 'a', name: 'Rhea' } }];
201:  for (const [action, label] of [['talk', 'Talk'], ['gift', 'Gift'], ['date', 'Date'], ['intimacy', 'Intimacy'], ['praise', 'Praise'], ['discipline', 'Discipline'], ['orderRest', 'Order rest'], ['request', 'Request']] as const) {
202:    const input = report({ actions: [{ npcId: 'a', action, outcome: 'done' }, { npcId: 'a', action, outcome: 'done' }], requests: [], expired: [] }); expect(groups(input, names)).toStrictEqual([{ npcId: 'a', name: 'Rhea', lines: [label + ' · Done', label + ' · Done'] }]);
203:  }
204:  for (const action of ['date', 'intimacy'] as const) for (const [outcome, label] of [['done', 'Done'], ['refused', 'Refused'], ['refusalAccepted', 'Refusal accepted'], ['forced', 'Forced'], ['forceFailed', 'Force failed']] as const) expect(groups(report({ actions: [{ npcId: 'a', action, outcome }], requests: [], expired: [] }), names)).toStrictEqual([{ npcId: 'a', name: 'Rhea', lines: [(action === 'date' ? 'Date' : 'Intimacy') + ' · ' + label] }]);
205:  expect(groups(report({ actions: [{ npcId: 'a', action: 'training', outcome: 'done' }], requests: [], expired: [] }), names)).toStrictEqual([]);
206:});
207:it('omits empty interaction groups and keeps unknown NPC ids', () => { // A029
208:  expect(groups(report(), [])).toStrictEqual([]); expect(groups(report({ actions: [], requests: [], expired: [] }), [])).toStrictEqual([]);
209:  const r = report({ actions: [], requests: ['missing'], expired: [] }), before = JSON.stringify(r); Object.freeze(r);
210:  expect(groups(r, [])).toStrictEqual([{ npcId: 'missing', name: 'Unknown NPC', lines: ['Request made'] }]); expect(JSON.stringify(r)).toBe(before); expect(letters.reportLetters(r)).toStrictEqual(letters.reportLetters(report()));
211:});
212:it('projects the same pending card after a real save reload', () => { // A030
213:  const s = pending(), loaded = imported(s); expect(project(loaded)).toStrictEqual(project(s)); expect(project(loaded).refusal).toStrictEqual({ canForce: true, forceBand: 'Uncertain' }); expect(project(loaded).left).toBe(4);
214:  for (const choice of ['accept', 'force']) { const a = ok(s, 'ANSWER_REFUSAL', { choice }).next, b = ok(loaded, 'ANSWER_REFUSAL', { choice }).next; expect(bytes(b)).toBe(bytes(a)); expect(b.player.actions.entries.length).toBe(1); }
215:});
216:it('control approved UI payloads preserve C2 command behavior', () => { // A031
217:  for (const action of core.INTERACTION_ACTIONS) {
218:    const s = fixture(), before = bytes(s), fields = { npcId: npc(s).character.id, action, ...(action === 'gift' ? { itemId: 1 } : {}), ...(action === 'intimacy' ? { part: 'hand' } : {}) };
219:    const r = ok(s, 'NPC_ACTION', fields), outcome = action === 'date' || action === 'intimacy' ? core.actionRoll(42, s.player.actions.week, 0, 'consent') < core.consentChance(s, npc(s), action).percent ? 'done' : 'refused' : 'done';
220:    expect(r.next.player.actions.entries).toStrictEqual([{ seq: 0, action, npcId: npc(s).character.id, outcome }]); expect(r.next.city.revision).toBe(s.city.revision + 1); expect(core.actionPointsLeft(r.next)).toBe(4); expect(bytes(s)).toBe(before);
221:  }
222:  const s = fixture(); npc(s).household.notice = 'request'; const state = imported(s), before = bytes(state), decline = ok(state, 'ANSWER_NOTICE', { npcId: npc(s).character.id, choice: 'decline' }).next;
223:  expect(npc(decline).household.notice).toBe(null); expect(npc(decline).character.relationshipToPlayer.affection).toBe(57); expect(decline.player.actions.entries).toStrictEqual([]); expect(core.actionPointsLeft(decline)).toBe(5);
224:  for (const { id: part } of parts) { const next = ok(state, 'ANSWER_NOTICE', { npcId: npc(s).character.id, choice: 'accept', part }).next; expect(next.player.actions.entries).toStrictEqual([{ seq: 0, action: 'request', npcId: npc(s).character.id, outcome: 'done' }]); expect(npc(next).household.notice).toBe(null); expect(npc(next).character.needs.intimacy).toBe(100); expect(core.actionPointsLeft(next)).toBe(4); }
225:  expect(bytes(state)).toBe(before); const p = pending(), accepted = ok(p, 'ANSWER_REFUSAL', { choice: 'accept' }).next; expect(npc(accepted).character.relationshipToPlayer.trust).toBe(42); expect(accepted.player.actions.pending).toBe(null); expect(accepted.player.actions.entries).toStrictEqual([{ seq: 0, action: 'date', npcId: npc(p).character.id, outcome: 'refusalAccepted' }]); expect(core.actionPointsLeft(accepted)).toBe(4);
226:  const life = pending(); npc(life).household.status = 'lifelong'; npc(life).household.contract = null; const loaded = imported(life), encoded = bytes(loaded); expect(call(loaded, 'ANSWER_REFUSAL', { choice: 'force' })).toStrictEqual({ success: false, error: { code: 'CANNOT_FORCE', message: 'Only a Slave or Servant can be forced.' } }); expect(bytes(loaded)).toBe(encoded);
227:  const gift = fixture(), giftBytes = bytes(gift); expect(call(gift, 'NPC_ACTION', { npcId: npc(gift).character.id, action: 'gift', itemId: 999 })).toStrictEqual({ success: false, error: { code: 'NO_ITEM', message: 'Select an item in storage.' } }); expect(bytes(gift)).toBe(giftBytes);
228:});
229:it('control interaction notes do not change the six letter contracts', () => { // A032
230:  const plain = report(), input = report({ actions: [{ npcId: 'a', action: 'talk', outcome: 'done' }], requests: ['a'], expired: [] }), before = JSON.stringify(input);
231:  expect(letters.reportLetters(input)).toStrictEqual(letters.reportLetters(plain)); expect(letters.reportStamps(input)).toStrictEqual(letters.reportStamps(plain)); expect(letters.householdReportRows(input)).toStrictEqual(letters.householdReportRows(plain)); expect(letters.npcLifeReportRows(input, [])).toStrictEqual(letters.npcLifeReportRows(plain, [])); expect(JSON.stringify(input)).toBe(before);
232:});
233:

## origin/main:tests/e2e/npc-actions.spec.ts

Blob 08a04dd09660eb70094202f0c0fbdd9d9d752c22; SHA256 c5b086ce2deff767482f64692a9940643998aeaa44aa9e782b93cf50f1f0bf94

1:import { writeFile } from 'node:fs/promises';
2:import { expect, test, type Locator, type Page, type TestInfo } from '@playwright/test';
3:import * as core from '@haven/core';
4:import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
5:import { executeCharacterLifeCommand } from '@haven/simulation';
6:import { populate, stock, town } from '../../packages/simulation/src/__tests__/acquisition-fixture.js';
7:import { characterWindow, charactersView, exportLife, go, importLife, keyActivate, selectArea, selectPerson, tabTo } from './character-life-navigation.helpers.ts';
8:
9:type S = core.CharacterLifeSessionState;
10:const npc = (s: S, i = 0) => s.npcs[i];
11:const actionNames = ['Talk (1 action)', 'Gift (1 action)', 'Date (1 action)', 'Intimacy (1 action)', 'Praise (1 action)', 'Discipline (1 action)', 'Order rest (1 action)'];
12:const partIds = ['hand', 'mouth', 'breast', 'vagina', 'ass'];
13:const partNames = ['Hand', 'Mouth', 'Breast', 'Vagina', 'Ass'];
14:function bytes(s: S) { const r = serializeCharacterLifeSave(s); expect(r.success, 'Fixture exports through real codec').toBe(true); if (!r.success) throw Error(r.error.message); return r.text; }
15:function imported(s: S): S { const r = deserializeCharacterLifeSave(bytes(s)); expect(r.success, 'Fixture imports through real codec').toBe(true); if (!r.success) throw Error(r.error.message); expect(r.state).toStrictEqual(s); return r.state; }
16:function act(s: S, type: string, fields: Record<string, unknown> = {}) { const r = executeCharacterLifeCommand(s, { type, expectedRevision: s.city.revision, ...fields }); expect(r.success, `${type} setup succeeds${r.success ? '' : ': ' + r.error.code}`).toBe(true); if (!r.success) throw Error(r.error.message); return r; }
17:function fixture(count = 1, status: core.NpcStatus = 'servant'): S {
18:  let s = town(42); populate(s, Array<string>(count).fill('estate-2'));
19:  Object.assign(stock(s), { gold: 1000000, food: 1000000, wheat: 1000000, wood: 1000000, iron: 1000000 }); s.city.society!.stocksMilli = { stone: 1000000, wool: 1000000, cloth: 1000000, herbs: 1000000 };
20:  if (status === 'slave') { const g = core.generateNpc(42, 1, 'slave-market', 0); s.npcs[0] = g.npc; s.profiles[0] = g.profile; } else if (status === 'lifelong') s.npcs[0].household.status = 'lifelong';
21:  s.player.actions = { week: s.city.world.week, entries: [], pending: null };
22:  s.npcs.forEach((n, i) => { n.character.name = i === 0 ? 'Rhea' : 'Sela'; Object.assign(n.household, { home: 'estate-2', room: null, role: null, training: null, notice: null, obedience: 40 }); n.household.contract = n.household.status === 'servant' ? { weeksLeft: 100, wageMilli: 1000, unpaidWeeks: 0, stressHits: 0 } : null; n.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } }; for (const k of core.REQUIRED_RELATIONSHIP) n.character.relationshipToPlayer[k] = 0; Object.assign(n.character.relationshipToPlayer, { affection: 60, attraction: 20, trust: 40 }); Object.assign(n.character.emotions, { shame: 0, jealousy: 0 }); Object.assign(n.life, { mind: 50, stress: 20, working: true, lust: 20, arousal: 0 }); n.life.history = { counters: {}, recent: [] }; n.interaction = core.createNpcInteraction(); n.postTileId = null; });
23:  s = act(s, 'BUILD', { tileId: 'service-1', typeId: 'tavern' }).next; s = act(s, 'SET_WORKERS', { tileId: 'service-1', workers: core.buildingWorkerCap('tavern', 1) }).next; npc(s).postTileId = 'field-1';
24:  s.city.society!.items.storage = [{ item: { id: 1, defId: 'common-ring' }, expiresWeek: s.city.world.week + 2 }]; s.city.society!.items.nextItemId = 2; return imported(s);
25:}
26:function pending(s = fixture(), action: 'date' | 'intimacy' = 'date', part: core.SexPart | null = null) { s.player.actions.entries = [{ seq: 0, action, npcId: npc(s).character.id, outcome: 'refused' }]; s.player.actions.pending = { seq: 0, npcId: npc(s).character.id, action, part }; return imported(s); }
27:function full(s: S) { s.player.actions.entries = Array.from({ length: 5 }, (_, seq) => ({ seq, action: 'talk' as const, npcId: npc(s).character.id, outcome: 'done' as const })); return imported(s); }
28:const actions = (page: Page) => characterWindow(page).getByRole('region', { name: 'Actions for Rhea', exact: true });
29:const sheet = (page: Page) => characterWindow(page).getByTestId('npc-sheet');
30:const notice = (page: Page, s: S) => sheet(page).getByRole('group', { name: 'Notice for ' + npc(s).character.name, exact: true });
31:async function open(page: Page, s: S, index = 0) { await page.goto('/?mode=world-life'); await importLife(page, imported(s)); await selectPerson(page, npc(s, index).character.id); await selectArea(page, 'Description'); await expect(sheet(page)).toBeVisible(); }
32:async function choose(page: Page, select: Locator, value: string) { await tabTo(page, select); const values = await select.locator('option').evaluateAll(nodes => nodes.map(n => (n as HTMLOptionElement).value)); expect(values.includes(value)).toBe(true); await page.keyboard.press('Home'); for (let i = 0; i < values.indexOf(value); i++) await page.keyboard.press('ArrowDown'); await page.keyboard.press('Tab'); await expect(select).toHaveValue(value); }
33:async function saved(page: Page, expected: S) { expect(await exportLife(page)).toStrictEqual(expected); }
34:async function capture(page: Page, info: TestInfo, width: number, name: string) { if (width === 1280) { const path = info.outputPath('npc-actions-' + name + '-1280.png'); await page.screenshot({ path, animations: 'disabled' }); await info.attach(name, { path, contentType: 'image/png' }); } }
35:async function measure(root: Locator) {
36:  return root.evaluate(element => {
37:    const rgb = (c: string) => (c.match(/[\d.]+/g) ?? []).map(Number);
38:    const lum = (v: number[]) => v.slice(0, 3).map(c => c / 255).map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4).reduce((a, c, i) => a + c * [0.2126, 0.7152, 0.0722][i], 0);
39:    const contrast = (a: string, b: string) => { const l = [lum(rgb(a)), lum(rgb(b))].sort((x, y) => y - x); return (l[0] + 0.05) / (l[1] + 0.05); };
40:    const bg = (n: Element | null): string => { for (let p = n; p; p = p.parentElement) { const c = getComputedStyle(p).backgroundColor; if (rgb(c)[3] !== 0) return c; } return 'rgb(255,255,255)'; };
41:    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT), text = [];
42:    for (let n = walker.nextNode(); n; n = walker.nextNode()) { const p = n.parentElement, label = n.textContent?.trim(); if (!p || !label || p.closest('[hidden],[aria-hidden="true"]')) continue; const r = document.createRange(); r.selectNodeContents(n); const b = r.getBoundingClientRect(); if (b.width && b.height) text.push({ label, ratio: contrast(getComputedStyle(p).color, bg(p)) }); }
43:    const controls = [...element.querySelectorAll('button,select')].filter(n => n.getClientRects().length > 0).map(n => { const r = n.getBoundingClientRect(); return { label: n.textContent, width: r.width, height: r.height }; });
44:    const focused = document.activeElement!, css = getComputedStyle(focused); return { text, controls, focus: { outline: parseFloat(css.outlineWidth), ratio: contrast(css.outlineColor, bg(focused.parentElement)), hidden: !!focused.closest('[hidden],[aria-hidden="true"]') }, overflow: document.documentElement.scrollWidth > innerWidth };
45:  });
46:}
47:for (const width of [1280, 1600]) {
48:  test.describe('NPC actions at ' + width + 'px', () => {
49:    test.use({ viewport: { width, height: width === 1600 ? 1000 : 900 } });
50:    test('shows the Planning action counter and keyboard week tooltip at ' + width + 'px', async ({ page }) => { // E01
51:      const s = fixture(2); s.player.actions.entries = [{ seq: 0, action: 'talk', npcId: npc(s).character.id, outcome: 'done' }, { seq: 1, action: 'praise', npcId: npc(s, 1).character.id, outcome: 'done' }]; await open(page, imported(s));
52:      const counter = page.getByRole('button', { name: 'Actions 3/5', exact: true }); await expect(counter).toBeVisible(); await tabTo(page, counter); const tip = page.getByRole('tooltip');
53:      await expect(tip).toBeVisible(); await expect(tip.getByRole('listitem')).toHaveText(['Talk · Rhea · Done', 'Praise · Sela · Done']); await page.keyboard.press('Escape'); await expect(tip).toBeHidden(); await expect(counter).toBeFocused();
54:      await open(page, fixture()); await tabTo(page, page.getByRole('button', { name: 'Actions 5/5', exact: true })); await expect(page.getByRole('tooltip')).toHaveText('No actions used this week.');
55:    });
56:    test('exposes seven action controls with exact disabled descriptions at ' + width + 'px', async ({ page }) => { // E02
57:      const ready = fixture(); await open(page, ready); await expect(actions(page)).toBeVisible(); await expect(actions(page).locator('button[data-npc-action]')).toHaveText(actionNames);
58:      const cases: { s: S; names: string[]; reason: string }[] = [{ s: full(fixture()), names: actionNames, reason: 'No action points remain this week.' }];
59:      const noTavern = fixture(); noTavern.city.tiles.find(t => t.id === 'service-1')!.building = null; cases.push({ s: imported(noTavern), names: ['Date (1 action)'], reason: 'An operating Tavern is required for a Date.' });
60:      const noItem = fixture(); noItem.city.society!.items.storage = []; cases.push({ s: imported(noItem), names: ['Gift (1 action)'], reason: 'Select an item in storage.' });
61:      const noPost = fixture(); npc(noPost).postTileId = null; cases.push({ s: imported(noPost), names: ['Order rest (1 action)'], reason: 'This NPC has no city post.' });
62:      const resting = fixture(); npc(resting).interaction.orderedRest = true; cases.push({ s: imported(resting), names: ['Order rest (1 action)'], reason: 'This NPC is already resting this week.' });
63:      const locked = fixture(); npc(locked).interaction.consentLocked = true; cases.push({ s: imported(locked), names: ['Date (1 action)', 'Intimacy (1 action)'], reason: 'She refuses you until the week ends' });
64:      cases.push({ s: pending(), names: actionNames, reason: 'Answer the pending refusal first.' });
65:      for (const c of cases) { await open(page, c.s); for (const name of c.names) { const b = actions(page).getByRole('button', { name, exact: true }); await expect(b).toHaveAttribute('aria-disabled', 'true'); await expect(b).toHaveAccessibleDescription(c.reason); await keyActivate(page, b); await saved(page, c.s); await selectPerson(page, npc(c.s).character.id); await selectArea(page, 'Description'); } }
66:    });
67:    test('selects one stored Gift by instance and dispatches once at ' + width + 'px', async ({ page }) => { // E03
68:      const s = fixture(), items = s.city.society!.items; items.storage.push({ item: { id: 2, defId: 'common-ring' }, expiresWeek: s.city.world.week + 2 }); items.inventory = [{ id: 3, defId: 'common-ring' }]; items.nextItemId = 4;
69:      const state = imported(s); await open(page, state); await expect(actions(page)).toBeVisible(); await keyActivate(page, actions(page).getByRole('button', { name: 'Gift (1 action)', exact: true })); await expect(actions(page).getByRole('heading', { name: 'Choose a gift', exact: true })).toBeVisible();
70:      const picker = actions(page).getByLabel('Storage item', { exact: true }); await expect(picker.locator('option')).toHaveText(['Plain Ring · Common · Expires week 4', 'Plain Ring · Common · Expires week 4']); expect(await picker.locator('option').evaluateAll(nodes => nodes.map(n => (n as HTMLOptionElement).value))).toStrictEqual(['1', '2']);
71:      await choose(page, picker, '2'); await keyActivate(page, actions(page).getByRole('button', { name: 'Give gift (1 action)', exact: true })); const expected = act(state, 'NPC_ACTION', { npcId: npc(state).character.id, action: 'gift', itemId: 2 }).next; expect(expected.city.society!.items.storage.map(x => x.item.id)).toStrictEqual([1]); expect(core.actionPointsLeft(expected)).toBe(4); await saved(page, expected);
72:      await open(page, state); await keyActivate(page, actions(page).getByRole('button', { name: 'Gift (1 action)', exact: true })); await keyActivate(page, actions(page).getByRole('button', { name: 'Cancel gift', exact: true })); await saved(page, state);
73:    });
74:    test('lists all Intimacy parts and dispatches the selected part at ' + width + 'px', async ({ page }) => { // E04
75:      const s = fixture(); await open(page, s); await expect(actions(page)).toBeVisible();
76:      const date = actions(page).locator('[data-consent-action="date"]'); await expect(date.getByRole('button', { name: 'Date (1 action)', exact: true })).toHaveAttribute('aria-disabled', 'false'); await expect(date.getByText('Tavern', { exact: true })).toBeVisible();
77:      await expect(actions(page).locator('[data-consent-action="date"] [data-consent-band]')).toHaveText('Likely'); await expect(actions(page).locator('[data-consent-action="date"] [data-consent-factors] li')).toHaveText(['affection', 'attraction', 'Lust']);
78:      await expect(actions(page).locator('[data-consent-action="intimacy"] [data-consent-band]')).toHaveText('Likely'); await expect(actions(page).locator('[data-consent-action="intimacy"] [data-consent-factors] li')).toHaveText(['affection', 'Intimacy', 'attraction']); expect(await actions(page).locator('[data-consent-action]').allTextContents()).toStrictEqual((await actions(page).locator('[data-consent-action]').allTextContents()).map(t => t.replace(/\d+%/g, '')));
79:      await keyActivate(page, actions(page).getByRole('button', { name: 'Intimacy (1 action)', exact: true })); await expect(actions(page).getByRole('heading', { name: 'Choose a part', exact: true })).toBeVisible(); const picker = actions(page).getByLabel('Intimacy part', { exact: true }); await expect(picker.locator('option')).toHaveText(partNames); expect(await picker.locator('option').evaluateAll(nodes => nodes.map(n => (n as HTMLOptionElement).value))).toStrictEqual(partIds);
80:      await choose(page, picker, 'mouth'); await keyActivate(page, actions(page).getByRole('button', { name: 'Continue (1 action)', exact: true })); await saved(page, act(s, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'intimacy', part: 'mouth' }).next);
81:    });
82:    test('accepts a saved refusal without refunding its point at ' + width + 'px', async ({ page }) => { // E05
83:      const s = pending(fixture(2)); await open(page, s, 1); await expect(characterWindow(page).getByText('She refuses.', { exact: true })).toBeVisible(); const card = characterWindow(page).getByRole('group', { name: 'Refusal from Rhea', exact: true });
84:      await expect(card.getByRole('button')).toHaveText(['Accept her answer', 'Force her']); await expect(card.locator('[data-force-band]')).toHaveText('Uncertain');
85:      await keyActivate(page, card.getByRole('button', { name: 'Accept her answer', exact: true })); const next = act(s, 'ANSWER_REFUSAL', { choice: 'accept' }).next; expect(next.player.actions.entries).toStrictEqual([{ seq: 0, action: 'date', npcId: npc(s).character.id, outcome: 'refusalAccepted' }]); expect(npc(next).character.relationshipToPlayer.trust).toBe(42); expect(next.player.actions.pending).toBe(null); await expect(page.getByRole('button', { name: 'Actions 4/5', exact: true })).toBeVisible(); await expect(card).toHaveCount(0); await saved(page, next);
86:    });
87:    test('keeps the same Force result after a checkpoint reload at ' + width + 'px', async ({ page }) => { // E06
88:      const s = pending(fixture(), 'intimacy', 'mouth'); await open(page, s); await expect(characterWindow(page).getByText('She refuses.', { exact: true })).toBeVisible();
89:      const checkpoint = await exportLife(page); expect(checkpoint).toStrictEqual(s); await importLife(page, checkpoint);
90:      const reloaded = await exportLife(page); expect(reloaded).toStrictEqual({ ...s, city: { ...s.city, revision: s.city.revision + 1 } });
91:      const uninterrupted = act(reloaded, 'ANSWER_REFUSAL', { choice: 'force' }).next, originalForce = act(s, 'ANSWER_REFUSAL', { choice: 'force' }).next;
92:      expect(uninterrupted.player.actions.entries).toStrictEqual(originalForce.player.actions.entries); expect(uninterrupted.player.actions.pending).toStrictEqual(originalForce.player.actions.pending); expect(npc(uninterrupted)).toStrictEqual(npc(originalForce));
93:      await selectPerson(page, npc(s).character.id); await selectArea(page, 'Description');
94:      const card = characterWindow(page).getByRole('group', { name: 'Refusal from Rhea', exact: true }); await expect(card.locator('[data-force-band]')).toHaveText('Uncertain'); await keyActivate(page, card.getByRole('button', { name: 'Force her', exact: true })); await saved(page, uninterrupted); expect(uninterrupted.player.actions.entries.length).toBe(1); expect(core.actionPointsLeft(uninterrupted)).toBe(4);
95:      for (const status of ['slave', 'servant', 'lifelong'] as const) { const state = pending(fixture(1, status)); await open(page, state); const choice = characterWindow(page).getByRole('group', { name: 'Refusal from Rhea', exact: true }).getByRole('button', { name: 'Force her', exact: true }); if (status === 'lifelong') await expect(choice).toHaveCount(0); else { await expect(choice).toBeVisible(); await expect(choice).toBeEnabled(); } }
96:      const locked = pending(); npc(locked).interaction.consentLocked = true; await open(page, imported(locked)); await expect(characterWindow(page).getByRole('button', { name: 'Force her', exact: true })).toHaveCount(0); await expect(characterWindow(page).getByText('She refuses you until the week ends', { exact: true })).toBeVisible();
97:    });
98:    test('answers request cards in roster sheet and Homes at ' + width + 'px', async ({ page }) => { // E07
99:      for (const [site, part] of [['roster', 'hand'], ['sheet', 'mouth'], ['homes', 'ass']] as const) {
100:        const s = fixture(); npc(s).household.notice = 'request'; await open(page, imported(s)); let group = notice(page, s);
101:        if (site === 'roster') group = page.getByRole('navigation', { name: 'Character roster', exact: true }).getByRole('group', { name: 'Notice for Rhea', exact: true });
102:        if (site === 'homes') { await go(page, 'city'); await keyActivate(page, page.getByTestId('trial-tile-estate-2')); group = page.getByRole('region', { name: 'Home residents', exact: true }).getByRole('group', { name: 'Notice for Rhea', exact: true }); }
103:        await expect(group.getByRole('button', { name: 'Accept (1 action)', exact: true })).toBeVisible(); await expect(group.getByRole('button', { name: 'Refuse', exact: true })).toBeVisible(); const select = group.getByLabel('Part', { exact: true }); await expect(select.locator('option')).toHaveText(partNames); expect(await select.locator('option').evaluateAll(nodes => nodes.map(n => (n as HTMLOptionElement).value))).toStrictEqual(partIds);
104:        const ids = await page.locator('[data-household-notice] [id]').evaluateAll(nodes => nodes.map(n => n.id)); const expectedNotices = { roster: 2, sheet: 2, homes: 3 }[site]; await expect(page.locator('[data-household-notice]')).toHaveCount(expectedNotices); expect(ids.length).toBe(expectedNotices); expect(new Set(ids).size).toBe(ids.length);
105:        await choose(page, select, part); await keyActivate(page, group.getByRole('button', { name: 'Accept (1 action)', exact: true })); const next = act(s, 'ANSWER_NOTICE', { npcId: npc(s).character.id, choice: 'accept', part }).next; expect(next.player.actions.entries).toStrictEqual([{ seq: 0, action: 'request', npcId: npc(s).character.id, outcome: 'done' }]); expect(core.actionPointsLeft(next)).toBe(4); expect(npc(next).household.notice).toBe(null); await saved(page, next);
106:      }
107:    });
108:    test('refuses a request for free and explains every blocked Accept at ' + width + 'px', async ({ page }) => { // E08
109:      const s = fixture(); npc(s).household.notice = 'request'; const state = imported(s); await open(page, state); await expect(notice(page, state).getByRole('button', { name: 'Refuse', exact: true })).toBeVisible(); await keyActivate(page, notice(page, state).getByRole('button', { name: 'Refuse', exact: true })); const declined = act(state, 'ANSWER_NOTICE', { npcId: npc(state).character.id, choice: 'decline' }).next; expect(npc(declined).character.relationshipToPlayer.affection).toBe(57); expect(declined.player.actions.entries).toStrictEqual([]); expect(npc(declined).household.notice).toBe(null); await saved(page, declined);
110:      const cases: { s: S; index: number; reason: string; refuseEnabled: boolean }[] = [];
111:      const noPoints = full(fixture()); npc(noPoints).household.notice = 'request'; cases.push({ s: imported(noPoints), index: 0, reason: 'No action points remain this week.', refuseEnabled: true });
112:      const locked = fixture(); npc(locked).household.notice = 'request'; npc(locked).interaction.consentLocked = true; cases.push({ s: imported(locked), index: 0, reason: 'She refuses you until the week ends', refuseEnabled: true });
113:      for (const index of [0, 1]) { const p = pending(fixture(2)); npc(p, index).household.notice = 'request'; cases.push({ s: imported(p), index, reason: 'Answer the pending refusal first.', refuseEnabled: index === 1 }); }
114:      for (const c of cases) { await open(page, c.s, c.index); const group = sheet(page).getByRole('group', { name: 'Notice for ' + npc(c.s, c.index).character.name, exact: true }), accept = group.getByRole('button', { name: 'Accept (1 action)', exact: true }), refuse = group.getByRole('button', { name: 'Refuse', exact: true }); const blockedPart = group.getByLabel('Part', { exact: true }); await expect(blockedPart).toHaveAttribute('aria-disabled', 'true'); expect(await blockedPart.evaluate(n => (n as HTMLSelectElement).disabled)).toBe(false); await expect(blockedPart).toHaveAccessibleDescription(c.reason); await tabTo(page, blockedPart); await expect(blockedPart).toBeFocused(); const previousPart = await blockedPart.inputValue(); await page.keyboard.press('ArrowDown'); await page.keyboard.press('Tab'); await expect(blockedPart).toHaveValue(previousPart); await expect(accept).toHaveAttribute('aria-disabled', 'true'); await expect(accept).toHaveAccessibleDescription(c.reason); await keyActivate(page, accept); await saved(page, c.s); await selectPerson(page, npc(c.s, c.index).character.id); await selectArea(page, 'Description'); if (c.refuseEnabled) { await expect(refuse).toBeEnabled(); await keyActivate(page, refuse); await saved(page, act(c.s, 'ANSWER_NOTICE', { npcId: npc(c.s, c.index).character.id, choice: 'decline' }).next); } else { await expect(refuse).toHaveAttribute('aria-disabled', 'true'); await expect(refuse).toHaveAccessibleDescription(c.reason); await keyActivate(page, refuse); await saved(page, c.s); } }
115:      const opening = fixture(); npc(opening).household.notice = 'request'; npc(opening).life.arousal = 90; const r = act(imported(opening), 'END_WEEK', { expectedWeek: opening.city.world.week }); expect(core.isLiveCharacterLifeSessionState(r.next)).toBe(true); await open(page, opening); await keyActivate(page, page.getByTestId('life-end-week')); await selectPerson(page, npc(opening).character.id); await selectArea(page, 'Description'); for (const name of ['Accept (1 action)', 'Refuse']) { const b = notice(page, opening).getByRole('button', { name, exact: true }); await expect(b).toHaveAttribute('aria-disabled', 'true'); await expect(b).toHaveAccessibleDescription('Plan next week to answer notices.'); }
116:      const reportPart = notice(page, opening).getByLabel('Part', { exact: true }); await expect(reportPart).toHaveAttribute('aria-disabled', 'true'); expect(await reportPart.evaluate(n => (n as HTMLSelectElement).disabled)).toBe(false); await expect(reportPart).toHaveAccessibleDescription('Plan next week to answer notices.'); await tabTo(page, reportPart); await expect(reportPart).toBeFocused();
117:    });
118:    test('shows jealousy bands and exact weeks without attention at ' + width + 'px', async ({ page }) => { // E09
119:      for (const [value, band] of [[45, 'Moderate'], [70, 'High'], [0, 'Low']] as const) { const s = fixture(); npc(s).character.emotions.jealousy = value; npc(s).interaction.weeksNeglected = 3; await open(page, imported(s)); const profile = sheet(page).getByRole('tabpanel', { name: 'Profile', exact: true }); const row = profile.locator(':scope > dl > div').filter({ has: page.getByText('Jealousy', { exact: true }) }); await expect(row.locator('dd')).toHaveText(value + ' · ' + band); await expect(profile.getByText('Weeks without your attention: 3', { exact: true })).toBeVisible(); await expect(sheet(page).getByRole('tablist', { name: 'NPC sheet', exact: true }).getByRole('tab')).toHaveText(['Profile', 'Skills', '18+', 'History']); }
120:    });
121:    test('does not steal focus when a held NPC sheet load finishes at ' + width + 'px', async ({ page }) => { // E10
122:      for (const result of ['success', 'failure'] as const) {
123:        let release!: () => void, requested!: () => void; const held = new Promise<void>(resolve => { release = resolve; }), seen = new Promise<void>(resolve => { requested = resolve; });
124:        await page.route('**/assets/NpcSheet-*.js', async route => { requested(); await held; if (result === 'success') await route.continue(); else await route.abort(); });
125:        try { const s = fixture(); await page.goto('/?mode=world-life'); await importLife(page, s); await go(page, 'characters'); await keyActivate(page, charactersView(page).getByTestId('character-' + npc(s).character.id)); await seen; await page.getByTestId('life-shell').locator('aside p').first().click(); expect(await page.evaluate(() => document.activeElement === document.body)).toBe(true); release(); if (result === 'success') { await expect(sheet(page)).toBeVisible(); expect(await page.evaluate(() => document.activeElement === document.body)).toBe(true); await expect(actions(page)).toBeVisible(); } else { await expect(characterWindow(page).getByText('Could not load this panel.', { exact: true })).toBeVisible(); expect(await page.evaluate(() => document.activeElement === document.body)).toBe(true); } expect(await characterWindow(page).getByRole('heading').evaluateAll(nodes => nodes.some(n => n === document.activeElement))).toBe(false); } finally { release(); await page.unroute('**/assets/NpcSheet-*.js'); }
126:      }
127:    });
128:    test('renders household interactions grouped with opening NPC names at ' + width + 'px', async ({ page }) => { // E11
129:      const s = fixture(2); s.player.actions.entries = [{ seq: 0, action: 'talk', npcId: npc(s).character.id, outcome: 'done' }, { seq: 1, action: 'date', npcId: npc(s, 1).character.id, outcome: 'refusalAccepted' }]; npc(s).life.arousal = 90;
130:      const state = imported(s), r = act(state, 'END_WEEK', { expectedWeek: state.city.world.week }); expect(core.isLiveCharacterLifeSessionState(r.next)).toBe(true); await open(page, state); await keyActivate(page, page.getByTestId('life-end-week'));
131:      const section = page.getByRole('region', { name: 'With your household', exact: true }); await expect(section.getByRole('heading', { name: 'With your household', exact: true })).toBeVisible(); await expect(section.getByRole('heading', { level: 4 })).toHaveText(['Rhea', 'Sela']);
132:      expect(await section.locator('[data-npc-id]').evaluateAll(nodes => nodes.map(n => n.getAttribute('data-npc-id')))).toStrictEqual([npc(s).character.id, npc(s, 1).character.id].sort());
133:      await expect(section.locator('[data-npc-id]').nth(0).getByRole('listitem')).toHaveText(['Talk · Done', 'Request made', 'Wanted you: ' + r.next.npcs[0].intent!.factors.join(', ') + '.']); await expect(section.locator('[data-npc-id]').nth(1).getByRole('listitem')).toHaveText(['Date · Refusal accepted', 'Pursued a hobby — ' + core.NPC_HOBBIES[r.next.npcs[1].intent!.hobby!].name + ': ' + r.next.npcs[1].intent!.factors.join(', ') + '.']); await expect(section.getByText('Training · Done', { exact: true })).toHaveCount(0);
134:      const solo = fixture(); solo.player.actions.entries = [{ seq: 0, action: 'talk', npcId: npc(solo).character.id, outcome: 'done' }]; const only = act(imported(solo), 'END_WEEK', { expectedWeek: solo.city.world.week }); expect(only.report!.npcLife).toBe(undefined); await open(page, solo); await keyActivate(page, page.getByTestId('life-end-week')); await expect(section.getByRole('heading', { level: 4 })).toHaveText(['Rhea']); await expect(section.getByRole('listitem')).toHaveText(['Talk · Done', 'Pursued a hobby — ' + core.NPC_HOBBIES[only.next.npcs[0].intent!.hobby!].name + ': ' + only.next.npcs[0].intent!.factors.join(', ') + '.']);
135:    });
136:    test('keeps keyboard focus visible and captures the three action surfaces at ' + width + 'px', async ({ page }, info) => { // E12
137:      const s = fixture(), metrics = []; await open(page, s); await expect(actions(page)).toBeVisible();
138:      const audit = async (root: Locator) => { const m = await measure(root); metrics.push(m); await expect(page.locator(':focus')).toBeInViewport({ ratio: 1 }); expect(m.overflow).toBe(false); expect(m.focus.hidden).toBe(false); expect(m.focus.outline).toBeGreaterThanOrEqual(3); expect(m.focus.ratio).toBeGreaterThanOrEqual(3); for (const text of m.text) expect(text.ratio, text.label).toBeGreaterThanOrEqual(4.5); for (const control of m.controls) { expect(control.width, control.label ?? '').toBeGreaterThanOrEqual(44); expect(control.height, control.label ?? '').toBeGreaterThanOrEqual(44); } };
139:      for (const name of actionNames) { await tabTo(page, actions(page).getByRole('button', { name, exact: true })); await audit(actions(page)); }
140:      await capture(page, info, width, 'panel'); await keyActivate(page, actions(page).getByRole('button', { name: 'Gift (1 action)', exact: true }));
141:      const gift = actions(page).getByRole('group', { name: 'Choose a gift', exact: true }); for (const control of [gift.getByLabel('Storage item', { exact: true }), gift.getByRole('button', { name: 'Give gift (1 action)', exact: true }), gift.getByRole('button', { name: 'Cancel gift', exact: true })]) { await tabTo(page, control); await audit(gift); }
142:      await choose(page, actions(page).getByLabel('Storage item', { exact: true }), '1'); await keyActivate(page, actions(page).getByRole('button', { name: 'Cancel gift', exact: true }));
143:      await keyActivate(page, actions(page).getByRole('button', { name: 'Intimacy (1 action)', exact: true }));
144:      const intimacy = actions(page).getByRole('group', { name: 'Choose a part', exact: true }); for (const control of [intimacy.getByLabel('Intimacy part', { exact: true }), intimacy.getByRole('button', { name: 'Continue (1 action)', exact: true }), intimacy.getByRole('button', { name: 'Cancel intimacy', exact: true })]) { await tabTo(page, control); await audit(intimacy); }
145:      await choose(page, actions(page).getByLabel('Intimacy part', { exact: true }), 'mouth'); await keyActivate(page, actions(page).getByRole('button', { name: 'Cancel intimacy', exact: true })); await saved(page, s);
146:      await open(page, pending()); const card = characterWindow(page).getByRole('group', { name: 'Refusal from Rhea', exact: true }); for (const name of ['Accept her answer', 'Force her']) { await tabTo(page, card.getByRole('button', { name, exact: true })); await audit(card); } await capture(page, info, width, 'refusal');
147:      const requested = fixture(); npc(requested).household.notice = 'request'; await open(page, imported(requested)); const group = notice(page, requested); const requestPart = group.getByLabel('Part', { exact: true }); await choose(page, requestPart, 'hand'); await tabTo(page, requestPart); await audit(group); for (const name of ['Accept (1 action)', 'Refuse']) { await tabTo(page, group.getByRole('button', { name, exact: true })); await audit(group); } await capture(page, info, width, 'request');
148:      const path = info.outputPath('npc-actions-accessibility-' + width + '.json'); await writeFile(path, JSON.stringify(metrics, null, 2) + '\n', 'utf8'); await info.attach('npc-actions-accessibility', { path, contentType: 'application/json' });
149:    });
150:  });
151:}
152:

## origin/main:packages/simulation/src/npc-interaction-command.ts

Blob 806e1d71f0450eafcdac0e152ef1e26a01e24739; SHA256 a98b06940c88659460e27c5ca31b5a09c8bd571c061f4620d2e3d1749c70117a

1:import {
2:  actionPointsLeft, actionRoll, addBody, buildingWorkerCap, canForce, clearNtrPlanOutsideRoute, consentChance, forceChance, hasWeeklyKeys,
3:  interactionDelta, interactionStat, INTERACTION_ACTIONS, isLiveCharacterLifeSessionState, ITEM_CATALOG, lordTraitTier, NPC_BONDS, NPC_INTERACTION, NPC_NTR, npcLevel, npcLifeRandom, onRoute, P7A_TRIAL,
4:  type CharacterLifeSessionState, type InteractionAction, type SexPart, type WorldNpc,
5:} from '@haven/core';
6:import type { CharacterLifeCommandResult } from './character-life-command.js';
7:import { trialSafe } from './tile-trial-week.js';
8:
9:const fail = (code: string, message: string): CharacterLifeCommandResult => ({ success: false, error: { code, message } });
10:export type InteractionUnavailable = { code: string; message: string };
11:const unavailable = (code: string, message: string): InteractionUnavailable => ({ code, message });
12:const clamp = (value: number) => Math.min(100, Math.max(0, Math.trunc(value)));
13:
14:function harshResentment(session: CharacterLifeSessionState, opening: CharacterLifeSessionState, targetId: string): void {
15:  const tier = lordTraitTier(opening, 'light');
16:  if (tier === 0) return;
17:  const rules = NPC_BONDS.lordTraits.light;
18:  const eligible = new Set(opening.npcs.filter(npc => npc.character.id !== targetId &&
19:    npc.character.relationshipToPlayer.affection >= rules.harshAffectionMin).map(npc => npc.character.id));
20:  for (const npc of session.npcs) {
21:    if (!eligible.has(npc.character.id)) continue;
22:    // The legacy session clone may retain aliases. Own each new recipient write.
23:    npc.character = { ...npc.character, relationshipToPlayer: { ...npc.character.relationshipToPlayer } };
24:    const relationship = npc.character.relationshipToPlayer;
25:    relationship.resentment = clamp(relationship.resentment + rules.harshResentment * tier);
26:  }
27:}
28:
29:export function isInteractionPart(part: unknown): part is SexPart {
30:  return typeof part === 'string' && Object.hasOwn(NPC_INTERACTION.actions.intimacy.mindByPart, part);
31:}
32:function incrementHistory(npc: WorldNpc, key: string): void {
33:  const counters = npc.life.history.counters;
34:  const previous = Object.hasOwn(counters, key) ? counters[key] : 0;
35:  npc.life.history.counters = { ...counters, [key]: trialSafe(previous + 1) };
36:}
37:function history(npc: WorldNpc, action: InteractionAction, week: number, venue: 'tavern' | 'brothel' = 'tavern'): void {
38:  incrementHistory(npc, 'player.' + action);
39:  npc.life.history.recent = [...npc.life.history.recent, { week, kind: NPC_INTERACTION.history[action].replaceAll('{venue}', venue === 'brothel' ? 'Brothel' : 'Tavern') }].slice(-P7A_TRIAL.recentCap);
40:}
41:
42:// The caller owns a detached session. Requests and successful force use these
43:// same action effects and the same experience stream as voluntary completion.
44:export function completeConsentAction(session: CharacterLifeSessionState, npc: WorldNpc,
45:  action: 'date' | 'intimacy', part: SexPart | null, seq: number, forced = false, venue: 'tavern' | 'brothel' = 'tavern'): void {
46:  const rules = NPC_INTERACTION, { week } = session.player.actions, relationship = npc.character.relationshipToPlayer;
47:  if (action === 'date') {
48:    const date = rules.actions.date;
49:    const match = venue === 'tavern' && npc.life.hobbies.includes(date.hobbyMatch.tavern);
50:    const delta = interactionDelta(npc, date.affection * (match ? date.hobbyMultiplier : 1), [['roleplay', rules.traits.roleplay.dateMultiplier]]);
51:    relationship.affection = clamp(relationship.affection + delta);
52:    npc.life.stress = clamp(npc.life.stress + date.stress);
53:    npc.life.mind = clamp(npc.life.mind + date.mind);
54:  } else {
55:    if (part === null) throw Error('Intimacy completion requires a part.');
56:    const intimacy = rules.actions.intimacy, [min, max] = intimacy.sexExp;
57:    const gain = min + Math.floor(npcLifeRandom(session.city.world.worldMetadata.worldSeed, `act:${week}:${seq}:sexExp`)() * (max - min + 1));
58:    const entry = npc.life.sexExp[part], tiers = ['novice', 'professional', 'expert'] as const;
59:    entry.exp += gain;
60:    while (entry.level !== 'expert' && entry.exp >= P7A_TRIAL.sexExpCaps[entry.level]) {
61:      entry.exp -= P7A_TRIAL.sexExpCaps[entry.level];
62:      entry.level = tiers[tiers.indexOf(entry.level) + 1];
63:    }
64:    entry.exp = Math.min(entry.exp, P7A_TRIAL.sexExpCaps[entry.level]);
65:    npc.life.arousal = 0;
66:    npc.life.lust = clamp(npc.life.lust + intimacy.lust);
67:    npc.life.mind = clamp(npc.life.mind + intimacy.mindByPart[part]);
68:    session.player.needs.arousal = clamp(session.player.needs.arousal + intimacy.playerArousal);
69:    incrementHistory(npc, 'withPlayer.' + part);
70:    addBody(npc.body, part, NPC_NTR.body.intimacyAct[part], 'player', 'together');
71:    const extra = NPC_NTR.body.extras[part];
72:    if (extra) {
73:      const random = npcLifeRandom(session.city.world.worldMetadata.worldSeed, 'ntr-extra:' + week + ':' + npc.character.id);
74:      random(); // Position 1 stays reserved; Player extras use the established position 2.
75:      if (random() < extra[1] / 100) addBody(npc.body, part, extra[0], 'player', 'together');
76:    }
77:  }
78:  npc.character.needs.intimacy = 100;
79:  npc.interaction.lastActionWeek[action] = week;
80:  if (forced) incrementHistory(npc, 'forcedByPlayer');
81:  history(npc, action, week, venue);
82:}
83:
84:// Imported pending targets can be absent, locked or carry an irrelevant part.
85:// Accept always settles the paid entry and never recreates a departed target.
86:export function acceptPendingRefusal(session: CharacterLifeSessionState): void {
87:  const pending = session.player.actions.pending;
88:  if (!pending) return;
89:  const npc = session.npcs.find(row => row.character.id === pending.npcId);
90:  if (npc) npc.character.relationshipToPlayer.trust = clamp(npc.character.relationshipToPlayer.trust + NPC_INTERACTION.consent.acceptRefusalTrust);
91:  session.player.actions.entries[pending.seq].outcome = 'refusalAccepted';
92:  session.player.actions.pending = null;
93:}
94:
95:export function refusalAnswerAvailability(state: CharacterLifeSessionState, choice: 'accept' | 'force'): InteractionUnavailable | null {
96:  if (state.city.phase !== 'planning') return unavailable('FORBIDDEN', 'Read the report, then choose Plan next week.');
97:  const pending = state.player.actions.pending;
98:  if (!pending) return unavailable('NO_REFUSAL', 'There is no pending refusal.');
99:  const source = state.npcs.find(npc => npc.character.id === pending.npcId);
100:  if (choice === 'force') {
101:    if (!source) return unavailable('UNKNOWN_NPC', 'Select a known NPC.');
102:    if (source.ntr.letGo) return unavailable('LET_GO', 'She is no longer your partner.');
103:    if (source.interaction.consentLocked) return unavailable('NPC_LOCKED', 'She refuses you until the week ends');
104:    if (pending.action === 'intimacy' && !isInteractionPart(pending.part)) return unavailable('BAD_PART', 'Choose a valid part only for Intimacy.');
105:    if (!canForce(source)) return unavailable('CANNOT_FORCE', 'Only a Slave or Servant can be forced.');
106:  }
107:  return null;
108:}
109:
110:export function npcActionAvailability(state: CharacterLifeSessionState, npcId: unknown, action: InteractionAction, itemId?: unknown, venue: 'tavern' | 'brothel' = 'tavern'): InteractionUnavailable | null {
111:  if (state.city.phase !== 'planning') return unavailable('FORBIDDEN', 'Read the report, then choose Plan next week.');
112:  if (state.player.actions.pending) return unavailable('REFUSAL_OPEN', 'Answer the pending refusal first.');
113:  const index = state.npcs.findIndex(npc => npc.character.id === npcId);
114:  if (index < 0) return unavailable('UNKNOWN_NPC', 'Select a known NPC.');
115:  const source = state.npcs[index];
116:  if ((action === 'date' || action === 'intimacy') && source.ntr.letGo)
117:    return unavailable('LET_GO', 'She is no longer your partner.');
118:  if ((action === 'date' || action === 'intimacy') && source.interaction.consentLocked)
119:    return unavailable('NPC_LOCKED', 'She refuses you until the week ends');
120:  if (actionPointsLeft(state) === 0) return unavailable('NO_ACTION_POINTS', 'No action points remain this week.');
121:  if (action === 'date' && venue === 'brothel' && !state.city.tiles.some(tile => tile.building?.typeId === 'brothel'))
122:    return unavailable('NO_VENUE', 'A built Brothel is required for a Date.');
123:  if (action === 'date' && venue === 'tavern' && !state.city.tiles.some(tile => tile.building?.typeId === 'tavern' && tile.building.enabled &&
124:      tile.building.workers === buildingWorkerCap('tavern', tile.building.level)))
125:    return unavailable('NO_TAVERN', 'An operating Tavern is required for a Date.');
126:  if (action === 'orderRest') {
127:    if (source.interaction.orderedRest) return unavailable('REST_USED', 'This NPC is already resting this week.');
128:    if (source.postTileId === null) return unavailable('NO_CITY_POST', 'This NPC has no city post.');
129:  }
130:  const storageIndex = action === 'gift' ? state.city.society!.items.storage.findIndex(row => row.item.id === itemId) : -1;
131:  if (action === 'gift' && storageIndex < 0) return unavailable('NO_ITEM', 'Select an item in storage.');
132:  return null;
133:}
134:
135:export function answerRefusal(state: CharacterLifeSessionState, raw: Record<string, unknown>): CharacterLifeCommandResult {
136:  if (!hasWeeklyKeys(raw, ['type', 'expectedRevision', 'choice']) || !['accept', 'force'].includes(raw.choice as string))
137:    return fail('INVALID_COMMAND', 'Choose Accept or Force for the pending refusal.');
138:  if (raw.expectedRevision !== state.city.revision) return fail('STALE_COMMAND', 'The plan changed. Refresh the action before retrying.');
139:  const refusal = refusalAnswerAvailability(state, raw.choice as 'accept' | 'force');
140:  if (refusal) return { success: false, error: refusal };
141:  const pending = state.player.actions.pending!;
142:  try {
143:    const next = structuredClone(state);
144:    next.npcs = next.npcs.map(npc => structuredClone(npc));
145:    if (raw.choice === 'accept') acceptPendingRefusal(next);
146:    else {
147:      const npc = next.npcs.find(row => row.character.id === pending.npcId)!, relationship = npc.character.relationshipToPlayer;
148:      const success = actionRoll(next.city.world.worldMetadata.worldSeed, next.player.actions.week, pending.seq, 'force') < forceChance(npc).percent;
149:      const force = NPC_INTERACTION.force;
150:      const effects = [['tenderness', NPC_INTERACTION.traits.tenderness.resentmentMultiplier]] as const;
151:      if (success) {
152:        completeConsentAction(next, npc, pending.action, pending.part, pending.seq, true, pending.venue ?? 'tavern');
153:        relationship.fear = clamp(relationship.fear + force.success.fear);
154:        relationship.resentment = clamp(relationship.resentment + interactionDelta(npc, force.success.resentment, effects));
155:        relationship.trust = clamp(relationship.trust + force.success.trust);
156:        npc.life.mind = clamp(npc.life.mind + force.success.mind);
157:        if (npc.household.status === 'servant') {
158:          relationship.affection = clamp(relationship.affection + force.success.servantAffection);
159:          npc.interaction.forcedThisTerm = trialSafe(npc.interaction.forcedThisTerm + 1);
160:        }
161:        harshResentment(next, state, npc.character.id);
162:      } else {
163:        relationship.resentment = clamp(relationship.resentment + interactionDelta(npc, force.failure.resentment, effects));
164:        relationship.trust = clamp(relationship.trust + force.failure.trust);
165:        npc.household.obedience = clamp(npc.household.obedience + force.failure.obedience);
166:        npc.interaction.consentLocked = true;
167:      }
168:      next.player.actions.entries[pending.seq].outcome = success ? 'forced' : 'forceFailed';
169:      next.player.actions.pending = null;
170:    }
171:    const target = next.npcs.find(npc => npc.character.id === pending.npcId);
172:    if (target) clearNtrPlanOutsideRoute(next, target);
173:    next.city.revision = trialSafe(next.city.revision + 1);
174:    if (isLiveCharacterLifeSessionState(next)) return { success: true, next };
175:  } catch { /* validation or overflow preserves the original session */ }
176:  return fail('EXECUTION_ERROR', 'The action failed validation; the original session was preserved.');
177:}
178:
179:export function executeNpcInteractionCommand(state: CharacterLifeSessionState, raw: Record<string, unknown>): CharacterLifeCommandResult {
180:  const { action } = raw;
181:  const keys = ['type', 'expectedRevision', 'npcId', 'action', ...(action === 'gift' ? ['itemId'] : []), ...(Object.hasOwn(raw, 'part') ? ['part'] : []), ...(Object.hasOwn(raw, 'venue') ? ['venue'] : [])];
182:  if (typeof action !== 'string' || !(INTERACTION_ACTIONS as readonly string[]).includes(action) || !hasWeeklyKeys(raw, keys))
183:    return fail('INVALID_COMMAND', 'Choose a supported NPC action and its fields.');
184:  if (Object.hasOwn(raw, 'venue') && (action !== 'date' || (raw.venue !== 'tavern' && raw.venue !== 'brothel')))
185:    return fail('INVALID_COMMAND', 'Choose a supported NPC action and its fields.');
186:  const venue = raw.venue === 'brothel' ? 'brothel' : 'tavern';
187:  const selectedPart = action === 'intimacy' ? raw.part : undefined;
188:  if (action === 'intimacy' ? !isInteractionPart(selectedPart) : Object.hasOwn(raw, 'part'))
189:    return fail('BAD_PART', 'Choose a valid part only for Intimacy.');
190:  if (raw.expectedRevision !== state.city.revision) return fail('STALE_COMMAND', 'The plan changed. Refresh the action before retrying.');
191:  const { npcId, itemId } = raw;
192:  const refusal = npcActionAvailability(state, npcId, action as InteractionAction, itemId, venue);
193:  if (refusal) return { success: false, error: refusal };
194:  const index = state.npcs.findIndex(npc => npc.character.id === npcId);
195:  const storageIndex = action === 'gift' ? state.city.society!.items.storage.findIndex(row => row.item.id === itemId) : -1;
196:  try {
197:    const next = structuredClone(state);
198:    next.npcs = next.npcs.map(npc => structuredClone(npc));
199:    const npc = next.npcs[index], relationship = npc.character.relationshipToPlayer;
200:    const rules = NPC_INTERACTION, kind = rules.traits.tenderness.kindMultiplier;
201:    const darkTier = lordTraitTier(next, 'dark'), kindPercent = 100 + NPC_BONDS.lordTraits.dark.kindPerTierPercent * darkTier;
202:    const scale = (delta: number, effects: readonly (readonly [string, number])[]) => interactionDelta(npc, delta, effects);
203:    const seq = next.player.actions.entries.length, week = next.player.actions.week;
204:    if (action === 'date' || action === 'intimacy') {
205:      const part = action === 'intimacy' ? selectedPart as SexPart : null;
206:      const outright = action === 'intimacy' && !npc.ntr.letGo && onRoute(next, npc) && npcLevel(npc.ntr).tier === 'corrupted' &&
207:        npcLifeRandom(next.city.world.worldMetadata.worldSeed, 'ntr-refuse:' + week + ':' + npc.character.id + ':' + seq)() < NPC_NTR.tierBehaviour.corrupted.refusePercent / 100;
208:      const success = !outright && actionRoll(next.city.world.worldMetadata.worldSeed, week, seq, 'consent') < consentChance(next, npc, action).percent;
209:      next.player.actions.entries.push({ seq, action, npcId: npc.character.id, outcome: success ? 'done' : 'refused' });
210:      if (success) completeConsentAction(next, npc, action, part, seq, false, venue);
211:      else next.player.actions.pending = { seq, npcId: npc.character.id, action, part, ...(action === 'date' && venue === 'brothel' ? { venue } : {}) };
212:    } else {
213:      if (action === 'talk') {
214:        const effects = [['tenderness', kind], ['greedy', rules.traits.greedy.talkMultiplier]] as const;
215:        relationship.familiarity = clamp(relationship.familiarity + scale(rules.actions.talk.familiarity, effects));
216:        relationship.trust = clamp(relationship.trust + scale(rules.actions.talk.trust, effects));
217:      } else if (action === 'gift') {
218:        const items = next.city.society!.items, rarity = ITEM_CATALOG[items.storage[storageIndex].item.defId].rarity;
219:        const affection = rules.actions.gift.affectionByRarity[rarity];
220:        const effects = [['greedy', rules.traits.greedy.giftMultiplier]] as const;
221:        relationship.affection = darkTier > 0 ? interactionStat(npc, relationship.affection, affection, effects, kindPercent)
222:          : clamp(relationship.affection + scale(affection, effects));
223:        items.storage.splice(storageIndex, 1);
224:      } else if (action === 'praise') {
225:        const effects = [['tenderness', kind], ['proud', rules.traits.proud.praiseMultiplier]] as const;
226:        relationship.respect = darkTier > 0 ? interactionStat(npc, relationship.respect, rules.actions.praise.respect, effects, kindPercent)
227:          : clamp(relationship.respect + scale(rules.actions.praise.respect, effects));
228:        npc.life.mind = clamp(npc.life.mind + scale(rules.actions.praise.mind, effects));
229:        npc.character.needs.recognition = 100;
230:      } else if (action === 'discipline') {
231:        const effects = [['tenderness', rules.traits.tenderness.resentmentMultiplier], ['proud', rules.traits.proud.disciplineResentmentMultiplier]] as const;
232:        relationship.fear = clamp(relationship.fear + rules.actions.discipline.fear);
233:        relationship.resentment = clamp(relationship.resentment + scale(rules.actions.discipline.resentment, effects));
234:        npc.household.obedience = clamp(npc.household.obedience + rules.actions.discipline.obedience);
235:        npc.life.mind = clamp(npc.life.mind + rules.actions.discipline.mind);
236:        harshResentment(next, state, npc.character.id);
237:      } else npc.interaction.orderedRest = true;
238:      const completed = action as InteractionAction;
239:      npc.interaction.lastActionWeek[completed] = week;
240:      history(npc, completed, week);
241:      next.player.actions.entries.push({ seq, action: completed, npcId: npc.character.id, outcome: 'done' });
242:    }
243:    next.city.revision = trialSafe(next.city.revision + 1);
244:    if (isLiveCharacterLifeSessionState(next)) return { success: true, next };
245:  } catch { /* validation or overflow preserves the original session */ }
246:  return fail('EXECUTION_ERROR', 'The action failed validation; the original session was preserved.');
247:}
248:

## origin/main:packages/simulation/src/__tests__/acquisition-fixture.ts

Blob b7e1fb6db1b900544f916bab92ae0ec2b83df5fe; SHA256 0b9f8541319834309b962b2b8183d8a46a5e6130c3ead2bbafcb0caebdf699c8

1:import { acquisitionNpc, createCharacterLifeSession, DEFAULT_PLAYER_DRAFT, P7A_TRIAL, type CharacterLifeSessionState } from '@haven/core';
2:import { executeCharacterLifeCommand } from '../character-life-command.js';
3:import { seedFixtureMansionBeds } from '@haven/core/testing/npcs';
4:
5:export function town(seed = 42): CharacterLifeSessionState {
6:  const made = createCharacterLifeSession(seed, { ...structuredClone(DEFAULT_PLAYER_DRAFT), currentName: 'Market Keeper' });
7:  if (!made.success) throw Error(made.error.message);
8:  stock(made.value).gold = 1_000_000;
9:  seedFixtureMansionBeds(made.value.city);
10:  return made.value;
11:}
12:export function stock(s: CharacterLifeSessionState) {
13:  return s.city.world.settlements[s.city.world.activeSettlementId!].inventory;
14:}
15:export function command(s: CharacterLifeSessionState, type: string, fields: Record<string, unknown> = {}) {
16:  return executeCharacterLifeCommand(s, { type, expectedRevision: s.city.revision, ...fields });
17:}
18:export function succeeded(s: CharacterLifeSessionState, type: string, fields: Record<string, unknown> = {}) {
19:  const result = command(s, type, fields);
20:  if (!result.success) throw Error(type + ': ' + result.error.code + ': ' + result.error.message);
21:  return result;
22:}
23:export function market() {
24:  return succeeded(succeeded(succeeded(town(), 'BUILD', { tileId: 'service-1', typeId: 'guild' }).next,
25:    'BUILD', { tileId: 'spec-2', typeId: 'auction-house' }).next, 'BUILD', { tileId: 'slum-1', typeId: 'slave-market' }).next;
26:}
27:export function populate(s: CharacterLifeSessionState, homes: readonly string[]) {
28:  s.city.society!.wallRing = 2;
29:  s.city.world.week = homes.length + 1;
30:  for (const [id, typeId, level] of [['estate-1', 'mansion', 3], ['estate-2', 'retainers-hall', 2], ['house-5', 'retainers-hall', 2]] as const) {
31:    s.city.tiles.find(t => t.id === id)!.building = { typeId, level, workers: 0, enabled: true };
32:  }
33:  const names = new Set<string>();
34:  const roomIds = seedFixtureMansionBeds(s.city, homes.filter(home => home === 'estate-1').length);
35:  for (const [index, home] of homes.entries()) {
36:    let salt = 0;
37:    let { npc, profile } = acquisitionNpc(s.outside.seed, index + 1, 'guild', 0, salt);
38:    while (names.has(npc.character.name)) ({ npc, profile } = acquisitionNpc(s.outside.seed, index + 1, 'guild', 0, ++salt));
39:    names.add(npc.character.name);
40:    npc.household.home = home;
41:    if (home === 'estate-1') npc.household.room = roomIds.shift()!;
42:    npc.life.history.recent = Array.from({ length: P7A_TRIAL.recentCap }, () => ({ week: index + 1, kind: 'birthday' }));
43:    s.npcs.push(npc); s.profiles.push(profile);
44:  }
45:}
46:

## origin/main:packages/ui/src/__tests__/society-view.test.ts

Blob beac89514722403f5996fb5db6c60ae663d6fc5b; SHA256 04d5e5c00f2b6d9512807cd94f80bb720488548eab2e7ddec7956f494603a7a0

1:import { expect, it } from 'vitest';
2:import { createSocietyState } from '@haven/core';
3:import { insideTiers, buildOptions, staffPools, plannedHousing, wallStatus, effectLine, noteSentence, buildingColour, workforceSummary } from '../society-view.js';
4:it('groups all plots by tier and locks later rings', () => {
5: const tiers=insideTiers(createSocietyState());
6: expect(tiers.map(t=>[t.tier,t.label])).toEqual([['estate','Estates'],['housing','Housing'],['service','Services'],['specialist','Specialist'],['slum','Slum']]);
7: expect(tiers.map(t=>t.plots.length)).toEqual([2,14,8,12,9]);
8: expect(tiers.map(t=>t.plots.filter(p=>!p.locked).length)).toEqual([2,4,2,3,1]);
9: const plots=tiers.flatMap(t=>t.plots);
10: for(const id of ['house-5','slum-2']) expect(plots.find(p=>p.tileId===id)).toEqual({tileId:id,ring:2,locked:true});
11: for(const id of ['house-12','house-13','house-14','service-7','service-8','spec-11','spec-12','slum-7','slum-8','slum-9']) {
12:  expect(plots.find(p=>p.tileId===id)).toEqual({tileId:id,ring:4,locked:true});
13: }
14:});
15:it('offers tier-matching active buildings then disabled reserved entries',()=>{
16: const city=createSocietyState();
17: expect(buildOptions(city,'service-1')).toEqual([{typeId:'tavern',label:'Tavern',available:true},{typeId:'hospital',label:'Hospital',available:true},{typeId:'town-hall',label:'Town Hall',available:true},{typeId:'military-barracks',label:'Military Barracks',available:true},{typeId:'watch-house',label:'Watch House',available:true},{typeId:'guild',label:'Guild',available:true}]);
18: expect(buildOptions(city,'house-1').map(x=>x.typeId)).not.toContain('market');
19: expect(buildOptions(city,'house-1').map(x=>x.typeId)).not.toContain('tavern');
20: expect(buildOptions(city,'plain-2').map(x=>x.typeId)).toEqual(['sheep-pasture','herb-garden','quarry','weaver','farm','processor','logging','mine','workshop']);
21: expect(buildOptions(city,'house-5')).toEqual([]);
22: expect(buildOptions(city,'estate-1')).toEqual([]);
23: expect(buildOptions(city,'estate-2')).toEqual([]);
24: expect(buildOptions(city,'house-12')).toEqual([]);
25:});
26:it('reports the four starting staff pools',()=>{
27: const city=createSocietyState();
28: expect(staffPools(city)).toEqual({basic:{assigned:2,available:5},makers:{assigned:2,available:2},luminaries:{assigned:0,available:1},merchants:{assigned:0,available:1}});
29: expect(workforceSummary(city)).toBe('Basic 2/5 · Makers 2/2 · Luminaries 0/1 · Merchants 0/1 WF assigned');
30:});
31:it('sums enabled planned housing from catalogue levels',()=>{
32: const city=createSocietyState();
33: expect(plannedHousing(city)).toEqual({free:70,makers:25,luminaries:18,merchants:15,elite:0,bound:0});
34: city.tiles.find(t=>t.id==='house-1')!.building!.enabled=false;
35: expect(plannedHousing(city).free).toBe(0);
36:});
37:it('describes the next wall and completed wall',()=>{
38: const city=createSocietyState();
39: expect(wallStatus(city)).toEqual({ring:1,openPlots:10,next:{ring:2,text:"Needs an operating Builders' Yard. Cost: 30 Gold, 20 Wood, 10 Iron."}});
40: city.society!.wallRing=3;expect(wallStatus(city)).toEqual({ring:3,openPlots:33,next:{ring:4,text:'Needs an operating Counting House. Cost: 100 Gold, 60 Wood, 30 Iron, 45 Stone.'}});
41: city.society!.wallRing=4;expect(wallStatus(city)).toEqual({ring:4,openPlots:43,next:null});
42:});
43:it('uses exact effect, note and colour copy',()=>{
44: expect(effectLine('makers-rowhouses',2)).toBe('Houses 25 Makers');
45: expect(effectLine('trading-post',2)).toBe('Imports 4 Luxury per week for 6 Gold');
46: expect(effectLine('brothel',1)).toBe('');
47: expect(noteSentence('makers','housing-full',0)).toBe("No Makers arrived: Makers' housing is full.");
48: expect(noteSentence('bound','food-short',0)).toBe('The Bound went short of Food.');
49: expect(noteSentence('free','debt-enslavement',2)).toBe('2 Free residents fell into debt slavery.');
50: expect(buildingColour('hospital')).toBe('luminaries');expect(buildingColour('tavern')).toBe('none');expect(buildingColour('processor')).toBe('makers');
51: expect(['mansion','retainers-hall','guild','auction-house','slave-market'].map(buildingColour)).toEqual(['merchants','luminaries','makers','free','bound']);
52: expect(effectLine('mansion',1)).toBe('10 NPC beds');
53: expect(effectLine('retainers-hall',2)).toBe('50 NPC beds');
54:});
55:import {orderRows,orderReportLines,RESEARCH_LABELS} from '../society-view.js';
56:it('offers the complete E1 Slum list with Brothel active and the other reserved entries disabled', () => {
57:  expect(buildOptions(createSocietyState(), 'slum-1')).toStrictEqual([
58:    { typeId: 'slave-quarters', label: 'Slave Quarters', available: true },
59:    { typeId: 'watch-house', label: 'Watch House · +5 Security in the Slum', available: true },
60:    { typeId: 'brothel', label: 'Brothel', available: true },
61:    { typeId: 'drug-store', label: 'Drug Store', available: true },
62:    { typeId: 'slave-market', label: 'Slave Market', available: true },
63:    { typeId: 'black-market', label: 'Black Market — Not available yet', available: false },
64:    { typeId: 'arena', label: 'Arena — Not available yet', available: false },
65:  ]);
66:});
67:it('offers Slum Watch House and previews new city order',()=>{
68: const city=createSocietyState();
69: expect(buildOptions(city,'slum-1')).toContainEqual({typeId:'watch-house',label:'Watch House · +5 Security in the Slum',available:true});
70: expect(orderRows(city).map(r=>[r.label,r.value,r.band])).toEqual([['Security',30,'Low'],['Crime',10,'Low'],['Authority',50,'Fair']]);
71: expect(RESEARCH_LABELS).toEqual({'deep-mining':'Deep Mining','watch-patrols':'Watch Patrols','barracks-drill':'Barracks Drill'});
72:});
73:it('renders exact order report copy and omits zero effects',()=>{
74: const order={before:{security:25,crime:60,authority:25},after:{security:30,crime:55,authority:28},targets:{security:40,crime:10,authority:50},theftMilli:{wood:500,gold:1200,food:300},tensionAdded:2,satisfactionLost:1,taxModifierBps:-1000,taxDeltaMilli:-100,arrivalsBudgetBefore:3,arrivalsBudgetAfter:1};
75: const report={order} as import('@haven/core').TileTrialReport;
76: expect(orderReportLines(report)).toEqual(['Security 25 → 30 (target 40)','Crime 60 → 55 (target 10)','Authority 25 → 28 (target 50)','Theft: −1.2 Gold, −0.3 Food, −0.5 Wood','Crime raised Tension by 2.','Crime lowered satisfaction by 1.','Authority 25: taxes −10%.','Authority 25: half of the newcomers turned away.']);
77: Object.assign(order,{theftMilli:{},tensionAdded:0,satisfactionLost:0,taxModifierBps:0,arrivalsBudgetAfter:3});expect(orderReportLines(report)).toHaveLength(3);
78: Object.assign(order,{taxModifierBps:2000,arrivalsBudgetAfter:4});order.before.authority=100;
79: expect(orderReportLines(report).slice(3)).toEqual(['Authority 100: taxes +20%.','Authority 100: one more newcomer stayed.']);
80:});
81:

## origin/main:packages/ui/src/__tests__/npc-bonds-view.test.ts

Blob c0d9da74f5194b6e0f4f124e9ca0d83bc877a00b; SHA256 7b8ec9b8426d6a3fc016420f66d3af057409de65eae7dbb69f9a48c572e3aab0

1:import { expect, it, vi } from 'vitest';
2:import { createRequire } from 'node:module';
3:import { compile } from 'svelte/compiler';
4:import { transpileModule, ModuleKind, ScriptTarget } from 'typescript';
5:import type { Component } from 'svelte';
6:import * as core from '@haven/core';
7:import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
8:import { executeCharacterLifeCommand } from '../../../simulation/src/character-life-command.js';
9:import { populate, stock, succeeded, town } from '../../../simulation/src/__tests__/acquisition-fixture.js';
10:import * as letters from '../report-letters.js';
11:
12:const readGuard = vi.hoisted(() => ({ active: false }));
13:vi.mock('@haven/core', async importOriginal => {
14:  const actual = await importOriginal<typeof import('@haven/core')>();
15:  return { ...actual, npcLifeRandom: vi.fn((seed: number, salt: string) => { if (readGuard.active) throw Error('A view must not draw random numbers.'); return actual.npcLifeRandom(seed, salt); }) };
16:});
17:
18:type S = core.CharacterLifeSessionState;
19:type SecretView = { text: string; answered: string | null; choices: { answer: core.SecretAnswer; effect: string; enabled: boolean; reason: string | null }[] };
20:type View = { intent: { label: string; reasons: string[] } | null; arc: { template: string; stage: string; road: string | null; next: string | null }; bonds: { name: string; band: string; closeness: number; rivalry: number }[]; secret: SecretView | null };
21:type LordView = { name: string; tier: number | null; benefit: string | null; downside: string | null; counts: string };
22:type Context = { character: { id: string; name: string }; household?: { status: core.NpcStatus }; secret?: core.NpcSecret | null; intent?: core.NpcIntent | null };
23:type Group = { npcId: string; name: string; lines: string[] };
24:const modules = import.meta.glob<{ npcBondsView(s: S, id: string): View | null }>('../npc-bonds-view.ts', { eager: true });
25:const lordModules = import.meta.glob<{ lordTraitView(road: core.LordRoad): LordView }>('../lord-trait-view.ts', { eager: true });
26:const cardSources = import.meta.glob<string>('../NpcSecretCard.svelte', { eager: true, query: '?raw', import: 'default' });
27:const npc = (s: S, index = 0) => s.npcs[index];
28:const answers = ['accept', 'punish', 'use'] as const;
29:const secrets = ['spy', 'debtor', 'noble', 'thief'] as const;
30:const effects = {
31:  spy: ['Trust +10', 'Fear +10 · Resentment +10', 'Money +4 · Resentment +5 · Mind +3'],
32:  debtor: ['Money −6 · Trust +15 · Affection +5', 'Fear +8 · Resentment +8', 'Obedience +15 · Resentment +5'],
33:  noble: ['Trust +10 · Respect +5', 'Fear +10 · Resentment +12', 'Money +8 · Resentment +10 · Mind +3'],
34:  thief: ['Trust +8', 'Fear +8 · Resentment +8 · Obedience +5', 'Money +3 · Mind +5'],
35:} as const;
36:function bytes(s: S) { const r = serializeCharacterLifeSave(s); expect(r.success, 'Fixture exports through real codec').toBe(true); if (!r.success) throw Error(r.error.message); return r.text; }
37:function imported(s: S) { expect(core.isCharacterLifeSessionState(s)).toBe(true); const text = bytes(s), r = deserializeCharacterLifeSave(text); expect(r.success, 'Fixture imports through real codec').toBe(true); if (!r.success) throw Error(r.error.message); expect(r.state).toStrictEqual(s); expect(bytes(r.state)).toBe(text); return r.state; }
38:function fixture(count = 1): S {
39:  const s = town(42); populate(s, Array<string>(count).fill('estate-2'));
40:  Object.assign(stock(s), { gold: 1000000, food: 1000000, wheat: 1000000, wood: 1000000, iron: 1000000 });
41:  s.city.society!.stocksMilli = { stone: 1000000, wool: 1000000, cloth: 1000000, herbs: 1000000 };
42:  s.player.actions = { week: s.city.world.week, entries: [], pending: null };
43:  s.player.road = { light: 0, dark: 0, trait: null }; s.player.purse.moneyMilli = 10000; s.player.purse.robbery = null;
44:  s.npcs.forEach((n, i) => {
45:    n.character.name = ['Rhea', 'Sela', 'Tamar', 'Nora', 'Una', 'Vera', 'Wren', 'Ylva'][i];
46:    Object.assign(n.household, { status: 'servant', home: 'estate-2', room: null, role: null, training: null, notice: null, obedience: 40 });
47:    n.household.contract = { weeksLeft: 100, wageMilli: 1000, unpaidWeeks: 0, stressHits: 0 };
48:    n.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
49:    for (const key of core.REQUIRED_RELATIONSHIP) n.character.relationshipToPlayer[key] = 50;
50:    for (const key of core.REQUIRED_EMOTIONS) n.character.emotions[key] = 0;
51:    Object.assign(n.character.needs, { intimacy: 100, recognition: 100 });
52:    Object.assign(n.life, { mind: 50, stress: 20, working: true, lust: 0, arousal: 0 });
53:    n.life.history = { counters: {}, recent: [] }; n.postTileId = null; n.interaction = core.createNpcInteraction();
54:    n.intent = null; n.arc = { stage: 0, stageWeek: s.city.world.week, road: null }; n.secret = null;
55:  }); s.bonds = []; return imported(s);
56:}
57:function boughtSlave(): { state: S; index: number } {
58:  const market = succeeded(fixture(6), 'BUILD', { tileId: 'slum-1', typeId: 'slave-market' }).next;
59:  const state = imported(succeeded(market, 'BUY_NPC', { source: 'slave-market', slot: 0, homeTileId: 'estate-1' }).next);
60:  return { state, index: state.npcs.findIndex(n => n.household.source === 'slave-market') };
61:}
62:function reading<T>(read: () => T): T { const previous = readGuard.active; readGuard.active = true; try { return read(); } finally { readGuard.active = previous; } }
63:function view(s: S, id = npc(s).character.id) { const fn = modules['../npc-bonds-view.ts']?.npcBondsView; expect(typeof fn, 'npcBondsView export is required').toBe('function'); const before = JSON.stringify(s); const result = reading(() => fn!(s, id)); expect(JSON.stringify(s)).toBe(before); return result; }
64:function lord(road: core.LordRoad) { const fn = lordModules['../lord-trait-view.ts']?.lordTraitView; expect(typeof fn, 'lordTraitView export is required').toBe('function'); const before = JSON.stringify(road), result = reading(() => fn!(road)); expect(JSON.stringify(road)).toBe(before); return result; }
65:function base(): View { return { intent: null, arc: { template: 'Retainer', stage: 'Not started', road: null, next: 'familiarity 20; 2 more weeks' }, bonds: [], secret: null }; }
66:function revealed(s: S, id: core.SecretId = 'spy') { npc(s).secret = { id, sinceWeek: 1, revealed: true, answer: null }; return imported(s); }
67:function secret(id: core.SecretId): SecretView { return { text: core.NPC_BONDS.secrets.reveal[id], answered: null, choices: answers.map((answer, i) => ({ answer, effect: effects[id][i], enabled: true, reason: null })) }; }
68:function pending(s: S, index = 0) { const id = npc(s, index).character.id; s.player.actions.entries = [{ seq: 0, npcId: id, action: 'date', outcome: 'refused' }]; s.player.actions.pending = { seq: 0, npcId: id, action: 'date', part: null }; return imported(s); }
69:function closed(s: S) { const r = executeCharacterLifeCommand(s, { type: 'END_WEEK', expectedRevision: s.city.revision, expectedWeek: s.city.world.week }); expect(r.success, 'END_WEEK setup succeeds').toBe(true); if (!r.success) throw Error(r.error.message); expect(core.isLiveCharacterLifeSessionState(r.next)).toBe(true); return r; }
70:function report(interactions?: core.InteractionReport): core.TileTrialReport {
71:  return { week: 2, before: { gold: 10000, food: 2000, wheat: 0, wood: 0, iron: 0 }, after: { gold: 10000, food: 1000, wheat: 0, wood: 0, iron: 0 }, taxMilli: 1000, farmBatchGoldMilli: 0, farmExtraUpkeepMilli: 0, upkeepPaidMilli: 1000, unpaidUpkeepMilli: 0, foodDemandMilli: 1000, foodConsumedMilli: 1000, happinessBefore: 50, happinessAfter: 50, goods: { demandMilli: 1000, servedMilli: 1000, fulfillmentBps: 10000, woodUsed: 0, ironUsed: 0, revenueMilli: 0 }, items: { materials: [], found: null, expired: [], legendary: null, hospitalOperated: false, regen: 0 }, activities: [], ...(interactions ? { interactions } : {}) };
72:}
73:function groups(r: core.TileTrialReport, names: readonly Context[]) { const before = JSON.stringify({ r, names }); const value = reading(() => (letters.interactionReportGroups as (r: core.TileTrialReport, names: readonly Context[]) => Group[])(r, names)); expect(JSON.stringify({ r, names })).toBe(before); return value; }
74:function traitLine(r: core.TileTrialReport) { const fn: unknown = Reflect.get(letters, 'interactionTraitLine'); expect(typeof fn, 'interactionTraitLine export is required').toBe('function'); return reading(() => (fn as (r: core.TileTrialReport) => string | null)(r)); }
75:function frozen<T>(value: T): T { if (value && typeof value === 'object') { for (const child of Object.values(value)) frozen(child); Object.freeze(value); } return value; }
76:const context = (id: string, name: string, status: core.NpcStatus = 'servant'): Context => ({ character: { id, name }, household: { status } });
77:const blankInteractions = (): core.InteractionReport => ({ actions: [], requests: [], expired: [] });
78:const reasons: [string, string, string] = ['high Arousal', 'fond of you', 'longs for closeness'];
79:
80:it('projects a fresh household without inventing an intent', () => { // V001
81:  const s = fixture(); expect(view(s)).toStrictEqual(base());
82:});
83:it('names all six stored intents and preserves three reasons', () => { // V002
84:  for (const [id, label] of [['rest', 'Rest'], ['hobby', 'Hobby'], ['seekPlayer', 'Seek Player'], ['socialise', 'Socialise'], ['seekNpcPartner', 'Seek NPC partner'], ['seekMan', 'Seek man in the city']] as const) {
85:    const s = fixture(); npc(s).intent = { id, week: s.city.world.week, hobby: null, factors: [...reasons] };
86:    expect(view(imported(s))).toStrictEqual({ ...base(), intent: { label, reasons: [...reasons] } });
87:  }
88:});
89:it('names the stored hobby without inventing a venue visit', () => { // V003
90:  const s = fixture(); npc(s).intent = { id: 'hobby', week: s.city.world.week, hobby: 'music', factors: ['low Stress', 'a venue is open', 'high Arousal'] };
91:  expect(s.city.tiles.some(t => t.building?.typeId === 'tavern')).toBe(false);
92:  expect(view(imported(s))).toStrictEqual({ ...base(), intent: { label: 'Hobby — Music', reasons: ['low Stress', 'a venue is open', 'high Arousal'] } });
93:  npc(s).intent!.hobby = null; expect(view(imported(s))).toStrictEqual({ ...base(), intent: { label: 'Hobby', reasons: ['low Stress', 'a venue is open', 'high Arousal'] } });
94:});
95:it('copies stored factor labels without rescoring them', () => { // V004
96:  const s = fixture(); npc(s).intent = { id: 'rest', week: s.city.world.week, hobby: null, factors: ['high Arousal', 'high Stress', 'sad'] }; npc(s).life.stress = 0;
97:  expect(view(imported(s))).toStrictEqual({ ...base(), intent: { label: 'Rest', reasons: ['high Arousal', 'high Stress', 'sad'] } });
98:});
99:it('writes every next gate and singular plural and ready time', () => { // V005
100:  const rows = [
101:    [0, 'Not started', 'familiarity 20', 2, null],
102:    [1, 'Stranger', 'trust 30 or obedience 40', 3, null],
103:    [2, 'Trusted', 'affection 50 or obedience 60', 4, null],
104:    [3, 'Confidant', 'affection 65 or fear 60; Mind ≤ 40 or ≥ 60', 4, null],
105:    [4, 'Loyal', 'affection 75 or obedience 80; stay on the Light road', 5, 'light'],
106:  ] as const;
107:  for (const [stage, stageName, gate, minimum, road] of rows) for (const left of [2, 1, 0]) {
108:    const s = fixture(6); npc(s).arc = { stage, stageWeek: s.city.world.week - minimum + left, road };
109:    const time = left === 0 ? 'ready this week' : left === 1 ? '1 more week' : '2 more weeks';
110:    expect(view(imported(s))).toStrictEqual({ ...base(), arc: { template: 'Retainer', stage: stageName, road: road ? 'Light' : null, next: gate + '; ' + time } });
111:  }
112:});
113:it('switches the current template without resetting the stage', () => { // V006
114:  const s = fixture(6); npc(s).arc = { stage: 3, stageWeek: 5, road: null };
115:  const expected = { template: 'Retainer', stage: 'Confidant', road: null, next: 'affection 65 or fear 60; Mind ≤ 40 or ≥ 60; 2 more weeks' };
116:  expect(view(imported(s))).toStrictEqual({ ...base(), arc: expected });
117:  npc(s).household.status = 'lifelong'; npc(s).household.contract = null;
118:  expect(view(imported(s))).toStrictEqual({ ...base(), arc: { ...expected, template: 'Beloved', stage: 'Intimate' } }); expect(npc(s).arc).toStrictEqual({ stage: 3, stageWeek: 5, road: null });
119:});
120:it('distinguishes Devoted from Broken on the Bound arc', () => { // V007
121:  for (const [road, stage, label] of [['light', 'Devoted', 'Light'], ['dark', 'Broken', 'Dark']] as const) {
122:    const bought = boughtSlave(), s = bought.state, target = npc(s, bought.index); target.arc = { stage: 4, stageWeek: s.city.world.week - 2, road };
123:    expect(view(imported(s), target.character.id)).toStrictEqual({ ...base(), arc: { template: 'Bound', stage, road: label, next: 'affection 75 or obedience 80; stay on the ' + label + ' road; 3 more weeks' } });
124:  }
125:});
126:it('completes each five-stage arc without another gate', () => { // V008
127:  for (const [status, template, stage] of [['servant', 'Retainer', 'Sworn'], ['slave', 'Bound', 'Yours'], ['lifelong', 'Beloved', 'Bound for life']] as const) {
128:    const bought = status === 'slave' ? boughtSlave() : null, s = bought ? bought.state : fixture(), target = npc(s, bought?.index ?? 0);
129:    if (status === 'lifelong') { target.household.status = 'lifelong'; target.household.contract = null; } target.arc = { stage: 5, stageWeek: 1, road: 'light' };
130:    expect(view(imported(s), target.character.id)).toStrictEqual({ ...base(), arc: { template, stage, road: 'Light', next: null } });
131:  }
132:});
133:it('uses shipped bond band boundaries and precedence', () => { // V009
134:  for (const [closeness, rivalry, lovers, band] of [[39, 59, false, 'Acquaintance'], [40, 59, false, 'Friend'], [60, 59, false, 'Close friend'], [39, 60, false, 'Rival'], [40, 60, false, 'Friend and rival'], [80, 100, true, 'Lover']] as const) {
135:    const s = fixture(2); s.bonds = [{ a: npc(s).character.id, b: npc(s, 1).character.id, closeness, rivalry, lovers, since: 1 }];
136:    expect(view(imported(s))).toStrictEqual({ ...base(), bonds: [{ name: 'Sela', band, closeness, rivalry }] });
137:  }
138:});
139:it('shows five bonds in other-id order from either endpoint', () => { // V010
140:  const s = fixture(6), target = npc(s, 2), others = s.npcs.filter(n => n !== target);
141:  s.bonds = others.map((other, i) => { const pair = [target.character.id, other.character.id].sort(); return { a: pair[0], b: pair[1], closeness: 40 + i, rivalry: i, lovers: false, since: 1 }; }).reverse();
142:  expect(view(imported(s), target.character.id)).toStrictEqual({ ...base(), bonds: [
143:    { name: 'Rhea', band: 'Friend', closeness: 40, rivalry: 0 }, { name: 'Sela', band: 'Friend', closeness: 41, rivalry: 1 },
144:    { name: 'Nora', band: 'Friend', closeness: 42, rivalry: 2 }, { name: 'Una', band: 'Friend', closeness: 43, rivalry: 3 }, { name: 'Vera', band: 'Friend', closeness: 44, rivalry: 4 },
145:  ] });
146:});
147:it('returns null for an unknown NPC id', () => { // V011
148:  expect(view(fixture(), 'missing')).toBe(null);
149:});
150:it('hides absent and unrevealed secrets completely', () => { // V012
151:  const s = fixture(); expect(view(s)).toStrictEqual(base());
152:  for (const id of secrets) { npc(s).secret = { id, sinceWeek: 1, revealed: false, answer: null }; expect(view(imported(s))).toStrictEqual(base()); }
153:});
154:it('exposes all twelve answer effects in data order', () => { // V013
155:  for (const id of secrets) expect(view(revealed(fixture(), id))).toStrictEqual({ ...base(), secret: secret(id) });
156:});
157:it('uses spendable Money at the exact debtor boundary', () => { // V014
158:  for (const money of [5999, 6000]) {
159:    const s = revealed(fixture(), 'debtor'); s.player.purse.moneyMilli = money;
160:    const expected = secret('debtor'); if (money === 5999) expected.choices[0] = { ...expected.choices[0], enabled: false, reason: 'Not enough Money' };
161:    expect(view(imported(s))).toStrictEqual({ ...base(), secret: expected });
162:    stock(s).gold = 0; expect(view(imported(s))).toStrictEqual({ ...base(), secret: expected });
163:  }
164:});
165:it('reserves robbery Money when displaying debtor Accept', () => { // V015
166:  for (const money of [7999, 8000]) {
167:    const s = revealed(fixture(), 'debtor'); s.player.purse.moneyMilli = money; const week = s.city.world.week;
168:    s.player.purse.robbery = { id: 'home-robbery-w' + week, week, excessMilli: 2000 };
169:    const expected = secret('debtor'); if (money === 7999) expected.choices[0] = { ...expected.choices[0], enabled: false, reason: 'Not enough Money' };
170:    expect(view(imported(s))).toStrictEqual({ ...base(), secret: expected });
171:  }
172:});
173:it('matches phase and target refusal precedence for secret choices', () => { // V016
174:  const s = revealed(fixture(2)), reported = closed(s).next;
175:  const reportExpected = secret('spy'); reportExpected.choices = reportExpected.choices.map(c => ({ ...c, enabled: false, reason: 'Read the report, then choose Plan next week.' }));
176:  expect(view(reported)!.secret).toStrictEqual(reportExpected);
177:  const target = pending(revealed(fixture(2))); target.player.purse.moneyMilli = 0;
178:  const targetExpected = secret('spy'); targetExpected.choices = targetExpected.choices.map(c => ({ ...c, enabled: false, reason: 'Answer the pending refusal first.' }));
179:  expect(view(imported(target))).toStrictEqual({ ...base(), secret: targetExpected });
180:  const other = pending(revealed(fixture(2)), 1); expect(view(other)).toStrictEqual({ ...base(), secret: secret('spy') });
181:});
182:it('does not charge points or reuse the consent lock for secrets', () => { // V017
183:  const s = revealed(fixture()); s.player.actions.entries = Array.from({ length: 5 }, (_, seq) => ({ seq, npcId: npc(s).character.id, action: 'talk' as const, outcome: 'done' as const })); npc(s).interaction.consentLocked = true;
184:  const state = imported(s), before = bytes(state); expect(view(state)).toStrictEqual({ ...base(), secret: secret('spy') }); expect(core.actionPointsLeft(state)).toBe(0); expect(bytes(state)).toBe(before);
185:});
186:it('replaces all answered cards with one exact sentence', () => { // V018
187:  const verbs = { accept: 'accepted it', punish: 'punished her', use: 'used it' };
188:  for (const id of secrets) for (const answer of answers) {
189:    const s = revealed(fixture(), id); npc(s).secret!.answer = answer;
190:    expect(view(imported(s))).toStrictEqual({ ...base(), secret: { text: core.NPC_BONDS.secrets.reveal[id], answered: 'Secret: ' + id + ' — you ' + verbs[answer] + '.', choices: [] } });
191:  }
192:});
193:it('reads frozen NPC records without drawing or mutating', () => { // V019
194:  const s = frozen(fixture(6)), before = JSON.stringify(s); const draw = vi.mocked(core.npcLifeRandom); draw.mockClear();
195:  const first = view(s), second = view(s); expect(first).toStrictEqual(base()); expect(second).toStrictEqual(first); expect(second).not.toBe(first);
196:  expect(second!.bonds).not.toBe(first!.bonds); expect(draw.mock.calls).toStrictEqual([]); expect(JSON.stringify(s)).toBe(before);
197:});
198:it('shows no lord trait and exact zero road counts', () => { // V020
199:  expect(lord({ light: 0, dark: 0, trait: null })).toStrictEqual({ name: 'None', tier: null, benefit: null, downside: null, counts: 'Road completions: Light 0 · Dark 0.' });
200:});
201:it('describes the Light trait at tiers one and three', () => { // V021
202:  for (const tier of [1, 3] as const) expect(lord({ light: tier, dark: 0, trait: { road: 'light', tier } })).toStrictEqual({
203:    name: 'Beloved Lord', tier, benefit: tier === 1 ? 'New NPCs: Trust +5 · Affection +5.' : 'New NPCs: Trust +15 · Affection +15. Neglect rises on even weeks only.',
204:    downside: tier === 1 ? 'Discipline and successful Force: other NPCs with Affection ≥ 60 gain Resentment +2.' : 'Discipline and successful Force: other NPCs with Affection ≥ 60 gain Resentment +6.', counts: 'Road completions: Light ' + tier + ' · Dark 0.',
205:  });
206:});
207:it('describes the Dark trait at tiers one and three', () => { // V022
208:  for (const tier of [1, 3] as const) expect(lord({ light: 0, dark: tier, trait: { road: 'dark', tier } })).toStrictEqual({
209:    name: 'Feared Master', tier, benefit: tier === 1 ? 'Slaves: Consent +5 · Obedience +1/week.' : 'Slaves: Consent +15 · Obedience +3/week.',
210:    downside: tier === 1 ? 'Jealousy gain +50%. Praise Respect and Gift Affection −10%.' : 'Jealousy gain +150%. Praise Respect and Gift Affection −30%.', counts: 'Road completions: Light 0 · Dark ' + tier + '.',
211:  });
212:});
213:it('honors the stored trait road and preserves both counters', () => { // V023
214:  expect(lord({ light: 5, dark: 3, trait: { road: 'dark', tier: 3 } })).toStrictEqual({ name: 'Feared Master', tier: 3, benefit: 'Slaves: Consent +15 · Obedience +3/week.', downside: 'Jealousy gain +150%. Praise Respect and Gift Affection −30%.', counts: 'Road completions: Light 5 · Dark 3.' });
215:});
216:it('names arc events from their stage and current status', () => { // V024
217:  for (const [status, stage, road, line] of [['servant', 3, null, 'Retainer — now Confidant.'], ['lifelong', 3, null, 'Beloved — now Intimate.'], ['slave', 4, 'light', 'Bound — now Devoted.'], ['slave', 4, 'dark', 'Bound — now Broken.']] as const) {
218:    const bought = status === 'slave' ? boughtSlave() : null, target = bought ? npc(bought.state, bought.index) : context('a', 'Rhea', status);
219:    const { id, name } = target.character, r = report({ ...blankInteractions(), arcs: [{ npcId: id, stage, road }] });
220:    expect(groups(r, [target])).toStrictEqual([{ npcId: id, name, lines: [line] }]);
221:  }
222:  expect(groups(report({ ...blankInteractions(), arcs: [{ npcId: 'a', stage: 3, road: null }] }), [{ character: { id: 'a', name: 'Rhea' } }])).toStrictEqual([{ npcId: 'a', name: 'Rhea', lines: ['Bond arc — now stage 3.'] }]);
223:});
224:it('writes every bond event for both named endpoints', () => { // V025
225:  for (const [kind, suffix] of [['friend', 'now Friend.'], ['closeFriend', 'now Close friend.'], ['rival', 'now Rival.'], ['lovers', 'now Lover.'], ['loversEnded', 'no longer Lover.']] as const) {
226:    expect(groups(report({ ...blankInteractions(), bonds: [{ a: 'a', b: 'b', kind }] }), [context('b', 'Sela'), context('a', 'Rhea')])).toStrictEqual([{ npcId: 'a', name: 'Rhea', lines: ['Sela — ' + suffix] }, { npcId: 'b', name: 'Sela', lines: ['Rhea — ' + suffix] }]);
227:  }
228:});
229:it('reports all secret reveals without exposing hidden records', () => { // V026
230:  for (const id of secrets) {
231:    const names: Context[] = [{ ...context('a', 'Rhea'), secret: { id, sinceWeek: 1, revealed: false, answer: null } }, { ...context('b', 'Sela'), secret: { id: 'spy', sinceWeek: 1, revealed: false, answer: null } }];
232:    expect(groups(report({ ...blankInteractions(), secrets: ['a'] }), names)).toStrictEqual([{ npcId: 'a', name: 'Rhea', lines: [core.NPC_BONDS.secrets.reveal[id]] }]);
233:  }
234:  expect(groups(report({ ...blankInteractions(), secrets: ['missing'] }), [])).toStrictEqual([{ npcId: 'missing', name: 'Unknown NPC', lines: ['Secret revealed.'] }]);
235:});
236:it('says Wanted you did not ask without inventing a request', () => { // V027
237:  const r = report({ ...blankInteractions(), unasked: ['a'] }); expect(groups(r, [context('a', 'Rhea')])).toStrictEqual([{ npcId: 'a', name: 'Rhea', lines: ['Wanted you; did not ask.'] }]); expect(r.interactions!.requests).toStrictEqual([]);
238:});
239:it('keeps a changed lord trait global and omits absent events', () => { // V028
240:  expect(traitLine(report())).toBe(null); expect(traitLine(report({ ...blankInteractions(), trait: null }))).toBe(null);
241:  for (const [road, tier, line] of [['light', 1, 'Lord trait: Beloved Lord — Tier 1.'], ['dark', 3, 'Lord trait: Feared Master — Tier 3.']] as const) {
242:    const r = report({ ...blankInteractions(), trait: { road, tier } }); expect(traitLine(r)).toBe(line); expect(groups(r, [])).toStrictEqual([]);
243:  }
244:});
245:it('reports only the closing week intent including intent-only weeks', () => { // V029
246:  const name: Context = { ...context('a', 'Rhea'), intent: { id: 'rest', week: 3, hobby: null, factors: ['high Stress', 'sad', 'high Arousal'] } };
247:  expect(groups(report(), [name])).toStrictEqual([{ npcId: 'a', name: 'Rhea', lines: ['Rested: high Stress, sad, high Arousal.'] }]);
248:  for (const week of [1, 2, 4]) expect(groups(report(), [{ ...name, intent: { ...name.intent!, week } }])).toStrictEqual([]);
249:  expect(groups(report(), [{ ...name, intent: null }])).toStrictEqual([]);
250:});
251:it('appends new report rows without disturbing old categories', () => { // V030
252:  const r = report({ actions: [{ npcId: 'b', action: 'talk', outcome: 'done' }, { npcId: 'a', action: 'date', outcome: 'refusalAccepted' }, { npcId: 'a', action: 'training', outcome: 'done' }], requests: ['c', 'b'], expired: ['a'], unasked: ['c'], bonds: [{ a: 'a', b: 'b', kind: 'friend' }], arcs: [{ npcId: 'a', stage: 3, road: null }], secrets: ['b'], trait: { road: 'light', tier: 1 } });
253:  const names = frozen([context('c', 'Tamar'), { ...context('b', 'Sela'), secret: { id: 'spy' as const, sinceWeek: 1, revealed: true, answer: null } }, context('a', 'Rhea')]); frozen(r);
254:  const oldLetters = JSON.stringify(letters.reportLetters(report())), oldStamps = JSON.stringify(letters.reportStamps(report()));
255:  expect(groups(r, names)).toStrictEqual([
256:    { npcId: 'a', name: 'Rhea', lines: ['Date · Refusal accepted', 'Request expired', 'Sela — now Friend.', 'Retainer — now Confidant.'] },
257:    { npcId: 'b', name: 'Sela', lines: ['Talk · Done', 'Request made', 'Rhea — now Friend.', 'was a spy for a rival house.'] },
258:    { npcId: 'c', name: 'Tamar', lines: ['Request made', 'Wanted you; did not ask.'] },
259:  ]); expect(traitLine(r)).toBe('Lord trait: Beloved Lord — Tier 1.'); expect(JSON.stringify(letters.reportLetters(r))).toBe(oldLetters); expect(JSON.stringify(letters.reportStamps(r))).toBe(oldStamps);
260:});
261:it('formats every stored report intent without leaking a hidden secret', () => { // V031
262:  for (const [id, hobby, line] of [['rest', null, 'Rested: high Arousal, fond of you, longs for closeness.'], ['hobby', 'music', 'Pursued a hobby — Music: high Arousal, fond of you, longs for closeness.'], ['hobby', null, 'Pursued a hobby: high Arousal, fond of you, longs for closeness.'], ['seekPlayer', null, 'Wanted you: high Arousal, fond of you, longs for closeness.'], ['socialise', null, 'Socialised: high Arousal, fond of you, longs for closeness.'], ['seekNpcPartner', null, 'Sought her NPC partner: high Arousal, fond of you, longs for closeness.'], ['seekMan', null, 'Sought a man in the city: high Arousal, fond of you, longs for closeness.']] as const) {
263:    const name: Context = { ...context('a', 'Rhea'), intent: { id, week: 3, hobby, factors: [...reasons] }, secret: { id: 'spy', sinceWeek: 1, revealed: false, answer: null } };
264:    expect(groups(report(), [name])).toStrictEqual([{ npcId: 'a', name: 'Rhea', lines: [line] }]);
265:  }
266:});
267:it('renders codec-valid imported late-stage and answered states', () => { // V032
268:  const complete = fixture(); npc(complete).arc = { stage: 5, stageWeek: 1, road: 'light' };
269:  expect(view(imported(complete))).toStrictEqual({ ...base(), arc: { template: 'Retainer', stage: 'Sworn', road: 'Light', next: null } });
270:  const lifelong = fixture(6); npc(lifelong).household.status = 'lifelong'; npc(lifelong).household.contract = null; npc(lifelong).arc = { stage: 3, stageWeek: 5, road: null };
271:  expect(view(imported(lifelong))).toStrictEqual({ ...base(), arc: { template: 'Beloved', stage: 'Intimate', road: null, next: 'affection 65 or fear 60; Mind ≤ 40 or ≥ 60; 2 more weeks' } });
272:  const bought = boughtSlave(), answered = bought.state, target = npc(answered, bought.index); target.secret = { id: 'debtor', sinceWeek: 1, revealed: true, answer: 'use' };
273:  expect(view(imported(answered), target.character.id)).toStrictEqual({ ...base(), arc: { template: 'Bound', stage: 'Not started', road: null, next: 'familiarity 20; 2 more weeks' }, secret: { text: 'fled a debt she cannot pay.', answered: 'Secret: debtor — you used it.', choices: [] } });
274:  const locked = pending(revealed(fixture())); npc(locked).interaction.consentLocked = true;
275:  const expected = secret('spy'); expected.choices = expected.choices.map(c => ({ ...c, enabled: false, reason: 'Answer the pending refusal first.' })); expect(view(imported(locked))).toStrictEqual({ ...base(), secret: expected });
276:});
277:it('does not offer secret commands in a display-only sheet', () => { // V033
278:  const source = cardSources['../NpcSecretCard.svelte']; expect(typeof source, 'NpcSecretCard module is required').toBe('string');
279:  const nativeRequire = createRequire(import.meta.url), render = nativeRequire('svelte/server').render as typeof import('svelte/server').render;
280:  const js = compile(source, { filename: 'NpcSecretCard.svelte', generate: 'server' }).js;
281:  const code = transpileModule(js.code, { compilerOptions: { module: ModuleKind.CommonJS, target: ScriptTarget.ES2022 } }).outputText;
282:  const component = { exports: {} as { default: Component<Record<string, unknown>> } };
283:  const dependencies: Record<string, unknown> = { '@haven/core': core, './npc-bonds-view.js': modules['../npc-bonds-view.ts'] };
284:  new Function('require', 'module', 'exports', code)((id: string) => dependencies[id] ?? nativeRequire(id), component, component.exports);
285:  const projected = secret('spy'), before = JSON.stringify(projected);
286:  const html = reading(() => render(component.exports.default, { props: { npcId: 'a', name: 'Rhea', secret: projected } })).body;
287:  const text = (body: string) => body.replace(/<!--.*?-->/gs, '').replace(/<[^>]*>/g, '').trim();
288:  expect([...html.matchAll(/<button\b([^>]*)>(.*?)<\/button>/gs)].map(([, attrs, body]) => ({ name: text(body), ariaDisabled: /aria-disabled="([^"]*)"/.exec(attrs)?.[1] ?? null, nativeDisabled: /(?:^|\s)disabled(?:\s|=|$)/.test(attrs) }))).toStrictEqual(answers.map(answer => ({ name: { accept: 'Accept', punish: 'Punish', use: 'Use' }[answer], ariaDisabled: 'true', nativeDisabled: false })));
289:  expect([...new Set([...html.matchAll(/<p\b[^>]*>(.*?)<\/p>/gs)].map(([, body]) => text(body)).filter(value => value === 'Actions unavailable.'))]).toStrictEqual(['Actions unavailable.']); expect(JSON.stringify(projected)).toBe(before);
290:});
291:it('preserves all existing action request and expiry report rows', () => { // V034 control
292:  const r = report({ actions: [{ npcId: 'b', action: 'talk', outcome: 'done' }, { npcId: 'a', action: 'date', outcome: 'refusalAccepted' }, { npcId: 'a', action: 'training', outcome: 'done' }], requests: ['c', 'b'], expired: ['a'] });
293:  expect(groups(frozen(r), frozen([{ character: { id: 'c', name: 'Tamar' } }, { character: { id: 'b', name: 'Sela' } }, { character: { id: 'a', name: 'Rhea' } }]))).toStrictEqual([{ npcId: 'a', name: 'Rhea', lines: ['Date · Refusal accepted', 'Request expired'] }, { npcId: 'b', name: 'Sela', lines: ['Talk · Done', 'Request made'] }, { npcId: 'c', name: 'Tamar', lines: ['Request made'] }]);
294:});
295:it('round trips every proposed imported fixture before rendering', () => { // V035 control
296:  for (const id of secrets) {
297:    for (const answer of [null, ...answers]) { const s = revealed(fixture(), id); npc(s).secret!.answer = answer; expect(bytes(imported(s))).toBe(bytes(s)); }
298:    const hidden = fixture(); npc(hidden).secret = { id, sinceWeek: 1, revealed: false, answer: null }; imported(hidden);
299:  }
300:  const bonds = fixture(6); bonds.bonds = bonds.npcs.slice(1).map((n, i) => ({ a: npc(bonds).character.id, b: n.character.id, closeness: 40 + i, rivalry: 0, lovers: i === 0, since: 1 })); imported(bonds);
301:  for (const [road, tier] of [['light', 1], ['light', 3], ['dark', 1], ['dark', 3]] as const) { const s = fixture(); s.player.road = { light: road === 'light' ? tier : 0, dark: road === 'dark' ? tier : 0, trait: { road, tier } }; imported(s); }
302:  for (const money of [7999, 8000]) { const s = revealed(fixture(), 'debtor'); s.player.purse.moneyMilli = money; const week = s.city.world.week; s.player.purse.robbery = { id: 'home-robbery-w' + week, week, excessMilli: 2000 }; imported(s); }
303:  const locked = pending(revealed(fixture(2))); npc(locked).interaction.consentLocked = true; imported(locked); pending(revealed(fixture(2)), 1);
304:  const late = fixture(); npc(late).arc = { stage: 5, stageWeek: 1, road: 'light' }; imported(late);
305:  const lifelong = fixture(6); npc(lifelong).household.status = 'lifelong'; npc(lifelong).household.contract = null; npc(lifelong).arc = { stage: 3, stageWeek: 5, road: null }; imported(lifelong);
306:  expect(core.isLiveCharacterLifeSessionState(closed(fixture()).next)).toBe(true);
307:}, 20_000);
308:it('proves the exact debtor oracle catches an enabled-choice mutation', () => { // V036
309:  const s = revealed(fixture(), 'debtor'); s.player.purse.moneyMilli = 5999; const state = imported(s), before = bytes(state);
310:  const expected = { ...base(), secret: secret('debtor') }; expected.secret.choices[0] = { ...expected.secret.choices[0], enabled: false, reason: 'Not enough Money' };
311:  const actual = view(state); expect(actual).toStrictEqual(expected);
312:  const mutant = structuredClone(actual!); mutant.secret!.choices[0].enabled = true;
313:  let failure: unknown; try { expect(mutant).toStrictEqual(expected); } catch (caught) { failure = caught; }
314:  expect(failure).toBeDefined(); const diagnostic = failure as { name: string; actual: unknown; expected: unknown };
315:  expect(diagnostic.name).toBe('AssertionError'); expect(diagnostic.actual).toStrictEqual(mutant); expect(diagnostic.expected).toStrictEqual(expected); expect(bytes(state)).toBe(before);
316:});
317:

## origin/main:packages/ui/src/npc-bonds-view.ts

Blob a8d5a80d1fbfc875a66bb151f6c7ab4c9c6cc7f4; SHA256 b2aa27cf236be135f578e6a1edf680dea8842b15d334f4c4a733a4a186ca174d

1:import {
2:  arcStageName, arcTemplate, bondBand, canSpendMoney, nextGate, NPC_BONDS, NPC_HOBBIES, P7B_TRIAL,
3:  type CharacterLifeSessionState, type SecretAnswer, type WorldNpc,
4:} from '@haven/core';
5:import { formatMilli } from './milli-format.js';
6:
7:export interface NpcSecretView {
8:  text: string;
9:  answered: string | null;
10:  choices: { answer: SecretAnswer; effect: string; enabled: boolean; reason: string | null }[];
11:}
12:export interface NpcBondsView {
13:  intent: { label: string; reasons: string[] } | null;
14:  arc: { template: string; stage: string; road: string | null; next: string | null };
15:  bonds: { name: string; band: string; closeness: number; rivalry: number }[];
16:  secret: NpcSecretView | null;
17:}
18:
19:const intentNames = { rest: 'Rest', hobby: 'Hobby', seekPlayer: 'Seek Player', socialise: 'Socialise', seekNpcPartner: 'Seek NPC partner', seekMan: 'Seek man in the city' };
20:const bands = { lovers: 'Lover', friendRival: 'Friend and rival', rival: 'Rival', closeFriend: 'Close friend', friend: 'Friend' };
21:const verbs = { accept: 'accepted it', punish: 'punished her', use: 'used it' };
22:const roadName = (road: 'light' | 'dark' | null) => road === 'light' ? 'Light' : road === 'dark' ? 'Dark' : null;
23:
24:function gateText(npc: WorldNpc, week: number): string | null {
25:  const gate = nextGate(npc, week);
26:  if (!gate) return null;
27:  const terms = [gate.any.map(([key, value]) => key + ' ' + value).join(' or ')];
28:  if (gate.road) terms.push(npc.arc.stage >= 4 ? 'stay on the ' + roadName(npc.arc.road) + ' road' : 'Mind ≤ ' + NPC_BONDS.arcs.road.lightMax + ' or ≥ ' + NPC_BONDS.arcs.road.darkMin);
29:  terms.push(gate.weeksLeft === 0 ? 'ready this week' : gate.weeksLeft + (gate.weeksLeft === 1 ? ' more week' : ' more weeks'));
30:  return terms.join('; ');
31:}
32:
33:function secretView(session: CharacterLifeSessionState, npc: WorldNpc): NpcSecretView | null {
34:  const secret = npc.secret;
35:  if (!secret?.revealed) return null;
36:  const text = NPC_BONDS.secrets.reveal[secret.id];
37:  if (secret.answer !== null) return { text, answered: 'Secret: ' + secret.id + ' — you ' + verbs[secret.answer] + '.', choices: [] };
38:  const blocked = session.city.phase !== 'planning' ? 'Read the report, then choose Plan next week.'
39:    : session.player.actions.pending?.npcId === npc.character.id ? 'Answer the pending refusal first.' : null;
40:  const choices = (['accept', 'punish', 'use'] as const).map(answer => {
41:    const effects = NPC_BONDS.secrets.answers[secret.id][answer];
42:    const cost = -(effects.wages ?? 0) * P7B_TRIAL.wageMilli[0];
43:    const reason = blocked ?? (cost > 0 && !canSpendMoney(session.player.purse, cost) ? 'Not enough Money' : null);
44:    const effect = Object.entries(effects).map(([key, delta]) => {
45:      const value = key === 'wages' ? formatMilli(Math.abs(delta * P7B_TRIAL.wageMilli[0])) : String(Math.abs(delta));
46:      const label = key === 'wages' ? 'Money' : key[0].toUpperCase() + key.slice(1);
47:      return label + ' ' + (delta < 0 ? '−' : '+') + value;
48:    }).join(' · ');
49:    return { answer, effect, enabled: reason === null, reason };
50:  });
51:  return { text, answered: null, choices };
52:}
53:
54:export function npcBondsView(session: CharacterLifeSessionState, npcId: string): NpcBondsView | null {
55:  const npc = session.npcs.find(row => row.character.id === npcId);
56:  if (!npc) return null;
57:  const intent = npc.intent;
58:  const neighbours = session.bonds.filter(bond => bond.a === npcId || bond.b === npcId)
59:    .map(bond => ({ bond, other: bond.a === npcId ? bond.b : bond.a }));
60:  neighbours.sort((a, b) => a.other < b.other ? -1 : a.other > b.other ? 1 : 0);
61:  return {
62:    intent: intent ? { label: intentNames[intent.id] + (intent.id === 'hobby' && intent.hobby ? ' — ' + NPC_HOBBIES[intent.hobby].name : ''), reasons: [...intent.factors] } : null,
63:    arc: { template: NPC_BONDS.arcs.templates[arcTemplate(npc)].name, stage: arcStageName(npc), road: roadName(npc.arc.road), next: gateText(npc, session.city.world.week) },
64:    bonds: neighbours.map(({ bond, other }) => {
65:      const band = bondBand(bond);
66:      return { name: session.npcs.find(row => row.character.id === other)?.character.name ?? 'Unknown NPC', band: band ? bands[band] : 'Acquaintance', closeness: bond.closeness, rivalry: bond.rivalry };
67:    }),
68:    secret: secretView(session, npc),
69:  };
70:}
71:

## origin/main:packages/core/src/interaction/types.ts

Blob 1eac51c4a54e71a9c0aa104d33c19a03c7f62296; SHA256 0337e64cdbe71527622b96021f77350b950c4aa6bef52b9c5b129c856976e00a

1:import type { LordRoad } from '../bonds/types.js';
2:import type { SexPart } from '../world/npc-life.js';
3:
4:export const INTERACTION_ACTIONS = ['talk', 'gift', 'date', 'intimacy', 'praise', 'discipline', 'orderRest'] as const;
5:export type InteractionAction = typeof INTERACTION_ACTIONS[number];
6:export type LogAction = InteractionAction | 'training' | 'request' | 'ntrChoose';
7:export type ActionOutcome = 'done' | 'refused' | 'refusalAccepted' | 'forced' | 'forceFailed';
8:export interface PlayerActionEntry { seq: number; action: LogAction; npcId: string | null; outcome: ActionOutcome }
9:export interface PlayerActionLog {
10:  week: number; entries: PlayerActionEntry[];
11:  pending: { seq: number; npcId: string; action: 'date' | 'intimacy'; part: SexPart | null; venue?: 'tavern' | 'brothel' } | null;
12:}
13:export interface NpcInteraction {
14:  weeksNeglected: number; consentLocked: boolean; forcedThisTerm: number; orderedRest: boolean;
15:  lastActionWeek: Partial<Record<InteractionAction, number>>;
16:  lastRefusedWeek: number | null;
17:}
18:export interface InteractionReport {
19:  actions: { npcId: string; action: LogAction; outcome: ActionOutcome }[];
20:  requests: string[]; expired: string[];
21:  unasked?: string[];
22:  bonds?: { a: string; b: string; kind: 'friend' | 'closeFriend' | 'rival' | 'lovers' | 'loversEnded' }[];
23:  arcs?: { npcId: string; stage: number; road: 'light' | 'dark' | null }[];
24:  trait?: LordRoad['trait'];
25:  secrets?: string[];
26:  ntr?: { npcId: string; line: 'warning' | 'excuse' | 'event' | 'tierUp' | 'confrontation' | 'letGo' | 'peeked' | 'caught'; text: string }[];
27:}
28:export interface NpcInteractionCatalog {
29:  marker: 'TRIAL'; actionPointsPerWeek: number; actionPointsMax: number;
30:  actions: {
31:    talk: { familiarity: number; trust: number };
32:    gift: { affectionByRarity: Record<'common' | 'rare' | 'epic' | 'legendary', number> };
33:    date: { affection: number; stress: number; mind: number; hobbyMatch: { tavern: string }; hobbyMultiplier: number };
34:    intimacy: { lust: number; sexExp: [number, number]; playerArousal: number; mindByPart: Record<SexPart, number> };
35:    praise: { respect: number; mind: number };
36:    discipline: { fear: number; resentment: number; obedience: number; mind: number };
37:    orderRest: { stress: number };
38:  };
39:  consent: { base: number; clamp: [number, number]; status: Record<'slave' | 'servant' | 'lifelong', number>;
40:    action: { date: number; intimacy: number }; bands: { likely: number; uncertain: number }; acceptRefusalTrust: number };
41:  force: { base: number; clamp: [number, number]; success: { fear: number; resentment: number; trust: number; mind: number; servantAffection: number };
42:    failure: { resentment: number; trust: number; obedience: number }; renewalRefusedAt: number };
43:  requests: { perWeek: number; refuseAffection: number; expireAffection: number };
44:  jealousy: { affectionMin: number; perAction: number; weeklyCap: number; decay: number };
45:  traits: {
46:    privacy: { mansionIntimacy: number; hallIntimacy: number; tavernDate: number };
47:    tenderness: { kindMultiplier: number; resentmentMultiplier: number }; novelty: { repeatPenalty: number };
48:    roleplay: { dateMultiplier: number }; jealous: { gainMultiplier: number };
49:    lazy: { restMultiplier: number; workStressMultiplier: number }; greedy: { giftMultiplier: number; talkMultiplier: number };
50:    impatient: { requestMultiplier: number }; proud: { praiseMultiplier: number; disciplineResentmentMultiplier: number };
51:  };
52:  history: Record<InteractionAction, string>;
53:}
54:

## origin/main:packages/ui/src/CharacterLifeCity.svelte

Blob 626e26a2c77b6c934dc0965011a5f124f8b8f816; SHA256 a8c8e4eb0ae1494af6274fe274bfb55b2925de3324f7c2d93713f945505f6e6e

1:<script lang="ts">
2:  import LazyPanel from './LazyPanel.svelte';
3:  import { AcquisitionPanel, MansionPanel } from './lazy-panel.js';
4:  import { tick } from 'svelte';
5:  import { applyDifficulty, difficultyProfile, buildingWorkerCap, homeBeds, homeResidents, isAcquisitionSource, managerSlotTileIds, mansionRecruitment, MANSION_TILE_ID, summarizeOutside, societyPlot, TRIAL_BUILDINGS, type PlayerCharacter, type TileTrialState, type WorldNpc, type OutsideWorldState } from '@haven/core';
6:  import {workerDigits,assignBuildingWorkers} from './clearing-workers.js';
7:  import OutsideCity from './OutsideCity.svelte';
8:  import CouncilPanel from './CouncilPanel.svelte';
9:  import LibraryPanel from './LibraryPanel.svelte';
10:  import InsideCity from './InsideCity.svelte';
11:  import HouseholdNotice from './HouseholdNotice.svelte';
12:  import NeedsPanel from './NeedsPanel.svelte';
13:  import { mansionRoomChoices } from './mansion-view.js';
14:  import { buildOptions } from './society-view.js';
15:  import { formatMilli as units } from './milli-format.js';
16:
17:  export let state: TileTrialState;
18:  export let session: import('@haven/core').CharacterLifeSessionState;
19:  export let player: PlayerCharacter;
20:  $: purse = player.purse;
21:  export let npcs: WorldNpc[];
22:  export let selectedId: string;
23:  export let uiEpoch: number;
24:  export let typeId: string;
25:  export let workers: string;
26:  export let workforceError: string;
27:  export let managementError: { action: string; message: string } | null;
28:  export let outside: OutsideWorldState;
29:  export let onselect: (id: string) => void;
30:  export let onworkersinput: () => void;
31:  export let onworkersinvalid: () => void = () => {};
32:  export let oncommand: (type: string, fields?: Record<string, unknown>) => boolean;
33:  export let onopenreports: () => void;
34:  $: upkeepBps = difficultyProfile(state.society!.difficulty).upkeepBps;
35:  let managementHeading: HTMLHeadingElement | undefined;
36:  let moveDrafts: Record<string, string> = {};
37:  let roomDrafts: Record<string, string> = {};
38:  let moveContext = '';
39:  $: {
40:    const context = `${selectedId}:${uiEpoch}`;
41:    if (context !== moveContext) {
42:      moveContext = context;
43:      moveDrafts = {};
44:      roomDrafts = {};
45:    }
46:  }
47:  $: selected = state.tiles.find(tile => tile.id === selectedId)!;
48:  $: fixedEstate = societyPlot(selectedId)?.tier === 'estate';
49:  $: bedCount = homeBeds(state, selectedId);
50:  $: home = bedCount > 0;
51:  $: residents = npcs.filter(npc => npc.household.home === selectedId);
52:  $: destinations = state.tiles
53:    .filter(tile => tile.id !== selectedId && homeBeds(state, tile.id) > 0)
54:    .map(tile => ({
55:      id: tile.id,
56:      label: `${TRIAL_BUILDINGS[tile.building!.typeId].name} (${tile.id})`,
57:      free: tile.id === MANSION_TILE_ID ? mansionRecruitment(state, npcs).free > 0 : homeResidents(npcs, tile.id) < homeBeds(state, tile.id),
58:    }));
59:  $: hasDestination = destinations.some(destination => destination.free);
60:  $: definition = selected.building ? TRIAL_BUILDINGS[selected.building.typeId] : null;
61:  $: options = buildOptions(state,selectedId);
62:  $: if (!options.some(o=>o.typeId===typeId&&o.available)) typeId=options.find(o=>o.available)?.typeId??'';
63:  $: chosen = TRIAL_BUILDINGS[typeId];
64:  $: locked = state.phase === 'report';
65:  $: slots = managerSlotTileIds(state);
66:  $: outsideSummary = summarizeOutside(outside, 'player');
67:
68:  function assignWorkers():void {
69:    const message=assignBuildingWorkers(workers,selectedId,oncommand);
70:    if(message){workforceError=message;onworkersinvalid();}
71:  }
72:  export async function focusManage(fromTile = false): Promise<void> {
73:    if (fromTile && selected.building?.enabled && isAcquisitionSource(selected.building.typeId)) {
74:      const previousFocus = document.activeElement;
75:      try { await AcquisitionPanel.load(); await tick(); }
76:      catch {
77:        if (document.activeElement === previousFocus) managementHeading?.focus();
78:        return;
79:      }
80:      if (document.activeElement !== previousFocus) return;
81:    }
82:    const acquisitionHeading = fromTile ? document.getElementById(`acquisition-panel-${selectedId}`) : null;
83:    (acquisitionHeading ?? managementHeading)?.focus();
84:  }
85:  function pickHome(npcId: string, destination: string): void {
86:    moveDrafts = { ...moveDrafts, [npcId]: destination };
87:    roomDrafts = { ...roomDrafts, [npcId]: '' };
88:  }
89:  async function moveResident(npcId: string, homeTileId: string, roomId: string): Promise<void> {
90:    const fields = homeTileId === MANSION_TILE_ID ? { npcId, homeTileId, roomId } : { npcId, homeTileId };
91:    if (!oncommand('MOVE_NPC_HOME', fields)) return;
92:    const nextDrafts = { ...moveDrafts };
93:    delete nextDrafts[npcId];
94:    moveDrafts = nextDrafts;
95:    roomDrafts = { ...roomDrafts, [npcId]: '' };
96:    await tick();
97:    focusManage();
98:  }
99:  function revealManagementError(node: HTMLParagraphElement, failure: typeof managementError) {
100:    const reveal = (current: typeof failure) => { if (current) node.scrollIntoView({ block: 'nearest' }); };
101:    reveal(failure);
102:    return { update: reveal };
103:  }
104:</script>
105:
106:  <InsideCity {session} {state} {npcs} {purse} {selectedId} {uiEpoch} {locked} {managementError} {onselect} {oncommand} />
107:  <LibraryPanel {state} {locked} {managementError} {oncommand} />
108:  <div class="layout">
109:    <OutsideCity {state} {npcs} {selectedId} {locked} {managementError} {onselect} {oncommand} />
110:
111:    <section class="card" aria-label="Manage tile">
112:      <h3 bind:this={managementHeading} tabindex="-1">{selected.id} · {selected.terrain}</h3>
113:      {#if selected.building && definition}
114:        <h3>{definition.name} · Level {selected.building.level}</h3>
115:        {#if home}
116:          <p>Household upkeep: {units(applyDifficulty(definition.upkeepMilli * selected.building.level, upkeepBps))} Gold/week, paid after city operations. Skipped when Gold runs short.</p>
117:          <section aria-label="Home residents">
118:            <p>Beds used: {residents.length} / {bedCount}</p>
119:            {#if residents.length === 0}
120:              <p>No residents.</p>
121:            {:else}
122:              <ul class="home-residents">
123:                {#each residents as resident (resident.character.id)}
124:                  {@const id = resident.character.id}
125:                  {@const destination = moveDrafts[id] ?? ''}
126:                  {@const roomId = roomDrafts[id] ?? ''}
127:                  {@const rooms = destination === MANSION_TILE_ID ? mansionRoomChoices(state, npcs, resident).filter(option => !option.reason) : []}
128:                  {@const reason = locked ? 'Plan next week to move residents.'
129:                    : !hasDestination ? 'No other home has a free bed.'
130:                    : !destination ? 'Choose a destination home.'
131:                    : !destinations.some(option => option.id === destination && option.free) ? 'That home has no free bed.'
132:                    : destination === MANSION_TILE_ID && !rooms.some(room => room.id === roomId) ? 'Choose a Mansion room.'
133:                    : ''}
134:                  <li>
135:                    <strong>{resident.character.name}</strong>
136:                    {#if resident.secret?.revealed && resident.secret.answer === null}<span><span aria-hidden="true">◆</span> <span>Secret unanswered</span></span>{/if}
137:                    {#if resident.household.notice}
138:                      <HouseholdNotice {session} city={state} npc={resident} {locked}
139:                        onanswer={(choice, part) => oncommand('ANSWER_NOTICE', { npcId: id, choice, ...(part === undefined ? {} : { part }) })}
140:                        onanswered={() => void focusManage()} />
141:                    {/if}
142:                    <label for={`npc-home-destination-${id}`}>Destination for {resident.character.name}</label>
143:                    <select id={`npc-home-destination-${id}`} value={destination} disabled={locked || !hasDestination}
144:                      aria-describedby={reason ? `npc-home-reason-${id}` : undefined}
145:                      onchange={event => pickHome(id, event.currentTarget.value)}>
146:                      <option value="" disabled>Choose a destination home</option>
147:                      {#each destinations as option (option.id)}
148:                        <option value={option.id} disabled={!option.free}>{option.label}{option.free ? '' : ' — No free bed'}</option>
149:                      {/each}
150:                    </select>
151:                    {#if destination === MANSION_TILE_ID}
152:                      <label for={'npc-home-room-' + id}>Room for {resident.character.name}</label>
153:                      <select id={'npc-home-room-' + id} value={roomId} disabled={locked || !rooms.length}
154:                        aria-describedby={reason ? 'npc-home-reason-' + id : undefined}
155:                        onchange={event => { roomDrafts = { ...roomDrafts, [id]: event.currentTarget.value }; }}>
156:                        <option value="">Choose a Mansion room</option>
157:                        {#each rooms as room (room.id)}<option value={room.id}>{room.label}</option>{/each}
158:                      </select>
159:                    {/if}
160:                    {#if reason}<p id={`npc-home-reason-${id}`}>{reason}</p>{/if}
161:                    <button disabled={!!reason} aria-describedby={reason ? `npc-home-reason-${id}` : undefined}
162:                      onclick={() => void moveResident(id, destination, roomId)}>Move</button>
163:                  </li>
164:                {/each}
165:              </ul>
166:            {/if}
167:            {#if managementError?.action === 'MOVE_NPC_HOME' || managementError?.action === 'ANSWER_NOTICE'}
168:              <p id="trial-management-error" role="alert" use:revealManagementError={managementError}>{managementError.message}</p>
169:            {/if}
170:          </section>
171:          {#if selectedId === MANSION_TILE_ID}
172:            {#key uiEpoch}<LazyPanel panel={MansionPanel} {session} city={state} {npcs} {player} {locked} {managementError} {oncommand} {onopenreports} />{/key}
173:            <NeedsPanel {player} {npcs} week={state.world.week} />
174:          {/if}
175:        {:else}
176:        <p>Upkeep: {units(applyDifficulty(definition.upkeepMilli * selected.building.level, upkeepBps))} Gold/week. Farm batch Gold credits this Farm's upkeep.</p>
177:        {/if}
178:        {#if fixedEstate}
179:          <p>This estate is fixed. You can only upgrade its building.</p>
180:        {:else}
181:        <p id="trial-workers-confirmed">Assigned: <strong>{selected.building.workers} WF</strong>. Kept for future weeks until changed.</p>
182:        <label for="trial-workers">Assigned workers (WF)</label>
183:        <input id="trial-workers" type="text" inputmode="numeric" pattern="[0-9]*" bind:value={workers} oninput={event=>{workers=workerDigits(event.currentTarget.value);event.currentTarget.value=workers;workforceError='';onworkersinput();}} disabled={locked || !selected.building.enabled}
184:          aria-invalid={workforceError ? 'true' : 'false'}
185:          aria-describedby={`trial-workers-confirmed${workers !== String(selected.building.workers) ? ' trial-workers-draft' : ''}${workforceError ? ' trial-workers-error' : ''}`} />
186:        {#if workforceError}<p id="trial-workers-error" role="alert">{workforceError}</p>{/if}
187:        {#if workers !== String(selected.building.workers)}<p id="trial-workers-draft">Unapplied draft. Assigned workforce remains {selected.building.workers} WF. Select Assign workers to apply.</p>{/if}
188:        <p>Capacity: {buildingWorkerCap(selected.building.typeId, selected.building.level)} WF.</p>
189:        <details><summary>Building limits</summary><p>Maximum level: {definition.maxLevel}.</p></details>
190:        <button disabled={locked || !selected.building.enabled} onclick={assignWorkers}>Assign workers</button>
191:        <button disabled={locked} aria-describedby={managementError?.action === 'SET_ENABLED' ? 'trial-management-error' : undefined}
192:          onclick={() => oncommand('SET_ENABLED', { tileId: selectedId, enabled: !selected.building!.enabled })}>{selected.building.enabled ? 'Pause' : 'Resume'}</button>
193:        {#if managementError?.action === 'SET_ENABLED'}<p id="trial-management-error" role="alert" use:revealManagementError={managementError}>{managementError.message}</p>{/if}
194:        {/if}
195:        {#if selected.building.level < definition.maxLevel}
196:          {#if home}
197:            <p>Upgrade cost: {units(definition.cost.gold)} Gold.</p>
198:          {:else}
199:            <p>Upgrade cost: {units(definition.cost.gold * (selected.building.level + 1))} Gold, {units(definition.cost.wood * (selected.building.level + 1))} Wood, {units(definition.cost.iron * (selected.building.level + 1))} Iron.</p>
200:          {/if}
201:          {#if fixedEstate && locked}<p id="trial-estate-upgrade-lock">Plan next week to upgrade this estate.</p>{/if}
202:          <button disabled={locked} aria-describedby={managementError?.action === 'UPGRADE' ? 'trial-management-error' : fixedEstate && locked ? 'trial-estate-upgrade-lock' : undefined}
203:            onclick={() => oncommand('UPGRADE', { tileId: selectedId })}>Upgrade</button>
204:          {#if managementError?.action === 'UPGRADE'}<p id="trial-management-error" role="alert" use:revealManagementError={managementError}>{managementError.message}</p>{/if}
205:        {:else}<p>Maximum trial level.</p>{/if}
206:      {:else}<p>Empty tile. Choose a compatible building.</p>{/if}
207:
208:      {#if selected.building?.typeId === 'town-hall'}<CouncilPanel {state} {locked} {oncommand} {managementError} />{/if}
209:      {#if !fixedEstate}
210:      <p>Replace pays full cost and resets level and workers; no refund</p>
211:      <label for="trial-type">Building type</label>
212:      <select id="trial-type" bind:value={typeId} disabled={locked}>
213:        {#each options as option}<option value={option.typeId} disabled={!option.available}>{option.label}</option>{/each}
214:      </select>
215:      {#if chosen}<p>Requires {chosen.terrain.join(' or ')} terrain. Cost: {units(chosen.cost.gold)} Gold, {units(chosen.cost.wood)} Wood, {units(chosen.cost.iron)} Iron. Upkeep: {units(applyDifficulty(chosen.upkeepMilli, upkeepBps))} Gold/week at level 1.</p>{/if}
216:      <button disabled={locked || !chosen || !options.some(o=>o.typeId===typeId&&o.available)} aria-describedby={managementError?.action === 'BUILD' || managementError?.action === 'REPLACE' ? 'trial-management-error' : undefined}
217:        onclick={() => oncommand(selected.building ? 'REPLACE' : 'BUILD', { tileId: selectedId, typeId })}>{selected.building ? 'Replace' : 'Build'}</button>
218:      {/if}
219:      {#if managementError?.action === 'BUILD' || managementError?.action === 'REPLACE'}<p id="trial-management-error" role="alert" use:revealManagementError={managementError}>{managementError.message}</p>{/if}
220:    </section>
221:  </div>
222:
223:<details class="planning-notes"><summary>Planning settings</summary>
224:  <p>Enabled is a planning setting, not proof of operation last week. Assigned workforce and capacity are planning values, not work completed.</p>
225:</details>
226:<section class="card" aria-label="Outside world">
227:  <details>
228:    <summary>Outside world</summary>
229:    <p>Outside tiles: {outsideSummary.total} · Yours: {outsideSummary.mine} · Held by other factions: {outsideSummary.others} · Neutral: {outsideSummary.neutral} · Explored by you: {outsideSummary.explored}</p>
230:    <p>Exploration is not available yet.</p>
231:  </details>
232:</section>
233:<style>
234:  section { min-width: 0; overflow-wrap: anywhere; }
235:  .card { margin-bottom: 16px; background: var(--bg-tertiary); padding: 20px; } h3 { font-size: var(--life-card-heading); margin-bottom: 12px; }
236:  p { margin: 8px 0; line-height: 1.5; }
237:  .layout { display: grid; grid-template-columns: minmax(0, 1.66fr) minmax(0, 1fr); gap: 22px; align-items: start; }
238:  label { display: block; margin: 12px 0 8px; } input, select, button { font: inherit; border-radius: 8px; padding: 10px; border: 1px solid var(--life-control-border); }
239:  input, select { color: var(--text-main); background: transparent; max-width: 100%; } input { width: 7rem; }
240:  button { background: transparent; color: var(--text-main); cursor: pointer; margin: 4px 4px 4px 0; } button:disabled { cursor: default; }
241:  .home-residents { padding-inline-start: 20px; }
242:  .home-residents li + li { margin-block-start: 12px; }
243:  .planning-notes { margin: 4px 0 16px; }
244:  :focus-visible { outline: 3px solid var(--accent-blue); outline-offset: 3px; } [role='alert'] { padding: 12px; border-left: 3px solid var(--accent-red); }
245:  #trial-management-error { scroll-margin-block: 1px; }
246:  @media(min-width: 1440px) { .card { padding: 24px; } }
247:  @media(max-width: 1100px) { .layout { grid-template-columns: minmax(0, 1fr); } }
248:  @media(max-width: 500px) { .card { padding: 16px; } }
249:</style>
250:

## origin/main:tests/e2e/character-life-navigation.helpers.ts

Blob b062c85e0a52ea9173a4614759de595d10fcd856; SHA256 921615b6abd6b37223fedb42bc1d2696ef1e7b374271dd94d45c84131a0ad3b7

1:import { expect,type Locator,type Page } from '@playwright/test';
2:import { readFile } from 'node:fs/promises';
3:import { createCharacterLifeSession,DEFAULT_PLAYER_DRAFT,ITEM_CATALOG,RECIPES,isCharacterLifeSessionState,TRIAL_BUILDINGS,WEEKLY_RESOURCE_KEYS,type CharacterLifeSessionState,type DifficultyId,type TileTrialReport } from '../../packages/core/src/index.ts';
4:import { withNpcs } from '../../packages/core/src/__tests__/helpers/npcs.ts';
5:import { serializeCharacterLifeSave } from '../../packages/persistence/src/character-life-save.ts';
6:import { observeCharacterLife } from '../../packages/simulation/src/character-life-observation.ts';
7:import type { LifeDestination } from '../../packages/ui/src/character-life-navigation.ts';
8:
9:export function makeLife(seed = 12345): CharacterLifeSessionState {
10:  const result = createCharacterLifeSession(seed, { ...structuredClone(DEFAULT_PLAYER_DRAFT), currentName: 'Ana' });
11:  expect(result.success).toBe(true);
12:  if (!result.success) throw new Error(result.error.message);
13:  expect(isCharacterLifeSessionState(result.value)).toBe(true);
14:  return result.value;
15:}
16:
17:export const BROWSER_NPC_KEYS = [
18:  { week: 1, source: 'guild', slot: 0 },
19:  { week: 1, source: 'guild', slot: 1 },
20:  { week: 1, source: 'guild', slot: 2 },
21:] as const;
22:export const BROWSER_NPC_IDS = ['npc_w1_guild_0', 'npc_w1_guild_1', 'npc_w1_guild_2'] as const;
23:
24:export function withBrowserNpcs(session: CharacterLifeSessionState): CharacterLifeSessionState {
25:  return withNpcs(session, BROWSER_NPC_KEYS);
26:}
27:
28:export function makeLifeWithNpcs(seed = 12345): CharacterLifeSessionState {
29:  return withBrowserNpcs(makeLife(seed));
30:}
31:
32:export async function seedBrowserNpcs(page: Page, prepare: (session: CharacterLifeSessionState) => void = () => {}): Promise<void> {
33:  const before = await exportLife(page);
34:  const session = withBrowserNpcs(before);
35:  prepare(session);
36:  await importLife(page, session);
37:}
38:
39:export const charactersView = (page: Page) => page.locator('[data-life-view="characters"]');
40:export const characterWindow = (page: Page) => charactersView(page).getByRole('region', { name: 'Character window', exact: true });
41:export const characterTabs = (page: Page) => characterWindow(page).locator('.profile > [role="tablist"]');
42:export const characterPanel = (page: Page) => characterWindow(page).locator('.profile > [role="tabpanel"]');
43:export const npcSheetTabs = (page: Page) => characterPanel(page).getByRole('tablist', { name: 'NPC sheet', exact: true });
44:
45:export function observeSheetLife(session: CharacterLifeSessionState, report: Readonly<TileTrialReport> | null) {
46:  const week = session.city.world.week;
47:  const npcs = session.npcs.map(npc => ({
48:    ...npc,
49:    character: { ...npc.character, age: Math.floor((week - npc.life.birthWeek) / 40) },
50:  }));
51:  return observeCharacterLife({ ...session, npcs }, report);
52:}
53:
54:// Traverse the real tab order; never manufacture focus or skip hidden-view checks.
55:export async function tabTo(page: Page, target: Locator) {
56:  await expect(target).toBeVisible();
57:  for (let step = 0; step < 160; step++) {
58:    if (await target.evaluate(node => node === document.activeElement)) return;
59:    await page.keyboard.press('Tab');
60:    expect(await page.evaluate(() => !!document.activeElement?.closest('[hidden], [aria-hidden="true"]'))).toBe(false);
61:  }
62:  throw Error(`Control unreachable after 160 Tabs: ${await target.getAttribute('id') ?? await target.textContent()}`);
63:}
64:
65:export async function keyActivate(page: Page, target: Locator) {
66:  await tabTo(page, target); await page.keyboard.press('Enter');
67:}
68:
69:export async function keyGo(page: Page, destination: LifeDestination) {
70:  if (await page.locator('dialog:modal').count()) await keyActivate(page, page.getByRole('dialog').getByRole('button', { name: 'Close', exact: true }));
71:  await keyActivate(page, page.locator(`#life-nav-${destination === 'reports' ? 'report' : destination}`));
72:  await expect(page.locator(`[data-life-view="${destination}"]`)).toBeVisible();
73:}
74:
75:export async function keyText(page: Page, target: Locator, value: string) {
76:  await tabTo(page, target); await page.keyboard.press('ControlOrMeta+A'); await page.keyboard.type(value);
77:}
78:
79:export async function keyPost(page: Page, target: Locator, value: string) {
80:  await tabTo(page, target);
81:  const values = await target.locator('option').evaluateAll(nodes => nodes.map(n => (n as HTMLOptionElement).value));
82:  expect(values).toContain(value);
83:  await page.keyboard.press('Home');
84:  for (let i = 0; i < values.indexOf(value); i++) await page.keyboard.press('ArrowDown');
85:  await page.keyboard.press('Tab');
86:  await expect(target).toHaveValue(value);
87:}
88:
89:export async function watchTurnStatus(page: Page) {
90:  await page.locator('aside p[aria-atomic="true"]').evaluate(node => {
91:    const texts: string[] = [];
92:    const modal: boolean[] = [];
93:    const watched = node as HTMLElement & { mutations: string[]; modalAtMutation: boolean[] };
94:    watched.mutations = texts; watched.modalAtMutation = modal;
95:    new MutationObserver(() => { texts.push(node.textContent ?? ''); modal.push(!!node.closest('dialog:modal')); }).observe(node, { childList: true, characterData: true, subtree: true });
96:  });
97:}
98:
99:export async function turnStatuses(page: Page) {
100:  return page.locator('aside p[aria-atomic="true"]').evaluate(node => (node as HTMLElement & { mutations: string[] }).mutations);
101:}
102:export async function selectPerson(page: Page, id: string) {
103:  await go(page, 'characters');
104:  await charactersView(page).getByTestId(`character-${id}`).click();
105:  await expect(characterWindow(page)).toHaveAttribute('data-character-id', id);
106:  return characterWindow(page);
107:}
108:
109:export async function selectArea(page: Page, name: string) {
110:  const tab = characterTabs(page).getByRole('tab', { name, exact: true });
111:  await tab.click();
112:  await expect(tab).toHaveAttribute('aria-selected', 'true');
113:  return characterPanel(page);
114:}
115:
116:export async function selectNpcSheetTab(page: Page, name: string) {
117:  const tab = npcSheetTabs(page).getByRole('tab', { name, exact: true });
118:  await tab.click();
119:  await expect(tab).toHaveAttribute('aria-selected', 'true');
120:  const panel = characterPanel(page).getByRole('tabpanel', { name, exact: true });
121:  await expect(panel).toBeVisible();
122:  return panel;
123:}
124:
125:export async function expectOneCharacterWindow(page: Page) {
126:  const characters = charactersView(page), window = characterWindow(page);
127:  const tabs = characterTabs(page), panel = characterPanel(page);
128:  await expect(window).toHaveCount(1);
129:  await expect(tabs).toHaveCount(1);
130:  await expect(tabs.getByRole('tab')).toHaveText(['Description', 'Inventory', 'Work', 'Relations']);
131:  await expect(panel).toHaveCount(1);
132:  const hasSheet = await window.getAttribute('data-character-id') !== 'player' &&
133:    await tabs.getByRole('tab', { name: 'Description', exact: true, selected: true }).count() === 1;
134:  await expect(characters.getByRole('tablist')).toHaveCount(hasSheet ? 2 : 1);
135:  await expect(characters.getByRole('tabpanel')).toHaveCount(hasSheet ? 2 : 1);
136:  expect(await characters.locator('[role=tabpanel]').count()).toBe(hasSheet ? 5 : 1);
137:  if (hasSheet) await expect(npcSheetTabs(page).getByRole('tab')).toHaveText(['Profile', 'Skills', '18+', 'History']);
138:}
139:
140:export async function go(page: Page, destination: LifeDestination): Promise<void> {
141:  if (await page.locator('dialog:modal').count()) await page.getByRole('dialog').getByRole('button', { name: 'Close', exact: true }).click();
142:  await page.locator(`#life-nav-${destination === 'reports' ? 'report' : destination}`).click();
143:  await expect(page.locator(`[data-life-view="${destination}"]`)).toBeVisible();
144:}
145:
146:export async function importLife(page: Page, session: CharacterLifeSessionState): Promise<void> {
147:  const encoded = serializeCharacterLifeSave(session);
148:  expect(encoded.success).toBe(true);
149:  if (!encoded.success) throw new Error(encoded.error.message);
150:  const inGame = await page.getByTestId('life-shell').count() > 0;
151:  if (inGame) await go(page, 'session');
152:  await page.getByLabel('Import checkpoint', { exact: true }).setInputFiles({ name: 'life.json', mimeType: 'application/json', buffer: Buffer.from(encoded.text) });
153:  await expect(page.getByTestId('life-shell')).toBeVisible();
154:  if (inGame) await expect(page.locator('[aria-label="Planning checkpoints"] [role="status"]')).toHaveText('Checkpoint imported. Planning restored.');
155:}
156:
157:export async function exportLife(page: Page): Promise<CharacterLifeSessionState> {
158:  await go(page, 'session');
159:  const button = page.getByRole('button', { name: 'Export checkpoint', exact: true });
160:  await expect(button).toBeEnabled();
161:  const pending = page.waitForEvent('download');
162:  await button.click();
163:  const download = await pending;
164:  expect(download.suggestedFilename()).toMatch(/^haven-world-life-week-\d+\.json$/);
165:  const state = JSON.parse(await readFile((await download.path())!, 'utf8')).state;
166:  expect(isCharacterLifeSessionState(state)).toBe(true);
167:  expect(download.suggestedFilename()).toBe(`haven-world-life-week-${state.city.world.week}.json`);
168:  await expect(page.getByTestId('life-end-week')).toHaveAttribute('aria-disabled',
169:    state.city.society?.pendingCard || state.player.purse.robbery ? 'true' : 'false');
170:  return state;
171:}
172:
173:// Independent integer formatter: report expectations must not share the production formatter.
174:export function reportUnits(value: number): string {
175:  expect(Number.isSafeInteger(value)).toBe(true);
176:  const milli = BigInt(Math.abs(value));
177:  const fraction = String(milli % 1000n).padStart(3, '0').replace(/0+$/, '');
178:  return `${value < 0 || Object.is(value, -0) ? '-' : ''}${(milli / 1000n).toLocaleString('en-US')}${fraction ? `.${fraction}` : ''}`;
179:}
180:
181:export function reportMilli(text: string): number {
182:  expect(text).toMatch(/^-?(?:0|[1-9]\d{0,2}(?:,\d{3})*)(?:\.\d{1,3})?$/);
183:  const [whole, fraction = ''] = text.replace(/^-/, '').replaceAll(',', '').split('.');
184:  const milli = BigInt(whole) * 1000n + BigInt(fraction.padEnd(3, '0'));
185:  expect(milli <= BigInt(Number.MAX_SAFE_INTEGER)).toBe(true);
186:  return (text.startsWith('-') ? -1 : 1) * Number(milli);
187:}
188:
189:// Independent UI oracles; never import the production calendar or fulfillment projection.
190:export function reportWeek(text: string): number {
191:  const match = text.match(/^Week (\d+) · Year (\d+) report$/);
192:  expect(match).not.toBeNull();
193:  const weekOfYear = Number(match![1]), year = Number(match![2]);
194:  expect(Number.isSafeInteger(year) && year >= 1).toBe(true);
195:  expect(Number.isInteger(weekOfYear) && weekOfYear >= 1 && weekOfYear <= 40).toBe(true);
196:  const absolute = (year - 1) * 40 + weekOfYear;
197:  expect(Number.isSafeInteger(absolute)).toBe(true);
198:  return absolute;
199:}
200:
201:export function reportFulfillment(supplied: number, demand: number): string {
202:  if (demand === 0) return 'No demand';
203:  return `${Number(BigInt(supplied) * 10000n / BigInt(demand)) / 100}%`;
204:}
205:
206:export const requirementsRegion = (page: Page) => page.getByRole('region', { name: 'City Requirements', exact: true });
207:
208:export async function expectRequirements(page: Page, report: Readonly<TileTrialReport> | null) {
209:  const strip = requirementsRegion(page);
210:  await expect(strip).toBeVisible();
211:  if (!report) {
212:    await expect(strip.getByText('No resolved week yet', { exact: true })).toBeVisible();
213:    expect(await strip.textContent()).not.toContain('%');
214:    await expect(strip.locator('[data-fulfillment-track]')).toHaveCount(0);
215:    return;
216:  }
217:  const label = strip.getByText(/^Last resolved week:/);
218:  expect(reportWeek((await label.textContent())!.replace('Last resolved week: ', '') + ' report')).toBe(report.week);
219:  for (const [key, supplied, demand] of [['food', report.foodConsumedMilli, report.foodDemandMilli], ['goods', report.goods.servedMilli, report.goods.demandMilli]] as const) {
220:    const row = strip.getByTestId(`life-requirement-${key}`);
221:    await expect(row).toHaveText(`${reportUnits(supplied)} / ${reportUnits(demand)} · ${reportFulfillment(supplied, demand)}`);
222:    const track = strip.locator(`[data-fulfillment-track="${key}"]`);
223:    if (demand === 0) {
224:      expect(await row.textContent()).not.toContain('%');
225:      await expect(track).toHaveCount(0);
226:    } else {
227:      await expect(track).toHaveAttribute('aria-hidden', 'true');
228:      await expect(track).toHaveCSS('height', '8px');
229:      expect(await track.locator('span').evaluate(node => node.style.width)).toBe(reportFulfillment(supplied, demand));
230:    }
231:  }
232:}
233:
234:// Selectively adapted from QOL 8c8505f: fixture data only, no historical verdicts.
235:export function reportFixture(kind: 'shortage' | 'zero' | 'precision' | 'service' | 'empty'): CharacterLifeSessionState {
236:  const s = makeLifeWithNpcs(), settlement = s.city.world.settlements[s.city.world.activeSettlementId!];
237:  if (kind === 'shortage') {
238:    settlement.inventory.food = 0; settlement.inventory.wheat = 0;
239:    for (const tile of s.city.tiles) if (tile.building) tile.building.workers = 0;
240:  } else if (kind === 'zero') {
241:    for (const cohort of settlement.cohorts) cohort.count = 0;
242:    for (const tile of s.city.tiles) if (tile.building) tile.building.workers = 0;
243:    Object.assign(s.city.society!.classes,{free:0,makers:{common:0,elite:0},luminaries:{common:0,elite:0},merchants:{common:0,elite:0},bound:{free:0,makers:0,luminaries:0,merchants:0}});
244:    settlement.inventory.gold = 0;
245:  } else if (kind === 'precision') {
246:    settlement.inventory.gold = 100001; settlement.inventory.wheat = 100001;
247:    settlement.inventory.food = 1;
248:    settlement.inventory.wood = 1000001;
249:    s.city.tiles.find(t => t.id === 'field-1')!.building!.workers = 0;
250:    s.city.tiles.find(t => t.id === 'plain-1')!.building!.workers = 1;
251:  } else if (kind === 'service') {
252:    s.city.tiles.find(t=>t.id==='plain-1')!.building!.workers=1;
253:    for (const [id, operation, workers] of [['forest-1', 'logging', 2], ['ore-1', 'mine', 1], ['plain-2', 'goods', 1]] as const) {
254:      const typeId = Object.entries(TRIAL_BUILDINGS).find(([, d]) => d.operation === operation)![0];
255:      s.city.tiles.find(t => t.id === id)!.building = { typeId, level: 1, workers, enabled: true };
256:    }
257:  } else {
258:    for (const tile of s.city.tiles) if (tile.building && !tile.id.startsWith('estate-')) Object.assign(tile.building, { enabled: false, workers: 0 });
259:  }
260:  expect(isCharacterLifeSessionState(s)).toBe(true);
261:  return s;
262:}
263:
264:export const reportRegion = (page: Page) => page.locator('[data-life-view="reports"][data-life-window="report"] [aria-label="Weekly city report"]');
265:
266:export async function openReportDetails(page: Page, ...ids: string[]): Promise<void> {
267:  for (const id of ids) {
268:    const details = reportRegion(page).locator(`[data-letter="${id}"] > details`);
269:    if (await details.getAttribute('open') === null) await details.locator(':scope > summary').click();
270:  }
271:}
272:
273:// Read visible tables inside the existing Steward/Quartermaster Details disclosures.
274:// Read visible cell text; never copy expected.items or a JSON parity payload.
275:async function readItemReport(panel: Locator): Promise<TileTrialReport['items']> {
276:  const quartermaster = panel.getByRole('region', { name: 'Quartermaster item details', exact: true });
277:  const steward = panel.getByRole('region', { name: 'Steward item details', exact: true });
278:  await expect(quartermaster).toBeVisible();
279:  await expect(steward).toBeVisible();
280:  async function rows(region: Locator, name: string, columns: string[]): Promise<string[][]> {
281:    const table = region.getByRole('table', { name, exact: true });
282:    await expect(table).toBeVisible();
283:    await expect(table.getByRole('columnheader')).toHaveText(columns);
284:    const values: string[][] = [];
285:    for (const row of await table.locator('tbody > tr').all()) {
286:      const cells = await row.locator('th,td').allTextContents();
287:      expect(cells).toHaveLength(columns.length);
288:      values.push(cells.map(value => value.trim()));
289:    }
290:    return values;
291:  }
292:  function definition(name: string): string {
293:    const matches = Object.entries(ITEM_CATALOG).filter(([, item]) => item.name === name);
294:    expect(matches).toHaveLength(1);
295:    return matches[0][0];
296:  }
297:  function goal(label: string): NonNullable<TileTrialReport['items']['legendary']>['goal'] {
298:    const goals = { 'Calm city': 'calm', 'Authority 90+ for 4 weeks': 'authority', 'Week 52': 'week52', 'Research complete': 'research' } as const;
299:    expect(Object.hasOwn(goals, label)).toBe(true);
300:    return goals[label as keyof typeof goals];
301:  }
302:  const materials = (await rows(quartermaster, 'Materials this week', ['Plot', 'Material', 'Outcome'])).map(([tileId, name, outcome]) => {
303:    expect(['Kept', 'Lost: stack full (999)']).toContain(outcome);
304:    return { tileId, materialId: definition(name), lost: outcome === 'Lost: stack full (999)' };
305:  });
306:  const foundRows = await rows(quartermaster, 'Item found', ['Item', 'Outcome']);
307:  expect(foundRows.length).toBeLessThanOrEqual(1);
308:  let found: TileTrialReport['items']['found'] = null;
309:  if (foundRows.length) {
310:    const [name, outcome] = foundRows[0];
311:    expect(['Inventory', 'Temporary storage', 'Lost: inventory and temporary storage full']).toContain(outcome);
312:    found = { defId: definition(name), stored: outcome === 'Temporary storage', lost: outcome === 'Lost: inventory and temporary storage full' };
313:  }
314:  const expired = (await rows(quartermaster, 'Expired items', ['Item'])).map(([name]) => definition(name));
315:  const legendaryRows = await rows(steward, 'Legendary rewards', ['Goal', 'Item']);
316:  expect(legendaryRows.length).toBeLessThanOrEqual(1);
317:  const legendary = legendaryRows.length ? { goal: goal(legendaryRows[0][0]), defId: definition(legendaryRows[0][1]) } : null;
318:  const pendingLegendary = (await rows(steward, 'Rewards waiting', ['Goal', 'Status'])).map(([label, status]) => {
319:    expect(status).toBe('Make room in inventory or temporary storage.');
320:    return goal(label);
321:  });
322:  const recovery = quartermaster.getByRole('group', { name: 'Recovery this week', exact: true });
323:  await expect(recovery).toBeVisible();
324:  await expect(recovery.locator('dt')).toHaveText(['Hospital operated', 'Regeneration']);
325:  const values = await recovery.locator('dd').allTextContents();
326:  expect(values).toHaveLength(2);
327:  expect(['Yes', 'No']).toContain(values[0]);
328:  expect(values[1]).toMatch(/^\+\d+$/);
329:  const result: TileTrialReport['items'] = { materials, found, expired, legendary, hospitalOperated: values[0] === 'Yes', regen: Number(values[1].slice(1)) };
330:  if (pendingLegendary.length) result.pendingLegendary = pendingLegendary;
331:  const outputTable = quartermaster.getByRole('table', { name: 'Workshop output', exact: true });
332:  expect(await outputTable.count()).toBeLessThanOrEqual(1);
333:  if (await outputTable.count()) {
334:    const outputRows = await rows(quartermaster, 'Workshop output', ['Plot', 'Work', 'Output', 'Destination']);
335:    expect(outputRows.length).toBeGreaterThan(0);
336:    const places = { Inventory: 'inventory', 'Potion inventory': 'consumables', 'Material stack': 'materials', 'Temporary storage': 'storage', 'Waiting for room': 'ready' } as const;
337:    result.crafted = outputRows.map(([tileId, work, name, destination]) => {
338:      const output = definition(name);
339:      const matches = Object.entries(RECIPES).filter(([, recipe]) => recipe.output === output);
340:      expect(matches).toHaveLength(1);
341:      const [recipeId, recipe] = matches[0];
342:      expect(work).toBe(recipe.kind === 'refine' ? 'Refined' : ITEM_CATALOG[output].category === 'consumable' ? 'Brewed' : 'Crafted');
343:      expect(Object.hasOwn(places, destination)).toBe(true);
344:      return { tileId, recipeId, output, place: places[destination as keyof typeof places] };
345:    });
346:  }
347:  const idleTable = quartermaster.getByRole('table', { name: 'Idle workshops', exact: true });
348:  expect(await idleTable.count()).toBeLessThanOrEqual(1);
349:  if (await idleTable.count()) {
350:    const idleRows = await rows(quartermaster, 'Idle workshops', ['Plot', 'Status']);
351:    expect(idleRows.length).toBeGreaterThan(0);
352:    result.workshopsIdle = idleRows.map(([tileId, status]) => {
353:      expect(status).toBe('No orders completed. Check workers, supplies and upkeep.');
354:      return tileId;
355:    });
356:  }
357:  return result;
358:}
359:
360:// Read every rendered report field, including the NPC life rows.
361:export async function expectReport(
362:  page: Page, expected: Readonly<TileTrialReport>, difficulty: DifficultyId = 'normal',
363:): Promise<TileTrialReport> {
364:  const panel = reportRegion(page), u = reportUnits;
365:  await expect(panel.getByRole('heading', { name: /^Week .* report$/ })).toBeVisible();
366:  // Open base letters for visible text/table assertions; read other parity attributes while closed.
367:  const closedLetters = [];
368:  for (const details of await panel.locator('[data-letter="steward"] > details, [data-letter="quartermaster"] > details, [data-letter="census"] > details').all()) {
369:    if (await details.getAttribute('open') === null) {
370:      closedLetters.push(details);
371:      await details.locator(':scope > summary').click();
372:    }
373:  }
374:  const heading = panel.getByRole('heading', { name: /^Week .* report$/ });
375:  await expect(heading).toBeVisible();
376:  const absoluteWeek = reportWeek((await heading.textContent())!);
377:  expect(absoluteWeek).toBe(expected.week);
378:  for (const name of ['Needs and services', 'Gold and upkeep', 'Population and happiness']) await expect(panel.getByRole('heading', { name, exact: true })).toBeVisible();
379:  await expect(panel.getByText(`Food consumed: ${u(expected.foodConsumedMilli)} / ${u(expected.foodDemandMilli)} · ${reportFulfillment(expected.foodConsumedMilli, expected.foodDemandMilli)}.`, { exact: true })).toBeVisible();
380:  await expect(panel.getByText(`Food unmet: ${u(expected.foodDemandMilli - expected.foodConsumedMilli)}.`, { exact: true })).toBeVisible();
381:  await expect(panel.getByText(`Goods unmet: ${u(expected.goods.demandMilli - expected.goods.servedMilli)}.`, { exact: true })).toBeVisible();
382:  const goods = panel.getByTestId('trial-goods');
383:  await expect(goods).toHaveText(`Goods service: ${u(expected.goods.servedMilli)} / ${u(expected.goods.demandMilli)} · ${expected.goods.demandMilli === 0 ? 'No demand' : `${expected.goods.fulfillmentBps / 100}%`}. Materials used once: ${u(expected.goods.woodUsed)} Wood, ${u(expected.goods.ironUsed)} Iron. Revenue: ${u(expected.goods.revenueMilli)} Gold.`);
384:  const tax = panel.getByText(/^Tax:/);
385:  await expect(tax).toHaveText(`Tax: ${u(expected.taxMilli)} Gold. Upkeep covered: ${u(expected.upkeepPaidMilli)} Gold; unfunded: ${u(expected.unpaidUpkeepMilli)} Gold (no debt). Farm batch payment: ${u(expected.farmBatchGoldMilli)} Gold; extra Farm upkeep: ${u(expected.farmExtraUpkeepMilli)} Gold.`);
386:  await expect(tax).toBeVisible();
387:  const happiness = panel.getByText(/^Happiness:/);
388:  await expect(happiness).toHaveText(`Happiness: ${expected.happinessBefore} → ${expected.happinessAfter}.`);
389:  const table = panel.getByRole('table', { name: 'Weekly stock ledger', exact: true });
390:  await expect(table.getByRole('columnheader')).toHaveText(['Stock', 'Before', 'Stock change', 'After']);
391:  for (const th of await table.getByRole('columnheader').all()) await expect(th).toHaveAttribute('scope', 'col');
392:  const before = {} as TileTrialReport['before'], after = {} as TileTrialReport['after'];
393:  const milli = reportMilli;
394:  for (const key of WEEKLY_RESOURCE_KEYS) {
395:    const row = table.getByRole('row').filter({ has: page.getByRole('rowheader', { name: key, exact: true }) });
396:    await expect(row.getByRole('rowheader')).toHaveAttribute('scope', 'row');
397:    await expect(row.locator('th,td')).toHaveText([key, u(expected.before[key]), u(expected.after[key] - expected.before[key]), u(expected.after[key])]);
398:    const cells = await row.getByRole('cell').allTextContents();
399:    before[key] = milli(cells[0]); after[key] = milli(cells[2]);
400:    expect(milli(cells[1])).toBe(after[key] - before[key]);
401:  }
402:  const activity = panel.locator('details:has(> summary:text-is("Building activity"))');
403:  const calculation = panel.locator('details:has(> summary:text-is("How this is calculated"))');
404:  const activityOpen = await activity.getAttribute('open') !== null, calculationOpen = await calculation.getAttribute('open') !== null;
405:  if (!activityOpen) await activity.locator('summary').click();
406:  await expect(activity.locator('li')).toHaveText([...expected.activities]);
407:  if (!expected.activities.length) await expect(activity.getByText('No building activity recorded.', { exact: true })).toBeVisible();
408:  if (!calculationOpen) await calculation.locator('summary').click();
409:  await expect(calculation.getByText('Stock change is closing stock minus opening stock for this resolved week. It is not gross production or a forecast.', { exact: true })).toBeVisible();
410:  await expect(calculation.getByText(/^TRIAL: each class eats/)).toBeVisible();
411:  const g = (await goods.textContent())!.match(/Goods service: ([\d,]+(?:\.\d+)?) \/ ([\d,]+(?:\.\d+)?) · (No demand|[\d.]+%). Materials used once: ([\d,]+(?:\.\d+)?) Wood, ([\d,]+(?:\.\d+)?) Iron. Revenue: ([\d,]+(?:\.\d+)?) Gold\./)!;
412:  const t = (await tax.textContent())!.match(/[\d,]+(?:\.\d+)?(?= Gold)/g)!, h = (await happiness.textContent())!.match(/\d+(?:\.\d+)?/g)!;
413:  const food = (await panel.getByText(/^Food consumed:/).textContent())!.match(/[\d,]+(?:\.\d+)?/g)!;
414:  if (expected.goods.demandMilli === 0) {
415:    expect(g[3]).toBe('No demand');
416:    expect(milli(g[1])).toBe(0); expect(milli(g[2])).toBe(0);
417:    expect(await goods.textContent()).not.toContain('%');
418:  }
419:  if (expected.foodDemandMilli === 0) {
420:    const foodRow = panel.getByText(/^Food consumed:/);
421:    await expect(foodRow).toContainText('No demand');
422:    expect(await foodRow.textContent()).not.toContain('%');
423:    expect(food.slice(0, 2).map(milli)).toEqual([0, 0]);
424:  }
425:  // Zero-demand BPS comes only from the executor, not an invented UI percentage.
426:  const actual: TileTrialReport = {
427:    week: absoluteWeek, before, after,
428:    items: await readItemReport(panel),
429:    taxMilli: milli(t[0]), upkeepPaidMilli: milli(t[1]), unpaidUpkeepMilli: milli(t[2]), farmBatchGoldMilli: milli(t[3]), farmExtraUpkeepMilli: milli(t[4]),
430:    foodConsumedMilli: milli(food[0]), foodDemandMilli: milli(food[1]), happinessBefore: Number(h[0]), happinessAfter: Number(h[1]),
431:    goods: { servedMilli: milli(g[1]), demandMilli: milli(g[2]), fulfillmentBps: expected.goods.demandMilli === 0 ? expected.goods.fulfillmentBps : milli(g[3].slice(0, -1)) / 10, woodUsed: milli(g[4]), ironUsed: milli(g[5]), revenueMilli: milli(g[6]) },
432:    activities: await activity.locator('li').allTextContents(),
433:  };
434:  if (expected.goodsStock) {
435:    const flow = panel.getByTestId('goods-stock-flow'), f = expected.goodsStock;
436:    await expect(flow).toHaveText(`Goods stock: opening ${u(f.openingMilli)} · produced ${u(f.producedMilli)} · distributed ${u(f.distributedMilli)} · closing ${u(f.closingMilli)}. Demand ${u(f.demandMilli)}; unmet ${u(f.unmetMilli)}; capacity ${u(f.capacityMilli)}; limited by ${f.limitedBy}.`);
437:    const text = (await flow.textContent())!, amounts = text.match(/[\d,]+(?:\.\d+)?/g)!.map(milli);
438:    actual.goodsStock = { openingMilli: amounts[0], producedMilli: amounts[1], distributedMilli: amounts[2], closingMilli: amounts[3], demandMilli: amounts[4], unmetMilli: amounts[5], capacityMilli: amounts[6], limitedBy: text.match(/limited by (none|stock|capacity)/)![1] as typeof f.limitedBy };
439:  } else await expect(panel.getByTestId('goods-stock-flow')).toHaveCount(0);
440:  if (expected.immigration) {
441:    const i = expected.immigration;
442:    const population = panel.getByTestId('trial-immigration');
443:    await expect(population).toHaveText(`Population: ${i.populationBefore} → ${i.populationAfter} · ${i.arrivals} arrivals · Available next week.`);
444:    const detail = calculation.getByText(/^Immigration target:/);
445:    await expect(detail).toHaveText(`Immigration target: ${i.target}. Useful worker slots: ${i.usefulWorkerSlots}. Renewable Food: ${u(i.renewableFoodMilli)}. Reason: ${i.reason}.`);
446:    const p = (await population.textContent())!.match(/\d+/g)!, d = (await detail.textContent())!.match(/Immigration target: (\d+). Useful worker slots: (\d+). Renewable Food: ([\d,]+(?:\.\d+)?). Reason: ([\w-]+)\./)!;
447:    actual.immigration = { populationBefore: Number(p[0]), populationAfter: Number(p[1]), arrivals: Number(p[2]), target: Number(d[1]), usefulWorkerSlots: Number(d[2]), renewableFoodMilli: milli(d[3]), reason: d[4] as typeof i.reason };
448:  } else await expect(panel.getByTestId('trial-immigration')).toHaveCount(0);
449:  if (!activityOpen) await activity.locator('summary').click();
450:  if (!calculationOpen) await calculation.locator('summary').click();
451:  if(expected.outside){
452:    const region=panel.getByRole('region',{name:'Outside report',exact:true});
453:    const outside:NonNullable<TileTrialReport['outside']>={producedMilli:{wood:0,iron:0,stone:0,wool:0,herbs:0,cloth:0},stocksBefore:{stone:0,wool:0,cloth:0,herbs:0},stocksAfter:{stone:0,wool:0,cloth:0,herbs:0},hospitalsIdle:[],cleared:[],researchCompleted:[],exhausted:[],spoiledMilli:{}};
454:    for(const good of Object.keys(outside.producedMilli) as (keyof typeof outside.producedMilli)[])outside.producedMilli[good]=reportMilli((await region.locator(`[data-outside-produced="${good}"]`).textContent())!);
455:    for(const good of Object.keys(outside.stocksBefore) as (keyof typeof outside.stocksBefore)[]){const [before,after]=(await region.locator(`[data-outside-stock="${good}"]`).textContent())!.split(' / ');outside.stocksBefore[good]=reportMilli(before);outside.stocksAfter[good]=reportMilli(after);}
456:    for(const line of await region.locator('p').allTextContents()){
457:      let match=line.match(/^([\d,.]+) (\w+) spoiled: storage full\.$/);
458:      if(match){outside.spoiledMilli[match[2].toLowerCase() as keyof typeof outside.spoiledMilli]=reportMilli(match[1]);continue;}
459:      match=line.match(/^(.+): deposit exhausted; the (.+) closed and the plot is now plain\.$/);
460:      if(match){expect(match[2]).toBe(match[1].startsWith('ore-')?'Iron Mine':'Quarry');outside.exhausted.push(match[1]);continue;}
461:      match=line.match(/^(.+) cleared\.$/);if(match){outside.cleared.push(match[1]);continue;}
462:      const researchLabels={'deep-mining':'Deep Mining','watch-patrols':'Watch Patrols','barracks-drill':'Barracks Drill'} as const;
463:      const topic=(Object.keys(researchLabels) as (keyof typeof researchLabels)[]).find(key=>line===`Research completed: ${researchLabels[key]}.`);
464:      if(topic){outside.researchCompleted.push(topic);continue;}
465:      match=line.match(/^(.+): Hospital idle, no Herbs\.$/);if(match){outside.hospitalsIdle.push(match[1]);continue;}
466:      throw Error(`Unknown Outside report line: ${line}`);
467:    }
468:    actual.outside=outside;
469:  }
470:  if(expected.order){
471:    const captainDetails=panel.locator('[data-letter="captain"] > details');
472:    const captainWasOpen=await captainDetails.getAttribute('open')!==null;
473:    await openReportDetails(page,'captain');
474:    try {
475:    const region=panel.getByRole('region',{name:'Order',exact:true});
476:    await expect(region).toBeVisible();
477:    const order:NonNullable<TileTrialReport['order']>={soldiers:Number(await region.getAttribute('data-order-soldiers')),garrisonSecurity:Number(await region.getAttribute('data-order-garrison-security')),before:{security:0,crime:0,authority:0},after:{security:0,crime:0,authority:0},targets:{security:0,crime:0,authority:0},theftMilli:{},tensionAdded:0,satisfactionLost:0,taxModifierBps:0,taxDeltaMilli:0,arrivalsBudgetBefore:0,arrivalsBudgetAfter:0};
478:    for(const key of ['security','crime','authority'] as const){
479:      const value=region.locator(`[data-order-value="${key}"]`);
480:      await expect(value).toBeVisible();
481:      const text=(await value.textContent())!;
482:      const values=text.match(/\d+/g)!.map(Number);
483:      [order.before[key],order.after[key],order.targets[key]]=values;
484:    }
485:    const calculation=region.locator('details:has(> summary:text-is("Order calculation"))');
486:    const calculationWasOpen=await calculation.getAttribute('open')!==null;
487:    if(!calculationWasOpen)await calculation.locator(':scope > summary').click();
488:    try {
489:    for(const value of await region.locator('[data-order-theft], [data-order-detail]').all())await expect(value).toBeVisible();
490:    for(const entry of await region.locator('[data-order-theft]').evaluateAll(nodes=>nodes.map(n=>({key:n.getAttribute('data-order-theft')!,text:n.textContent!}))))order.theftMilli[entry.key as keyof typeof order.theftMilli]=reportMilli(entry.text);
491:    for(const key of ['taxModifierBps','taxDeltaMilli','arrivalsBudgetBefore','arrivalsBudgetAfter','tensionAdded','satisfactionLost'] as const)order[key]=Number(await region.locator(`[data-order-detail="${key}"]`).textContent());
492:    actual.order=order;
493:    } finally {
494:      if(!calculationWasOpen)await calculation.locator(':scope > summary').click();
495:    }
496:    } finally {
497:      if(!captainWasOpen)await captainDetails.locator(':scope > summary').click();
498:    }
499:  }
500:  if(expected.crisis){
501:    const region=panel.getByRole('region',{name:'Crisis',exact:true,includeHidden:true});
502:    const fields=await region.evaluate(node=>Object.fromEntries([...node.attributes].filter(a=>a.name.startsWith('data-crisis-')).map(a=>[a.name.slice(12),a.value])));
503:    const c:NonNullable<TileTrialReport['crisis']>={stageBefore:fields['stage-before'] as NonNullable<TileTrialReport['crisis']>['stageBefore'],stageAfter:fields['stage-after'] as NonNullable<TileTrialReport['crisis']>['stageAfter'],hungry:fields.hungry==='true',hungerStreak:Number(fields['hunger-streak']),calmStreak:Number(fields['calm-streak']),weeksInStage:Number(fields['weeks-in-stage']),cardOpened:(fields['card-opened']||null) as NonNullable<TileTrialReport['crisis']>['cardOpened'],tensionBefore:Number(fields['tension-before']),tensionAfter:Number(fields['tension-after']),promise:null,lastChoice:null};
504:    const promise=region.locator('[data-crisis-promise]');
505:    if(await promise.count()){const p=await promise.evaluate(n=>({stage:n.getAttribute('data-crisis-stage'),result:n.getAttribute('data-crisis-result'),tensionDelta:Number(n.getAttribute('data-crisis-tension')),authorityDelta:Number(n.getAttribute('data-crisis-authority'))}));c.promise=p as NonNullable<typeof c.promise>;}
506:    const choice=region.locator('[data-crisis-choice]');
507:    if(await choice.count()){const a=await choice.evaluate(n=>({stage:n.getAttribute('data-crisis-stage'),option:n.getAttribute('data-crisis-option'),goldMilli:Number(n.getAttribute('data-crisis-gold'))}));c.lastChoice=a as NonNullable<typeof c.lastChoice>;}
508:    actual.crisis=c;
509:  }
510:  const crime=panel.getByRole('region',{name:'Crime',exact:true,includeHidden:true});
511:  if(await crime.count()){
512:    const f=await crime.evaluate(node=>Object.fromEntries([...node.attributes].filter(a=>a.name.startsWith('data-crime-')).map(a=>[a.name.slice(11),a.value])));
513:    const c:NonNullable<TileTrialReport['crimeEvent']>={standingBefore:Number(f['standing-before']),standingAfter:Number(f['standing-after']),chancePercent:Number(f['chance-percent']),lordHealthLoss:Number(f['lord-health-loss']),event:null};
514:    if(f.kind){
515:      const e:NonNullable<typeof c.event>={kind:f.kind as NonNullable<typeof c.event>['kind'],severity:f.severity as NonNullable<typeof c.event>['severity']};
516:      if(f.target)e.target=f.target as typeof e.target;
517:      if(f.outcome)e.outcome=f.outcome as typeof e.outcome;
518:      for(const [attr,key] of [['loss-milli','lossMilli'],['soldiers-killed','soldiersKilled'],['standing-loss','standingLoss'],['authority-loss','authorityLoss']] as const)if(f[attr]!=='')e[key]=Number(f[attr]);
519:      c.event=e;
520:    }
521:    actual.crimeEvent=c;
522:  }
523:  const laws=panel.getByRole('region',{name:'Laws',exact:true,includeHidden:true});
524:  if(await laws.count()) actual.laws=await laws.evaluate(node=>({inForce:JSON.parse(node.getAttribute('data-laws-in-force')!),costs:JSON.parse(node.getAttribute('data-laws-costs')!),unfunded:JSON.parse(node.getAttribute('data-laws-unfunded')!),incomeMilli:Number(node.getAttribute('data-laws-income-milli')),promise:JSON.parse(node.getAttribute('data-laws-promise')!)}));
525:  const notes = panel.getByRole('region', { name: 'NPC life', exact: true, includeHidden: true });
526:  if (await notes.count()) {
527:    await expect(notes).toBeVisible();
528:    const npcLife: NonNullable<TileTrialReport['npcLife']> = { exhausted: [], recovered: [], birthdays: [] };
529:    const labels = { exhausted: 'Exhausted', recovered: 'Recovered', birthdays: 'Birthday' };
530:    const rows = notes.getByRole('listitem', { includeHidden: true });
531:    await expect(rows).not.toHaveCount(0);
532:    for (const row of await rows.all()) {
533:      const kind = await row.getAttribute('data-npc-life-kind');
534:      const id = await row.getAttribute('data-npc-id');
535:      if ((kind !== 'exhausted' && kind !== 'recovered' && kind !== 'birthdays') || !id) {
536:        throw Error('Invalid NPC life report row.');
537:      }
538:      const name = row.locator('strong');
539:      await expect(row).toBeVisible();
540:      await expect(name).toBeVisible();
541:      await expect(name).toHaveText(/\S/);
542:      await expect(row).toHaveText(`${labels[kind]} · ${(await name.innerText()).trim()}`);
543:      npcLife[kind].push(id);
544:    }
545:    actual.npcLife = npcLife;
546:  }
547:  const householdUpkeep = panel.locator('[data-letter="steward"] .letter-rows dt:text-is("Household upkeep") + dd');
548:  if (await householdUpkeep.count()) {
549:    const amounts = (await householdUpkeep.textContent())?.match(/^([\d,.]+) Gold paid(?: · ([\d,.]+) Gold unpaid)?$/);
550:    if (!amounts) throw Error('Invalid Household upkeep ledger value.');
551:    const [, paid, unpaid] = amounts;
552:    actual.householdUpkeep = { paidMilli: milli(paid), unpaidMilli: unpaid === undefined ? 0 : milli(unpaid) };
553:  }
554:  const householdRows = panel.locator('[data-household-kind]');
555:  if (await householdRows.count()) {
556:    const household: NonNullable<TileTrialReport['household']> = {
557:      bought: [], sold: [], released: [], left: [], lotsToRivals: [], wagesPaidMilli: 0, unpaid: [], notices: [],
558:    };
559:    for (const row of await householdRows.all()) {
560:      const kind = await row.getAttribute('data-household-kind');
561:      const value = (await row.locator('strong').innerText()).trim();
562:      await expect(row).toBeVisible();
563:      if (kind === 'lotsToRivals') {
564:        const match = /^(Auction House|Slave Market) · ([\d,.]+) Gold$/.exec(value);
565:        if (!match) throw Error('Invalid household auction row.');
566:        await expect(row).toHaveText(`Lot sold to a rival · ${value}`);
567:        household.lotsToRivals.push({ source: match[1] === 'Auction House' ? 'auction-house' : 'slave-market', priceMilli: milli(match[2]) });
568:      } else if (kind === 'wagesPaidMilli') {
569:        const match = /^([\d,.]+) Gold$/.exec(value);
570:        if (!match) throw Error('Invalid household wage row.');
571:        await expect(row).toHaveText('Wages paid · ' + value);
572:        household.wagesPaidMilli = milli(match[1]);
573:      } else if (kind === 'bought' || kind === 'sold' || kind === 'released' || kind === 'left' || kind === 'unpaid' || kind === 'notices') {
574:        const labels = { bought: 'Recruited', sold: 'Sold', released: 'Released', left: 'Left', unpaid: 'Wage unpaid', notices: 'Contract notice' };
575:        if (!value) throw Error('Missing household row name.');
576:        await expect(row).toHaveText(`${labels[kind]} · ${value}`);
577:        household[kind].push(value);
578:      } else throw Error('Unknown household row.');
579:    }
580:    actual.household = household;
581:  }
582:  const purse = panel.getByTestId('purse-report');
583:  if (expected.purse) {
584:    await expect(purse).toBeVisible();
585:    const amounts = await purse.locator('dd').allTextContents();
586:    const levy = /^([+\d,.]+) Money · (\d+)% · ([\d,.]+) of ([\d,.]+) Gold paid(?: · ([\d,.]+) Gold shortfall)?$/.exec(amounts[0]);
587:    const donated = /^(?:−([\d,.]+)|0) Money · (?:\+([\d,.]+)|0) Gold$/.exec(amounts[1]);
588:    const balance = /^([\d,.]+) Money$/.exec(amounts[2]);
589:    if (!levy || !donated || !balance) throw Error('Invalid purse report rows.');
590:    const credit = expected.purse.levyPaidMilli * (difficulty === 'easy' ? 2 : 1);
591:    expect(levy[1]).toBe(credit === 0 ? '0' : `+${u(credit)}`);
592:    const robbery = expected.purse.robbery;
593:    await expect(purse.locator('dt')).toHaveText(['Levy', 'Donation', 'Money after', ...(robbery ? ['Robbery'] : [])]);
594:    actual.purse = {
595:      levyPercent: Number(levy[2]), levyDueMilli: milli(levy[4]), levyPaidMilli: milli(levy[3]),
596:      donationsMilli: donated[1] ? milli(donated[1]) : 0,
597:      donationGoldMilli: donated[2] ? milli(donated[2]) : 0, moneyAfterMilli: milli(balance[1]),
598:    };
599:    if (robbery) {
600:      const atRisk = u(robbery.excessMilli) + ' Money at risk';
601:      const labels = { pay: 'Paid', 'chase-success': 'Chase succeeded', 'chase-failure': 'Chase failed', 'let-go': 'Let go' };
602:      const row = purse.locator('dt:text-is("Robbery") + dd');
603:      const loss = robbery.outcome === 'pending' ? '' : robbery.lossMilli ? '−' + u(robbery.lossMilli) : '0';
604:      await expect(row).toHaveText(robbery.outcome === 'pending'
605:        ? 'Awaiting answer · ' + atRisk : labels[robbery.outcome] + ' · ' + loss + ' Money · ' + atRisk);
606:      const parsed = (await row.textContent())!.split(' · ');
607:      const excessMilli = milli(parsed.at(-1)!.replace(' Money at risk', ''));
608:      if (parsed[0] === 'Awaiting answer') actual.purse.robbery = { outcome: 'pending', excessMilli };
609:      else {
610:        const entry = Object.entries(labels).find(([, label]) => label === parsed[0]);
611:        if (!entry) throw Error('Invalid Robbery report outcome.');
612:        actual.purse.robbery = { outcome: entry[0] as keyof typeof labels, excessMilli,
613:          lossMilli: milli(parsed[1].replace(/^−/, '').replace(' Money', '')) };
614:      }
615:      expect(actual.purse.robbery).toStrictEqual(robbery);
616:    }
617:    const shortfall = actual.purse.levyDueMilli - actual.purse.levyPaidMilli;
618:    expect(levy[5] ? milli(levy[5]) : 0).toBe(shortfall);
619:  } else await expect(purse).toHaveCount(0);
620:  const mansion = panel.locator('[data-letter="steward"] .letter-rows dt:text-is("Mansion") + dd');
621:  const needs = panel.locator('[data-letter="steward"] .letter-rows dt:text-is("Needs") + dd');
622:  await expect(mansion).toHaveCount(expected.mansion ? 1 : 0);
623:  await expect(needs).toHaveCount(expected.mansion ? 1 : 0);
624:  if (expected.mansion) {
625:    const value = (await mansion.textContent()) ?? '';
626:    const parts = /^Comfort ([\d,]+) \/ ([\d,]+) · Upkeep ([\d,.]+) Gold (paid|unpaid) · Authority \+([\d,]+)$/.exec(value);
627:    if (!parts) throw Error('Invalid Mansion row: ' + value);
628:    const needsValue = (await needs.textContent()) ?? '';
629:    const number = '(\\d+(?:\\.\\d+)?(?:e[+-]?\\d+)?)';
630:    const needsParts = new RegExp(
631:      '^Stress ' + number + ' → ' + number + ' · Arousal ' + number + ' → ' + number +
632:      ' · Lust ' + number + ' · Points (\\d+) / (\\d+) · Grace (active|ended)$',
633:    ).exec(needsValue);
634:    if (!needsParts) throw Error('Invalid Needs row: ' + needsValue);
635:    expect(expected.mansion!.training).toEqual([]);
636:    actual.mansion = {
637:      comfortSupply: Number(parts[1].replaceAll(',', '')),
638:      comfortNeed: Number(parts[2].replaceAll(',', '')),
639:      upkeepMilli: milli(parts[3]),
640:      upkeepPaid: parts[4] === 'paid',
641:      authority: Number(parts[5].replaceAll(',', '')),
642:      stress: { before: Number(needsParts[1]), after: Number(needsParts[2]) },
643:      arousal: { before: Number(needsParts[3]), after: Number(needsParts[4]) },
644:      lust: Number(needsParts[5]),
645:      lustRequirement: Number(needsParts[7]),
646:      lustPoints: Number(needsParts[6]),
647:      graceActive: needsParts[8] === 'active',
648:      training: [],
649:    };
650:  }
651:  const { society, luxuryImportedMilli, trainingGoldMilli, ...baseReport } = expected;
652:  expect(actual).toEqual(baseReport);
653:  if (society) {
654:    const labels = { free: 'Free residents', makers: 'Makers', luminaries: 'Luminaries', merchants: 'Merchants', bound: 'The Bound' };
655:    const classes = panel.getByRole('table', { name: 'Classes this week', exact: true });
656:    await expect(classes.getByRole('columnheader')).toHaveText(['Class', 'Food', 'Goods', 'Luxury', 'Satisfaction', 'Arrivals', 'Trained', 'Enslaved']);
657:    for (const id of Object.keys(labels) as (keyof typeof labels)[]) {
658:      const row = society.classes[id];
659:      await expect(classes.getByTestId(`society-report-${id}`).locator('th,td')).toHaveText([
660:        labels[id], `${row.foodBps / 100}%`, `${row.goodsBps / 100}%`, row.luxuryBps === null ? '—' : `${row.luxuryBps / 100}%`,
661:        `${row.satisfactionBefore} → ${row.satisfactionAfter}`, String(row.arrivals), String(row.trained), String(row.enslaved),
662:      ]);
663:    }
664:    await expect(panel.getByText(`Bound Desperation: ${society.desperationBefore} → ${society.desperationAfter}`, { exact: true })).toBeVisible();
665:    await expect(panel.getByText(`Luxury imported: ${(luxuryImportedMilli ?? 0) / 1000}. Training cost: ${(trainingGoldMilli ?? 0) / 1000} Gold.`, { exact: true })).toBeVisible();
666:  }
667:  for (const details of closedLetters.reverse()) await details.locator(':scope > summary').click();
668:  return actual;
669:}
670:
671:// Include hidden destinations, live controls and the entire diagnostic region.
672:export async function lifeUiSnapshot(page: Page) {
673:  await expect(page.locator('[aria-label="Error log"] [role="status"]').filter({ hasText: /^Saving recent errors/ })).toHaveCount(0);
674:  return page.getByTestId('life-shell').evaluate(shell => {
675:    const copy = shell.cloneNode(true) as HTMLElement;
676:    copy.querySelectorAll('[data-life-error], [aria-label="Planning checkpoints"] [role="status"]').forEach(node => node.remove());
677:    const acquisition = [...shell.querySelectorAll('[data-acquisition-action], [data-acquisition-panel] [role="tab"], [data-household-kind], [data-household-notice], [data-notice-choice]')].map(node => ({
678:      text: node.textContent, selected: node.getAttribute('aria-selected'), disabled: node.getAttribute('aria-disabled'),
679:      reason: node.getAttribute('aria-describedby'),
680:    }));
681:    return {
682:      ...(acquisition.length ? { acquisition } : {}),
683:      markup: copy.outerHTML,
684:      controls: [...shell.querySelectorAll<HTMLInputElement | HTMLSelectElement>('input:not([type="file"]),select')].map(node => ({
685:        id: node.id, value: node.value, disabled: node.disabled,
686:      })),
687:    };
688:  });
689:}
690:
691:// A current rejection may log exactly one RUNTIME/INVALID_COMMAND; superseded reads get no exception.
692:export async function expectCheckpointRejectionPreservesUi(page: Page, before: Awaited<ReturnType<typeof lifeUiSnapshot>>, expectedAbsoluteWeek: number) {
693:  const after = await lifeUiSnapshot(page);
694:  const { version } = JSON.parse(await readFile(new URL('../../packages/ui/package.json', import.meta.url), 'utf8'));
695:  const normalized = await page.evaluate(({ before, after, version, expectedAbsoluteWeek }) => {
696:    const prior = document.createElement('div'), current = document.createElement('div');
697:    prior.innerHTML = before; current.innerHTML = after;
698:    const oldLog = prior.querySelector('[aria-label="Error log"]')!, newLog = current.querySelector('[aria-label="Error log"]')!;
699:    const check = (condition: boolean, message: string) => { if (!condition) throw new Error(`Unexpected diagnostic delta: ${message}`); };
700:    const canonical = (element: Element) => {
701:      const copy = element.cloneNode(true);
702:      const trim = (node: Node) => { for (const child of [...node.childNodes]) {
703:        if (child.nodeType === Node.COMMENT_NODE || child.nodeType === Node.TEXT_NODE && !child.textContent?.trim()) child.remove(); else trim(child);
704:      } };
705:      trim(copy); return (copy as Element).outerHTML;
706:    };
707:    const oldEntries = [...oldLog.querySelectorAll('ol > li')], newEntries = [...newLog.querySelectorAll('ol > li')];
708:    const last = newEntries.at(-1)!;
709:    check(!!last, 'missing checkpoint entry');
710:    const paragraphs = [...last.children];
711:    check(paragraphs.length === 5 && paragraphs.every(node => node.tagName === 'P'), 'entry structure');
712:    const heading = 'validation · INVALID_COMMAND', message = 'The action input was rejected. Check the form and try again.', context = `weekly · RUNTIME · Week ${expectedAbsoluteWeek}`;
713:    check(paragraphs[0].textContent === heading && paragraphs[1].textContent === message && paragraphs[2].textContent === context, 'checkpoint code/message/context');
714:    const times = [...last.querySelectorAll('time')];
715:    check(times.length === 2 && times.every(node => node.textContent === node.getAttribute('datetime')), 'UTC representation');
716:    const first = times[0].textContent!, latest = times[1].textContent!;
717:    check(Number.isFinite(Date.parse(latest)) && new Date(latest).toISOString() === latest && Date.now() - Date.parse(latest) >= 0 && Date.now() - Date.parse(latest) < 10000, 'checkpoint UTC');
718:    const oldLast = oldEntries.at(-1), oldParagraphs = oldLast ? [...oldLast.children] : [];
719:    const coalesced = !!oldLast && oldParagraphs[0].textContent === heading && oldParagraphs[2].textContent === context && oldParagraphs[4].textContent!.endsWith(` · App version: ${version} · Build unavailable`);
720:    const oldCount = coalesced ? Number(oldParagraphs[4].textContent!.match(/^Occurrences: (\d+)/)![1]) : 0;
721:    const count = Math.min(Number.MAX_SAFE_INTEGER, oldCount + 1);
722:    check(paragraphs[4].textContent === `Occurrences: ${count} · App version: ${version} · Build unavailable`, 'occurrence/version');
723:    const history = coalesced ? oldEntries.slice(0, -1) : oldEntries.slice(-4);
724:    check(newEntries.length === history.length + 1, 'extra/missing diagnostic group');
725:    history.forEach((entry, index) => check(canonical(entry) === canonical(newEntries[index]), 'pre-existing history'));
726:    if (coalesced) {
727:      const expected = oldLast!.cloneNode(true) as Element;
728:      const lastTime = expected.querySelectorAll('time')[1];
729:      lastTime.textContent = latest; lastTime.setAttribute('datetime', latest);
730:      expected.children[4].textContent = `Occurrences: ${count} · App version: ${version} · Build unavailable`;
731:      check(canonical(expected) === canonical(last), 'coalesced entry changed beyond last UTC/count');
732:    } else {
733:      check(first === latest, 'new entry UTC');
734:      check(paragraphs[0].children.length === 1 && paragraphs[0].firstElementChild?.tagName === 'STRONG' && paragraphs[1].children.length === 0 && paragraphs[2].children.length === 0 && paragraphs[4].children.length === 0, 'new entry content');
735:      check([...paragraphs[3].children].map(node => node.tagName).join(',') === 'TIME,BR,TIME' && paragraphs[3].textContent === `First UTC: ${first}Last UTC: ${latest}`, 'new entry dates');
736:    }
737:    const oldFrame = oldLog.cloneNode(true) as Element, newFrame = newLog.cloneNode(true) as Element;
738:    const paragraph = (frame: Element, text: string) => [...frame.children].find(node => node.tagName === 'P' && node.textContent === text);
739:    const records = newFrame.querySelector('ol')!;
740:    check(records.getAttribute('aria-label') === 'Recorded errors', 'records label');
741:    const oldRecords = oldFrame.querySelector('ol');
742:    if (oldRecords) oldRecords.replaceChildren();
743:    else {
744:      const empty = paragraph(oldFrame, 'No errors recorded.'); check(!!empty, 'empty records');
745:      empty!.replaceWith(records.cloneNode(false));
746:    }
747:    records.replaceChildren();
748:    if (!oldEntries.length) (oldFrame.querySelector('button') as HTMLButtonElement).disabled = false;
749:    if (!paragraph(oldFrame, 'Saved locally in this browser.') && !paragraph(oldFrame, 'Not saved — this tab only. Download before closing.')) {
750:      const saved = paragraph(newFrame, 'Saved locally in this browser.'); check(!!saved, 'persistence transition'); saved!.remove();
751:    }
752:    for (const text of ['Download requested.', 'Unable to request download. Your error log is unchanged.']) {
753:      check(!paragraph(newFrame, text), 'new checkpoint must clear previous download feedback');
754:      paragraph(oldFrame, text)?.remove();
755:    }
756:    check(canonical(oldFrame) === canonical(newFrame), 'diagnostic status/control/frame');
757:    // Replace only after independently verifying every permitted log change and all unrelated history/UI.
758:    newLog.replaceWith(oldLog.cloneNode(true));
759:    return current.firstElementChild!.outerHTML;
760:  }, { before: before.markup, after: after.markup, version, expectedAbsoluteWeek });
761:  expect({ ...after, markup: normalized }).toEqual(before);
762:}
763:

## origin/main:packages/simulation/src/__tests__/npc-interaction-simple.test.ts

Blob cda7fef137c395289bb78a4c926df7293bb855f3; SHA256 27076b99a4d724a0cf095f326cc07192cdd91732abd692cbc5edbef9868f0863

1:import { measurePinnedMain } from './fixtures/p7e-e2-path-diff.js';
2:import { expect, it } from 'vitest';
3:import * as core from '@haven/core';
4:import { deserializeCharacterLifeSave, recordsToSession, serializeCharacterLifeSave, sessionToRecords } from '@haven/persistence';
5:import { executeCharacterLifeCommand, type CharacterLifeCommandResult } from '../character-life-command.js';
6:import { populate, stock, town } from './acquisition-fixture.js';
7:
8:type Action = 'talk' | 'gift' | 'praise' | 'discipline' | 'orderRest';
9:interface Entry { seq: number; action: core.LogAction; npcId: string | null; outcome: core.ActionOutcome }
10:interface Log { week: number; entries: Entry[]; pending: { seq: number; npcId: string; action: 'date' | 'intimacy'; part: core.SexPart | null } | null }
11:interface Interaction { weeksNeglected: number; consentLocked: boolean; forcedThisTerm: number; orderedRest: boolean; lastActionWeek: Record<string, number>; lastRefusedWeek: number | null }
12:type Session = Omit<core.CharacterLifeSessionState, 'player' | 'npcs'> & {
13:  player: core.PlayerCharacter & { actions: Log };
14:  npcs: (core.WorldNpc & { interaction: Interaction })[];
15:};
16:interface InteractionReport { actions: { npcId: string; action: string; outcome: string }[]; requests: string[]; expired: string[] }
17:type Report = core.TileTrialReport & { interactions?: InteractionReport };
18:type Success = Extract<CharacterLifeCommandResult, { success: true }> & { next: Session; report?: Readonly<Report> };
19:const EMPTY = { weeksNeglected: 0, consentLocked: false, forcedThisTerm: 0, orderedRest: false, lastActionWeek: {}, lastRefusedWeek: null };
20:const TEXT: Record<Action, string> = {
21:  talk: 'You talked with her.', gift: 'You gave her a gift.', praise: 'You praised her.',
22:  discipline: 'You disciplined her.', orderRest: 'You ordered her to rest.',
23:};
24:const FAILURE = {
25:  NO_ACTION_POINTS: 'No action points remain this week.', NO_ITEM: 'Select an item in storage.',
26:  REST_USED: 'This NPC is already resting this week.', NO_CITY_POST: 'This NPC has no city post.',
27:  STALE_COMMAND: 'The plan changed. Refresh the action before retrying.', UNKNOWN_NPC: 'Select a known NPC.',
28:  BAD_PART: 'Choose a valid part only for Intimacy.', INVALID_COMMAND: 'Choose a supported NPC action and its fields.',
29:  FORBIDDEN: 'Read the report, then choose Plan next week.', REFUSAL_OPEN: 'Answer the pending refusal first.',
30:  EXECUTION_ERROR: 'The action failed validation; the original session was preserved.',
31:  WRONG_NOTICE: 'Choose Accept or Decline for this request.',
32:} as const;
33:
34:function fixture(count = 1): Session {
35:  const state = town(); populate(state, Array<string>(count).fill('estate-2'));
36:  for (const npc of state.npcs) {
37:    npc.household.contract!.weeksLeft = 100;
38:    npc.household.obedience = 50;
39:    npc.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
40:    Object.assign(npc.life, { mind: 50, stress: 50, working: true });
41:    Object.assign(npc.character.relationshipToPlayer, { familiarity: 50, trust: 50, affection: 50, respect: 50, fear: 50, resentment: 50 });
42:    npc.character.needs.recognition = 40;
43:    npc.life.history.recent = [];
44:    npc.arc = { stage: 0, stageWeek: state.city.world.week, road: null };
45:    npc.secret = null;
46:  }
47:  const next = state as Session;
48:  // populate deliberately changes the fixture clock. Do not add missing product state on base.
49:  if (next.player.actions) next.player.actions.week = next.city.world.week;
50:  return next;
51:}
52:function ok(state: Session, type: string, fields: Record<string, unknown> = {}): Success {
53:  const result = executeCharacterLifeCommand(state, { type, expectedRevision: state.city.revision, ...fields });
54:  const description = `${type}${fields.action ? ' ' + fields.action : ''} must succeed${result.success ? '' : ': ' + result.error.code}`;
55:  expect(result.success, description).toBe(true);
56:  if (!result.success) throw Error(result.error.message);
57:  return result as Success;
58:}
59:function act(state: Session, action: Action, fields: Record<string, unknown> = {}): Session {
60:  return ok(state, 'NPC_ACTION', { npcId: state.npcs[0].character.id, action, ...fields }).next;
61:}
62:function points(state: Session): number {
63:  const fn: unknown = Reflect.get(core, 'actionPointsLeft');
64:  expect(typeof fn, 'Missing core export actionPointsLeft').toBe('function');
65:  return (fn as (value: core.CharacterLifeSessionState) => number)(state);
66:}
67:function bytes(state: Session): string {
68:  const encoded = serializeCharacterLifeSave(state);
69:  expect(encoded.success, 'Fixture must export through the real codec').toBe(true);
70:  if (!encoded.success) throw Error(encoded.error.message);
71:  return encoded.text;
72:}
73:function imported(state: Session): Session {
74:  const text = JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-18', state });
75:  const decoded = deserializeCharacterLifeSave(text);
76:  expect(decoded.success, 'Valid v17 hand-authored fixture must import through the real codec').toBe(true);
77:  if (!decoded.success) throw Error(decoded.error.message);
78:  expect(decoded.state).toStrictEqual(state);
79:  return decoded.state as Session;
80:}
81:function handAuthoredV17(state: Session): Session {
82:  const next = structuredClone(state);
83:  Reflect.set(next.city.society!, 'rulesetId', 'tile-society-18');
84:  if (!next.player.actions) next.player.actions = { week: next.city.world.week, entries: [], pending: null };
85:  for (const npc of next.npcs) if (!npc.interaction) npc.interaction = structuredClone(EMPTY);
86:  return next;
87:}
88:function refuse(state: Session, type: string, fields: Record<string, unknown>, code: keyof typeof FAILURE, message: string = FAILURE[code]) {
89:  const before = serializeCharacterLifeSave(state), raw = JSON.stringify(state);
90:  if (state.city.phase === 'planning') expect(before.success, 'Planning refusal fixture exports before dispatch').toBe(true);
91:  expect(executeCharacterLifeCommand(state, { type, expectedRevision: state.city.revision, ...fields }))
92:    .toStrictEqual({ success: false, error: { code, message } });
93:  expect(serializeCharacterLifeSave(state)).toStrictEqual(before); expect(JSON.stringify(state)).toBe(raw);
94:}
95:function expectedDone(before: Session, action: Action, mutate: (expected: Session) => void): Session {
96:  const expected = structuredClone(before), npc = expected.npcs[0], week = expected.city.world.week;
97:  mutate(expected);
98:  expected.city.revision += 1;
99:  expected.player.actions.entries.push({ seq: expected.player.actions.entries.length, action, npcId: npc.character.id, outcome: 'done' });
100:  npc.interaction.lastActionWeek[action] = week;
101:  const key = 'player.' + action;
102:  npc.life.history.counters[key] = (npc.life.history.counters[key] ?? 0) + 1;
103:  npc.life.history.recent = [...npc.life.history.recent, { week, kind: TEXT[action] }].slice(-20);
104:  return expected;
105:}
106:function gift(state: Session, defId = 'common-ring', count = 1): Session {
107:  const next = structuredClone(state), items = next.city.society!.items;
108:  items.storage = Array.from({ length: count }, (_, index) => ({ item: { id: index + 1, defId }, expiresWeek: 4 }));
109:  items.nextItemId = count + 1;
110:  return next;
111:}
112:function yard(state = fixture()): Session {
113:  return ok(state, 'BUILD_ROOM', { typeId: 'training-yard' }).next;
114:}
115:function end(state: Session): Success {
116:  return ok(state, 'END_WEEK', { expectedWeek: state.city.world.week });
117:}
118:
119:it('Talk spends one point and changes exactly familiarity3 trust2', () => {
120:  const initial = fixture(), original = bytes(initial);
121:  let state = act(initial, 'talk');
122:  expect(state).toStrictEqual(expectedDone(initial, 'talk', expected => {
123:    expected.npcs[0].character.relationshipToPlayer.familiarity = 53;
124:    expected.npcs[0].character.relationshipToPlayer.trust = 52;
125:  }));
126:  expect(points(state)).toBe(4); expect(bytes(initial)).toBe(original);
127:  for (let index = 1; index < 5; index++) {
128:    const previous = state; state = act(state, 'talk');
129:    expect(state).toStrictEqual(expectedDone(previous, 'talk', expected => {
130:      expected.npcs[0].character.relationshipToPlayer.familiarity += 3;
131:      expected.npcs[0].character.relationshipToPlayer.trust += 2;
132:    }));
133:  }
134:  expect([state.npcs[0].character.relationshipToPlayer.familiarity, state.npcs[0].character.relationshipToPlayer.trust, points(state)]).toStrictEqual([65, 60, 0]);
135:  expect(state.player.actions.entries).toStrictEqual(Array.from({ length: 5 }, (_, seq) => ({ seq, action: 'talk', npcId: state.npcs[0].character.id, outcome: 'done' })));
136:  expect(state.npcs[0].life.history.counters['player.talk']).toBe(5);
137:});
138:
139:it('Gift consumes exactly the selected single storage item at each shipped rarity', () => {
140:  for (const [defId, rarity, affection] of [['common-ring', 'common', 52], ['rare-necklace', 'rare', 54], ['epic-top', 'epic', 56], ['wardens-oath', 'legendary', 58]] as const) {
141:    const initial = gift(fixture(), defId), before = bytes(initial);
142:    expect(core.ITEM_CATALOG[defId].rarity).toBe(rarity);
143:    const next = act(initial, 'gift', { itemId: 1 });
144:    expect(next).toStrictEqual(expectedDone(initial, 'gift', expected => {
145:      expected.npcs[0].character.relationshipToPlayer.affection = affection;
146:      expected.city.society!.items.storage = [];
147:    }));
148:    expect(next.city.society!.items.nextItemId).toBe(2); expect(points(next)).toBe(4); expect(bytes(initial)).toBe(before);
149:    refuse(next, 'NPC_ACTION', { npcId: next.npcs[0].character.id, action: 'gift', itemId: 1 }, 'NO_ITEM');
150:  }
151:  const multiple = gift(fixture(), 'common-ring', 3), next = act(multiple, 'gift', { itemId: 2 });
152:  expect(next).toStrictEqual(expectedDone(multiple, 'gift', expected => {
153:    expected.npcs[0].character.relationshipToPlayer.affection = 52;
154:    expected.city.society!.items.storage = [multiple.city.society!.items.storage[0], multiple.city.society!.items.storage[2]];
155:  }));
156:  const inventoryOnly = fixture(); inventoryOnly.city.society!.items.inventory = [{ id: 1, defId: 'common-ring' }]; inventoryOnly.city.society!.items.nextItemId = 2;
157:  refuse(inventoryOnly, 'NPC_ACTION', { npcId: inventoryOnly.npcs[0].character.id, action: 'gift', itemId: 1 }, 'NO_ITEM');
158:});
159:
160:it('Praise meets recognition and applies respect3 mind-2', () => {
161:  const initial = fixture(), before = bytes(initial), next = act(initial, 'praise');
162:  expect(next).toStrictEqual(expectedDone(initial, 'praise', expected => {
163:    expected.npcs[0].character.relationshipToPlayer.respect = 53;
164:    expected.npcs[0].life.mind = 48; expected.npcs[0].character.needs.recognition = 100;
165:  }));
166:  expect(points(next)).toBe(4); expect(bytes(initial)).toBe(before);
167:});
168:
169:it('Discipline changes fear5 resentment4 obedience3 mind2', () => {
170:  const initial = fixture(), before = bytes(initial), next = act(initial, 'discipline');
171:  expect(next).toStrictEqual(expectedDone(initial, 'discipline', expected => {
172:    expected.npcs[0].character.relationshipToPlayer.fear = 55;
173:    expected.npcs[0].character.relationshipToPlayer.resentment = 54;
174:    expected.npcs[0].household.obedience = 53; expected.npcs[0].life.mind = 52;
175:  }));
176:  expect(next.npcs[0].character.emotions).toStrictEqual(initial.npcs[0].character.emotions);
177:  expect(points(next)).toBe(4); expect(bytes(initial)).toBe(before);
178:});
179:
180:it('clamps every affected stat at both legal endpoints', () => {
181:  for (const high of [false, true]) {
182:    const talk = fixture(); talk.npcs[0].character.relationshipToPlayer.familiarity = talk.npcs[0].character.relationshipToPlayer.trust = high ? 99 : 0;
183:    expect(act(talk, 'talk')).toStrictEqual(expectedDone(talk, 'talk', expected => {
184:      expected.npcs[0].character.relationshipToPlayer.familiarity = high ? 100 : 3;
185:      expected.npcs[0].character.relationshipToPlayer.trust = high ? 100 : 2;
186:    }));
187:    for (const [defId, delta] of [['common-ring', 2], ['rare-necklace', 4], ['epic-top', 6], ['wardens-oath', 8]] as const) {
188:      const state = gift(fixture(), defId); state.npcs[0].character.relationshipToPlayer.affection = high ? 99 : 0;
189:      expect(act(state, 'gift', { itemId: 1 })).toStrictEqual(expectedDone(state, 'gift', expected => {
190:        expected.npcs[0].character.relationshipToPlayer.affection = high ? 100 : delta; expected.city.society!.items.storage = [];
191:      }));
192:    }
193:    const praise = fixture(); praise.npcs[0].character.relationshipToPlayer.respect = high ? 99 : 0; praise.npcs[0].life.mind = high ? 1 : 100;
194:    expect(act(praise, 'praise')).toStrictEqual(expectedDone(praise, 'praise', expected => {
195:      expected.npcs[0].character.relationshipToPlayer.respect = high ? 100 : 3; expected.npcs[0].life.mind = high ? 0 : 98;
196:      expected.npcs[0].character.needs.recognition = 100;
197:    }));
198:    const discipline = fixture(), npc = discipline.npcs[0];
199:    npc.character.relationshipToPlayer.fear = npc.character.relationshipToPlayer.resentment = npc.household.obedience = npc.life.mind = high ? 99 : 0;
200:    expect(act(discipline, 'discipline')).toStrictEqual(expectedDone(discipline, 'discipline', expected => {
201:      expected.npcs[0].character.relationshipToPlayer.fear = high ? 100 : 5;
202:      expected.npcs[0].character.relationshipToPlayer.resentment = high ? 100 : 4;
203:      expected.npcs[0].household.obedience = high ? 100 : 3; expected.npcs[0].life.mind = high ? 100 : 2;
204:    }));
205:  }
206:  let resting = fixture(); resting.npcs[0].life.stress = 0;
207:  resting = ok(resting, 'ASSIGN_NPC', { npcId: resting.npcs[0].character.id, tileId: 'field-1' }).next;
208:  resting = act(resting, 'orderRest'); expect(end(resting).next.npcs[0].life.stress).toBe(0);
209:});
210:
211:it('scales greedy Talk and Gift at strength0 50 100', () => {
212:  for (const [strength, familiarity, trust] of [[0, 3, 2], [50, 2, 1], [100, 1, 1]]) {
213:    const state = fixture(); state.npcs[0].household.will.flaw = { id: 'greedy', strength };
214:    expect(act(state, 'talk')).toStrictEqual(expectedDone(state, 'talk', expected => {
215:      expected.npcs[0].character.relationshipToPlayer.familiarity = 50 + familiarity;
216:      expected.npcs[0].character.relationshipToPlayer.trust = 50 + trust;
217:    }));
218:    const index = strength / 50;
219:    for (const [defId, deltas] of [['common-ring', [2, 3, 4]], ['rare-necklace', [4, 6, 8]], ['epic-top', [6, 9, 12]], ['wardens-oath', [8, 12, 16]]] as const) {
220:      const stored = gift(state, defId);
221:      expect(act(stored, 'gift', { itemId: 1 })).toStrictEqual(expectedDone(stored, 'gift', expected => {
222:        expected.npcs[0].character.relationshipToPlayer.affection = 50 + deltas[index]; expected.city.society!.items.storage = [];
223:      }));
224:    }
225:  }
226:});
227:
228:it('scales tenderness and proud with one final truncation', () => {
229:  for (const [strength, familiarity, trust, respect, mind, resentment] of [[0, 3, 2, 3, -2, 4], [50, 3, 2, 3, -2, 6], [100, 4, 3, 4, -3, 8]]) {
230:    const tender = fixture(); tender.npcs[0].household.will.preference = { id: 'tenderness', strength };
231:    expect(act(tender, 'talk')).toStrictEqual(expectedDone(tender, 'talk', expected => {
232:      expected.npcs[0].character.relationshipToPlayer.familiarity = 50 + familiarity; expected.npcs[0].character.relationshipToPlayer.trust = 50 + trust;
233:    }));
234:    for (const trait of ['tenderness', 'proud']) {
235:      const state = fixture();
236:      if (trait === 'tenderness') state.npcs[0].household.will.preference = { id: trait, strength };
237:      else state.npcs[0].household.will.flaw = { id: trait, strength };
238:      expect(act(state, 'praise')).toStrictEqual(expectedDone(state, 'praise', expected => {
239:        expected.npcs[0].character.relationshipToPlayer.respect = 50 + respect; expected.npcs[0].life.mind = 50 + mind;
240:        expected.npcs[0].character.needs.recognition = 100;
241:      }));
242:      expect(act(state, 'discipline')).toStrictEqual(expectedDone(state, 'discipline', expected => {
243:        expected.npcs[0].character.relationshipToPlayer.fear = 55; expected.npcs[0].character.relationshipToPlayer.resentment = 50 + resentment;
244:        expected.npcs[0].household.obedience = 53; expected.npcs[0].life.mind = 52;
245:      }));
246:    }
247:  }
248:  const combined = fixture(); combined.npcs[0].household.will = { preference: { id: 'tenderness', strength: 50 }, flaw: { id: 'proud', strength: 50 } };
249:  expect(act(combined, 'praise')).toStrictEqual(expectedDone(combined, 'praise', expected => {
250:    expected.npcs[0].character.relationshipToPlayer.respect = 54; expected.npcs[0].life.mind = 47; expected.npcs[0].character.needs.recognition = 100;
251:  }));
252:});
253:
254:it('Order rest suppresses post once and applies rest5 plus scaled extra15 at End Week', () => {
255:  for (const [strength, stress] of [[0, 26], [50, 23], [100, 19]]) {
256:    let state = fixture(); const npcId = state.npcs[0].character.id;
257:    state.npcs[0].household.will.flaw = { id: 'lazy', strength };
258:    state = ok(state, 'ASSIGN_NPC', { npcId, tileId: 'field-1' }).next;
259:    expect(core.buildItemWeekContext(state).postSkills['field-1']).toStrictEqual(state.npcs[0].character.skills);
260:    const resting = act(state, 'orderRest');
261:    expect(resting).toStrictEqual(expectedDone(state, 'orderRest', expected => { expected.npcs[0].interaction.orderedRest = true; }));
262:    expect([resting.npcs[0].life.stress, resting.npcs[0].postTileId, points(resting)]).toStrictEqual([50, 'field-1', 4]);
263:    expect(core.buildItemWeekContext(resting).postSkills).toStrictEqual({});
264:    expect(core.buildItemWeekContext(resting).postTraits).toStrictEqual({});
265:    refuse(resting, 'NPC_ACTION', { npcId, action: 'orderRest' }, 'REST_USED');
266:    const closed = end(resting);
267:    expect([closed.next.npcs[0].life.stress, closed.next.npcs[0].interaction.orderedRest, closed.next.npcs[0].postTileId]).toStrictEqual([stress, false, 'field-1']);
268:    expect(closed.next.player.actions).toStrictEqual({ week: state.city.world.week + 1, entries: [], pending: null });
269:    expect(points(closed.next)).toBe(5);
270:    expect(core.buildItemWeekContext(closed.next).postSkills['field-1']).toStrictEqual(closed.next.npcs[0].character.skills);
271:    if (strength === 0) expect(end(ok(closed.next, 'NEXT_WEEK').next).next.npcs[0].life.stress).toBe(26);
272:  }
273:  const unposted = fixture(); refuse(unposted, 'NPC_ACTION', { npcId: unposted.npcs[0].character.id, action: 'orderRest' }, 'NO_CITY_POST');
274:  const mansion = ok(unposted, 'MOVE_NPC_HOME', { npcId: unposted.npcs[0].character.id, homeTileId: 'estate-1', roomId: 'room-3' }).next;
275:  refuse(mansion, 'NPC_ACTION', { npcId: mansion.npcs[0].character.id, action: 'orderRest' }, 'NO_CITY_POST');
276:  let trainee = yard(); const npcId = trainee.npcs[0].character.id;
277:  trainee.npcs[0].character.skills.technical = 50;
278:  trainee = ok(trainee, 'ASSIGN_NPC', { npcId, tileId: 'field-1' }).next;
279:  trainee = ok(trainee, 'SET_TRAINING', { npcId, skill: 'technical' }).next;
280:  trainee = ok(trainee, 'SET_TRAINING', { npcId: 'player', skill: 'technical' }).next;
281:  const closed = end(act(trainee, 'orderRest'));
282:  expect(closed.next.npcs[0].character.skills.technical).toBe(51);
283:  expect(closed.report!.mansion!.training).toStrictEqual([{ id: npcId, skill: 'technical', gain: 1 }, { id: 'player', skill: 'technical', gain: 1 }]);
284:});
285:
286:it('a sixth action fails without changing any serialized byte', () => {
287:  let state = fixture(); for (let index = 0; index < 5; index++) state = act(state, 'talk');
288:  expect(points(state)).toBe(0);
289:  expect(state.player.actions.entries).toStrictEqual(Array.from({ length: 5 }, (_, seq) => ({ seq, action: 'talk', npcId: state.npcs[0].character.id, outcome: 'done' })));
290:  refuse(state, 'NPC_ACTION', { npcId: state.npcs[0].character.id, action: 'talk' }, 'NO_ACTION_POINTS');
291:});
292:
293:it('Player Training Yard join spends one point and leaving refunds none', () => {
294:  const initial = yard(), joined = ok(initial, 'SET_TRAINING', { npcId: 'player', skill: 'management' }).next;
295:  expect(joined.player.actions).toStrictEqual({ week: initial.city.world.week, entries: [{ seq: 0, action: 'training', npcId: null, outcome: 'done' }], pending: null });
296:  expect(points(joined)).toBe(4);
297:  const replaced = ok(joined, 'SET_TRAINING', { npcId: 'player', skill: 'medical' }).next;
298:  expect(replaced.player.actions).toStrictEqual(joined.player.actions);
299:  const held = end(replaced);
300:  expect(held.next.player.actions).toStrictEqual({ week: replaced.city.world.week + 1, entries: [{ seq: 0, action: 'training', npcId: null, outcome: 'done' }], pending: null });
301:  expect(points(held.next)).toBe(4);
302:  expect(ok(held.next, 'NEXT_WEEK').next.player.actions).toStrictEqual(held.next.player.actions);
303:  let last = yard(); for (let index = 0; index < 4; index++) last = act(last, 'talk');
304:  last = ok(last, 'SET_TRAINING', { npcId: 'player', skill: 'management' }).next;
305:  expect(last.player.actions.entries[4]).toStrictEqual({ seq: 4, action: 'training', npcId: null, outcome: 'done' });
306:  expect(points(last)).toBe(0);
307:  const cleared = ok(last, 'SET_TRAINING', { npcId: 'player', skill: null }).next;
308:  expect(cleared.player.actions).toStrictEqual(last.player.actions); expect(points(cleared)).toBe(0);
309:  refuse(cleared, 'SET_TRAINING', { npcId: 'player', skill: 'management' }, 'NO_ACTION_POINTS');
310:  const nextWeek = end(cleared);
311:  expect(nextWeek.next.player.actions).toStrictEqual({ week: cleared.city.world.week + 1, entries: [], pending: null }); expect(points(nextWeek.next)).toBe(5);
312:  let full = yard(); for (let index = 0; index < 5; index++) full = act(full, 'talk');
313:  refuse(full, 'SET_TRAINING', { npcId: 'player', skill: 'management' }, 'NO_ACTION_POINTS');
314:  expect(full.player.needs.trainingSkill).toBeNull();
315:});
316:
317:it('a valid imported full log cannot refill through clear rejoin or reload', () => {
318:  const candidate = handAuthoredV17(yard());
319:  candidate.player.actions = { week: candidate.city.world.week, entries: Array.from({ length: 5 }, (_, seq) => ({ seq, action: 'talk' as const, npcId: candidate.npcs[0].character.id, outcome: 'done' as const })), pending: null };
320:  const state = imported(candidate), before = bytes(state);
321:  expect(points(state)).toBe(0);
322:  refuse(state, 'SET_TRAINING', { npcId: 'player', skill: 'management' }, 'NO_ACTION_POINTS');
323:  expect(bytes(recordsToSession(sessionToRecords('spent', state)) as Session)).toBe(before);
324:  expect(deserializeCharacterLifeSave(before)).toStrictEqual({ success: true, state });
325:  const noncanonical = structuredClone(candidate); noncanonical.player.needs.trainingSkill = 'management';
326:  const training = imported(noncanonical); expect(training.player.actions).toStrictEqual(candidate.player.actions);
327:  const cleared = ok(training, 'SET_TRAINING', { npcId: 'player', skill: null }).next;
328:  expect(cleared.player.actions).toStrictEqual(candidate.player.actions);
329:  refuse(cleared, 'SET_TRAINING', { npcId: 'player', skill: 'management' }, 'NO_ACTION_POINTS');
330:});
331:
332:it('reports exact NPC actions and omits interactions on an empty or training-only week', () => {
333:  const initial = gift(fixture()), control = end(initial);
334:  const talked = act(initial, 'talk'), given = act(talked, 'gift', { itemId: 1 }), result = end(given), npcId = given.npcs[0].character.id;
335:  expect(result.report!.interactions).toStrictEqual({ actions: [{ npcId, action: 'talk', outcome: 'done' }, { npcId, action: 'gift', outcome: 'done' }], requests: [], expired: [] });
336:  expect(Object.keys(result.report!).sort()).toStrictEqual([...Object.keys(control.report!), 'interactions'].sort());
337:  const without = structuredClone(result.report!); Reflect.deleteProperty(without, 'interactions');
338:  expect(without).toStrictEqual(control.report);
339:  const interactions = result.report!.interactions!;
340:  expect([Object.isFrozen(result.report), Object.isFrozen(interactions), Object.isFrozen(interactions.actions), Object.isFrozen(interactions.requests), Object.isFrozen(interactions.expired), ...interactions.actions.map(Object.isFrozen)])
341:    .toStrictEqual([true, true, true, true, true, true, true]);
342:  expect(Object.hasOwn(control.report!, 'interactions')).toBe(false);
343:  const training = ok(yard(), 'SET_TRAINING', { npcId: 'player', skill: 'management' }).next;
344:  const trained = end(training);
345:  expect(Object.hasOwn(trained.report!, 'interactions')).toBe(false);
346:  expect(trained.report!.mansion!.training).toStrictEqual([{ id: 'player', skill: 'management', gain: 1 }]);
347:});
348:
349:it('records one safe history increment and one recent line per completed action', () => {
350:  let state = gift(fixture());
351:  state = ok(state, 'ASSIGN_NPC', { npcId: state.npcs[0].character.id, tileId: 'field-1' }).next;
352:  state.npcs[0].life.history.recent = [];
353:  const past = structuredClone(state.npcs[0].life.history.counters), week = state.city.world.week;
354:  for (const action of ['talk', 'gift', 'praise', 'discipline', 'orderRest'] as const) state = act(state, action, action === 'gift' ? { itemId: 1 } : {});
355:  expect(state.npcs[0].life.history.counters).toStrictEqual({ ...past, 'player.talk': 1, 'player.gift': 1, 'player.praise': 1, 'player.discipline': 1, 'player.orderRest': 1 });
356:  expect(state.npcs[0].life.history.recent).toStrictEqual(['talk', 'gift', 'praise', 'discipline', 'orderRest'].map(action => ({ week, kind: TEXT[action as Action] })));
357:  const capped = fixture(); const original = Array.from({ length: 19 }, () => ({ week: 1, kind: 'birthday' })); capped.npcs[0].life.history.recent = original;
358:  const twice = act(act(capped, 'talk'), 'praise');
359:  expect(twice.npcs[0].life.history.recent).toStrictEqual([...original.slice(1), { week: capped.city.world.week, kind: TEXT.talk }, { week: capped.city.world.week, kind: TEXT.praise }]);
360:  const wrongCounter = structuredClone(twice); wrongCounter.npcs[0].life.history.counters['player.talk'] = 2;
361:  expect(() => expect(wrongCounter).toStrictEqual(twice)).toThrowError();
362:  const wrongRecent = structuredClone(twice); wrongRecent.npcs[0].life.history.recent.pop();
363:  expect(() => expect(wrongRecent).toStrictEqual(twice)).toThrowError();
364:  const overflow = fixture(); overflow.npcs[0].life.history.counters['player.talk'] = Number.MAX_SAFE_INTEGER;
365:  refuse(overflow, 'NPC_ACTION', { npcId: overflow.npcs[0].character.id, action: 'talk' }, 'EXECUTION_ERROR');
366:});
367:
368:it('refuses stale revision and invalid payload atomically', () => {
369:  const initial = fixture(), state = act(initial, 'talk'), npcId = state.npcs[0].character.id;
370:  refuse(state, 'NPC_ACTION', { npcId, action: 'talk', expectedRevision: initial.city.revision }, 'STALE_COMMAND');
371:  refuse(state, 'NPC_ACTION', { npcId: 'missing', action: 'talk' }, 'UNKNOWN_NPC');
372:  for (const action of ['talk', 'gift', 'praise', 'discipline', 'orderRest']) refuse(state, 'NPC_ACTION', { npcId, action, part: 'hand', ...(action === 'gift' ? { itemId: 1 } : {}) }, 'BAD_PART');
373:  for (const fields of [{ npcId, action: 'talk', extra: 1 }, { npcId, action: 'missing' }, { npcId, action: 'gift' }]) refuse(state, 'NPC_ACTION', fields, 'INVALID_COMMAND');
374:  for (const raw of [
375:    Object.defineProperty({ type: 'NPC_ACTION', expectedRevision: state.city.revision, npcId }, 'action', { enumerable: true, get() { throw Error('Command getter invoked'); } }),
376:    { type: 'NPC_ACTION', expectedRevision: state.city.revision, npcId, action: 'talk', [Symbol('extra')]: 1 },
377:  ]) {
378:    const before = bytes(state);
379:    expect(executeCharacterLifeCommand(state, raw)).toStrictEqual({ success: false, error: { code: 'INVALID_COMMAND', message: 'Command must contain plain data fields.' } });
380:    expect(bytes(state)).toBe(before);
381:  }
382:  const report = end(state).next; refuse(report, 'NPC_ACTION', { npcId, action: 'talk' }, 'FORBIDDEN');
383:  const candidate = handAuthoredV17(yard(fixture(2)));
384:  candidate.player.actions = { week: candidate.city.world.week, entries: [{ seq: 0, action: 'date', npcId: candidate.npcs[0].character.id, outcome: 'refused' }], pending: { seq: 0, npcId: candidate.npcs[0].character.id, action: 'date', part: null } };
385:  const pending = imported(candidate);
386:  for (const npc of pending.npcs) refuse(pending, 'NPC_ACTION', { npcId: npc.character.id, action: 'talk' }, 'REFUSAL_OPEN');
387:  refuse(pending, 'SET_TRAINING', { npcId: 'player', skill: 'management' }, 'REFUSAL_OPEN');
388:});
389:
390:it('preserves deterministic complete End Week for 100 NPCs across60 weeks', () => {
391:  const measurement = process.env.P7E_E2_MEASURE_MAIN ?? process.env.P7E_E2_MEASURE_CANDIDATE;
392:  if (measurement) {
393:    const expectedHead = process.env.P7E_E2_MEASURE_CANDIDATE ? process.env.P7E_E2_EXPECT_HEAD : undefined;
394:    if (process.env.P7E_E2_MEASURE_CANDIDATE) expect(typeof expectedHead).toBe('string');
395:    const report = measurePinnedMain(measurement, expectedHead, process.env.P7E_E2_INPUT_PREFIX);
396:    expect(report.met, JSON.stringify({ capMedianMs: report.capMedianMs, checkpoints: report.rows.map(row => ({ label: row.label, median: row.median, p95: row.p95, max: row.max, cold: row.cold })) })).toBe(true); return;
397:  }
398:  function replay(active = false) {
399:    let state = town() as Session;
400:    populate(state, active ? [...Array<string>(50).fill('estate-2'), ...Array<string>(50).fill('house-5')] : [...Array<string>(30).fill('estate-1'), ...Array<string>(50).fill('estate-2'), ...Array<string>(20).fill('house-5')]);
401:    if (state.player.actions) state.player.actions.week = state.city.world.week;
402:    for (const npc of state.npcs) {
403:      npc.household.contract!.weeksLeft = 1000;
404:      npc.character.relationshipToPlayer.affection = active ? 80 : 50;
405:      if (active) npc.character.relationshipToPlayer.attraction = 80;
406:      npc.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
407:    }
408:    // Start with a feature assertion; base must fail on unsupported NPC_ACTION, not setup tooling.
409:    state = act(state, 'talk');
410:    state.city.society!.wallRing = 4;
411:    Object.assign(stock(state), { gold: 1000000000, food: 1000000, wheat: 1000000, wood: 1000000, iron: 1000000 });
412:    state.city.goodsStock!.amountMilli = 1000000;
413:    const society = state.city.society!;
414:    society.classes.free = 320;
415:    society.classes.makers.common = 100;
416:    const settlement = state.city.world.settlements[state.city.world.activeSettlementId!];
417:    settlement.cohorts[0].count = core.societyPopulation(society);
418:    society.stocksMilli = { stone: 1000000, wool: 1000000, cloth: 1000000, herbs: 1000000 };
419:    society.order = { security: 100, crime: 0, authority: 100 };
420:    society.corruption = 0; society.desperation = 0; society.tension = 0;
421:    function prepareBuilding(tileId: string, typeId: string) {
422:      const building = () => state.city.tiles.find(tile => tile.id === tileId)!.building!;
423:      if (!building()) state = ok(state, 'BUILD', { tileId, typeId }).next;
424:      const limit = core.TRIAL_BUILDINGS[typeId].maxLevel;
425:      while (building().level < limit) state = ok(state, 'UPGRADE', { tileId }).next;
426:      const workers = core.buildingWorkerCap(typeId, building().level);
427:      if (building().workers !== workers) state = ok(state, 'SET_WORKERS', { tileId, workers }).next;
428:    }
429:    // 32 basic workers: 18 Watch House + 10 Farm + 4 Tavern.
430:    // 10 Makers staff two level-1 Processors; neither can be upgraded.
431:    // Housing caps growth at 488 residents, below 20 Food/week production.
432:    for (let index = 6; index <= 9; index++) prepareBuilding('house-' + index, 'common-housing');
433:    for (const tileId of ['house-2', 'house-10', 'house-11']) prepareBuilding(tileId, 'makers-rowhouses');
434:    for (let index = 1; index <= 9; index++) prepareBuilding('slum-' + index, 'watch-house');
435:    for (const tileId of ['field-1', 'field-2']) prepareBuilding(tileId, 'farm');
436:    for (const tileId of ['plain-1', 'plain-2']) prepareBuilding(tileId, 'processor');
437:    prepareBuilding('service-1', 'tavern');
438:    state = yard(state);
439:    state = ok(state, 'SET_TRAINING', { npcId: 'player', skill: 'management' }).next;
440:    // The first Talk is part of the fixed scenario input; begin the replay at its next full log.
441:    if (active) expect(state.npcs.filter(npc => npc.household.home !== 'estate-1' && Math.floor((npc.character.relationshipToPlayer.affection + npc.character.relationshipToPlayer.attraction) / 2) >= 40)).toHaveLength(100);
442:    state = ok(end(state).next, 'NEXT_WEEK').next;
443:    if (active) expect(state.npcs.some(npc => npc.ntr.planned !== null), 'E2A target: on-route replay must exercise next-week NTR plans').toBe(true);
444:    const reports: Readonly<core.TileTrialReport>[] = [];
445:    let posted: string | null = null;
446:    for (let index = 0; index < 60; index++) {
447:      const card = state.city.society!.pendingCard;
448:      if (card) state = ok(state, 'CHOOSE_CARD_OPTION', { cardId: card.id, option: 'pay' }).next;
449:      if (state.player.purse.robbery) state = ok(state, 'ANSWER_ROBBERY', { option: 'pay' }).next;
450:      if (posted !== null) state = ok(state, 'UNASSIGN_NPC', { npcId: posted }).next;
451:      posted = state.npcs[30 + index % 50].character.id;
452:      state = ok(state, 'ASSIGN_NPC', { npcId: posted, tileId: 'field-1' }).next;
453:      state = act(state, 'talk'); state = act(state, 'praise'); state = act(state, 'discipline');
454:      state = act(state, 'orderRest', { npcId: posted });
455:      expect(points(state)).toBe(0);
456:      const closed = end(state); expect(closed.next.npcs).toHaveLength(100);
457:      expect(core.isNpcBondList(closed.next.bonds, closed.next.npcs)).toBe(true);
458:      expect(closed.next.bonds.length <= 250).toBe(true);
459:      for (const npc of closed.next.npcs) expect(closed.next.bonds.filter(b => b.since === closed.next.city.world.week && (b.a === npc.character.id || b.b === npc.character.id)).length <= 1).toBe(true);
460:      expect(closed.next.player.actions).toStrictEqual({ week: state.city.world.week + 1, entries: [{ seq: 0, action: 'training', npcId: null, outcome: 'done' }], pending: null });
461:      reports.push(closed.report!); state = ok(closed.next, 'NEXT_WEEK').next;
462:    }
463:    expect(reports).toHaveLength(60);
464:    return { finalBytes: bytes(state), reports: JSON.stringify(reports) };
465:  }
466:  const activeFirst = replay(true), activeSecond = replay(true);
467:  expect(activeSecond).toStrictEqual(activeFirst);
468:  const first = replay(), second = replay();
469:  expect(second).toStrictEqual(first);
470:}, 600000);
471:
472:it('ANSWER_NOTICE on an imported request follows C2 choice rules atomically', () => {
473:  for (const status of ['servant', 'slave', 'lifelong'] as const) {
474:    const candidate = handAuthoredV17(fixture());
475:    if (status === 'slave') {
476:      candidate.npcs[0].household.source = 'slave-market'; candidate.npcs[0].household.status = 'slave';
477:      candidate.npcs[0].household.contract = null; candidate.npcs[0].character.legalStatus = 'enslaved';
478:      const generated = core.generateNpc(candidate.outside.seed, 1, 'slave-market', 0);
479:      generated.npc.household.home = 'estate-2';
480:      candidate.npcs = [{ ...generated.npc, interaction: structuredClone(EMPTY) }]; candidate.profiles = [generated.profile];
481:    } else if (status === 'lifelong') { candidate.npcs[0].household.status = 'lifelong'; candidate.npcs[0].household.contract = null; }
482:    candidate.npcs[0].household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
483:    candidate.npcs[0].character.relationshipToPlayer.affection = 50;
484:    Reflect.set(candidate.npcs[0].household, 'notice', 'request');
485:    const state = imported(candidate), npcId = state.npcs[0].character.id, before = bytes(state);
486:    refuse(state, 'ANSWER_NOTICE', { npcId, choice: 'accept' }, 'BAD_PART');
487:    const declined = ok(state, 'ANSWER_NOTICE', { npcId, choice: 'decline' }).next;
488:    const expected = structuredClone(state);
489:    expected.npcs[0].character.relationshipToPlayer.affection = 47;
490:    expected.npcs[0].interaction.lastRefusedWeek = state.city.world.week;
491:    expected.npcs[0].character.emotions.sadness = 20;
492:    expected.npcs[0].household.notice = null;
493:    expected.city.revision += 1;
494:    expect(declined).toStrictEqual(expected);
495:    expect(bytes(state)).toBe(before);
496:    for (const choice of ['renew', 'release']) refuse(state, 'ANSWER_NOTICE', { npcId, choice }, 'WRONG_NOTICE');
497:  }
498:});
499:
500:it('AstraP1: Order rest recovers an exhausted posted NPC exactly once', () => {
501:  for (const [stress, expectedStress] of [[100, 72], [85, 57]]) {
502:    let state = fixture();
503:    const npcId = state.npcs[0].character.id;
504:    state = ok(state, 'ASSIGN_NPC', { npcId, tileId: 'field-1' }).next;
505:    Object.assign(state.npcs[0].life, { stress, working: false });
506:    const opening = imported(state), closed = end(act(opening, 'orderRest'));
507:    const npc = closed.next.npcs[0];
508:    expect(npc.life.stress).toBe(expectedStress);
509:    expect(npc.life.working).toBe(true);
510:    expect(npc.life.history.counters.recovered).toBe(1);
511:    expect(npc.life.history.recent.filter(event => event.kind === 'recovered'))
512:      .toStrictEqual([{ week: closed.next.city.world.week, kind: 'recovered' }]);
513:    expect(closed.report!.npcLife).toStrictEqual({ exhausted: [], recovered: [npcId], birthdays: [] });
514:    expect(Object.isFrozen(closed.report!.npcLife)).toBe(true);
515:    expect(Object.isFrozen(closed.report!.npcLife!.recovered)).toBe(true);
516:    expect(npc.interaction.orderedRest).toBe(false);
517:    expect(npc.postTileId).toBe('field-1');
518:    expect(core.buildItemWeekContext(closed.next).postSkills['field-1']).toStrictEqual(npc.character.skills);
519:  }
520:});
521:
522:it('AstraP2: Talk truncates imported fractional familiarity to an integer', () => {
523:  const candidate = fixture();
524:  candidate.npcs[0].character.relationshipToPlayer.familiarity = 50.5;
525:  const state = imported(candidate), before = bytes(state), next = act(state, 'talk');
526:  expect(next.npcs[0].character.relationshipToPlayer.familiarity).toBe(53);
527:  expect(Number.isInteger(next.npcs[0].character.relationshipToPlayer.familiarity)).toBe(true);
528:  expect(next).toStrictEqual(expectedDone(state, 'talk', expected => {
529:    expected.npcs[0].character.relationshipToPlayer.familiarity = 53;
530:    expected.npcs[0].character.relationshipToPlayer.trust = 52;
531:  }));
532:  expect(bytes(state)).toBe(before);
533:});
534:
535:it('control: an empty week already omits the interactions property entirely', () => {
536:  const state = fixture(), before = bytes(state), result = end(state);
537:  expect(Object.hasOwn(result.report!, 'interactions')).toBe(false);
538:  expect(Object.keys(result.report!).includes('interactions')).toBe(false);
539:  expect(bytes(state)).toBe(before);
540:});
541:

## origin/main:packages/core/src/world/npc-life.ts

Blob e06757bc9031d91be9dac33f4553b71fc25a6d2c; SHA256 a49aff7dc87f7275b98289e88d91518e36fd1eb554c4569c7ae4638c8f50b8db

1:import npcLifeJson from '../data/npc-life.json' with { type: 'json' };
2:import { deepFreeze, validateNpcLife } from '../data/validate.js';
3:import { hasWeeklyKeys } from '../domain/canonical-state.js';
4:import { readDenseArray } from './arrays.js';
5:import { createSeededRandom } from './random.js';
6:
7:const catalog = deepFreeze(validateNpcLife(npcLifeJson));
8:export const NPC_ORIGINS = catalog.origins;
9:export const NPC_HOBBIES = catalog.hobbies;
10:export const P7A_TRIAL = catalog.P7A_TRIAL;
11:
12:export type SexPart = 'hand' | 'mouth' | 'breast' | 'vagina' | 'ass';
13:export interface NpcLife {
14:  mind: number; lust: number; lustBase: number; arousal: number; stress: number; beauty: number;
15:  birthWeek: number; origin: string; hobbies: [string, string]; working: boolean;
16:  sexExp: Record<SexPart, { level: 'novice' | 'professional' | 'expert'; exp: number }>;
17:  history: { counters: Record<string, number>; recent: { week: number; kind: string }[] };
18:}
19:const PARTS: readonly SexPart[] = ['hand', 'mouth', 'breast', 'vagina', 'ass'];
20:const LIFE_KEYS = ['mind', 'lust', 'lustBase', 'arousal', 'stress', 'beauty', 'birthWeek', 'origin', 'hobbies', 'working', 'sexExp', 'history'];
21:const count = (v: unknown): v is number => Number.isSafeInteger(v) && (v as number) >= 0;
22:const stat = (v: unknown) => count(v) && v <= 100;
23:const text = (v: unknown): v is string => typeof v === 'string' && v.length > 0 && v.trim() === v;
24:const known = (catalog: object, id: unknown): id is string => typeof id === 'string' && Object.hasOwn(catalog, id);
25:
26:// FNV-1a salts Mulberry32 by identity. This stream never consumes a name,
27:// outside-world or item-market draw, and no random state is shared between NPCs.
28:export function npcLifeRandom(seed: number, salt: string): () => number {
29:  let hash = 2166136261;
30:  for (let i = 0; i < salt.length; i++) hash = Math.imul(hash ^ salt.charCodeAt(i), 16777619) >>> 0;
31:  return createSeededRandom((seed ^ hash ^ 0x4e504c31) >>> 0);
32:}
33:
34:export function createNpcLife(seed: number, npcId: string, age: number): NpcLife {
35:  const random = npcLifeRandom(seed, npcId);
36:  const range = ([min, max]: readonly [number, number]) => min + Math.floor(random() * (max - min + 1));
37:  const lustBase = range(P7A_TRIAL.lustBase), beauty = range(P7A_TRIAL.beauty);
38:  const origins = Object.keys(NPC_ORIGINS), hobbies = Object.keys(NPC_HOBBIES);
39:  const origin = origins[Math.floor(random() * origins.length)];
40:  const first = hobbies.splice(Math.floor(random() * hobbies.length), 1)[0];
41:  const second = hobbies[Math.floor(random() * hobbies.length)];
42:  return createNpcLifeFromDraws({ mind: 50, lustBase, beauty, birthWeek: 1 - age * P7A_TRIAL.weeksPerYear,
43:    origin, hobbies: [first, second] });
44:}
45:
46:export function createNpcLifeFromDraws({ mind, lustBase, beauty, birthWeek, origin, hobbies }:
47:  Pick<NpcLife, 'mind' | 'lustBase' | 'beauty' | 'birthWeek' | 'origin' | 'hobbies'>): NpcLife {
48:  return { mind, lust: lustBase, lustBase, arousal: 0, stress: 0, beauty, birthWeek, origin, hobbies, working: true,
49:    sexExp: { hand: { level: 'novice', exp: 0 }, mouth: { level: 'novice', exp: 0 }, breast: { level: 'novice', exp: 0 }, vagina: { level: 'novice', exp: 0 }, ass: { level: 'novice', exp: 0 } },
50:    history: { counters: {}, recent: [] } };
51:}
52:
53:export function isNpcLife(raw: unknown): raw is NpcLife {
54:  try {
55:    if (!hasWeeklyKeys(raw, LIFE_KEYS) || !['mind', 'lust', 'lustBase', 'arousal', 'stress', 'beauty'].every(k => stat(raw[k])) ||
56:        !Number.isSafeInteger(raw.birthWeek) || !known(NPC_ORIGINS, raw.origin) || typeof raw.working !== 'boolean') return false;
57:    const hobbies = readDenseArray(raw.hobbies);
58:    if (!hobbies || hobbies.length !== 2 || !hobbies.every(id => known(NPC_HOBBIES, id)) || hobbies[0] === hobbies[1]) return false;
59:    const exp = raw.sexExp;
60:    if (!hasWeeklyKeys(exp, PARTS)) return false;
61:    for (const part of PARTS) {
62:      const value = exp[part];
63:      if (!hasWeeklyKeys(value, ['level', 'exp']) || !known(P7A_TRIAL.sexExpCaps, value.level) || !count(value.exp) ||
64:          value.exp > P7A_TRIAL.sexExpCaps[value.level as keyof typeof P7A_TRIAL.sexExpCaps]) return false;
65:    }
66:    const history = raw.history;
67:    if (!hasWeeklyKeys(history, ['counters', 'recent']) || !history.counters || typeof history.counters !== 'object' ||
68:        !hasWeeklyKeys(history.counters, Object.keys(history.counters)) || !Object.values(history.counters).every(count)) return false;
69:    const recent = readDenseArray(history.recent);
70:    return !!recent && recent.length <= P7A_TRIAL.recentCap && recent.every(event =>
71:      hasWeeklyKeys(event, ['week', 'kind']) && count(event.week) && event.week >= 1 && text(event.kind));
72:  } catch { return false; }
73:}
74:
75:export function npcAge(life: NpcLife, week: number): number {
76:  return Math.floor((week - life.birthWeek) / P7A_TRIAL.weeksPerYear);
77:}
78:export function npcAgeTitle(age: number): 'Young Adult' | 'Mature' | 'Granny' {
79:  return age < 30 ? 'Young Adult' : age < 50 ? 'Mature' : 'Granny';
80:}
81:

## origin/main:packages/core/src/ntr/catalog.ts

Blob 6500cc6c03446691179fd7bbe85ece61dcaa4b7b; SHA256 d83662c8bd7850b538fb1ce381dca79aae4afe1d97a47ceaf14b9854c7676338

1:import json from '../data/npc-ntr.json' with { type: 'json' };
2:import { deepFreeze, validateNpcNtr } from '../data/validate.js';
3:
4:export interface NpcNtrCatalog {
5:  marker: 'TRIAL'; gate: { bondMin: number };
6:  tiers: { curious: number; willing: number; corrupted: number };
7:  coreSharePercent: number; settlePerWeek: number;
8:  neglectThresholds: Record<'veryClose' | 'close' | 'warm', [number, number]>;
9:  plan: { tierPercent: Record<'pure' | 'curious' | 'willing' | 'corrupted', number>;
10:    perNeglectWeekPercent: number; corruptionDivisor: number; arousalDivisor: number; capPercent: number;
11:    encounterPercent: Record<'pure' | 'curious' | 'willing' | 'corrupted', number>; laneWeightBonus: number };
12:  regulars: { max: number; familiarFace: { basePercent: number; liveDivisor: number; postBonusPercent: number; capPercent: number };
13:    classWeights: Record<'tavern' | 'brothel' | 'slum', Record<'merchants' | 'luminaries' | 'free' | 'makers' | 'bound', number>>;
14:    postClassWeights: Record<string, Record<'merchants' | 'luminaries' | 'free' | 'makers' | 'bound', number>>;
15:    names: string[] };
16:  intervene: { basePercent: number; perTierPercent: number; trustDivisor: number; clamp: [number, number]; successLive: number };
17:  outcomes: { harassment: { live: number; neglectLive: number; pureStress: number; arousal: number };
18:    encounter: { live: number; sexExp: [number, number]; lightShame: number; darkCorruption: number; cityCorruptionCapPerWeek: number } };
19:  tierBehaviour: {
20:    curious: { consent: number; affectionPerWeek: number; respectPerWeek: number };
21:    willing: { consent: number; affectionPerWeek: number; respectPerWeek: number; jealousyPercent: number };
22:    corrupted: { consent: number; refusePercent: number; affectionPerWeek: number; respectPerWeek: number; skipPercent: number };
23:  };
24:  letGo: { skipPercent: number; distractedBonusPercent: number };
25:  style: { publicMin: number; preference: Record<'novelty' | 'roleplay' | 'privacy' | 'tenderness', number>;
26:    flaw: Record<'proud' | 'impatient' | 'greedy' | 'jealous' | 'lazy', number>;
27:    coverPercent: number; showOff: { joy: number; stress: number } };
28:  gossip: { closenessMin: number; percent: number }; pleas: number[]; confrontationsMax: number;
29:  venues: ('tavern' | 'brothel' | 'slum')[];
30:  body: { parts: Record<string, string[]>; intimacyAct: Record<string, string>; harassmentParts: Record<string, string>;
31:    extras: Record<string, [string, number]>; labels: Record<string, string> };
32:  text: { warning: Record<'harassment' | 'encounter', string>; excuse: string[];
33:    event: Record<'harassment' | 'encounter', string>; tierUp: Record<'curious' | 'willing' | 'corrupted', string>;
34:    stranger: string; unidentifiedMan: string; confrontation: string; letGo: string; peeked: string; caught: string; view: Record<string, string> };
35:  peek: { caughtPercent: number; caughtMax: number; coverPerCatchPercent: number; stylePerCatch: number;
36:    spots: Record<'post' | 'tavern' | 'brothel' | 'slum', string>; clearPercent: number;
37:    views: Record<string, { clear: boolean; identifies: boolean; playerArousal: number }>;
38:    spotCover: Record<'post' | 'tavern' | 'brothel' | 'slum', string> };
39:}
40:
41:export const NPC_NTR = deepFreeze(validateNpcNtr(json));
42:

## origin/main:packages/core/src/data/npc-ntr.json

Blob 700a3a8e809f1a2b1636db12f5b796a05b2ac448; SHA256 a2149e0aaf98f6bcceae13aa2f26ea3d2bb5152aa80f69d89462e55bb1b7c677

1:{
2:  "marker": "TRIAL",
3:  "gate": {
4:    "bondMin": 40
5:  },
6:  "tiers": {
7:    "curious": 25,
8:    "willing": 50,
9:    "corrupted": 75
10:  },
11:  "coreSharePercent": 25,
12:  "settlePerWeek": 2,
13:  "neglectThresholds": {
14:    "veryClose": [
15:      80,
16:      4
17:    ],
18:    "close": [
19:      60,
20:      6
21:    ],
22:    "warm": [
23:      40,
24:      10
25:    ]
26:  },
27:  "plan": {
28:    "tierPercent": {
29:      "pure": 10,
30:      "curious": 20,
31:      "willing": 30,
32:      "corrupted": 45
33:    },
34:    "perNeglectWeekPercent": 3,
35:    "corruptionDivisor": 10,
36:    "arousalDivisor": 20,
37:    "capPercent": 70,
38:    "encounterPercent": {
39:      "pure": 0,
40:      "curious": 50,
41:      "willing": 70,
42:      "corrupted": 85
43:    },
44:    "laneWeightBonus": 10
45:  },
46:  "regulars": {
47:    "max": 3,
48:    "familiarFace": {
49:      "basePercent": 10,
50:      "liveDivisor": 4,
51:      "postBonusPercent": 15,
52:      "capPercent": 60
53:    },
54:    "classWeights": {
55:      "tavern": {
56:        "merchants": 3,
57:        "luminaries": 3,
58:        "free": 1,
59:        "makers": 1,
60:        "bound": 1
61:      },
62:      "brothel": {
63:        "makers": 3,
64:        "bound": 3,
65:        "free": 1,
66:        "merchants": 1,
67:        "luminaries": 1
68:      },
69:      "slum": {
70:        "makers": 3,
71:        "bound": 3,
72:        "free": 1,
73:        "merchants": 1,
74:        "luminaries": 1
75:      }
76:    },
77:    "postClassWeights": {
78:      "farm": {
79:        "merchants": 0,
80:        "luminaries": 0,
81:        "free": 1,
82:        "makers": 0,
83:        "bound": 1
84:      },
85:      "processor": {
86:        "merchants": 0,
87:        "luminaries": 0,
88:        "free": 0,
89:        "makers": 1,
90:        "bound": 0
91:      },
92:      "logging": {
93:        "merchants": 0,
94:        "luminaries": 0,
95:        "free": 1,
96:        "makers": 0,
97:        "bound": 1
98:      },
99:      "mine": {
100:        "merchants": 0,
101:        "luminaries": 0,
102:        "free": 1,
103:        "makers": 0,
104:        "bound": 1
105:      },
106:      "workshop": {
107:        "merchants": 0,
108:        "luminaries": 0,
109:        "free": 0,
110:        "makers": 1,
111:        "bound": 0
112:      },
113:      "town-hall": {
114:        "merchants": 1,
115:        "luminaries": 0,
116:        "free": 0,
117:        "makers": 0,
118:        "bound": 0
119:      },
120:      "town-market": {
121:        "merchants": 1,
122:        "luminaries": 0,
123:        "free": 0,
124:        "makers": 0,
125:        "bound": 0
126:      },
127:      "quarry": {
128:        "merchants": 0,
129:        "luminaries": 0,
130:        "free": 1,
131:        "makers": 0,
132:        "bound": 1
133:      },
134:      "sheep-pasture": {
135:        "merchants": 0,
136:        "luminaries": 0,
137:        "free": 1,
138:        "makers": 0,
139:        "bound": 1
140:      },
141:      "herb-garden": {
142:        "merchants": 0,
143:        "luminaries": 0,
144:        "free": 1,
145:        "makers": 0,
146:        "bound": 1
147:      },
148:      "weaver": {
149:        "merchants": 0,
150:        "luminaries": 0,
151:        "free": 0,
152:        "makers": 1,
153:        "bound": 0
154:      },
155:      "watch-house": {
156:        "merchants": 0,
157:        "luminaries": 0,
158:        "free": 1,
159:        "makers": 0,
160:        "bound": 1
161:      },
162:      "military-barracks": {
163:        "merchants": 0,
164:        "luminaries": 0,
165:        "free": 1,
166:        "makers": 0,
167:        "bound": 1
168:      },
169:      "smithy": {
170:        "merchants": 0,
171:        "luminaries": 0,
172:        "free": 0,
173:        "makers": 1,
174:        "bound": 0
175:      },
176:      "hospital": {
177:        "merchants": 0,
178:        "luminaries": 1,
179:        "free": 0,
180:        "makers": 0,
181:        "bound": 0
182:      },
183:      "drug-store": {
184:        "merchants": 1,
185:        "luminaries": 1,
186:        "free": 1,
187:        "makers": 3,
188:        "bound": 3
189:      }
190:    },
191:    "names": [
192:      "Aldric",
193:      "Bram",
194:      "Corwin",
195:      "Dagny",
196:      "Edric",
197:      "Fenn",
198:      "Garrett",
199:      "Halvard",
200:      "Ivo",
201:      "Jory",
202:      "Kester",
203:      "Lorne",
204:      "Merrick",
205:      "Niall",
206:      "Osric",
207:      "Pell",
208:      "Quill",
209:      "Roald",
210:      "Sten",
211:      "Tobin"
212:    ]
213:  },
214:  "intervene": {
215:    "basePercent": 70,
216:    "perTierPercent": 15,
217:    "trustDivisor": 5,
218:    "clamp": [
219:      10,
220:      90
221:    ],
222:    "successLive": -5
223:  },
224:  "outcomes": {
225:    "harassment": {
226:      "live": 4,
227:      "neglectLive": 2,
228:      "pureStress": 3,
229:      "arousal": 10
230:    },
231:    "encounter": {
232:      "live": 6,
233:      "sexExp": [
234:        5,
235:        10
236:      ],
237:      "lightShame": 5,
238:      "darkCorruption": 1,
239:      "cityCorruptionCapPerWeek": 3
240:    }
241:  },
242:  "tierBehaviour": {
243:    "curious": {
244:      "consent": -5,
245:      "affectionPerWeek": -1,
246:      "respectPerWeek": 0
247:    },
248:    "willing": {
249:      "consent": -10,
250:      "affectionPerWeek": -1,
251:      "respectPerWeek": 0,
252:      "jealousyPercent": 50
253:    },
254:    "corrupted": {
255:      "consent": -20,
256:      "refusePercent": 25,
257:      "affectionPerWeek": -2,
258:      "respectPerWeek": -1,
259:      "skipPercent": 25
260:    }
261:  },
262:  "letGo": {
263:    "skipPercent": 35,
264:    "distractedBonusPercent": 70
265:  },
266:  "style": {
267:    "publicMin": 50,
268:    "preference": {
269:      "novelty": 15,
270:      "roleplay": 10,
271:      "privacy": -20,
272:      "tenderness": -10
273:    },
274:    "flaw": {
275:      "proud": -10,
276:      "impatient": 5,
277:      "greedy": 5,
278:      "jealous": 0,
279:      "lazy": 0
280:    },
281:    "coverPercent": 20,
282:    "showOff": {
283:      "joy": 10,
284:      "stress": -10
285:    }
286:  },
287:  "gossip": {
288:    "closenessMin": 60,
289:    "percent": 25
290:  },
291:  "pleas": [
292:    10,
293:    7,
294:    5,
295:    3
296:  ],
297:  "confrontationsMax": 5,
298:  "venues": [
299:    "tavern",
300:    "brothel",
301:    "slum"
302:  ],
303:  "body": {
304:    "parts": {
305:      "hand": [
306:        "handjob"
307:      ],
308:      "mouth": [
309:        "kissing",
310:        "oral",
311:        "swallow"
312:      ],
313:      "breast": [
314:        "groped",
315:        "breastPlay"
316:      ],
317:      "vagina": [
318:        "groped",
319:        "fingering",
320:        "sex",
321:        "creampie"
322:      ],
323:      "ass": [
324:        "groped",
325:        "anal"
326:      ]
327:    },
328:    "intimacyAct": {
329:      "hand": "handjob",
330:      "mouth": "oral",
331:      "breast": "breastPlay",
332:      "vagina": "sex",
333:      "ass": "anal"
334:    },
335:    "harassmentParts": {
336:      "mouth": "kissing",
337:      "breast": "groped",
338:      "vagina": "groped",
339:      "ass": "groped"
340:    },
341:    "extras": {
342:      "mouth": [
343:        "swallow",
344:        30
345:      ],
346:      "vagina": [
347:        "creampie",
348:        30
349:      ]
350:    },
351:    "labels": {
352:      "handjob": "Handjob",
353:      "kissing": "Kissing",
354:      "oral": "Oral",
355:      "swallow": "Swallow",
356:      "groped": "Groped",
357:      "breastPlay": "Breast play",
358:      "fingering": "Fingering",
359:      "sex": "Sex",
360:      "creampie": "Creampie",
361:      "anal": "Anal",
362:      "earlier": "Earlier"
363:    }
364:  },
365:  "text": {
366:    "warning": {
367:      "harassment": "Someone keeps lingering near {name} at the {venue}.",
368:      "encounter": "{name} seems restless about the {venue}."
369:    },
370:    "excuse": [
371:      "{name} said she was helping at the {venue} late.",
372:      "{name} said she lost track of time.",
373:      "{name} said a friend needed her."
374:    ],
375:    "event": {
376:      "harassment": "A man bothered {name} at the {venue}.",
377:      "encounter": "{name} spent the night with {man} at the {venue}."
378:    },
379:    "tierUp": {
380:      "curious": "{name}: \"Some of the men here look at me differently now.\"",
381:      "willing": "{name}: \"I don't need you to wait up for me.\"",
382:      "corrupted": "{name}: \"You were never there. They were.\""
383:    },
384:    "stranger": "a stranger",
385:    "unidentifiedMan": "a man",
386:    "confrontation": "{name} has an unanswered confrontation.",
387:    "letGo": "{name} is no longer yours to keep. She goes where she likes.",
388:    "peeked": "You watched through {spot}.",
389:    "caught": "{name} saw you watching.",
390:    "view": {
391:      "shadow": "Only shadows moved behind {spot}.",
392:      "blur": "Two shapes, blurred through {spot}.",
393:      "both": "You saw {name} and {man} clearly.",
394:      "him": "You saw {man} clearly, and part of {name}.",
395:      "her": "You saw {name} clearly; the man stayed half hidden."
396:    }
397:  },
398:  "peek": {
399:    "caughtPercent": 15,
400:    "caughtMax": 3,
401:    "coverPerCatchPercent": 10,
402:    "stylePerCatch": 10,
403:    "spots": {
404:      "post": "a gap in the storeroom door",
405:      "tavern": "the back room",
406:      "brothel": "the wagon behind the Brothel",
407:      "slum": "a boarded window in the alley"
408:    },
409:    "clearPercent": 50,
410:    "views": {
411:      "shadow": {
412:        "clear": false,
413:        "identifies": false,
414:        "playerArousal": 5
415:      },
416:      "blur": {
417:        "clear": false,
418:        "identifies": false,
419:        "playerArousal": 10
420:      },
421:      "both": {
422:        "clear": true,
423:        "identifies": true,
424:        "playerArousal": 15
425:      },
426:      "him": {
427:        "clear": true,
428:        "identifies": true,
429:        "playerArousal": 10
430:      },
431:      "her": {
432:        "clear": true,
433:        "identifies": false,
434:        "playerArousal": 15
435:      }
436:    },
437:    "spotCover": {
438:      "post": "shadow",
439:      "tavern": "blur",
440:      "brothel": "blur",
441:      "slum": "shadow"
442:    }
443:  }
444:}
445:

## origin/main:packages/core/src/world/random.ts

Blob 7af649e6da68c4925c4745724590ae0eee444420; SHA256 f3856aef21ec12d6f0a2ab7f56822494031e59a3229307dde96d284820a34370

1:// Mulberry32, outside-gen-01. The caller supplies a validated uint32 seed.
2:export function createSeededRandom(seed: number): () => number {
3:  let state = seed;
4:  return () => {
5:    state = (state + 0x6d2b79f5) | 0;
6:    let word = Math.imul(state ^ (state >>> 15), state | 1);
7:    word ^= word + Math.imul(word ^ (word >>> 7), word | 61);
8:    return ((word ^ (word >>> 14)) >>> 0) / 4294967296;
9:  };
10:}
11:

## origin/main:tests/e2e/household.spec.ts

Blob 64640f0f13442540b34af47ddcff369f68853342; SHA256 f4e5c813a02cdc1755661476af9c80e087d3ada0673aaad25d3a35c8dfdeabd1

1:import { expect, test } from '@playwright/test';
2:import { DEFAULT_PLAYER_DRAFT, createCharacterLifeSession, type CharacterLifeSessionState } from '@haven/core';
3:import { executeCharacterLifeCommand } from '@haven/simulation';
4:import { expectReport, go, importLife, keyActivate, selectPerson } from './character-life-navigation.helpers.js';
5:
6:function act(state: CharacterLifeSessionState, type: string, fields: Record<string, unknown> = {}) {
7:  const result = executeCharacterLifeCommand(state, { type, expectedRevision: state.city.revision, ...fields });
8:  if (!result.success) throw Error(result.error.message);
9:  return result;
10:}
11:
12:function household() {
13:  const made = createCharacterLifeSession(42, { ...structuredClone(DEFAULT_PLAYER_DRAFT), currentName: 'Keeper' });
14:  if (!made.success) throw Error(made.error.message);
15:  let state = act(made.value, 'BUILD', { tileId: 'service-1', typeId: 'guild' }).next;
16:  state = act(state, 'BUY_NPC', { source: 'guild', slot: 0, homeTileId: 'estate-2' }).next;
17:  state.npcs[0].household.contract!.weeksLeft = 1;
18:  state.npcs[0].life.history.counters['partners.outsider'] = 2;
19:  return state;
20:}
21:
22:for (const width of [1280, 1600]) {
23:  test('renewal renders in the ledger, roster, sheet and Homes with a keyboard path at ' + width, async ({ page }) => {
24:    await page.setViewportSize({ width, height: 900 });
25:    const state = household(), npc = state.npcs[0], { id, name } = npc.character;
26:    await page.goto('/?mode=world-life');
27:    await importLife(page, state);
28:    await go(page, 'characters');
29:    await selectPerson(page, id);
30:    const sheet = page.getByTestId('npc-sheet');
31:    for (const [label, value] of [['Status', 'Servant'], ['Home', "Retainers' Hall (estate-2)"], ['Weeks left', '1'], ['Weekly wage', '2 Gold']]) {
32:      await expect(sheet.getByText(label, { exact: true }).locator('xpath=following-sibling::dd')).toHaveText(value);
33:    }
34:    const profile = sheet.getByRole('tab', { name: 'Profile' });
35:    await profile.focus();
36:    await profile.press('End');
37:    await expect(sheet.getByRole('tab', { name: 'History' })).toBeFocused();
38:    const past = sheet.getByRole('region', { name: 'Starting past', exact: true });
39:    const outsiderPartners = past.getByText('Outsider partners', { exact: true });
40:    await expect(outsiderPartners.locator('xpath=following-sibling::dd')).toHaveText('2');
41:    const result = act(state, 'END_WEEK', { expectedWeek: 1 });
42:    await keyActivate(page, page.getByTestId('life-end-week'));
43:    await expectReport(page, result.report!);
44:    await expect(page.getByRole('region', { name: 'Household activity' }).getByRole('listitem')).toHaveText([
45:      'Recruited · ' + name, 'Wages paid · 2 Gold', 'Contract notice · ' + name,
46:    ]);
47:    await go(page, 'characters');
48:    const roster = page.getByRole('navigation', { name: 'Character roster' });
49:    await expect(roster.getByRole('button', { name: 'Renew contract' })).toHaveAccessibleDescription('Plan next week to answer notices.');
50:    await go(page, 'reports');
51:    await keyActivate(page, page.getByRole('button', { name: 'Plan next week', exact: true }));
52:    await go(page, 'city');
53:    await keyActivate(page, page.getByTestId('trial-tile-estate-2'));
54:    const homes = page.getByRole('region', { name: 'Home residents' });
55:    await expect(homes.getByRole('button', { name: 'Let her go' })).toBeVisible();
56:    await go(page, 'characters');
57:    await selectPerson(page, id);
58:    await expect(sheet.getByRole('group', { name: 'Notice for ' + name })).toBeVisible();
59:    await keyActivate(page, roster.getByRole('button', { name: 'Renew contract' }));
60:    await expect(roster.getByTestId('character-' + id)).toBeFocused();
61:    await expect(sheet.getByRole('button', { name: 'Renew contract' })).toHaveCount(0);
62:    await expect(page.getByTestId('life-end-week')).toBeEnabled();
63:    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
64:  });
65:}
66:

## origin/main:packages/core/src/world/npc-generator.ts

Blob 7e39adf18276a83446ab66225f8fa3a758a45a4d; SHA256 0c412f39108326790f9424bd5851d1a246a285741c3199fa2343cec60b54faeb

1:import { secretFor } from '../bonds/secrets.js';
2:import { emptyNtr, bodyFromCounters } from '../ntr/body.js';
3:import generatorJson from '../data/npc-generator.json' with { type: 'json' };
4:import { deepFreeze, validateNpcGenerator } from '../data/validate.js';
5:import { createNamedCharacter } from '../domain/character.js';
6:import { createNpcInteraction } from '../interaction/rules.js';
7:import { SOCIAL_RESOURCE_SCALE } from '../social/profile.js';
8:import type { CharacterProfile } from '../character/types.js';
9:import { WORLD_TRAITS } from './npc-content.js';
10:import { createNpcLifeFromDraws, NPC_HOBBIES, NPC_ORIGINS, npcLifeRandom, P7A_TRIAL, type SexPart } from './npc-life.js';
11:import type { NpcHousehold } from './npc-household.js';
12:import type { WorldNpc } from './npc.js';
13:
14:export type AcquisitionSource = 'guild' | 'auction-house' | 'slave-market';
15:export const NPC_GENERATOR_CATALOG = deepFreeze(validateNpcGenerator(generatorJson));
16:export const P7B_TRIAL = NPC_GENERATOR_CATALOG.P7B_TRIAL;
17:
18:type Random = () => number;
19:const drawOne = <T>(random: Random, values: readonly T[]): T => values[Math.floor(random() * values.length)];
20:const drawRange = (random: Random, [minimum, maximum]: readonly [number, number]): number =>
21:  minimum + Math.floor(random() * (maximum - minimum + 1));
22:
23:function drawEpithet(seed: number, id: string, epithets: readonly string[], first: string, nameSalt: number): string {
24:  const unused = epithets.filter(epithet => epithet !== first);
25:  let epithet = first;
26:  for (let attempt = 1; attempt <= nameSalt; attempt += 1) {
27:    const index = Math.floor(npcLifeRandom(seed, id + ':name:' + attempt)() * unused.length);
28:    epithet = unused.splice(index, 1)[0];
29:  }
30:  return epithet;
31:}
32:
33:// Resolve market display names without generating a full NPC or consuming her stat stream.
34:export function marketNpcName(seed: number, week: number, source: AcquisitionSource, slot: number | 'lot', nameSalt: number):
35:  { name: string; generatorSalt: number } {
36:  const id = `npc_w${week}_${source}_${slot}`;
37:  const random = npcLifeRandom(seed, id);
38:  const catalog = NPC_GENERATOR_CATALOG;
39:  const origin = drawOne(random, Object.keys(NPC_ORIGINS));
40:  const culture = catalog.cultures[catalog.originCulture[origin]];
41:  const given = drawOne(random, culture.given), first = drawOne(random, culture.epithets);
42:  const generatorSalt = nameSalt % culture.epithets.length;
43:  const epithet = drawEpithet(seed, id, culture.epithets, first, generatorSalt);
44:  const suffix = nameSalt === generatorSalt ? '' : '-' + nameSalt.toString(36);
45:  return { name: given + ' ' + epithet + suffix, generatorSalt };
46:}
47:
48:function drawDistinct<T>(random: Random, values: readonly T[], count: number): T[] {
49:  const remaining = [...values];
50:  return Array.from({ length: count }, () => remaining.splice(Math.floor(random() * remaining.length), 1)[0]);
51:}
52:
53:function drawAppearance(random: Random): CharacterProfile['appearance'] {
54:  const a = NPC_GENERATOR_CATALOG.appearance;
55:  const result: CharacterProfile['appearance'] = {
56:    presentation: drawOne(random, a.presentation),
57:    skinTone: drawOne(random, a.skinTone),
58:    eyeColor: drawOne(random, a.eyeColor),
59:    hair: { color: drawOne(random, a.hair.color), length: drawOne(random, a.hair.length),
60:      texture: drawOne(random, a.hair.texture), style: drawOne(random, a.hair.style) },
61:    face: { shape: drawOne(random, a.face.shape), features: [...drawOne(random, a.face.features)] },
62:    build: drawOne(random, a.build),
63:    heightCm: drawOne(random, a.heightCm),
64:    weightKg: drawOne(random, a.weightKg),
65:    outfit: drawOne(random, a.outfit),
66:  };
67:  const measurements = drawOne(random, a.measurements);
68:  return measurements ? { ...result, measurements: { ...measurements } } : result;
69:}
70:
71:function rollPast(life: WorldNpc['life'], random: Random, range: readonly [number, number]): void {
72:  const counters = life.history.counters;
73:  let partners = 0;
74:  for (const part of Object.keys(life.sexExp) as SexPart[]) {
75:    const count = drawRange(random, range);
76:    counters[`sex.${part}.outsider`] = count;
77:    partners += count;
78:    const level = count >= P7B_TRIAL.expertAtCount ? 'expert' : count >= P7B_TRIAL.professionalAtCount ? 'professional' : 'novice';
79:    life.sexExp[part] = { level, exp: Math.min(count, P7A_TRIAL.sexExpCaps[level]) };
80:  }
81:  counters['partners.outsider'] = partners;
82:  for (const key of ['brothel.customers', 'act.threesome', 'act.withNpc']) counters[key] = drawRange(random, range);
83:}
84:
85:export function generateNpc(seed: number, week: number, source: AcquisitionSource, slot: number | 'lot', nameSalt = 0):
86:  { npc: WorldNpc; profile: CharacterProfile } {
87:  if (!Number.isSafeInteger(seed) || seed < 0 || seed > 4294967295 ||
88:      !Number.isSafeInteger(week) || week <= 0 || !Number.isSafeInteger(nameSalt) || nameSalt < 0 ||
89:      (source !== 'guild' && source !== 'auction-house' && source !== 'slave-market') ||
90:      (slot === 'lot' ? source === 'guild' : !Number.isSafeInteger(slot) || slot < 0 || slot >= P7B_TRIAL.stockSize))
91:    throw new RangeError('Invalid NPC generator key.');
92:  const id = `npc_w${week}_${source}_${slot}`;
93:  const random = npcLifeRandom(seed, id);
94:  const catalog = NPC_GENERATOR_CATALOG;
95:  const sourceId: keyof typeof catalog.sources = slot === 'lot' && source !== 'guild' ? `${source}-lot` : source;
96:  const row = catalog.sources[sourceId];
97:  const origin = drawOne(random, Object.keys(NPC_ORIGINS));
98:  const culture = catalog.cultures[catalog.originCulture[origin]];
99:  const given = drawOne(random, culture.given), first = drawOne(random, culture.epithets);
100:  if (nameSalt >= culture.epithets.length) throw new RangeError('No more epithets are available for this NPC key.');
101:  const name = given + ' ' + drawEpithet(seed, id, culture.epithets, first, nameSalt);
102:  const age = drawRange(random, random() < P7B_TRIAL.ageWeightYoung ? P7B_TRIAL.youngAge : P7B_TRIAL.olderAge);
103:  const skills = {
104:    management: drawRange(random, row.skills), technical: drawRange(random, row.skills), medical: drawRange(random, row.skills),
105:    combat: drawRange(random, row.skills), negotiation: drawRange(random, row.skills),
106:  };
107:  const traits = drawDistinct(random, WORLD_TRAITS.map(trait => trait.id), drawRange(random, P7B_TRIAL.traitCount));
108:  const background = catalog.originProfile[origin];
109:  const allowedClasses = row.socialClass.filter(id => source !== 'guild' || id === background.guildClass);
110:  const socialClass = drawOne(random, allowedClasses);
111:  const mind = drawRange(random, row.mind);
112:  const lustBase = drawRange(random, P7A_TRIAL.lustBase);
113:  const beauty = drawRange(random, row.beauty);
114:  const [firstHobby, secondHobby] = drawDistinct(random, Object.keys(NPC_HOBBIES), 2);
115:  const life = createNpcLifeFromDraws({ mind, lustBase, beauty, birthWeek: week - age * P7A_TRIAL.weeksPerYear,
116:    origin, hobbies: [firstHobby, secondHobby] });
117:  const obedience = drawRange(random, row.obedience);
118:  const affection = drawRange(random, row.affection);
119:  const preference = { id: drawOne(random, catalog.preferences), strength: drawRange(random, P7B_TRIAL.statRange) };
120:  const flaw = { id: drawOne(random, catalog.flaws), strength: drawRange(random, P7B_TRIAL.statRange) };
121:  const appearance = drawAppearance(random);
122:  rollPast(life, random, row.past);
123:  const [minimumWage, maximumWage] = P7B_TRIAL.wageMilli;
124:  const contract = row.status === 'servant' ? {
125:    weeksLeft: P7B_TRIAL.contractWeeks,
126:    wageMilli: drawRange(random, [minimumWage / SOCIAL_RESOURCE_SCALE, maximumWage / SOCIAL_RESOURCE_SCALE]) * SOCIAL_RESOURCE_SCALE,
127:    unpaidWeeks: 0, stressHits: 0,
128:  } : null;
129:  const character = createNamedCharacter({ id, name, gender: 'female', age, occupation: background.occupation, socialClass,
130:    legalStatus: row.status === 'slave' ? 'enslaved' : 'contract_bound', skills });
131:  character.relationshipToPlayer.affection = affection;
132:  const household: NpcHousehold = {
133:    home: 'estate-2', status: row.status, obedience, contract, will: { preference, flaw }, notice: null, lifelongAskWeek: null, source, boughtWeek: week,
134:    room: null, role: null, training: null,
135:  };
136:  const profile: CharacterProfile = {
137:    id,
138:    identity: { birthName: null, label: null, pronouns: 'she', birthplaceId: background.birthplaceId,
139:      origin: { regionId: background.regionId, upbringing: background.upbringing }, currentLocationId: 'haven', biography: null },
140:    traits: { attractiveness: life.beauty, learningAptitude: drawRange(random, P7B_TRIAL.profileAxisRange), warmth: drawRange(random, P7B_TRIAL.profileAxisRange) },
141:    appearance,
142:  };
143:  const secretId = secretFor(seed, id);
144:  return { npc: { character, traits, postTileId: null, life, household, interaction: createNpcInteraction(),
145:    intent: null, arc: { stage: 0, stageWeek: week, road: null },
146:    secret: secretId === null ? null : { id: secretId, sinceWeek: week, revealed: false, answer: null },
147:    ntr: emptyNtr(), body: bodyFromCounters(life.history.counters) }, profile };
148:}
149:

## origin/main:packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts

Blob 2afe20d8c20cdb6d17b47d93cddcc90fce529d85; SHA256 7e6eb331b7f0db0807987192eb65b8dad543090071fcee14aaf9c82b5a010233

1:import { afterEach, beforeEach, expect, it, vi } from 'vitest';
2:import * as core from '@haven/core';
3:import { deserializeCharacterLifeSave, serializeCharacterLifeSave, recordsToSession, sessionToRecords } from '@haven/persistence';
4:import { executeCharacterLifeCommand } from '../character-life-command.js';
5:import { runNtrStep } from '../npc-ntr-week.js';
6:import { runInteractionWeek } from '../npc-interaction-week.js';
7:import { resolveWorkshopOperation } from '../workshop-operation.js';
8:import { behaviourCheckpoint, mainFixture } from './fixtures/p7e-e2-path-diff.js';
9:
10:const original = vi.hoisted(() => ({ random: undefined as undefined | ((seed: number, salt: string) => () => number) }));
11:vi.mock('../../../core/src/world/npc-life.js', async load => {
12:  const real = await load<typeof import('@haven/core')>();
13:  original.random = real.npcLifeRandom;
14:  return { ...real, npcLifeRandom: vi.fn(real.npcLifeRandom) };
15:});
16:type S = core.CharacterLifeSessionState;
17:type N = core.WorldNpc;
18:type Lines = NonNullable<core.InteractionReport['ntr']>;
19:const streams = ['plan', 'regular', 'extra', 'skip', 'cover', 'caught', 'view', 'excuse', 'gossip', 'intervene'] as const;
20:type Stream = typeof streams[number];
21:type Trace = { salt: string; position: number; value: number };
22:const npc = (s: S, i = 0) => s.npcs[i];
23:function fixture(count = 1): S {
24:  const s = mainFixture('hall-39', count);
25:  s.player.needs.arousal = 0;
26:  for (const n of s.npcs) {
27:    Object.assign(n.character.relationshipToPlayer, { affection: 80, attraction: 80, respect: 60, trust: 80 });
28:    Object.assign(n.character.needs, { intimacy: 100, recognition: 100 });
29:    Object.assign(n.character.emotions, { joy: 50, shame: 0, sadness: 0, jealousy: 0 });
30:    Object.assign(n.life, { mind: 0, stress: 20, lust: 0, arousal: 0, working: true, hobbies: ['reading', 'cooking'] });
31:    n.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
32:    n.interaction = core.createNpcInteraction(); n.ntr = core.emptyNtr(); n.body = {};
33:    n.life.history = { counters: {}, recent: [] };
34:    for (const part of Object.keys(n.life.sexExp) as core.SexPart[]) n.life.sexExp[part] = { level: 'novice', exp: 0 };
35:  }
36:  return s;
37:}
38:function level(n: N, live: number, tier: core.NtrTier): void {
39:  n.ntr.lanes[0] = { id: 'strangers', live, core: live }; n.ntr.lastTier = tier;
40:}
41:function due(s: S, index = 0, kind: core.NtrEventKind = 'encounter', venue: core.NtrVenue = 'slum'): void {
42:  npc(s, index).ntr.planned = { week: s.city.world.week, kind, laneId: 'strangers', venue, part: 'mouth', absent: kind === 'encounter' };
43:}
44:function situation(kind: core.NtrEventKind = 'encounter', venue: core.NtrVenue = 'slum'): S {
45:  const s = fixture(); level(npc(s), kind === 'encounter' ? 25 : 0, kind === 'encounter' ? 'curious' : 'pure');
46:  due(s, 0, kind, venue); npc(s).ntr.choice = 'peek'; return s;
47:}
48:function rolls(values: Partial<Record<Stream, readonly number[]>> = {}, trace: Trace[] = [], override?: (salt: string, key: Stream) => readonly number[] | undefined): Trace[] {
49:  vi.mocked(core.npcLifeRandom).mockImplementation((seed, salt) => {
50:    const key = streams.find(k => salt.startsWith('ntr-' + k + ':'));
51:    if (!key) return original.random!(seed, salt);
52:    const row = override?.(salt, key) ?? values[key] ?? (key === 'extra' ? [0, 0.999999] : key === 'view' ? [0, 0] : key === 'excuse' ? [0] : [0.999999]);
53:    let position = 0;
54:    return () => { const value = row[position++] ?? 0.999999; trace.push({ salt, position, value }); return value; };
55:  });
56:  return trace;
57:}
58:function closing(source: S): S {
59:  expect(core.isLiveCharacterLifeSessionState(source), 'E2B2 valid Planning setup').toBe(true);
60:  const next = structuredClone(source); next.npcs = next.npcs.map(n => structuredClone(n));
61:  next.city.world.week++; next.city.phase = 'report'; return next;
62:}
63:function step(source: S) {
64:  const before = JSON.stringify(source), next = closing(source);
65:  const lines = runNtrStep(next, { week: next.city.world.week, seed: next.city.world.worldMetadata.worldSeed }) ?? [];
66:  expect(JSON.stringify(source)).toBe(before); return { next, lines };
67:}
68:function line(n: N, kind: Lines[number]['line'], text: string): Lines[number] { return { npcId: n.character.id, line: kind, text }; }
69:function card(s: S, laneId: core.LaneId = 'strangers', kind: core.NtrEventKind = 'encounter') {
70:  return { id: 'ntr-' + s.city.world.week, laneId, kind, week: s.city.world.week };
71:}
72:function api<T>(name: string): T {
73:  const value: unknown = Reflect.get(core, name);
74:  expect(typeof value, 'E2B2 target export: ' + name).toBe('function'); return value as T;
75:}
76:function scene(s: S, view: string, identified: boolean, arousal: number) {
77:  const { next, lines } = step(s), after = npc(next);
78:  expect({ view: after.ntr.lastView, discovered: after.ntr.discovered, cards: after.ntr.confrontations,
79:    arousal: next.player.needs.arousal, plan: after.ntr.planned, choice: after.ntr.choice }).toStrictEqual({
80:    view, discovered: identified ? ['strangers'] : [], cards: [card(s)], arousal, plan: null, choice: null,
81:  });
82:  return { next, lines };
83:}
84:beforeEach(() => { vi.mocked(core.npcLifeRandom).mockImplementation(original.random!); });
85:afterEach(() => { vi.mocked(core.npcLifeRandom).mockImplementation(original.random!); });
86:
87:it('E2B2_LOSS applies each tier and stops at the integer-mean bond gate without affecting closed/Pure/letGo controls', () => {
88:  const cases = [
89:    [0, 'pure', 80, 80, 60, false, 80, 60], [25, 'curious', 80, 80, 60, false, 79, 60],
90:    [50, 'willing', 80, 80, 60, false, 79, 60], [75, 'corrupted', 80, 80, 60, false, 78, 59],
91:    [75, 'corrupted', 41, 40, 0, false, 40, 0], [75, 'corrupted', 41, 39, 60, false, 41, 59],
92:    [75, 'corrupted', 0, 80, 60, false, 0, 59], [75, 'corrupted', 39, 39, 60, false, 39, 60],
93:    [75, 'corrupted', 80, 80, 60, true, 80, 60],
94:  ] as const;
95:  rolls();
96:  const actual = cases.map(([live, tier, affection, attraction, respect, letGo]) => {
97:    const s = fixture(), n = npc(s); level(n, live, tier); n.ntr.letGo = letGo;
98:    Object.assign(n.character.relationshipToPlayer, { affection, attraction, respect });
99:    const r = step(s), a = npc(r.next);
100:    return [a.character.relationshipToPlayer.affection, a.character.relationshipToPlayer.respect];
101:  });
102:  expect(actual).toStrictEqual([[80, 60], [79, 60], [79, 60], [78, 59], [40, 0], [41, 59], [0, 59], [39, 60], [80, 60]]);
103:});
104:
105:it.each([
106:  [54, 'privacy', 'impatient', 0, 39, false], [55, 'privacy', 'impatient', 0, 40, false],
107:  [64, 'privacy', 'impatient', 0, 49, false], [65, 'privacy', 'impatient', 0, 50, true],
108:  [39, 'novelty', 'proud', 0, 44, false], [45, 'roleplay', 'proud', 0, 45, false],
109:  [50, 'tenderness', 'greedy', 0, 45, false], [50, 'privacy', 'jealous', 0, 30, false],
110:  [50, 'privacy', 'lazy', 0, 30, false], [49, 'privacy', 'impatient', 3, 34, false],
111:  [50, 'privacy', 'impatient', 3, 65, true], [100, 'novelty', 'greedy', 3, 150, true],
112:] as const)('E2B2_STYLE Mind %i preference %s flaw %s caught %i gives score %i/public %s', (mind, preference, flaw, caught, score, visible) => {
113:  const s = fixture(), n = npc(s); n.life.mind = mind; n.ntr.caught = caught;
114:  n.household.will = { preference: { id: preference, strength: 100 }, flaw: { id: flaw, strength: 100 } };
115:  expect(api<(n: N) => number>('styleScore')(n)).toBe(score);
116:  expect(api<(n: N) => boolean>('isPublic')(n)).toBe(visible);
117:});
118:
119:it.each([[0, 0.199999, true], [0, 0.2, false], [3, 0.499999, true], [3, 0.5, false]] as const)(
120:  'E2B2_COVER Light caught %i roll %s covered %s at the exact threshold', (caught, draw, covered) => {
121:    const s = situation(), n = npc(s); n.ntr.caught = caught; const trace = rolls({ cover: [draw] });
122:    const r = step(s), a = npc(r.next);
123:    expect({ view: a.ntr.lastView, discovered: a.ntr.discovered, cards: a.ntr.confrontations, arousal: r.next.player.needs.arousal }).toStrictEqual(
124:      covered ? { view: null, discovered: [], cards: [], arousal: 0 }
125:        : { view: 'both', discovered: ['strangers'], cards: [card(s)], arousal: 15 });
126:    expect(r.lines).toStrictEqual(covered
127:      ? [line(n, 'excuse', n.character.name + ' said she was helping at the Slum late.')]
128:      : [line(n, 'peeked', 'You watched through a boarded window in the alley.'),
129:        line(n, 'event', 'You saw ' + n.character.name + ' and a stranger clearly.'),
130:        line(n, 'confrontation', n.character.name + ' has an unanswered confrontation.')]);
131:    expect(trace.filter(t => t.salt.startsWith('ntr-cover:'))).toStrictEqual([
132:      { salt: 'ntr-cover:' + s.city.world.week + ':' + n.character.id, position: 1, value: draw }]);
133:    expect(trace.filter(t => t.salt.startsWith('ntr-view:')).map(t => [t.position, t.value])).toStrictEqual(covered ? [] : [[1, 0], [2, 0]]);
134:  });
135:
136:it.each([
137:  ['post', 0.499999, 0, 'both', true, 15], ['post', 0.5, 0, 'shadow', false, 5],
138:  ['tavern', 0.5, 0, 'blur', false, 10], ['brothel', 0.5, 0, 'blur', false, 10],
139:  ['slum', 0.5, 0, 'shadow', false, 5], ['slum', 0, 1 / 3, 'him', true, 10],
140:  ['slum', 0, 2 / 3, 'her', false, 15],
141:] as const)('E2B2_VIEW %s clear %s part %s yields %s identified %s arousal %i', (venue, clear, part, view, identified, arousal) => {
142:  const s = situation('encounter', venue);
143:  const trace = rolls({ view: [clear, part] }); scene(s, view, identified, arousal);
144:  expect(trace.filter(t => t.salt.startsWith('ntr-view:')).map(t => [t.position, t.value])).toStrictEqual([[1, clear], [2, part]]);
145:});
146:
147:it.each([[0, 0.149999, 1], [0, 0.15, 0], [3, 0, 3]] as const)(
148:  'E2B2_CAUGHT old %i draw %s becomes %i and does not change this events cover input', (old, draw, want) => {
149:    const s = situation(); npc(s).ntr.caught = old;
150:    const trace = rolls({ cover: [0.999999], caught: [draw] }); const r = step(s), n = npc(r.next);
151:    expect({ caught: n.ntr.caught, view: n.ntr.lastView }).toStrictEqual({ caught: want, view: 'both' });
152:    expect(r.lines.filter(row => row.line === 'caught')).toStrictEqual(draw < 0.15
153:      ? [line(npc(s), 'caught', npc(s).character.name + ' saw you watching.')] : []);
154:    expect(trace.filter(t => t.salt.startsWith('ntr-caught:'))).toStrictEqual([
155:      { salt: 'ntr-caught:' + s.city.world.week + ':' + n.character.id, position: 1, value: draw }]);
156:  });
157:
158:it('E2B2_PUBLIC forces a clear Peek, keeps its draw-2 position, shows off and clamps Player arousal', () => {
159:  const s = situation(), n = npc(s); n.life.mind = 100; n.character.emotions.joy = 95; n.life.stress = 3; s.player.needs.arousal = 95;
160:  const trace = rolls({ cover: [0], caught: [0], view: [0.999999, 1 / 3] }); const r = scene(s, 'him', true, 100);
161:  expect([npc(r.next).character.emotions.joy, npc(r.next).life.stress, npc(r.next).ntr.caught]).toStrictEqual([100, 0, 0]);
162:  expect(trace.filter(t => /ntr-(cover|caught):/.test(t.salt))).toStrictEqual([]);
163:  expect(trace.filter(t => t.salt.startsWith('ntr-view:')).map(t => [t.position, t.value])).toStrictEqual([[1, 0.999999], [2, 1 / 3]]);
164:});
165:
166:it.each([0, 1, 2] as const)('E2B2_HIDDEN Leave uses excuse %i with no view, identity or card', pick => {
167:  const s = situation(); npc(s).ntr.choice = null; rolls({ excuse: [(pick + 0.5) / 3] });
168:  const r = step(s), n = npc(s), copy = npc(r.next);
169:  expect(r.lines).toStrictEqual([line(n, 'excuse', [
170:    n.character.name + ' said she was helping at the Slum late.',
171:    n.character.name + ' said she lost track of time.', n.character.name + ' said a friend needed her.',
172:  ][pick])]);
173:  expect([copy.ntr.lastView, copy.ntr.discovered, copy.ntr.confrontations]).toStrictEqual([null, [], []]);
174:});
175:
176:it.each(['leave', 'peek'] as const)('E2B2_APPROVED %s is open and never caught or confronted', choice => {
177:  const s = situation(), n = npc(s); n.ntr.choice = choice === 'peek' ? 'peek' : null;
178:  n.ntr.boundaries.strangers = { harassment: true, encounter: true };
179:  const trace = rolls({ cover: [0], caught: [0] }); const r = step(s), after = npc(r.next);
180:  expect(r.lines.filter(row => row.line === 'event')).toStrictEqual([line(n, 'event', choice === 'peek'
181:    ? 'You saw ' + n.character.name + ' and a stranger clearly.' : n.character.name + ' spent the night with a stranger at the Slum.')]);
182:  expect([after.ntr.lanes, after.ntr.sharing, after.ntr.confrontations, after.ntr.caught]).toStrictEqual([
183:    [{ id: 'strangers', live: 25, core: 25 }], { live: 6, core: 1 }, [], 0]);
184:  expect(trace.filter(t => /ntr-(cover|caught|gossip):/.test(t.salt))).toStrictEqual([]);
185:  expect(after.body.mouth).toStrictEqual({ acts: { oral: { strangers: 1 } }, how: { together: 0, cheating: 0, shared: 1 } });
186:});
187:
188:it('E2B2_LET_GO is open, keeps lane growth instead of Sharing, and has no relationship loss or card', () => {
189:  const s = situation(), n = npc(s); level(n, 75, 'corrupted'); n.ntr.letGo = true; n.ntr.choice = null;
190:  n.ntr.boundaries.strangers = { harassment: true, encounter: true }; rolls(); const r = step(s), after = npc(r.next);
191:  expect(r.lines).toStrictEqual([line(n, 'event', n.character.name + ' spent the night with a stranger at the Slum.')]);
192:  expect({ lane: after.ntr.lanes, sharing: after.ntr.sharing, cards: after.ntr.confrontations,
193:    relationship: [after.character.relationshipToPlayer.affection, after.character.relationshipToPlayer.respect] }).toStrictEqual({
194:    lane: [{ id: 'strangers', live: 81, core: 76 }], sharing: { live: 0, core: 0 }, cards: [], relationship: [80, 60] });
195:  expect(after.body.mouth).toStrictEqual({ acts: { oral: { strangers: 1 } }, how: { together: 0, cheating: 1, shared: 0 } });
196:});
197:
198:it.each([[59, 0, false], [60, 0.249999, true], [60, 0.25, false]] as const)(
199:  'E2B2_GOSSIP closeness %i draw %s discovers %s once per event', (closeness, draw, found) => {
200:    const s = fixture(2), [a, b] = s.npcs; level(a, 25, 'curious'); due(s); a.ntr.choice = null;
201:    s.bonds = [{ a: a.character.id, b: b.character.id, closeness, rivalry: 0, lovers: false, since: 1 }];
202:    const trace = rolls({ gossip: [draw] }), r = step(s), n = npc(r.next);
203:    expect(r.lines.filter(row => row.npcId === a.character.id)).toStrictEqual(found
204:      ? [line(a, 'event', a.character.name + ' spent the night with a stranger at the Slum.'),
205:        line(a, 'confrontation', a.character.name + ' has an unanswered confrontation.')]
206:      : [line(a, 'excuse', a.character.name + ' said she was helping at the Slum late.')]);
207:    expect([n.ntr.discovered, n.ntr.confrontations]).toStrictEqual(found ? [['strangers'], [card(s)]] : [[], []]);
208:    expect(trace.filter(t => t.salt.startsWith('ntr-gossip:'))).toStrictEqual(closeness < 60 ? [] : [
209:      { salt: 'ntr-gossip:' + s.city.world.week + ':' + a.character.id, position: 1, value: draw }]);
210:  });
211:
212:it('E2B2_GOSSIP reads the closing bond threshold after drift, with legacy rivalry and Mind pulls retained', () => {
213:  const s = fixture(2), [a, b] = s.npcs; level(a, 25, 'curious'); due(s); a.ntr.choice = null;
214:  s.bonds = [{ a: a.character.id, b: b.character.id, closeness: 59, rivalry: 0, lovers: false, since: 1 }];
215:  rolls({ gossip: [0] }); const next = closing(s), r = runInteractionWeek(next, { week: next.city.world.week, seed: 42 });
216:  expect({ cards: npc(next).ntr.confrontations, discovered: npc(next).ntr.discovered, bonds: next.bonds }).toStrictEqual({
217:    cards: [card(s)], discovered: ['strangers'], bonds: [{ ...s.bonds[0], closeness: 62 }],
218:  });
219:  expect(r.report!.ntr!.filter(row => row.npcId === a.character.id)).toStrictEqual([
220:    line(a, 'event', a.character.name + ' spent the night with a stranger at the Slum.'),
221:    line(a, 'confrontation', a.character.name + ' has an unanswered confrontation.')]);
222:});
223:
224:it('E2B2_CARDS caps at five, drops the oldest and deduplicates Peek plus gossip', () => {
225:  const s = fixture(3), n = npc(s); level(n, 25, 'curious'); due(s); n.ntr.choice = 'peek';
226:  n.ntr.confrontations = Array.from({ length: 5 }, (_, i) => ({ id: 'old-' + i, laneId: 'strangers', kind: 'encounter', week: 1 }));
227:  s.bonds = [{ a: n.character.id, b: npc(s, 1).character.id, closeness: 60, rivalry: 0, lovers: false, since: 1 },
228:    { a: n.character.id, b: npc(s, 2).character.id, closeness: 80, rivalry: 0, lovers: false, since: 1 }];
229:  const trace = rolls({ gossip: [0] }); const r = step(s);
230:  expect(npc(r.next).ntr.confrontations).toStrictEqual([...n.ntr.confrontations.slice(1), card(s)]);
231:  expect(r.lines.filter(row => row.line === 'confrontation')).toStrictEqual([
232:    line(n, 'confrontation', n.character.name + ' has an unanswered confrontation.')]);
233:  expect(trace.filter(t => t.salt.startsWith('ntr-gossip:')).map(t => t.position)).toStrictEqual([]);
234:});
235:
236:it('E2B2_REGULAR discovery uses the new effective lane while retaining face/class/name draw positions', () => {
237:  const s = situation('harassment', 'post'), n = npc(s); n.life.mind = 100;
238:  s.city.society!.classes = { free: 0, makers: { common: 100, elite: 0 }, luminaries: { common: 0, elite: 0 },
239:    merchants: { common: 0, elite: 0 }, bound: { free: 0, makers: 0, luminaries: 0, merchants: 0 } };
240:  const cohorts = s.city.world.settlements[s.city.world.activeSettlementId!].cohorts;
241:  for (const c of cohorts) c.count = 0; cohorts[0].count = 100;
242:  s.city.tiles.find(t => t.id === 'field-1')!.building!.workers = 0;
243:  const trace = rolls({ regular: [0, 0, 0] }); const r = step(s);
244:  expect([npc(r.next).ntr.regulars, npc(r.next).ntr.discovered, npc(r.next).ntr.confrontations]).toStrictEqual([
245:    [{ id: 'r1', name: 'Aldric', socialClass: 'makers' }], ['r1'], [card(s, 'r1', 'harassment')]]);
246:  expect(trace.filter(t => t.salt.startsWith('ntr-regular:')).map(t => [t.position, t.value])).toStrictEqual([[1, 0], [2, 0], [3, 0]]);
247:});
248:
249:it('E2B2_INTERVENE success suppresses visibility while failure still resolves an unseen event', () => {
250:  const results = [0, 0.999999].map(draw => {
251:    const s = situation(); npc(s).ntr.choice = 'intervene'; const trace = rolls({ intervene: [draw] }); const r = step(s);
252:    return { lines: r.lines, lane: npc(r.next).ntr.lanes[0], visibility: trace.filter(t => /ntr-(cover|caught|view|gossip):/.test(t.salt)) };
253:  });
254:  const n = npc(situation());
255:  expect(results).toStrictEqual([
256:    { lines: [], lane: { id: 'strangers', live: 25, core: 25 }, visibility: [] },
257:    { lines: [line(n, 'excuse', n.character.name + ' said she was helping at the Slum late.')],
258:      lane: { id: 'strangers', live: 31, core: 26 }, visibility: [] },
259:  ]);
260:});
261:
262:it('E2B2_TIER_UP reports only increases, persists the observed tier and preserves closed historical lastTier', () => {
263:  const s = fixture(3); for (const n of s.npcs) level(n, 50, 'pure');
264:  Object.assign(npc(s, 2).character.relationshipToPlayer, { affection: 39, attraction: 39 });
265:  rolls(); const first = step(s);
266:  expect(first.lines).toStrictEqual(s.npcs.slice(0, 2).map(n => line(n, 'tierUp', n.character.name + ': "I don\'t need you to wait up for me."')));
267:  expect(first.next.npcs.map(n => n.ntr.lastTier)).toStrictEqual(['willing', 'willing', 'pure']);
268:  const next = structuredClone(first.next); next.city.phase = 'planning'; next.player.actions = core.createPlayerActionLog(next.city.world.week, false);
269:  expect(step(next).lines).toStrictEqual([]);
270:});
271:
272:it('E2B2_JEALOUSY halves final Willing gains and leaves ordinary decay and bond drift unchanged', () => {
273:  const actual = [[60, 1, false, 0], [59, 1, false, 0], [60, 1, true, 0], [60, 1, false, 100], [60, 5, false, 0], [60, 0, false, 0]].map(([rivalry, count, self, strength]) => {
274:    const s = fixture(2), [a, b] = s.npcs; level(a, 50, 'willing'); a.character.emotions.jealousy = 20;
275:    a.household.will.flaw = { id: 'jealous', strength: strength as number };
276:    s.bonds = [{ a: a.character.id, b: b.character.id, closeness: 10, rivalry: rivalry as number, lovers: false, since: 1 }];
277:    for (let i = 0; i < (count as number); i++) s.player.actions.entries.push({ seq: i, action: 'talk', npcId: b.character.id, outcome: 'done' });
278:    if (self) s.player.actions.entries.push({ seq: s.player.actions.entries.length, action: 'talk', npcId: a.character.id, outcome: 'done' });
279:    rolls(); const next = closing(s); runInteractionWeek(next, { week: next.city.world.week, seed: 42 });
280:    return [npc(next).character.emotions.jealousy, next.bonds[0].rivalry];
281:  });
282:  expect(actual).toStrictEqual([[22, 59], [21, 58], [21, 59], [24, 59], [25, 59], [15, 59]]);
283:});
284:
285:it('E2B2_POST excludes due/event-free absence and floors equipped skills once, retaining working traits', () => {
286:  const actual = ['encounter', 'corrupted-skip', 'corrupted-work', 'letgo-skip', 'letgo-work', 'future', 'rest', 'training', 'closed'].map(mode => {
287:    const s = fixture(), n = npc(s); n.postTileId = 'field-1';
288:    Object.assign(n.character.skills, { management: 81, technical: 79, medical: 61, combat: 41, negotiation: 21 });
289:    s.city.society!.items.equipped[n.character.id] = { necklace: { id: 1, defId: 'ledger-of-plenty' } };
290:    s.city.society!.items.nextItemId = 2;
291:    if (mode.startsWith('corrupted')) level(n, 75, 'corrupted');
292:    if (mode.startsWith('letgo')) { level(n, 75, 'corrupted'); n.ntr.letGo = true; }
293:    if (mode === 'encounter' || mode === 'future') { due(s); if (mode === 'future') n.ntr.planned!.week++; }
294:    if (mode === 'rest') n.life.working = false;
295:    if (mode === 'training') {
296:      s.city.society!.mansion.rooms.push({ id: 'room-4', typeId: 'training-yard', level: 1, furniture: [] });
297:      s.city.society!.mansion.nextRoomSeq = 5; n.household.training = 'technical';
298:    }
299:    if (mode === 'closed') { level(n, 75, 'corrupted'); Object.assign(n.character.relationshipToPlayer, { affection: 39, attraction: 39 }); }
300:    rolls({ skip: [mode.endsWith('skip') ? 0 : 0.999999] });
301:    const before = JSON.stringify(s), ctx = core.buildItemWeekContext(s);
302:    const again = core.buildItemWeekContext(s);
303:    expect(JSON.stringify(s)).toBe(before); expect(again).toStrictEqual(ctx);
304:    return { skills: ctx.postSkills, traits: ctx.postTraits };
305:  });
306:  const full = { 'field-1': { management: 85, technical: 91, medical: 61, combat: 41, negotiation: 21 } };
307:  expect(actual).toStrictEqual([
308:    { skills: {}, traits: {} }, { skills: {}, traits: {} }, { skills: full, traits: { 'field-1': ['ledger'] } },
309:    { skills: {}, traits: {} }, { skills: { 'field-1': { management: 59, technical: 63, medical: 42, combat: 28, negotiation: 14 } }, traits: { 'field-1': ['ledger'] } },
310:    { skills: full, traits: { 'field-1': ['ledger'] } }, { skills: {}, traits: {} }, { skills: {}, traits: {} },
311:    { skills: full, traits: { 'field-1': ['ledger'] } },
312:  ]);
313:});
314:
315:it('E2B2_WORKSHOP raw and prepared contexts match the hand-authored absent/distracted outputs without double scaling', () => {
316:  const actual = ['absent', 'distracted'].map(mode => {
317:    const s = fixture(), n = npc(s); n.postTileId = 'field-1';
318:    Object.assign(n.character.skills, { management: 81, technical: 79, medical: 61, combat: 41, negotiation: 21 });
319:    for (const tile of s.city.tiles) if (tile.building?.typeId === 'farm') tile.building.workers = tile.id === 'field-1' ? 1 : 0;
320:    level(n, 75, 'corrupted'); n.ntr.letGo = true; if (mode === 'absent') due(s);
321:    s.city.society!.items.equipped[n.character.id] = { necklace: { id: 1, defId: 'ledger-of-plenty' } }; s.city.society!.items.nextItemId = 2;
322:    rolls(); const before = JSON.stringify(s), ctx = core.buildItemWeekContext(s);
323:    const expectedContext: core.ItemWeekContext = { ...ctx, postSkills: mode === 'absent' ? {} : { 'field-1': { management: 59, technical: 63, medical: 42, combat: 28, negotiation: 14 } },
324:    postTraits: mode === 'absent' ? {} : { 'field-1': ['ledger'] } };
325:    const raw = resolveWorkshopOperation(s.city, s.npcs), prepared = resolveWorkshopOperation(s.city, expectedContext);
326:    expect(raw).toStrictEqual(prepared); expect(resolveWorkshopOperation(s.city, ctx)).toStrictEqual(prepared);
327:    expect(JSON.stringify(s)).toBe(before); return raw.stocks.wheat - raw.before.wheat;
328:  });
329:  expect(actual).toStrictEqual([2000, 2120]);
330:});
331:
332:it('E2B2_ROUTE Mansion moves suppress only the moved NPCs new report rows', () => {
333:  const s = fixture(2); for (const n of s.npcs) { level(n, 25, 'curious'); n.life.mind = 100; }
334:  due(s); due(s, 1); npc(s).ntr.choice = 'peek'; npc(s, 1).ntr.choice = 'peek';
335:  const before = JSON.stringify(s); rolls();
336:  const moved = executeCharacterLifeCommand(s, { type: 'MOVE_NPC_HOME', npcId: npc(s).character.id,
337:    homeTileId: 'estate-1', roomId: 'room-3', expectedRevision: s.city.revision });
338:  expect(moved.success, 'Existing Mansion command setup').toBe(true); if (!moved.success) throw Error(moved.error.message);
339:  const r = step(moved.next);
340:  expect(r.lines.filter(row => row.line === 'confrontation').map(row => row.npcId)).toStrictEqual([npc(s, 1).character.id]);
341:  expect([npc(r.next).ntr.planned, npc(r.next).ntr.choice, npc(r.next).ntr.discovered]).toStrictEqual([null, null, []]);
342:  expect(JSON.stringify(s)).toBe(before);
343:});
344:
345:it('E2B2_OWNERSHIP active discovery and body writes isolate aliased NPC records through the real dispatcher', () => {
346:  const s = fixture(2); level(npc(s), 25, 'curious'); due(s); npc(s).ntr.choice = 'peek';
347:  npc(s, 1).ntr = npc(s).ntr; npc(s, 1).body = npc(s).body;
348:  rolls(); const before = JSON.stringify(s), r = executeCharacterLifeCommand(s,
349:    { type: 'END_WEEK', expectedRevision: s.city.revision, expectedWeek: s.city.world.week });
350:  expect(r.success, 'Existing valid aliased-state dispatch setup').toBe(true); if (!r.success) throw Error(r.error.message);
351:  expect(r.next.npcs.map(n => n.ntr.discovered)).toStrictEqual([['strangers'], ['strangers']]);
352:  expect([r.next.npcs[0].ntr === r.next.npcs[1].ntr, r.next.npcs[0].body === r.next.npcs[1].body]).toStrictEqual([false, false]);
353:  expect(JSON.stringify(s)).toBe(before);
354:});
355:
356:it('E2B2_RELOAD persists identified and unidentified cards through both v18 ingress paths and repeats complete results with reversed storage', () => {
357:  const s = fixture(2); for (const n of s.npcs) level(n, 25, 'curious'); due(s); due(s, 1);
358:  for (const n of s.npcs) n.ntr.choice = 'peek';
359:  rolls({}, [], (salt, key) => key === 'view' && salt.endsWith(npc(s, 1).character.id) ? [0, 2 / 3] : undefined);
360:  const r = step(s);
361:  expect(r.next.npcs.map(n => ({ view: n.ntr.lastView, discovered: n.ntr.discovered, cards: n.ntr.confrontations }))).toStrictEqual([
362:    { view: 'both', discovered: ['strangers'], cards: [card(s)] }, { view: 'her', discovered: [], cards: [card(s)] }]);
363:  const checkpoint = structuredClone(r.next);
364:  checkpoint.city.phase = 'planning'; checkpoint.player.actions = core.createPlayerActionLog(checkpoint.city.world.week, false);
365:  const encoded = serializeCharacterLifeSave(checkpoint); expect(encoded.success).toBe(true); if (!encoded.success) throw Error(encoded.error.message);
366:  const decoded = deserializeCharacterLifeSave(encoded.text); expect(decoded).toStrictEqual({ success: true, state: checkpoint });
367:  const stored = sessionToRecords('main', checkpoint); expect(recordsToSession(stored)).toStrictEqual(checkpoint);
368:  const reverse = structuredClone(s); reverse.npcs.reverse(); reverse.profiles.reverse(); reverse.bonds.reverse(); const again = step(reverse);
369:  again.next.npcs.reverse(); again.next.profiles.reverse(); again.next.bonds.reverse(); expect(again).toStrictEqual(r);
370:});
371:
372:it('E2B2_CHECKPOINT exercises 100 eligible NPCs with bounded cards/Peek/letGo and unique valid posts', () => {
373:  const s = behaviourCheckpoint(); rolls({ cover: [0.999999], view: [0, 0] }); const r = step(s);
374:  expect({ peeked: r.lines.filter(row => row.line === 'peeked').length,
375:    cards: r.lines.filter(row => row.line === 'confrontation').length,
376:    letGoOpen: r.lines.filter(row => row.line === 'event' && npc(s, s.npcs.findIndex(n => n.character.id === row.npcId)).ntr.letGo).length,
377:  }).toStrictEqual({ peeked: 80, cards: 80, letGoOpen: 20 });
378:});
379:it.each(['collide', 'other'] as const)('E2B2_CARD_ID an older card id (%s) never suppresses the new confrontation after save/reload', mode => {
380:  const s = situation(), week = s.city.world.week;
381:  const old = { id: mode === 'collide' ? 'ntr-' + week : 'old', laneId: 'strangers' as const, kind: 'harassment' as const, week: week - 1 };
382:  npc(s).ntr.confrontations = [old];
383:  const encoded = serializeCharacterLifeSave(s); expect(encoded.success).toBe(true); if (!encoded.success) throw Error(encoded.error.message);
384:  const decoded = deserializeCharacterLifeSave(encoded.text); expect(decoded).toStrictEqual({ success: true, state: s });
385:  if (!decoded.success) throw Error('E2B2_CARD_ID decode');
386:  rolls({ cover: [0.999999], view: [0, 0] });
387:  const { next, lines } = step(decoded.state), n = npc(next);
388:  expect(n.ntr.confrontations).toStrictEqual([old, { ...card(s), id: mode === 'collide' ? 'ntr-' + week + '-2' : 'ntr-' + week }]);
389:  expect(lines.filter(l => l.npcId === n.character.id && l.line === 'confrontation')).toHaveLength(1);
390:});
391:

## origin/main:packages/simulation/src/__tests__/npc-ntr-hooks.test.ts

Blob ee1e327d75a0184ef11216b6293b5c81276b8e3b; SHA256 f5f4ef6878e90fd06ead496c777a0d838b3833c8e40cc58c0c9d63a2078ad1e0

1:import { afterEach, beforeEach, expect, it, vi } from 'vitest';
2:import * as core from '@haven/core';
3:import { deserializeCharacterLifeSave, serializeCharacterLifeSave, recordsToSession, sessionToRecords } from '@haven/persistence';
4:import { executeCharacterLifeCommand } from '../character-life-command.js';
5:import { runInteractionWeek } from '../npc-interaction-week.js';
6:import { runArcStep } from '../npc-arcs-week.js';
7:import { runBondStep, runIntentStep } from '../npc-bonds-week.js';
8:import { checkNtrInvariants } from './guard-bot/properties.js';
9:import { mainFixture } from './fixtures/p7e-e2-path-diff.js';
10:
11:type S = core.CharacterLifeSessionState;
12:const npc = (s: S, index = 0) => s.npcs[index];
13:function fixture(count = 1): S {
14:  const s = mainFixture('hall-39', count);
15:  s.city.world.week = 30; s.player.actions = core.createPlayerActionLog(30); s.player.road = { light: 0, dark: 0, trait: null };
16:  for (const n of s.npcs) {
17:    Object.assign(n.character.relationshipToPlayer, { affection: 80, attraction: 80, familiarity: 100, trust: 100, fear: 0, resentment: 0 });
18:    Object.assign(n.character.needs, { intimacy: 100, recognition: 100 });
19:    Object.assign(n.character.emotions, { jealousy: 20, sadness: 0, joy: 0, shame: 0 });
20:    Object.assign(n.life, { mind: 0, stress: 0, arousal: 0, lust: 0, working: true, hobbies: ['reading', 'cooking'] });
21:    n.household.notice = null; n.household.obedience = 100;
22:    n.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
23:    n.interaction = core.createNpcInteraction(); n.arc = { stage: 0, stageWeek: 1, road: null }; n.secret = null;
24:    n.ntr = core.emptyNtr();
25:  }
26:  npc(s).ntr.lanes = [{ id: 'strangers', live: 75, core: 75 }];
27:  npc(s).ntr.lastTier = 'corrupted'; npc(s).ntr.letGo = true; return s;
28:}
29:function bytes(s: S): string {
30:  const r = serializeCharacterLifeSave(s); expect(r.success, 'E3A hooks valid Planning setup').toBe(true);
31:  if (!r.success) throw Error(r.error.message); return r.text;
32:}
33:function reload(s: S): S {
34:  const r = deserializeCharacterLifeSave(bytes(s)); expect(r).toStrictEqual({ success: true, state: s });
35:  if (!r.success) throw Error(r.error.message); return r.state;
36:}
37:function closing(s: S): S {
38:  const n = structuredClone(reload(s)); n.npcs = n.npcs.map(row => structuredClone(row)); n.city.world.week++; n.city.phase = 'report'; return n;
39:}
40:function week(s: S) {
41:  const before = bytes(s), n = closing(s), out = runInteractionWeek(n, { week: n.city.world.week, seed: n.city.world.worldMetadata.worldSeed });
42:  expect(bytes(s)).toBe(before); expect(checkNtrInvariants(n)).toBe(null); return out;
43:}
44:function entry(s: S, index: number) { s.player.actions.entries.push({ seq: s.player.actions.entries.length, action: 'talk', npcId: npc(s, index).character.id, outcome: 'done' }); }
45:const input = (s: S) => ({ week: s.city.world.week, seed: s.city.world.worldMetadata.worldSeed });
46:const LET_GO = { success: false, error: { code: 'LET_GO', message: 'She is no longer your partner.' } };
47:
48:it.each([false, true])('E3A_R07 freezes neglect whether attention=%s', attended => {
49:  const s = fixture(); npc(s).interaction.weeksNeglected = 7; if (attended) entry(s, 0);
50:  expect(npc(week(s).session).interaction.weeksNeglected).toBe(7);
51:});
52:it('E3A_R07 let-go attention does not make another NPC jealous', () => {
53:  const s = fixture(2); entry(s, 0);
54:  expect(week(s).session.npcs.map(n => n.character.emotions.jealousy)).toStrictEqual([20, 15]);
55:});
56:it('E3A_R07 let-go NPC neither receives jealousy nor its ordinary Player decay', () => {
57:  const s = fixture(2); entry(s, 1);
58:  expect(week(s).session.npcs.map(n => n.character.emotions.jealousy)).toStrictEqual([20, 15]);
59:});
60:it('E3A_R07 empty attention leaves let-go jealousy unchanged', () => {
61:  const s = fixture(); expect(npc(week(s).session).character.emotions.jealousy).toBe(20);
62:});
63:it('E3A_R07 Player jealousy cannot raise rivalry involving let-go', () => {
64:  const s = fixture(2); s.npcs.forEach(n => { n.character.emotions.jealousy = 100; });
65:  s.bonds = [{ a: npc(s).character.id, b: npc(s, 1).character.id, closeness: 20, rivalry: 10, lovers: false, since: 1 }];
66:  const before = bytes(s), n = structuredClone(s); runBondStep(n, input(n));
67:  expect(n.bonds[0].rivalry).toBe(9); expect(bytes(s)).toBe(before);
68:});
69:it('E3A_R07 public intent scores omit Seek Player for let-go', () => {
70:  const s = fixture(), n = npc(s); n.life.arousal = 100; n.character.needs.intimacy = 0;
71:  const before = bytes(s);
72:  expect(core.intentScores(s, n).filter(row => row.id === 'seekPlayer')).toStrictEqual([]); expect(bytes(s)).toBe(before);
73:});
74:it('E3A_R07 let-go cannot consume either request or unasked capacity', () => {
75:  const s = fixture(), n = npc(s); n.life.arousal = 100; n.character.needs.intimacy = 0;
76:  const before = bytes(s), next = structuredClone(s);
77:  expect(runIntentStep(next, input(next))).toStrictEqual({ requests: [], unasked: [] });
78:  expect(npc(next).household.notice).toBe(null); expect(bytes(s)).toBe(before);
79:});
80:it('E3A_R04 imported residual request clears with no expiry loss or report', () => {
81:  const s = fixture(); npc(s).household.notice = 'request'; npc(s).character.emotions.sadness = 50;
82:  const out = week(s), n = npc(out.session);
83:  expect([n.character.relationshipToPlayer.affection, n.character.emotions.sadness, n.household.notice, out.report?.expired ?? []])
84:    .toStrictEqual([80, 45, null, []]);
85:});
86:it.each([0, 4] as const)('E3A_ARC let-go stage%s and Player road reward remain frozen', stage => {
87:  const s = fixture(); npc(s).arc = { stage, stageWeek: 1, road: stage === 4 ? 'light' : null };
88:  const before = bytes(s), next = structuredClone(s), expectedArc = structuredClone(npc(s).arc);
89:  expect(runArcStep(next, input(next))).toStrictEqual({ arcs: [], trait: undefined });
90:  expect(npc(next).arc).toStrictEqual(expectedArc); expect(next.player.road).toStrictEqual({ light: 0, dark: 0, trait: null });
91:  expect(bytes(s)).toBe(before);
92:});
93:it('E3A_R02 imported paid refusal cannot Force a let-go NPC', () => {
94:  const s = fixture(), id = npc(s).character.id;
95:  s.player.actions.entries = [{ seq: 0, npcId: id, action: 'intimacy', outcome: 'refused' }];
96:  s.player.actions.pending = { seq: 0, npcId: id, action: 'intimacy', part: 'hand' };
97:  const loaded = reload(s), stored = sessionToRecords('letgo-refusal', loaded), storedBefore = JSON.stringify(stored);
98:  const next = recordsToSession(stored); expect(next).toStrictEqual(loaded); expect(JSON.stringify(stored)).toBe(storedBefore);
99:  const before = bytes(next);
100:  expect(executeCharacterLifeCommand(next, { type: 'ANSWER_REFUSAL', expectedRevision: next.city.revision, choice: 'force' })).toStrictEqual(LET_GO);
101:  expect(bytes(next)).toBe(before); expect(core.actionPointsLeft(next)).toBe(4);
102:});
103:it('E3A_R04 imported let-go request cannot accept intimacy', () => {
104:  const s = fixture(); npc(s).household.notice = 'request'; const loaded = reload(s), before = bytes(loaded);
105:  expect(executeCharacterLifeCommand(loaded, { type: 'ANSWER_NOTICE', expectedRevision: loaded.city.revision, npcId: npc(loaded).character.id, choice: 'accept', part: 'hand' }))
106:    .toStrictEqual(LET_GO); expect(bytes(loaded)).toBe(before);
107:});
108:it('E3A_R04 declining an imported residual let-go request only clears it', () => {
109:  const s = fixture(); npc(s).household.notice = 'request'; const expected = structuredClone(s);
110:  expected.city.revision++; npc(expected).household.notice = null;
111:  const out = executeCharacterLifeCommand(s, { type: 'ANSWER_NOTICE', expectedRevision: s.city.revision, npcId: npc(s).character.id, choice: 'decline' });
112:  expect(out).toStrictEqual({ success: true, next: expected }); expect(npc(s).household.notice).toBe('request');
113:});
114:it('E3A_ACTIONS LetGo closes romance while Talk Praise Discipline and Order rest still work', () => {
115:  let s = fixture(); npc(s).postTileId = 'field-1'; const before = bytes(s), id = npc(s).character.id;
116:  for (const action of ['date', 'intimacy'] as const) {
117:    expect(executeCharacterLifeCommand(s, { type: 'NPC_ACTION', expectedRevision: s.city.revision, npcId: id, action, ...(action === 'intimacy' ? { part: 'hand' } : {}) }))
118:      .toStrictEqual(LET_GO); expect(bytes(s)).toBe(before);
119:  }
120:  for (const action of ['talk', 'praise', 'discipline', 'orderRest']) {
121:    const out = executeCharacterLifeCommand(s, { type: 'NPC_ACTION', expectedRevision: s.city.revision, npcId: id, action });
122:    expect(out.success).toBe(true); if (!out.success) throw Error(out.error.message); s = out.next; expect(checkNtrInvariants(s)).toBe(null);
123:  }
124:  expect(s.player.actions.entries.map(row => row.action)).toStrictEqual(['talk', 'praise', 'discipline', 'orderRest']);
125:  expect(core.actionPointsLeft(s)).toBe(1); expect(npc(s).ntr.letGo).toBe(true);
126:});
127:it('E3A_INTEGRATED LetGo state survives real END_WEEK without neglect or arc advancement', () => {
128:  const s = fixture(); npc(s).interaction.weeksNeglected = 9; const before = bytes(s);
129:  const out = executeCharacterLifeCommand(reload(s), { type: 'END_WEEK', expectedRevision: s.city.revision, expectedWeek: s.city.world.week });
130:  expect(out.success).toBe(true); if (!out.success) throw Error(out.error.message);
131:  expect([npc(out.next).interaction.weeksNeglected, npc(out.next).arc, npc(out.next).ntr.letGo])
132:    .toStrictEqual([9, { stage: 0, stageWeek: 1, road: null }, true]);
133:  expect(out.report?.interactions?.requests ?? []).toStrictEqual([]); expect(out.report?.interactions?.arcs ?? []).toStrictEqual([]);
134:  expect(checkNtrInvariants(out.next)).toBe(null); expect(bytes(s)).toBe(before);
135:});
136:
137:// E3b feature targets and explicitly named unchanged-behavior controls.
138:const e3bOriginal = vi.hoisted(() => ({ random: undefined as undefined | typeof core.npcLifeRandom }));
139:vi.mock('../../../core/src/world/npc-life.js', async load => {
140:  const real = await load<typeof import('@haven/core')>(); e3bOriginal.random = real.npcLifeRandom;
141:  return { ...real, npcLifeRandom: vi.fn(real.npcLifeRandom) };
142:});
143:const e3bDraws: { salt: string; index: number; value: number }[] = [];
144:beforeEach(() => { e3bDraws.length = 0; vi.mocked(core.npcLifeRandom).mockReset(); vi.mocked(core.npcLifeRandom).mockImplementation(e3bOriginal.random!); });
145:afterEach(() => { vi.mocked(core.npcLifeRandom).mockImplementation(e3bOriginal.random!); });
146:const e3bParts = ['hand', 'mouth', 'breast', 'vagina', 'ass'] as const;
147:const e3bActs = { hand: 'handjob', mouth: 'oral', breast: 'breastPlay', vagina: 'sex', ass: 'anal' } as const;
148:function e3bState(count = 1): S {
149:  const s = fixture(count); s.player.needs.arousal = 70;
150:  for (const n of s.npcs) {
151:    n.ntr = core.emptyNtr();
152:    Object.assign(n.character.relationshipToPlayer, { affection: 40, attraction: 40, trust: 80, resentment: 0 });
153:    n.character.emotions.jealousy = 0; n.household.obedience = 0;
154:    Object.assign(n.life, { mind: 40, stress: 20, lust: 0, arousal: 20 });
155:    n.life.history = { counters: {}, recent: [] };
156:    for (const part of e3bParts) n.life.sexExp[part] = { level: 'novice', exp: 0 };
157:  }
158:  bytes(s); return s;
159:}
160:function e3bRoll(options: { refuse?: number; consent?: number; force?: number; extra?: [number, number] } = {}) {
161:  e3bDraws.length = 0;
162:  vi.mocked(core.npcLifeRandom).mockClear();
163:  vi.mocked(core.npcLifeRandom).mockImplementation((seed, salt) => {
164:    const values = salt.startsWith('ntr-refuse:') ? [options.refuse ?? 0.999999]
165:      : salt.startsWith('ntr-extra:') ? options.extra ?? [0.999999, 0.999999]
166:      : salt.endsWith(':consent') ? [options.consent ?? 0]
167:      : salt.endsWith(':force') ? [options.force ?? 0] : salt.endsWith(':sexExp') ? [0] : undefined;
168:    if (!values) return e3bOriginal.random!(seed, salt);
169:    let cursor = 0;
170:    return () => { const value = values[cursor++] ?? 0.999999; e3bDraws.push({ salt, index: cursor, value }); return value; };
171:  });
172:}
173:function e3bRun(s: S, type: string, fields: Record<string, unknown> = {}) {
174:  const before = bytes(s), raw = { type, expectedRevision: s.city.revision, ...fields }, rawBefore = JSON.stringify(raw);
175:  const out = executeCharacterLifeCommand(core.deepFreeze(s), raw);
176:  expect(bytes(s)).toBe(before); expect(JSON.stringify(raw)).toBe(rawBefore); return out;
177:}
178:function e3bOk(s: S, type: string, fields: Record<string, unknown> = {}, label = 'E3B setup command') {
179:  const out = e3bRun(s, type, fields); expect(out.success, label + ': ' + type).toBe(true);
180:  if (!out.success) throw Error(out.error.code + ': ' + out.error.message);
181:  expect(core.isLiveCharacterLifeSessionState(out.next)).toBe(true); return out.next;
182:}
183:function e3bBuild(s: S, venue: 'tavern' | 'brothel') {
184:  let next = e3bOk(s, 'BUILD', { tileId: venue === 'tavern' ? 'service-1' : 'slum-1', typeId: venue });
185:  if (venue === 'tavern') next = e3bOk(next, 'SET_WORKERS', { tileId: 'service-1', workers: core.buildingWorkerCap('tavern', 1) });
186:  return next;
187:}
188:function e3bBody(body: core.NpcBody, part: core.SexPart, extra = false): core.NpcBody {
189:  const expected = structuredClone(body), row = expected[part] ?? { acts: {}, how: { together: 0, cheating: 0, shared: 0 } };
190:  for (const act of [e3bActs[part], ...(extra ? [part === 'mouth' ? 'swallow' : 'creampie'] : [])]) {
191:    row.acts[act] = { ...row.acts[act], player: (row.acts[act]?.player ?? 0) + 1 }; row.how.together++;
192:  }
193:  expected[part] = row; return expected;
194:}
195:function e3bPending(s: S, part: core.SexPart | null = 'hand'): S {
196:  const next = structuredClone(s), id = npc(next).character.id, action = part === null ? 'date' : 'intimacy';
197:  next.player.actions.entries = [{ seq: 0, npcId: id, action, outcome: 'refused' }];
198:  next.player.actions.pending = { seq: 0, npcId: id, action, part }; return reload(next);
199:}
200:function e3bComplete(s: S, route: 'voluntary' | 'force' | 'request', part: core.SexPart) {
201:  let opening = s;
202:  if (route === 'force') opening = e3bPending(s, part);
203:  if (route === 'request') { opening = structuredClone(s); npc(opening).household.notice = 'request'; }
204:  const type = route === 'voluntary' ? 'NPC_ACTION' : route === 'force' ? 'ANSWER_REFUSAL' : 'ANSWER_NOTICE';
205:  const fields = route === 'voluntary' ? { npcId: npc(opening).character.id, action: 'intimacy', part }
206:    : route === 'force' ? { choice: 'force' } : { npcId: npc(opening).character.id, choice: 'accept', part };
207:  e3bRoll(); return { opening, next: e3bOk(opening, type, fields) };
208:}
209:
210:it.each([25, 49, 50, 74, 75, 100])('E3B_TIER exact terms at Live%s on both actions', live => {
211:  const s = e3bState(); npc(s).life.stress = 0; npc(s).ntr.lanes[0] = { id: 'strangers', live, core: 0 };
212:  const penalty = live < 50 ? 5 : live < 75 ? 10 : 20;
213:  expect([core.consentChance(s, npc(s), 'date').percent, core.consentChance(s, npc(s), 'intimacy').percent])
214:    .toStrictEqual([65 - penalty, 50 - penalty]);
215:});
216:it('E3B_TIER highest regular controls the tier and factor order', () => {
217:  const s = e3bState(); npc(s).life.stress = 0;
218:  npc(s).ntr.regulars = [{ id: 'r1', name: 'Aldric', socialClass: 'free' }];
219:  npc(s).ntr.lanes.push({ id: 'r1', live: 75, core: 0 });
220:  expect(core.consentChance(s, npc(s), 'intimacy')).toStrictEqual({ percent: 30, band: 'Unlikely', factors: ['affection', 'attraction', 'outside ties'] });
221:});
222:it('E3B_TIER fractional terms retain final-only truncation', () => {
223:  const s = e3bState(); npc(s).life.stress = 0;
224:  Object.assign(npc(s).character.relationshipToPlayer, { affection: 40.5, attraction: 39.5 });
225:  npc(s).ntr.lanes[0] = { id: 'strangers', live: 25, core: 0 };
226:  expect([core.consentChance(s, npc(s), 'date').percent, core.consentChance(s, npc(s), 'intimacy').percent]).toStrictEqual([60, 45]);
227:});
228:it('E3B_CONTROL tier applies before the existing upper clamp', () => {
229:  const s = e3bState(); npc(s).life.stress = 0; npc(s).household.obedience = 100;
230:  Object.assign(npc(s).character.relationshipToPlayer, { affection: 100, attraction: 100 });
231:  npc(s).ntr.lanes[0] = { id: 'strangers', live: 75, core: 0 };
232:  expect([core.consentChance(s, npc(s), 'date').percent, core.consentChance(s, npc(s), 'intimacy').percent]).toStrictEqual([95, 95]);
233:});
234:it.each(['pure', 'closed', 'letGo'] as const)('E3B_CONTROL tier exclusion %s preserves old chance and force', kind => {
235:  const s = e3bState(); npc(s).life.stress = 0; const oldForce = core.forceChance(npc(s));
236:  npc(s).ntr.lanes[0] = { id: 'strangers', live: kind === 'pure' ? 24 : 75, core: 0 };
237:  if (kind === 'closed') Object.assign(npc(s).character.relationshipToPlayer, { affection: 39, attraction: 39 });
238:  if (kind === 'letGo') npc(s).ntr.letGo = true;
239:  expect([core.consentChance(s, npc(s), 'date').percent, core.consentChance(s, npc(s), 'intimacy').percent])
240:    .toStrictEqual(kind === 'closed' ? [63, 48] : [65, 50]);
241:  if (kind !== 'closed') expect(core.forceChance(npc(s))).toStrictEqual(oldForce);
242:});
243:it.each([0.249999, 0.25])('E3B_REFUSAL strict 25 percent boundary at %s', draw => {
244:  const s = e3bState(); npc(s).ntr.lanes[0] = { id: 'strangers', live: 75, core: 0 };
245:  e3bRoll({ refuse: draw }); const n = e3bOk(s, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'intimacy', part: 'hand' });
246:  expect(n.player.actions.entries[0].outcome, 'E3B target: outright refusal uses paid P7-C outcome').toBe(draw < 0.25 ? 'refused' : 'done');
247:  expect(vi.mocked(core.npcLifeRandom).mock.calls.filter(([, salt]) => salt.startsWith('ntr-refuse:')))
248:    .toStrictEqual([[s.city.world.worldMetadata.worldSeed, `ntr-refuse:${s.player.actions.week}:${npc(s).character.id}:0`]]);
249:  if (draw < 0.25) {
250:    const expected = structuredClone(s); expected.city.revision++;
251:    expected.player.actions.entries = [{ seq: 0, action: 'intimacy', npcId: npc(s).character.id, outcome: 'refused' }];
252:    expected.player.actions.pending = { seq: 0, action: 'intimacy', npcId: npc(s).character.id, part: 'hand' };
253:    expect(n).toStrictEqual(expected); expect(e3bDraws.map(row => row.salt)).toStrictEqual([`ntr-refuse:${s.player.actions.week}:${npc(s).character.id}:0`]);
254:  }
255:});
256:it('E3B_REFUSAL seq follows paid log and replays across JSON and store', () => {
257:  let s = e3bState(); npc(s).ntr.lanes[0] = { id: 'strangers', live: 75, core: 0 };
258:  s = e3bOk(s, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'talk' });
259:  const records = sessionToRecords('e3b-refusal', s), recordsBefore = JSON.stringify(records);
260:  const copies = [s, reload(s), recordsToSession(records)]; const results: S[] = [];
261:  for (const copy of copies) { e3bRoll({ refuse: 0.1 }); results.push(e3bOk(copy, 'NPC_ACTION', { npcId: npc(copy).character.id, action: 'intimacy', part: 'hand' })); }
262:  expect(results[0].player.actions.pending, 'E3B target: saved seq is reused').toStrictEqual({ seq: 1, npcId: npc(s).character.id, action: 'intimacy', part: 'hand' });
263:  expect(results[1]).toStrictEqual(results[0]); expect(results[2]).toStrictEqual(results[0]); expect(JSON.stringify(records)).toBe(recordsBefore);
264:  expect(e3bDraws[0].salt).toBe(`ntr-refuse:${s.player.actions.week}:${npc(s).character.id}:1`);
265:});
266:it.each(['lower', 'closed', 'letGo', 'stale', 'full', 'pending', 'shape'] as const)('E3B_CONTROL refusal stream absent for %s', kind => {
267:  let s = e3bState(); npc(s).ntr.lanes[0] = { id: 'strangers', live: kind === 'lower' ? 50 : 75, core: 0 };
268:  if (kind === 'closed') Object.assign(npc(s).character.relationshipToPlayer, { affection: 39, attraction: 39 });
269:  if (kind === 'letGo') npc(s).ntr.letGo = true;
270:  if (kind === 'full') s.player.actions.entries = Array.from({ length: 5 }, (_, seq) => ({ seq, action: 'talk', npcId: npc(s).character.id, outcome: 'done' }));
271:  if (kind === 'pending') s = e3bPending(s);
272:  e3bRoll({ refuse: 0 }); const out = e3bRun(s, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'intimacy', part: 'hand',
273:    ...(kind === 'stale' ? { expectedRevision: -1 } : {}), ...(kind === 'shape' ? { extra: true } : {}) });
274:  expect(out.success).toBe(kind === 'lower' || kind === 'closed');
275:  expect(vi.mocked(core.npcLifeRandom).mock.calls.filter(([, salt]) => salt.startsWith('ntr-refuse:'))).toStrictEqual([]);
276:});
277:for (const route of ['voluntary', 'force', 'request'] as const) it.each(e3bParts)(`E3B_BODY ${route} appends exactly one %s record`, part => {
278:  const s = e3bState(), before = bytes(s), { opening, next } = e3bComplete(s, route, part);
279:  expect(npc(next).body, 'E3B target: common completion body append').toStrictEqual(e3bBody(npc(opening).body, part));
280:  expect(npc(next).life.sexExp[part]).toStrictEqual({ level: 'novice', exp: 5 });
281:  expect(npc(next).life.history.counters['withPlayer.' + part]).toBe(1);
282:  expect(next.player.actions.entries).toHaveLength(1); expect(bytes(s)).toBe(before);
283:  expect(vi.mocked(core.npcLifeRandom).mock.calls.filter(([, salt]) => salt.startsWith('ntr-refuse:'))).toStrictEqual([]);
284:  expect(e3bDraws.filter(row => row.salt.startsWith('ntr-extra:')).map(row => row.index)).toStrictEqual(part === 'mouth' || part === 'vagina' ? [1, 2] : []);
285:});
286:for (const part of ['mouth', 'vagina'] as const) it.each([[0.999999, 0.299999, true], [0, 0.3, false]] as const)(`E3B_EXTRA ${part} reserves first %s and uses second %s`, (first, second, extra) => {
287:  const s = e3bState(); e3bRoll({ extra: [first, second] });
288:  const n = e3bOk(s, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'intimacy', part });
289:  expect(npc(n).body, 'E3B target: extra uses strict draw2').toStrictEqual(e3bBody(npc(s).body, part, extra));
290:  expect(npc(n).life.sexExp[part]).toStrictEqual({ level: 'novice', exp: 5 });
291:  expect(e3bDraws.filter(row => row.salt.startsWith('ntr-extra:')).map(row => [row.index, row.value])).toStrictEqual([[1, first], [2, second]]);
292:});
293:it('E3B_EXTRA repeated same-week completions reuse the unsuffixed draw2', () => {
294:  const s = e3bState(); e3bRoll({ extra: [0.999999, 0] });
295:  const first = e3bOk(s, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'intimacy', part: 'mouth' });
296:  const second = e3bOk(first, 'NPC_ACTION', { npcId: npc(first).character.id, action: 'intimacy', part: 'mouth' });
297:  expect(npc(second).body).toStrictEqual(e3bBody(e3bBody(npc(s).body, 'mouth', true), 'mouth', true));
298:  expect(e3bDraws.filter(row => row.salt.startsWith('ntr-extra:')).map(row => row.salt))
299:    .toStrictEqual(Array(4).fill(`ntr-extra:${s.player.actions.week}:${npc(s).character.id}`));
300:});
301:it.each(['base', 'extra'] as const)('E3B_BODY overflow in %s rolls back all effects', kind => {
302:  const s = e3bState(), part = kind === 'base' ? 'hand' : 'mouth';
303:  const count = Number.MAX_SAFE_INTEGER - (kind === 'extra' ? 1 : 0);
304:  npc(s).body[part] = { acts: { earlier: { player: count } }, how: { together: count, cheating: 0, shared: 0 } };
305:  e3bRoll({ extra: [0.999999, 0] });
306:  expect(e3bRun(s, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'intimacy', part }))
307:    .toStrictEqual({ success: false, error: { code: 'EXECUTION_ERROR', message: 'The action failed validation; the original session was preserved.' } });
308:});
309:it.each(['voluntary', 'force', 'request'] as const)('E3B_R038 %s detaches every aliased NPC body', route => {
310:  const s = e3bState(2); npc(s, 1).body = npc(s).body; const originalBody = structuredClone(npc(s).body);
311:  const { next } = e3bComplete(s, route, 'hand');
312:  expect(npc(next).body).toStrictEqual(e3bBody(originalBody, 'hand')); expect(npc(next, 1).body).toStrictEqual(originalBody);
313:  expect(npc(next).body === npc(next, 1).body).toBe(false);
314:});
315:it('E3B_CONTROL refused accepted and failed-force paths never append body', () => {
316:  const s = e3bState(); e3bRoll({ consent: 0.999999 });
317:  const refused = e3bOk(s, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'intimacy', part: 'hand' });
318:  expect(refused.player.actions.entries[0].outcome).toBe('refused'); expect(npc(refused).body).toStrictEqual(npc(s).body);
319:  const accepted = e3bOk(refused, 'ANSWER_REFUSAL', { choice: 'accept' }); expect(npc(accepted).body).toStrictEqual(npc(s).body);
320:  e3bRoll({ force: 0.999999 }); const failed = e3bOk(refused, 'ANSWER_REFUSAL', { choice: 'force' });
321:  expect(failed.player.actions.entries[0].outcome).toBe('forceFailed'); expect(npc(failed).body).toStrictEqual(npc(s).body);
322:  expect(e3bDraws.filter(row => row.salt.startsWith('ntr-extra:') || row.salt.startsWith('ntr-refuse:'))).toStrictEqual([]);
323:});
324:it('E3B_VENUE missing built Brothel returns NO_VENUE atomically', () => {
325:  const s = e3bState(), out = e3bRun(s, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'date', venue: 'brothel' });
326:  expect(out.success).toBe(false); if (out.success) throw Error('Expected NO_VENUE'); expect(out.error.code).toBe('NO_VENUE');
327:});
328:it.each([[true, 0], [false, 0]] as const)('E3B_VENUE built Brothel enabled=%s workers=%s needs no Tavern', (enabled, workers) => {
329:  const s = e3bBuild(e3bState(), 'brothel'); Object.assign(s.city.tiles.find(tile => tile.id === 'slum-1')!.building!, { enabled, workers });
330:  e3bRoll(); const n = e3bOk(s, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'date', venue: 'brothel' }, 'E3B target: built Brothel date');
331:  expect(npc(n).life.history.recent.at(-1)?.kind).toBe('You spent time together at the Brothel.'); expect(npc(n).body).toStrictEqual(npc(s).body);
332:});
333:it.each([[0, false, 45], [0, true, 45], [100, false, 47], [100, true, 47]] as const)('E3B_VENUE roleplay%s music%s keeps Brothel affection%s', (strength, music, affection) => {
334:  const s = e3bBuild(e3bState(), 'brothel'); npc(s).household.will.preference = { id: 'roleplay', strength };
335:  npc(s).life.hobbies = music ? ['music', 'reading'] : ['reading', 'cooking']; e3bRoll();
336:  const n = e3bOk(s, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'date', venue: 'brothel' }, 'E3B target: Brothel no hobby bonus');
337:  expect([npc(n).character.relationshipToPlayer.affection, npc(n).life.stress, npc(n).life.mind, npc(n).character.needs.intimacy])
338:    .toStrictEqual([affection, 10, 39, 100]);
339:});
340:it.each(['tavern', 'brothel'] as const)('E3B_VENUE explicit %s selection is supported', venue => {
341:  const s = e3bBuild(e3bState(), venue); e3bRoll();
342:  const n = e3bOk(s, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'date', venue }, 'E3B target: date venue field');
343:  expect(npc(n).life.history.recent.at(-1)?.kind).toBe(`You spent time together at the ${venue === 'tavern' ? 'Tavern' : 'Brothel'}.`);
344:});
345:it.each(['portable', 'store'] as const)('E3B_R05 Brothel pending %s reload and Force keep venue after building replacement', transport => {
346:  const s = e3bBuild(e3bState(), 'brothel'); npc(s).life.hobbies = ['music', 'reading']; e3bRoll({ consent: 0.999999 });
347:  const pending = e3bOk(s, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'date', venue: 'brothel' }, 'E3B target: Brothel paid refusal');
348:  expect(pending.player.actions.pending).toStrictEqual({ seq: 0, npcId: npc(s).character.id, action: 'date', part: null, venue: 'brothel' });
349:  const records = sessionToRecords('e3b-date', pending), before = JSON.stringify(records);
350:  const loaded = transport === 'portable' ? reload(pending) : recordsToSession(records);
351:  expect(loaded).toStrictEqual(pending); expect(JSON.stringify(records)).toBe(before);
352:  const replaced = e3bOk(loaded, 'REPLACE', { tileId: 'slum-1', typeId: 'slave-market' });
353:  e3bRoll(); const next = e3bOk(replaced, 'ANSWER_REFUSAL', { choice: 'force' });
354:  expect(npc(next).life.history.recent.at(-1)?.kind).toBe('You spent time together at the Brothel.');
355:  expect(npc(next).character.relationshipToPlayer.affection).toBe(40);
356:  const uninterrupted = e3bOk(pending, 'REPLACE', { tileId: 'slum-1', typeId: 'slave-market' });
357:  e3bRoll(); expect(e3bOk(uninterrupted, 'ANSWER_REFUSAL', { choice: 'force' })).toStrictEqual(next);
358:});
359:it('E3B_CONTROL old four-key pending remains Tavern through JSON/store and Force', () => {
360:  const s = e3bPending(e3bState(), null); npc(s).life.hobbies = ['music', 'reading'];
361:  expect(Object.keys(s.player.actions.pending!)).toStrictEqual(['seq', 'npcId', 'action', 'part']);
362:  const loaded = recordsToSession(sessionToRecords('e3b-old-date', reload(s))); expect(loaded).toStrictEqual(s);
363:  e3bRoll(); const next = e3bOk(loaded, 'ANSWER_REFUSAL', { choice: 'force' });
364:  expect(npc(next).life.history.recent.at(-1)?.kind).toBe('You spent time together at the Tavern.');
365:  expect(npc(next).character.relationshipToPlayer.affection).toBe(45);
366:});
367:it('E3B_CONTROL unknown or inapplicable venues reject atomically', () => {
368:  const s = e3bState();
369:  for (const fields of [{ action: 'date', venue: 'unknown' }, { action: 'date', venue: null },
370:    { action: 'intimacy', part: 'hand', venue: 'brothel' }, { action: 'talk', venue: 'tavern' }]) {
371:    const out = e3bRun(s, 'NPC_ACTION', { npcId: npc(s).character.id, ...fields });
372:    expect(out.success).toBe(false); if (!out.success) expect(out.error.code).toBe('INVALID_COMMAND');
373:  }
374:});
375:it.each(['date', 'force', 'request'] as const)('E3B_CONTROL Corrupted %s bypasses the direct refusal stream', route => {
376:  let s = e3bState(); npc(s).ntr.lanes[0] = { id: 'strangers', live: 75, core: 0 };
377:  if (route === 'date') s = e3bBuild(s, 'tavern');
378:  if (route === 'force') s = e3bPending(s);
379:  if (route === 'request') npc(s).household.notice = 'request';
380:  e3bRoll({ refuse: 0 });
381:  e3bOk(s, route === 'date' ? 'NPC_ACTION' : route === 'force' ? 'ANSWER_REFUSAL' : 'ANSWER_NOTICE',
382:    route === 'date' ? { npcId: npc(s).character.id, action: 'date' } : route === 'force' ? { choice: 'force' }
383:      : { npcId: npc(s).character.id, choice: 'accept', part: 'hand' });
384:  expect(vi.mocked(core.npcLifeRandom).mock.calls.filter(([, salt]) => salt.startsWith('ntr-refuse:'))).toStrictEqual([]);
385:});
386:

## origin/main:AGENTS.md

Blob d5278f3007b3ee4ea09bc3e3770524fab99e1481; SHA256 3635af8f21b68bceaeb9a985334533187f19d05cf1fd58cd7b6563c090082878

1:# Quy Chuẩn Quản Trị & Cẩm Nang Kỹ Thuật Cho AI Agent (AGENTS.md)
2:
3:> **Dự án**: Haven: Sovereign Frontier (Build-Settlement)  
4:> **Mục đích**: Tài liệu này là bộ khung quản trị kỹ thuật bắt buộc cho toàn bộ các AI Agent (Gemini, Claude, GPT...) tham gia phát triển dự án. Bộ quy chuẩn phân tách rõ: **Luật bắt buộc (Hard Laws)**, **Hướng dẫn chất lượng (Quality Guidelines)**, và **Quy trình kiểm soát (Lifecycle Gates)**.
5:
6:---
7:
8:## 1. Tám Nhóm Luật Bắt Buộc (Hard Laws)
9:
10:Mọi thay đổi mã nguồn vi phạm bất kỳ điều nào dưới đây sẽ bị **từ chối merge ngay lập tức**:
11:
12:| Mã Luật | Tên Luật | Nội Dung Bắt Buộc | Cách Thức Kiểm Chứng | Thẩm Quyền Ngoại Lệ |
13:| :---: | :--- | :--- | :--- | :---: |
14:| **LAW-01** | **Kỷ Luật Phạm Vi (Scope Discipline)** | Chỉ thực hiện đúng mục tiêu và phạm vi gói việc (WP) đã được duyệt. Tuyệt đối không tự ý thêm subsystem mới, đổi tech stack hoặc sửa luật để làm bài toán dễ hơn. | Đối chiếu Git diff với Work Package (WP); Reviewer kiểm tra các thay đổi ngoài phạm vi. | **Human duy nhất** |
15:| **LAW-02** | **Ranh Giới Kiến Trúc (Architectural Boundaries)** | `packages/core` và `packages/simulation` là **Pure TypeScript (Deterministic)**, cấm import DOM (`document`, `window`), Canvas hay UI libraries. UI không được trực tiếp sửa state nghiệp vụ (phải thông qua Command Dispatcher). | Lệnh kiểm tra import/dependency kết hợp rà soát luồng thực thi trong code review. | **Không có** |
16:| **LAW-03** | **Tính Nhất Quán & Một Clock (Determinism & Clock)** | Chỉ tồn tại duy nhất một đồng hồ thời gian (`Clock`) trong `GameState`. Random trong gameplay phải có trạng thái kiểm soát được (`seed`). Bật/tắt animation hoặc thay đổi UI không bao giờ làm lệch kết quả mô phỏng. | Unit test chứng minh cùng đầu vào và chuỗi lệnh luôn cho ra cùng một trạng thái kết quả. | **Không có** |
17:| **LAW-04** | **Toàn Vẹn State & Luật Bất Biến (State Invariants)** | Lệnh không hợp lệ không được tạo ra thay đổi một phần (all-or-nothing). Tài nguyên vật lý **không bao giờ được âm** (áp dụng logic Nhu cầu $\rightarrow$ Cấp phát $\rightarrow$ Thiếu hụt). Chỉ số nhân vật phải hữu hạn, clamp [0, 100]. Không đếm trùng nhân lực giữa Cohort và Named NPC. | Unit test kiểm tra trường hợp biên, bảo toàn tài nguyên sàn $0$, và kịch bản lỗi giữa giao dịch. | **Không có** |
18:| **LAW-05** | **Vòng Đời & Quyền Quản Trị (Lifecycle & Authority)** | Người chơi được quản trị tối đa một lãnh địa trực trị tại một thời điểm (số lượng có thể là $0$ hoặc $1$). Giao dịch Bàn Giao (Handoff) phải là nguyên tử: không nhân đôi tài sản/NPC và cấm người chơi gửi lệnh can thiệp vào Lãnh địa Di sản (Legacy). | Test chuyển trạng thái, kiểm tra thu hồi quyền điều khiển và kiểm tra sau Save/Load. | **Không có** |
19:| **LAW-06** | **Bảo Vệ Tiến Trình (Persistence Integrity)** | Thao tác Import, Export hoặc Migration schema thất bại tuyệt đối không được làm hỏng bản lưu cũ (phải thực hiện trên bản sao tạm). Chế độ New Game+ không được ghi đè hoặc làm hỏng World nguồn. | Test round-trip serialization, test migration với payload hỏng, test cô lập world. | **Không có** |
20:| **LAW-07** | **Bằng Chứng Thực Nghiệm (Evidence-Based)** | Tuyệt đối không báo PASS hoặc hoàn thành khi chưa chạy kiểm tra thực tế. Mọi kết luận phải gắn kèm commit hash cụ thể, log kiểm thử, exit code và đối chiếu trực tiếp với tiêu chí nghiệm thu. | CI Run log trên GitHub và bằng chứng thực thi độc lập. | **Không có** |
21:| **LAW-08** | **Quản Trị, Công Bố & An Toàn (Governance & Safety)** | Không đẩy bí mật, API key hoặc nội dung chưa được duyệt công bố lên repo. Không tự ý merge vào `main`. Cấm làm suy yếu kiểm tra CI (cấm dùng `continue-on-error`, `|| true`, bỏ test lỗi, hoặc dùng `--if-present` để né script bắt buộc). | Pre-push scan, Review PR độc lập và Branch Protection trên GitHub. | **Human duy nhất** |
22:
23:---
24:
25:## 2. Hướng Dẫn Chất Lượng (Quality Guidelines)
26:
27:Khác với Luật bắt buộc, các hướng dẫn dưới đây là **chuẩn mực kỹ thuật (Heuristics)** để định hướng thiết kế và review, tránh áp dụng máy móc:
28:
29:1. **Trách Nhiệm & Độ Dài File (File Responsibility & Sizing)**:
30:   - Ngưỡng **200 dòng** là tín hiệu cảnh báo cần review kiến trúc, không phải lý do để chia tách file mù quáng.
31:   - Ưu tiên hàng đầu là **Đơn Trách Nhiệm (Single Responsibility Principle)**: Tách riêng Định nghĩa kiểu (`types.ts`), Thuật toán (`rules.ts`/`calculator.ts`), và Ràng buộc an toàn (`invariants.ts`). Không băm nhỏ hàm logic liền mạch chỉ để giảm số dòng.
32:2. **Thẩm Mỹ Giàu Hình Ảnh & Hoạt Ảnh Vi Mô (Visual-Rich & Ambient VFX)**:
33:   - Định hướng văn bản cô đọng, sắc bén (No Wall-of-Text); mỗi sự kiện quan trọng nên có tranh minh họa Pixel Art dẫn dắt.
34:   - Hoạt ảnh vi mô (cờ bay, chim bay, khói lò, nhịp thở nhân vật) là **lớp hỗ trợ thị giác**. Nếu thiếu asset, hệ thống phải có phương án hiển thị dự phòng (fallback); hoạt ảnh không được làm gián đoạn hay phụ thuộc vào luồng logic mô phỏng.
35:3. **Ngân Sách Hiệu Năng & Dung Lượng (Performance Budget)**:
36:   - Tính "nhẹ" phải được đo lường bằng con số cụ thể: Bundle JS/CSS của UI duy trì mức tối ưu (< 200KB gzip), asset ảnh chuyển sang WebP, thời gian nạp trang < 1 giây, thời gian xử lý nhịp ngày (tick) < 50ms với 100 nhân vật.
37:4. **Chính Sách Thư Viện Phụ Thuộc (Dependency Policy)**:
38:   - Mọi thư viện mới bổ sung vào `package.json` đều phải giải trình: Lý do cần thiết, phạm vi sử dụng, kích thước bundle và chi phí bảo trì lâu dài. Tránh cài cắm tùy tiện nhưng cũng không tự viết lại những giải pháp phức tạp đã có chuẩn mực an toàn.
39:
40:---
41:
42:## 3. Quy Trình Phát Triển 7 Cổng Kiểm Soát (Lifecycle Gates: G0 $\rightarrow$ G6)
43:
44:Quy trình chuẩn hóa từ lúc tiếp nhận ý tưởng đến khi code an toàn trên nhánh `main`:
45:
46:```mermaid
47:flowchart LR
48:    G0["G0: Làm Rõ"] --> G1["G1: Duyệt Kế Hoạch"]
49:    G1 --> G2["G2: Triển Khai (Branch)"]
50:    G2 --> G3["G3: Chuẩn Bị PR"]
51:    G3 --> G4["G4: CI & Review"]
52:    G4 --> G5["G5: Merge (Human / Ủy Quyền)"]
53:    G5 --> G6["G6: Hậu Kiểm (Main)"]
54:```
55:
56:* **G0 — Làm Rõ Yêu Cầu (Scope Framing)**: Human và Agent xác định rõ kết quả người chơi cần nhận được, giới hạn phạm vi và những điều *dứt khoát không làm* trong đợt này.
57:* **G1 — Duyệt Kế Hoạch (Work Package Approval)**: Agent lập văn bản kế hoạch (Work Package - WP) gồm: mục tiêu, commit nền, luật bất biến liên quan, các test case nghiệm thu, và rủi ro save/content. **Human duyệt phiên bản WP cụ thể trước khi code**.
58:* **G2 — Triển Khai (Implementation)**: Agent tạo nhánh làm việc riêng (ví dụ: `feat/r1-execution-core`), viết test hồi quy trước khi sửa code, đảm bảo thay đổi gói gọn trong phạm vi đã duyệt.
59:* **G3 — Chuẩn Bị PR (Pre-PR Review)**: Rà soát toàn bộ Git diff, kiểm tra lint, typecheck toàn bộ workspace, chạy unit test local và quét bí mật trước khi push.
60:* **G4 — CI & Review PR (Quality Gate)**: Mở PR trên GitHub. Chạy workflow CI bắt buộc (`quality-gate`). Reviewer độc lập (hoặc Human) đối chiếu diff cuối cùng với tiêu chí nghiệm thu.
61:* **G5 — Merge Quyết Định (Human Authority)**: **Quyền merge PR vào `main` thuộc Human.** Human có thể ủy quyền bằng văn bản cho một agent được chỉ định (hiện tại: **dot**, và **Codex Cloud** theo ngoại lệ bên dưới) merge thay, chỉ khi đồng thời đạt: (1) thay đổi thuộc Plan/WP đã được Human duyệt; (2) review độc lập đạt và không còn lỗi chặn; (3) mọi kiểm thử/CI bắt buộc tại đúng commit head đều pass. Agent được ủy quyền không được mở rộng phạm vi, bỏ qua branch protection hoặc merge PR do chính mình viết. Orchestrator và Builder không merge: khi PR sẵn sàng, Orchestrator gửi link PR và bằng chứng cho agent được ủy quyền. Agent không được tự approve PR của chính mình. **Người thực hiện lệnh merge chỉ có thể là dot, Codex Cloud hoặc Human** (Tân, 2026-11-10, nguyên văn: "tôi đồng ý việc Dot hoặc tôi sẽ là người merg"; Tân, 2026-12-18, nguyên văn: "Sau đó khi đã đạt thì kêu Codex clound merg và theo dõi CI và báo với bạn khi hoàn thành bằng việc bàn giao" và "Sửa AGENTS cho Cloud"): Orchestrator, Builder và Tester không bao giờ tự chạy lệnh merge, kể cả khi đang chuyển lời duyệt của Human; Reviewer cũng không, trừ ngoại lệ Codex Cloud dưới đây.
62:  * **Codex Cloud merge (ngoại lệ được ủy quyền).** Codex Cloud, Reviewer G4 độc lập, chỉ được merge khi Orchestrator giao một task `merge` trên nhánh hộp thư `docs/codex-handoff` ghi rõ PR, head SHA, commit bằng chứng §6 và lời duyệt của Human, và tại thời điểm merge đồng thời đạt: (1) báo cáo review của Codex Cloud cho đúng head SHA đó kết luận `VERDICT: PASS`; (2) lượt Tester của Orchestrator tại đúng head đạt và bằng chứng §6 đã commit; (3) mọi CI bắt buộc tại đúng head xanh và PR không bị tụt sau `main`; (4) head trên GitHub vẫn đúng SHA trong task, và lệnh merge gửi kèm đúng SHA đó làm head bắt buộc (tham số `sha` của API merge GitHub) để GitHub tự từ chối nếu head đã đổi; không gửi được SHA bắt buộc thì không merge. Head mới cần review, lượt Tester và bằng chứng mới. Ngoại lệ này chỉ có hiệu lực khi giao thức hộp thư (`docs/codex-handoff/README.md`) cho phép loại task `merge`; task `review` không bao giờ cho phép merge. Codex Cloud merge bằng merge commit (không squash, không rebase), không merge PR do chính Codex Cloud viết, không force-push, không sửa code hay `.github/`; sau khi merge, Codex Cloud theo dõi CI trên `main` và báo kết quả bằng file báo cáo trên `docs/codex-handoff`. G6 (kiểm tra `main` và cập nhật tracker) vẫn do Orchestrator làm, sau khi đối chiếu báo cáo đó. Nếu một điều kiện không đạt: không merge, báo `VERDICT: HOLD`.
63:* **G6 — Hậu Kiểm & Đóng Việc (Post-Merge Verification)**: Kiểm tra trạng thái commit trên `main`, cập nhật [INTERNAL_PROGRESS_TRACKER.md](docs/INTERNAL_PROGRESS_TRACKER.md) tương ứng và liên kết bằng chứng hoàn thành.
64:
65:---
66:
67:## 4. Quy Tắc Chống Lặp Vô Hạn (Anti-Loop & Hold Rule)
68:
69:* Nếu một lỗi hoặc test case không thể giải quyết sau **2 lượt sửa (2 iterations)**, Agent phải lập tức chuyển trạng thái sang **HOLD**, dừng code và báo cáo Human để đánh giá lại nguyên nhân gốc rễ hoặc phạm vi bài toán.
70:* Tuyệt đối không tự động mở rộng cuộc tái cấu trúc (refactor loop) kéo theo các subsystem khác ngoài phạm vi được giao.
71:
72:---
73:
74:## 5. Worktree and Storage Discipline
75:
76:1. Before creating a worktree, list the current worktrees and the task's assigned execution environment. Do not create nested worktrees or an additional repository clone solely for a task.
77:2. Default to one main checkout and at most one active auxiliary worktree. Reuse a suitable existing environment.
78:3. Agents doing read-only inspection, planning, or review must not create worktrees, install dependencies, or run builds unnecessarily.
79:4. Install dependencies only in environments where tooling must run. Preserve the project's standard package manager and lockfile; do not migrate package managers for cleanup.
80:5. When the project uses pnpm, prefer a shared package store on the same filesystem where supported. Do not symlink an entire node_modules directory across worktrees whose dependencies may change.
81:6. Never edit packages inside node_modules directly. Before cleanup, preserve any existing custom package changes as recoverable patches.
82:7. Before removing a worktree, check its commits, staged and unstaged changes, untracked and ignored files, nested repositories, and running processes. Preserve unmerged work and detached HEAD commits.
83:8. Delete only outputs and caches verified to be reproducible. A .gitignore entry is not deletion authorization. Do not use git clean -fdx or force-remove operations to bypass cleanup failures.
84:9. At task completion, preserve the results before removing unused auxiliary worktrees. Report the environments retained and the reason for retaining each one.
85:10. Report the storage actually reclaimed. Moving folders outside the project does not count as space saved.
86:
87:---
88:
89:## 6. Evidence in Git (mandatory)
90:
91:Owner Tân, 2026-11-10, verbatim: "tôi đồng ý cách lưu của bạn lên git. Hãy đưa nó lên làm mục bắt buộc để từ sau các agent sẽ làm theo cách này". This applies to every agent and every PR.
92:
93:1. Before a PR is sent for G5, its exact-head evidence is committed to git under `docs/verification/<wp-id>-pr<N>/` (for example `docs/verification/ui-ledger-01-pr85/`), on the WP's docs branch. Evidence kept only in local folders, T3 threads or chat does not count for G5.
94:2. The folder contains at least:
95:   - a `README.md` naming the PR, tested head SHA, tested tree, base, tester and date, with a short results table;
96:   - the gate 1–7 log: each command, its full output, exit code and UTC time, with the tested HEAD and tree at the top (save it as `.txt`, because `*.log` is git-ignored). The gates, run in this order at the exact head:
97:     1. `git diff --check origin/main...HEAD`
98:     2. `npm run lint`
99:     3. `npm run typecheck`
100:     4. `npm run check:architecture`
101:     5. `npm run test:architecture`
102:     6. `npm test`
103:     7. `npm run build`
104:
105:     plus the full smoke `CI=1 npm run test:smoke`. Gates 1–7 always run locally, because the required CI does not run gates 4 and 5. Only the local full smoke may be recorded as `N/A`, and only for a docs-only PR (no file outside `docs/` and `*.md` changed) whose required CI run at the same head ran the smoke; the log states the reason and the README cites that CI run and its smoke total. Any other skipped gate fails §6;
106:   - test-run summaries (unit and smoke totals, any re-run and why);
107:   - for any measurement the spec or plan asks for (performance trace, contrast, overflow): the script, the raw per-run results and at least one raw artifact; hash the rest in `SHA256SUMS.txt` when they are too large to commit;
108:   - the independent review verdicts with their T3 thread ids, or, for Codex Cloud reviews (owner Tân, 2026-12-18: "bỏ astra ở T3 đi cho thay vào đó giao trực tiếp trên cloud"), the report path on `docs/codex-handoff` and its commit SHA.
109:3. The PR body links this folder and quotes every owner decision verbatim. When the head changes, refresh both before asking for G5 again.
110:4. G6 adds the merge SHA, both tree hashes and the main CI run to `docs/INTERNAL_PROGRESS_TRACKER.md`.
111:5. All text evidence is UTF-8. Check that non-ASCII text (Vietnamese owner quotes, "—", "→") survives the write before committing; a "?" in place of a character is a defect.
112:6. Evidence never contains secrets, tokens, credentials or personal data beyond the owner's quoted decisions.
113:

## origin/main:packages/simulation/src/npc-interaction-week.ts

Blob b2475b6a24f3dbf3a4d68f4fc4a980b94c7a2ba4; SHA256 c39b7f4e6fef75653a857f46d9f90cd7b9cc9bec266a24867d59021438f66740

1:import { createPlayerActionLog, npcLevel, onRoute, NPC_NTR, interactionDelta, interactionStat, lordTraitTier, NPC_BONDS, NPC_INTERACTION, P7A_TRIAL, type CharacterLifeSessionState, type InteractionReport } from '@haven/core';
2:import { recordNpcLifeEvent } from './npc-life-week.js';
3:import { acceptPendingRefusal } from './npc-interaction-command.js';
4:import { trialSafe } from './tile-trial-week.js';
5:import { runBondStep, runIntentStep, runNpcDrives } from './npc-bonds-week.js';
6:import { runArcStep, runSecretStep } from './npc-arcs-week.js';
7:import { runNtrStep } from './npc-ntr-week.js';
8:
9:// The dispatcher owns this detached closing session, just as runMansionWeek
10:// owns its Player/NPC inputs. No extra full-session clone is needed here.
11:export function runInteractionWeek(session: CharacterLifeSessionState, input: { week: number; seed: number }): {
12:  session: CharacterLifeSessionState; report: InteractionReport | undefined; recovered: string[];
13:} {
14:  const darkTier = lordTraitTier(session, 'dark'), lightTier = lordTraitTier(session, 'light');
15:  acceptPendingRefusal(session);
16:  const actions: InteractionReport['actions'] = [];
17:  const recovered: string[] = [], expired: string[] = [];
18:  const ordered = [...session.npcs].sort((a, b) => a.character.id < b.character.id ? -1 : a.character.id > b.character.id ? 1 : 0);
19:  const attention = new Map<string, number>();
20:  const letGo = new Set(ordered.filter(npc => npc.ntr.letGo).map(npc => npc.character.id));
21:  for (const { npcId, action, outcome } of session.player.actions.entries) {
22:    if (npcId !== null && !letGo.has(npcId) && (outcome === 'done' || outcome === 'forced') && ['talk', 'gift', 'date', 'intimacy', 'praise', 'request'].includes(action))
23:      attention.set(npcId, (attention.get(npcId) ?? 0) + 1);
24:  }
25:  for (const { npcId, action, outcome } of session.player.actions.entries) {
26:    if (npcId !== null && action !== 'training' && action !== 'ntrChoose') actions.push({ npcId, action, outcome });
27:  }
28:  if (darkTier > 0) for (const npc of ordered) {
29:    if (npc.household.status === 'slave') npc.household.obedience = Math.min(100, Math.max(0,
30:      Math.trunc(npc.household.obedience + NPC_BONDS.lordTraits.dark.slaveObedience * darkTier)));
31:  }
32:  for (const npc of ordered) {
33:    if (!npc.interaction.orderedRest) continue;
34:    const delta = interactionDelta(npc, NPC_INTERACTION.actions.orderRest.stress, [['lazy', NPC_INTERACTION.traits.lazy.restMultiplier]]);
35:    npc.life.stress = Math.min(100, Math.max(0, Math.trunc(npc.life.stress + delta)));
36:    if (!npc.life.working && npc.life.stress <= P7A_TRIAL.stressResume) {
37:      npc.life.working = true;
38:      recordNpcLifeEvent(npc.life, input.week, 'recovered');
39:      recovered.push(npc.character.id);
40:    }
41:    npc.interaction.orderedRest = false;
42:  }
43:  const attentionTotal = [...attention.values()].reduce((sum, count) => sum + count, 0);
44:  for (const npc of ordered) {
45:    if (npc.ntr.letGo || npc.character.relationshipToPlayer.affection < NPC_INTERACTION.jealousy.affectionMin) continue;
46:    const own = attention.get(npc.character.id) ?? 0, others = attentionTotal - own;
47:    const rivalAttention = session.bonds.some(bond => bond.rivalry >= NPC_BONDS.bonds.jealousyRival.rivalryMin &&
48:      ((bond.a === npc.character.id && attention.has(bond.b)) || (bond.b === npc.character.id && attention.has(bond.a))));
49:    const base = Math.min(NPC_INTERACTION.jealousy.weeklyCap, NPC_INTERACTION.jealousy.perAction * others +
50:      (rivalAttention ? NPC_BONDS.bonds.jealousyRival.add : 0));
51:    const delta = others > 0 ? interactionDelta(npc, base / (own > 0 ? 2 : 1), [['jealous', NPC_INTERACTION.traits.jealous.gainMultiplier]])
52:      : -NPC_INTERACTION.jealousy.decay;
53:    const current = npc.character.emotions.jealousy;
54:    const next = others > 0 && darkTier > 0
55:      ? interactionStat(npc, npc.character.emotions.jealousy, base / (own > 0 ? 2 : 1), [['jealous', NPC_INTERACTION.traits.jealous.gainMultiplier]], 100 + NPC_BONDS.lordTraits.dark.jealousyPerTierPercent * darkTier)
56:      : Math.min(100, Math.max(0, Math.trunc(current + delta)));
57:    npc.character.emotions.jealousy = next > current && !npc.ntr.letGo && onRoute(session, npc) && npcLevel(npc.ntr).tier === 'willing'
58:      ? current + Math.trunc((next - current) * NPC_NTR.tierBehaviour.willing.jealousyPercent / 100) : next;
59:  }
60:  for (const npc of ordered) {
61:    if (npc.ntr.letGo) continue;
62:    npc.interaction.weeksNeglected = attention.has(npc.character.id) ? 0
63:      : lightTier >= NPC_BONDS.lordTraits.light.slowNeglectAtTier && input.week % 2 !== 0 ? npc.interaction.weeksNeglected : trialSafe(npc.interaction.weeksNeglected + 1);
64:  }
65:  for (const npc of ordered) {
66:    if (npc.household.notice !== 'request') continue;
67:    if (npc.ntr.letGo) { npc.household.notice = null; continue; }
68:    const delta = interactionDelta(npc, NPC_INTERACTION.requests.expireAffection, [['impatient', NPC_INTERACTION.traits.impatient.requestMultiplier]]);
69:    npc.character.relationshipToPlayer.affection = Math.min(100, Math.max(0, Math.trunc(npc.character.relationshipToPlayer.affection + delta)));
70:    npc.character.emotions.sadness = Math.min(100, Math.max(0, Math.trunc(npc.character.emotions.sadness + NPC_BONDS.drives.sadnessOnRefusal)));
71:    npc.household.notice = null;
72:    expired.push(npc.character.id);
73:  }
74:  runNpcDrives(session);
75:  const { requests, unasked } = runIntentStep(session, input);
76:  for (const npc of ordered) {
77:    if (!npc.life.working && npc.life.stress <= P7A_TRIAL.stressResume) {
78:      npc.life.working = true;
79:      recordNpcLifeEvent(npc.life, input.week, 'recovered');
80:      recovered.push(npc.character.id);
81:    }
82:  }
83:  const bonds = runBondStep(session, input);
84:  const { arcs, trait } = runArcStep(session, input);
85:  const secrets = runSecretStep(session, input);
86:  const ntr = runNtrStep(session, input);
87:  for (const npc of ordered) npc.interaction.consentLocked = false;
88:  session.player.actions = createPlayerActionLog(input.week, session.player.needs.trainingSkill !== null);
89:  if (!actions.length && !requests.length && !expired.length && !unasked.length && !bonds.length && !arcs.length && !trait && !secrets.length && !ntr?.length) return { session, report: undefined, recovered };
90:  const report: InteractionReport = { actions, requests, expired, ...(unasked.length ? { unasked } : {}), ...(bonds.length ? { bonds } : {}),
91:    ...(arcs.length ? { arcs } : {}), ...(trait ? { trait } : {}), ...(secrets.length ? { secrets } : {}), ...(ntr?.length ? { ntr } : {}) };
92:  for (const row of actions) Object.freeze(row);
93:  Object.freeze(actions); Object.freeze(report.requests); Object.freeze(report.expired);
94:  if (report.unasked) Object.freeze(report.unasked);
95:  if (report.bonds) { for (const row of report.bonds) Object.freeze(row); Object.freeze(report.bonds); }
96:  if (report.arcs) { for (const row of report.arcs) Object.freeze(row); Object.freeze(report.arcs); }
97:  if (report.trait) Object.freeze(report.trait);
98:  if (report.secrets) Object.freeze(report.secrets);
99:  if (report.ntr) { for (const row of report.ntr) Object.freeze(row); Object.freeze(report.ntr); }
100:  Object.freeze(report);
101:  return { session, report, recovered };
102:}
103:

## origin/main:packages/core/src/trial/acquisition.ts

Blob 3eda37d5cc738a1fab28f9b025b7b6cd7a602a21; SHA256 d125ed9645a2e6ce3fcdde2b554808d6fb0f81aee654c4c48c8d287d4bab572d

1:import data from '../data/npc-acquisition.json' with { type: 'json' };
2:import { deepFreeze, validateNpcAcquisition } from '../data/validate.js';
3:import { hasWeeklyKeys } from '../domain/canonical-state.js';
4:import { readDenseArray } from '../world/arrays.js';
5:import { generateNpc, marketNpcName, P7B_TRIAL, type AcquisitionSource } from '../world/npc-generator.js';
6:import { npcLifeRandom } from '../world/npc-life.js';
7:import { npcValueMilli } from '../world/npc-price.js';
8:import type { HouseholdReport, TileTrialState } from './types.js';
9:
10:export const ACQUISITION_SOURCES = ['guild', 'auction-house', 'slave-market'] as const;
11:export type AuctionSource = Exclude<AcquisitionSource, 'guild'>;
12:const catalog = deepFreeze(validateNpcAcquisition(data));
13:export const { AUCTION_TRIAL, CARD_TRIAL } = catalog;
14:const BPS = 10_000;
15:const possibleRecruits = ACQUISITION_SOURCES.length * P7B_TRIAL.stockSize + ACQUISITION_SOURCES.filter(isAuctionSource).length;
16:const departureCap = P7B_TRIAL.npcCap + possibleRecruits;
17:export const ACQUISITION_NAME_SALT_MAX = departureCap + P7B_TRIAL.npcCap + possibleRecruits;
18:
19:export interface StockOffer {
20:  source: AcquisitionSource;
21:  slot: number;
22:  nameSalt: number;
23:  status: 'open' | 'bought';
24:}
25:export interface AuctionLot {
26:  source: AuctionSource;
27:  nameSalt: number;
28:  priceMilli: number;
29:  leader: 'player' | number | null;
30:  out: boolean[];
31:  status: 'open' | 'won' | 'lost' | 'sold';
32:  raises: (number | 'withdraw')[];
33:}
34:export interface AcquisitionState {
35:  week: number;
36:  stock: StockOffer[];
37:  lots: AuctionLot[];
38:  departures: { kind: 'sold' | 'released' | 'died'; name: string; id: string }[];
39:}
40:
41:export const emptyAcquisition = (): AcquisitionState => ({ week: 0, stock: [], lots: [], departures: [] });
42:export const emptyHouseholdReport = (): HouseholdReport => ({
43:  bought: [], sold: [], released: [], left: [], lotsToRivals: [], wagesPaidMilli: 0, unpaid: [], notices: [],
44:});
45:const count = (value: unknown): value is number => Number.isSafeInteger(value) && (value as number) >= 0;
46:const positive = (value: unknown): value is number => count(value) && value > 0;
47:const salt = (value: unknown): value is number => count(value) && value <= ACQUISITION_NAME_SALT_MAX;
48:export const isAcquisitionSource = (value: unknown): value is AcquisitionSource =>
49:  ACQUISITION_SOURCES.some(source => source === value);
50:export function isAuctionSource(value: unknown): value is AuctionSource {
51:  return value === 'auction-house' || value === 'slave-market';
52:}
53:export function acquisitionEnabled(city: TileTrialState, source: AcquisitionSource): boolean {
54:  return city.tiles.some(tile => tile.building?.typeId === source && tile.building.enabled);
55:}
56:export function acquisitionNpc(seed: number, week: number, source: AcquisitionSource, slot: number | 'lot', nameSalt: number) {
57:  const { name, generatorSalt } = marketNpcName(seed, week, source, slot, nameSalt);
58:  const generated = generateNpc(seed, week, source, slot, generatorSalt);
59:  generated.npc.character.name = name;
60:  return generated;
61:}
62:export function auctionOpeningMilli(value: number): number {
63:  return Math.ceil(value * AUCTION_TRIAL.openingBps / (BPS * AUCTION_TRIAL.openingStepMilli)) * AUCTION_TRIAL.openingStepMilli;
64:}
65:export interface AuctionRival { name: string; ceilingMilli: number; hint: 'Keen' | 'Steady' | 'Cautious' }
66:export function auctionRivals(seed: number, week: number, source: AuctionSource, value = npcValueMilli(generateNpc(seed, week, source, 'lot').npc, source, true)): AuctionRival[] {
67:  const random = npcLifeRandom(seed, `npc_w${week}_${source}_lot:rivals`);
68:  const [min, max] = AUCTION_TRIAL.rivalCount;
69:  const [floor, ceiling] = AUCTION_TRIAL.ceilingBps;
70:  const names = [...catalog.rivalNames];
71:  return Array.from({ length: min + Math.floor(random() * (max - min + 1)) }, () => {
72:    const [name] = names.splice(Math.floor(random() * names.length), 1);
73:    const ratio = floor + Math.floor(random() * (ceiling - floor + 1));
74:    return { name, ceilingMilli: Math.floor(value * ratio / BPS),
75:      hint: ratio >= AUCTION_TRIAL.keenBps ? 'Keen' : ratio >= AUCTION_TRIAL.steadyBps ? 'Steady' : 'Cautious' };
76:  });
77:}
78:export const playerRaise = (value: unknown): value is number =>
79:  typeof value === 'number' && AUCTION_TRIAL.playerRaisesMilli.includes(value);
80:
81:function isStockOffer(raw: unknown): raw is StockOffer {
82:  return hasWeeklyKeys(raw, ['source', 'slot', 'nameSalt', 'status']) && isAcquisitionSource(raw.source) &&
83:    count(raw.slot) && raw.slot < P7B_TRIAL.stockSize && salt(raw.nameSalt) && (raw.status === 'open' || raw.status === 'bought');
84:}
85:function isAuctionLot(raw: unknown): raw is AuctionLot {
86:  if (!hasWeeklyKeys(raw, ['source', 'nameSalt', 'priceMilli', 'leader', 'out', 'status', 'raises']) ||
87:      !isAuctionSource(raw.source) || !salt(raw.nameSalt) || !positive(raw.priceMilli)) return false;
88:  const out = readDenseArray(raw.out), raises = readDenseArray(raw.raises);
89:  const [min, max] = AUCTION_TRIAL.rivalCount;
90:  if (!out || out.length < min || out.length > max || !out.every(entry => typeof entry === 'boolean') ||
91:      !raises || raises.length > raw.priceMilli / AUCTION_TRIAL.playerRaisesMilli[0] || !raises.every(action => action === 'withdraw' || playerRaise(action))) return false;
92:  if (raw.status === 'won') return raw.leader === 'player' && raises.length > 0 && out.every(Boolean);
93:  const rivalLeads = count(raw.leader) && raw.leader < out.length && out[raw.leader] === false;
94:  if (raw.status === 'lost' || raw.status === 'sold') return rivalLeads;
95:  return raw.status === 'open' && (raises.length ? rivalLeads : raw.leader === null && out.every(flag => !flag));
96:}
97:export function isAcquisitionState(raw: unknown): raw is AcquisitionState {
98:  try {
99:    if (!hasWeeklyKeys(raw, ['week', 'stock', 'lots', 'departures']) || !count(raw.week)) return false;
100:    const stock = readDenseArray(raw.stock), lots = readDenseArray(raw.lots), departures = readDenseArray(raw.departures);
101:    if (!stock || !lots || !departures || stock.length + lots.length > possibleRecruits || departures.length > departureCap ||
102:        !stock.every(isStockOffer) || !lots.every(isAuctionLot) || !departures.every(entry =>
103:          hasWeeklyKeys(entry, ['kind', 'name', 'id']) && typeof entry.id === 'string' && (entry.kind === 'sold' || entry.kind === 'released' || entry.kind === 'died') &&
104:          typeof entry.name === 'string' && !!entry.name && entry.name.trim() === entry.name)) return false;
105:    if (raw.week === 0) return !stock.length && !lots.length && !departures.length;
106:    return new Set(stock.map(offer => `${offer.source}:${offer.slot}`)).size === stock.length &&
107:      new Set(lots.map(lot => lot.source)).size === lots.length;
108:  } catch { return false; }
109:}
110:
111:export interface AuctionRound {
112:  priceMilli: number;
113:  leader: 'player' | number;
114:  out: boolean[];
115:  dropped: number[];
116:  playerBidMilli: number;
117:}
118:export function bestRival(rivals: readonly AuctionRival[], out: readonly boolean[]): number | null {
119:  let winner: number | null = null;
120:  for (const [index, rival] of rivals.entries()) {
121:    if (!out[index] && (winner === null || rival.ceilingMilli > rivals[winner].ceilingMilli)) winner = index;
122:  }
123:  return winner;
124:}
125:
126:export function auctionRound(priceMilli: number, raise: number, out: readonly boolean[], rivals: readonly AuctionRival[]): AuctionRound {
127:  const playerBidMilli = priceMilli + raise, counter = playerBidMilli + AUCTION_TRIAL.rivalStepMilli;
128:  if (!Number.isSafeInteger(counter)) throw Error('Unsafe auction price.');
129:  const dropped: number[] = [];
130:  const flags = rivals.map((rival, index) => {
131:    if (out[index]) return true;
132:    if (rival.ceilingMilli >= counter) return false;
133:    dropped.push(index);
134:    return true;
135:  });
136:  const nextRival = bestRival(rivals, flags);
137:  return { priceMilli: nextRival === null ? playerBidMilli : counter, leader: nextRival ?? 'player', out: flags, dropped, playerBidMilli };
138:}
139:

## origin/main:packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts

Blob 8ec44bd265a9dcaf93432aa178b797775b463be0; SHA256 d6c2766e7794468f19940e2bc17444fba539400fdfe6c5c58491638a83fb82a3

1:import assert from 'node:assert/strict';
2:import { execFileSync } from 'node:child_process';
3:import { createHash } from 'node:crypto';
4:import { existsSync, readFileSync, writeFileSync } from 'node:fs';
5:import { fileURLToPath } from 'node:url';
6:import { performance } from 'node:perf_hooks';
7:import * as core from '@haven/core';
8:import { executeCharacterLifeCommand } from '../../character-life-command.js';
9:import { populate, stock, town } from '../acquisition-fixture.js';
10:
11:export const MAIN = 'e762c9d0ca3025347f17b38caba02ae9addec0d8';
12:export const TREE = '3a986f020969da8e5793260ae29d3a55758a3dbc';
13:export const ORACLE = fileURLToPath(new URL('./p7e-e2-main-baseline.json', import.meta.url));
14:export const BASELINE_KINDS = ['zero', 'mansion', 'hall-39', 'mixed'] as const;
15:type Kind = typeof BASELINE_KINDS[number];
16:type S = core.CharacterLifeSessionState;
17:type Command = Record<string, unknown> & { type: string };
18:interface Step { input: string; command: Command; result: string }
19:export interface Baseline { sourceCommit: string; sourceTree: string; capturedUtc: string; source: string;
20:  scenarios: { id: Kind; initial: string; steps: Step[] }[] }
21:const git = (...args: string[]) => execFileSync('git', args, { encoding: 'utf8', windowsHide: true }).trim();
22:export function assertPinnedMain(): void {
23:  assert.equal(git('rev-parse', 'HEAD'), MAIN);
24:  assert.equal(git('rev-parse', 'HEAD^{tree}'), TREE);
25:  const status = execFileSync('git', ['status', '--porcelain=v1', '-z', '--untracked-files=all'], { encoding: 'utf8', windowsHide: true });
26:  const paths = status.split('\0').filter(Boolean).map(row => row.slice(3));
27:  assert(paths.every(path => path.includes('/__tests__/')), 'Only approved test/fixture edits may precede baseline capture.');
28:}
29:export function mainFixture(kind: Kind, count = kind === 'zero' ? 0 : kind === 'mixed' ? 3 : 2): S {
30:  const state = town(42);
31:  const homes = Array.from({ length: count }, (_, i) => kind === 'mansion' || kind === 'mixed' && i === 0
32:    ? 'estate-1' : i < 50 ? 'estate-2' : 'house-5');
33:  if (homes.length) populate(state, homes);
34:  state.player.actions = core.createPlayerActionLog(state.city.world.week, false);
35:  state.player.purse.moneyMilli = 1_000_000_000;
36:  Object.assign(stock(state), { gold: 1_000_000_000, food: 1_000_000_000, wheat: 1_000_000_000, wood: 1_000_000_000, iron: 1_000_000_000 });
37:  state.city.goodsStock!.amountMilli = 1_000_000;
38:  Object.assign(state.city.society!, { corruption: 0, desperation: 0, tension: 0 });
39:  state.city.society!.stocksMilli = { stone: 1_000_000, wool: 1_000_000, cloth: 1_000_000, herbs: 1_000_000 };
40:  for (const npc of state.npcs) {
41:    Object.assign(npc.character.relationshipToPlayer, npc.household.home === 'estate-1'
42:      ? { affection: 80, attraction: 80 } : { affection: 39, attraction: 39 });
43:    npc.household.notice = null;
44:    if (npc.household.contract) npc.household.contract.weeksLeft = 1000;
45:    Object.assign(npc.life, { mind: 40, stress: 0, arousal: 0, working: true });
46:    npc.character.needs.intimacy = 100; npc.character.needs.recognition = 100;
47:    npc.life.history = { counters: { 'withPlayer.hand': 2, 'sex.mouth.outsider': 3 }, recent: [] };
48:    npc.body = core.bodyFromCounters(npc.life.history.counters); npc.ntr = core.emptyNtr();
49:  }
50:  assert.equal(core.isLiveCharacterLifeSessionState(state), true, 'The main fixture is a complete valid Planning session.');
51:  return state;
52:}
53:function command(state: S, value: Command): Command {
54:  return { ...value, expectedRevision: state.city.revision, ...(value.type === 'END_WEEK' ? { expectedWeek: state.city.world.week } : {}) };
55:}
56:function openCommands(state: S): Command[] {
57:  const society = state.city.society!, card = society.pendingCard;
58:  if (card) {
59:    const option = core.crisisOptions(card.kind, { population: core.societyPopulation(society), goldMilli: stock(state).gold,
60:      security: society.order.security, promisePending: society.crisis.promise !== null }).find(row => row.available);
61:    assert(option, 'A funded crisis answer exists.');
62:    return [{ type: 'CHOOSE_CARD_OPTION', cardId: card.id, option: option.option }];
63:  }
64:  if (state.player.purse.robbery) return [{ type: 'ANSWER_ROBBERY', option: 'let-go' }];
65:  if (state.player.actions.pending) return [{ type: 'ANSWER_REFUSAL', choice: 'accept' }];
66:  return [];
67:}
68:function apply(state: S, raw: Command) {
69:  const result = executeCharacterLifeCommand(state, raw);
70:  if (!result.success) throw Error(result.error.message);
71:  return result;
72:}
73:export function captureMainBaseline(): { path: string; sha256: string; scenarios: number; steps: number } {
74:  assertPinnedMain(); assert.equal(existsSync(ORACLE), false, 'The main oracle is a once-only write.');
75:  const baseline: Baseline = { sourceCommit: MAIN, sourceTree: TREE, capturedUtc: new Date().toISOString(),
76:    source: 'Full main dispatcher results captured before product edits; exact JSON bytes, with no fields removed.', scenarios: [] };
77:  for (const id of BASELINE_KINDS) {
78:    let state = mainFixture(id);
79:    const scenario: Baseline['scenarios'][number] = { id, initial: JSON.stringify(state), steps: [] };
80:    const record = (value: Command) => {
81:      const raw = command(state, value), input = JSON.stringify(state), result = apply(state, raw);
82:      scenario.steps.push({ input, command: raw, result: JSON.stringify(result) });
83:      assert.equal(JSON.stringify(state), input); state = result.next;
84:    };
85:    for (let week = 0; week < 3; week++) {
86:      while (openCommands(state).length) record(openCommands(state)[0]);
87:      record({ type: 'END_WEEK' }); record({ type: 'NEXT_WEEK' });
88:    }
89:    baseline.scenarios.push(scenario);
90:  }
91:  const text = JSON.stringify(baseline, null, 2) + '\n';
92:  writeFileSync(ORACLE, text, { encoding: 'utf8', flag: 'wx' });
93:  return { path: ORACLE, sha256: createHash('sha256').update(text).digest('hex'), scenarios: baseline.scenarios.length,
94:    steps: baseline.scenarios.reduce((n, row) => n + row.steps.length, 0) };
95:}
96:export function readBaseline(): Baseline { return JSON.parse(readFileSync(ORACLE, 'utf8')) as Baseline; }
97:export function compareMainScenario(id: Kind): number {
98:  const baseline = readBaseline(); assert.equal(baseline.sourceCommit, MAIN); assert.equal(baseline.sourceTree, TREE);
99:  const scenario = baseline.scenarios.find(row => row.id === id); assert(scenario);
100:  let state = JSON.parse(scenario.initial) as S;
101:  for (const row of scenario.steps) {
102:    assert.equal(JSON.stringify(state), row.input);
103:    const input = JSON.stringify(state), actual = apply(state, row.command);
104:    assert.equal(JSON.stringify(actual), row.result, id + ': full main dispatcher result bytes');
105:    assert.equal(JSON.stringify(state), input); state = actual.next;
106:  }
107:  return scenario.steps.length;
108:}
109:function onRouteCount(state: S) { return state.npcs.filter(npc => npc.household.home !== 'estate-1' &&
110:  Math.floor((npc.character.relationshipToPlayer.affection + npc.character.relationshipToPlayer.attraction) / 2) >= 40).length; }
111:interface TimingRow {
112:  label: string; npcs: number; onRoute: number; bonds: number; week: number;
113:  cold: number | null; warmups: number[]; samples: number[]; inputSha256: string;
114:  median: number | null; p95: number | null; max: number | null; resultSha256: string | null;
115:}
116:export function measurePinnedMain(output: string, expectedHead = E2B2_BASE, inputPrefix?: string) {
117:  assert.equal(existsSync(output), false, 'Do not overwrite a main measurement.');
118:  const oracleHash = () => createHash('sha256').update(readFileSync(ORACLE)).digest('hex');
119:  const oracleSha256 = '010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834';
120:  const report = { sourceCommit: git('rev-parse', 'HEAD'), sourceTree: git('rev-parse', 'HEAD^{tree}'), baseCommit: E2B2_BASE, baseTree: E2B2_TREE,
121:    mode: expectedHead === E2B2_BASE ? 'base' : 'candidate', node: process.version, utcStart: new Date().toISOString(), utcEnd: null as string | null,
122:    method: 'Full END_WEEK dispatch; pending prompts answered through real commands before each Planning checkpoint; clone, validation, logging and output hashing outside timer; 32 warm-ups and 200 measured samples per checkpoint; S1 cold precedes every advance.',
123:    fixture: 'Identical S1/S12 and bounded B inputs: 100 eligible NPCs, lanes/cards/high tiers/Peek/letGo and valid unique posts; candidate reuses base input bytes.',
124:    status: 'running', capMedianMs: 50, met: false, oracleSha256Before: null as string | null, oracleSha256After: null as string | null,
125:    rows: [] as TimingRow[], preparation: [] as { checkpoint: string; stage: string; week: number; command: Command; milliseconds: number }[],
126:    diagnostic: null as Record<string, unknown> | null };
127:  const persist = () => writeFileSync(output, JSON.stringify(report, null, 2) + '\n', { encoding: 'utf8' });
128:  writeFileSync(output, JSON.stringify(report, null, 2) + '\n', { encoding: 'utf8', flag: 'wx' });
129:  let context = { checkpoint: 'setup', stage: 'pinned-main', index: null as number | null, week: null as number | null };
130:  const dispatch = (state: S, value: Command, stage: string, index: number | null = null) => {
131:    const raw = command(state, value);
132:    context = { ...context, stage, index, week: state.city.world.week };
133:    const start = performance.now(); const result = executeCharacterLifeCommand(state, raw); const milliseconds = performance.now() - start;
134:    if (!result.success) {
135:      const failedInput = output + '.failed-input.json';
136:      writeFileSync(failedInput, JSON.stringify(state, null, 2) + '\n', { encoding: 'utf8', flag: 'wx' });
137:      report.diagnostic = { ...context, utc: new Date().toISOString(), command: raw, result, errorCode: result.error.code,
138:        milliseconds, failedInput, phase: state.city.phase, pendingCard: state.city.society!.pendingCard,
139:        robbery: state.player.purse.robbery, pendingRefusal: state.player.actions.pending };
140:      persist(); throw Error('E2A_MAIN_DISPATCH_FAILED ' + JSON.stringify(report.diagnostic));
141:    }
142:    return { result, milliseconds, raw };
143:  };
144:  const ready = (opening: S): S => {
145:    let state = opening; context = { ...context, stage: 'prepare-planning', index: null, week: state.city.world.week };
146:    assert.equal(state.city.phase, 'planning', JSON.stringify(context));
147:    while (openCommands(state).length) {
148:      const row = dispatch(state, openCommands(state)[0], 'answer-pending');
149:      report.preparation.push({ checkpoint: context.checkpoint, stage: context.stage, week: context.week!, command: row.raw, milliseconds: row.milliseconds });
150:      state = row.result.next;
151:    }
152:    assert.equal(core.isLiveCharacterLifeSessionState(state), true, JSON.stringify(context));
153:    assert.notEqual(state.city.society!.crisis.stage, 'fallen', JSON.stringify(context));
154:    assert.equal(state.city.society!.pendingCard, null, JSON.stringify(context));
155:    assert.equal(state.player.purse.robbery, null, JSON.stringify(context));
156:    assert.equal(state.player.actions.pending, null, JSON.stringify(context));
157:    assert.equal(state.npcs.length, 100, JSON.stringify(context)); assert.equal(onRouteCount(state), 100, JSON.stringify(context));
158:    return state;
159:  };
160:  try {
161:    assert.equal(git('rev-parse', 'HEAD'), expectedHead);
162:    if (expectedHead === E2B2_BASE) {
163:      assert.equal(git('rev-parse', 'HEAD^{tree}'), E2B2_TREE);
164:      const status = execFileSync('git', ['status', '--porcelain=v1', '-z', '--untracked-files=all'], { encoding: 'utf8', windowsHide: true });
165:      assert(status.split('\0').filter(Boolean).every(row => row.slice(3).includes('/__tests__/')),
166:        'Only approved test-support edits may precede base measurement.');
167:    } else {
168:      assert(inputPrefix, 'Candidate timing must reuse the pinned base input files.');
169:      assert.equal(git('rev-parse', 'HEAD'), expectedHead, 'Measure the exact committed candidate.');
170:      assert.equal(git('status', '--porcelain=v1', '--untracked-files=all'), '', 'Candidate measurement requires a clean worktree.');
171:    }
172:    report.oracleSha256Before = oracleHash(); assert.equal(report.oracleSha256Before, oracleSha256);
173:    let state = mainFixture('hall-39', 100);
174:    for (const npc of state.npcs) Object.assign(npc.character.relationshipToPlayer, { affection: 80, attraction: 80 });
175:    for (const label of ['S1', 'S12', 'B']) {
176:      context = { checkpoint: label, stage: 'checkpoint', index: null, week: state.city.world.week };
177:      if (!inputPrefix && label === 'S12') for (let index = 0; index < 12; index++) {
178:        state = ready(state);
179:        state = dispatch(state, { type: 'END_WEEK' }, 'advance-end-week', index).result.next;
180:        state = dispatch(state, { type: 'NEXT_WEEK' }, 'advance-next-week', index).result.next;
181:      }
182:      if (inputPrefix) state = JSON.parse(readFileSync(inputPrefix + '.' + label + '-input.json', 'utf8')) as S;
183:      else if (label === 'B') state = behaviourCheckpoint();
184:      state = ready(state);
185:      const snapshot = structuredClone(state), snapshotPath = output + '.' + label + '-input.json';
186:      const inputText = JSON.stringify(snapshot, null, 2) + '\n';
187:      if (inputPrefix) assert.equal(inputText, readFileSync(inputPrefix + '.' + label + '-input.json', 'utf8'), 'Identical checkpoint input bytes.');
188:      writeFileSync(snapshotPath, inputText, { encoding: 'utf8', flag: 'wx' });
189:      const row: TimingRow = { label, npcs: snapshot.npcs.length, onRoute: onRouteCount(snapshot), bonds: snapshot.bonds.length,
190:        week: snapshot.city.world.week, cold: null, warmups: [], samples: [], inputSha256: createHash('sha256').update(inputText).digest('hex'), median: null, p95: null, max: null, resultSha256: null };
191:      report.rows.push(row); persist();
192:      const sample = (stage: string, index: number | null) => {
193:        const source = structuredClone(snapshot), { result, milliseconds } = dispatch(source, { type: 'END_WEEK' }, stage, index);
194:        const hash = createHash('sha256').update(JSON.stringify(result)).digest('hex');
195:        if (row.resultSha256 === null) row.resultSha256 = hash; else assert.equal(hash, row.resultSha256, JSON.stringify(context));
196:        return milliseconds;
197:      };
198:      row.cold = sample('cold', null);
199:      for (let index = 0; index < 32; index++) row.warmups.push(sample('warmup', index));
200:      for (let index = 0; index < 200; index++) row.samples.push(sample('measured', index));
201:      const sorted = [...row.samples].sort((a, b) => a - b);
202:      row.median = (sorted[99] + sorted[100]) / 2; row.p95 = sorted[Math.floor(0.95 * sorted.length)]; row.max = sorted[199];
203:      persist(); process.stdout.write('E2A_MAIN_CHECKPOINT ' + JSON.stringify({ ...row, warmups: row.warmups.length, samples: row.samples.length }) + '\n');
204:    }
205:    report.oracleSha256After = oracleHash(); assert.equal(report.oracleSha256After, oracleSha256);
206:    report.met = report.rows.every(row => row.median !== null && row.median < 50);
207:    report.status = 'complete'; report.utcEnd = new Date().toISOString(); persist();
208:    process.stdout.write('E2A_MAIN_TICK ' + JSON.stringify(report) + '\n'); return report;
209:  } catch (error) {
210:    report.status = 'failed'; report.utcEnd = new Date().toISOString(); report.oracleSha256After = oracleHash();
211:    report.diagnostic ??= { ...context, utc: report.utcEnd, errorCode: null, error: error instanceof Error ? { name: error.name, message: error.message, stack: error.stack } : String(error) };
212:    persist(); process.stdout.write('E2A_MAIN_DIAGNOSTIC ' + JSON.stringify(report.diagnostic) + '\n'); throw error;
213:  }
214:}
215:
216:export const E2B2_BASE = '2fdff2207835a671d79148fab1f1e50530054825';
217:export const E2B2_TREE = '94f8968bf71bfd3d7ce5ca95e748078d98d964fa';
218:// Detached v18 input, identical at the comparison base and candidate. No E3 command is fabricated.
219:export function behaviourCheckpoint(): S {
220:  const s = mainFixture('hall-39', 100), week = s.city.world.week;
221:  const posts = [['field-1', 'farm'], ['plain-2', 'workshop'], ['service-1', 'town-hall'], ['slum-1', 'drug-store']] as const;
222:  for (const [tileId, typeId] of posts) s.city.tiles.find(t => t.id === tileId)!.building = { typeId, level: 1, workers: 0, enabled: true };
223:  for (const [i, n] of s.npcs.entries()) {
224:    Object.assign(n.character.relationshipToPlayer, { affection: 80, attraction: 80 });
225:    Object.assign(n.life, { mind: i % 2 ? 100 : 0, stress: 20, working: true });
226:    n.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
227:    n.interaction = core.createNpcInteraction();
228:    const letGo = i % 5 === 4, lead = letGo ? 75 : [25, 50, 75][i % 3];
229:    n.ntr = { ...core.emptyNtr(), regulars: [
230:      { id: 'r1', name: 'Aldric', socialClass: 'makers' }, { id: 'r2', name: 'Bram', socialClass: 'free' },
231:      { id: 'r3', name: 'Corwin', socialClass: 'merchants' }],
232:    lanes: [{ id: 'strangers', live: 25, core: 20 }, { id: 'r1', live: lead, core: lead },
233:      { id: 'r2', live: 10, core: 5 }, { id: 'r3', live: 0, core: 0 }],
234:    lastTier: lead === 75 ? 'corrupted' : lead === 50 ? 'willing' : 'curious', letGo,
235:    choice: letGo ? null : 'peek', discovered: [], confrontations: letGo ? [] : Array.from({ length: 5 }, (_, j) => ({
236:      id: 'prior-' + i + '-' + j, laneId: 'r1' as const, kind: 'encounter' as const, week: week - 5 + j })) };
237:    const encounter = i % 2 === 1;
238:    n.ntr.planned = { week, kind: encounter ? 'encounter' : 'harassment', laneId: 'r1',
239:      venue: encounter ? 'slum' : 'post', part: 'mouth', absent: encounter };
240:    n.postTileId = null;
241:  }
242:  for (const [i, npcIndex] of [0, 1, 4, 5].entries()) s.npcs[npcIndex].postTileId = posts[i][0];
243:  assert.equal(core.isLiveCharacterLifeSessionState(s), true, 'E2B2 bounded behaviour input is a complete valid checkpoint.');
244:  assert.equal(onRouteCount(s), 100);
245:  assert.equal(new Set(s.npcs.map(n => n.postTileId).filter(id => id !== null)).size, 4);
246:  return s;
247:}
248:

## origin/docs/codex-handoff:docs/codex-handoff/carry-over/p7e-e3-local/README.md

Blob 12d0652b3806605ef867fa893b022def912526f3; SHA256 fdd7ac157a15f90ae08e2cdef94c38c54a5070e816bcdb9d3d173e537fecf823

1:# E3 Step 0 handback
2:
3:**Open STEP0-HOLD.md first. Status: HOLD after read-only preflight.** Builder: **gpt-6.1-sol / xhigh**, TUF Windows, 2026-12-21.
4:
5:Folder: `C:/Users/ADMIN/.t3/local-drafts/p7e-e3/`. T3 Claude on TUF relays it under `docs/codex-handoff/carry-over/p7e-e3-local/`, add/overwrite only. This Builder did not commit, push, send a relay, create a PR or run the proposed runner.
6:
7:| Artifact | Purpose |
8:|---|---|
9:| STEP0-HOLD.md | Five owner decisions first; nine-item findings and actual check-only housekeeping |
10:| allowlist.json / p7e-e3-run.json | Identical24-path proposed union and required future execution settings; **unrun** |
11:| BEFORE-AFTER.md | Plan/extra path reasons; complete E3 RED/review-focus matrix; changed/protected pins; command/error/save/load sweep and eight uncovered routes |
12:| DETERMINISM.md / LINE-ESTIMATE.md | Exact salt/ordinal/seq/reload contracts, new save/log/template declarations and1,820-line split recommendation |
13:| SOURCE-PINS.md / source-index.json / SEARCH-*.txt | Numbered committed source/blobs, machine-readable source and whole-repo/all-packages/e2e/route search inventory |
14:| HOUSEKEEPING.json / PROCESS-CHECK.json / INSPECTION-LOG.json | Original check-only command and inventory evidence |
15:| HOUSEKEEPING-FOLLOWUP.json / housekeeping-precheck.cjs | Historical dependency verification and resolved duplicate Playwright bin-provider finding |
16:| HOUSEKEEPING-REMOVAL.json | Current result: worktree removed, branch -d refused,118,105,540 logical bytes reclaimed; no new checker |
17:| FINAL-VERIFICATION.json / SHA256SUMS.txt | Artifact/config and final Git/environment checks; LF SHA-256 manifest covering every other delivered file, including read-only inspection scripts |
18:
19:## Binding inputs
20:
21:Main `618a0e9372e9496bcb6b5d7858adf40031d12794`, tree `a1132ace5cf36de7ed63fcad214ec5ec3c6b8628`; E3 brief `47bb3b2079cc4b8733f08771ef6353317d60c38d`. Plan blob `0239e78b5a3db1268b4e355924bc60a2d9c23118` (SHA-256 `54483fd853530257baa9a81db390b9607c70fc086044699ea23cdf90bcfd35bb`), spec v0.10 blob `b176fd1d21abcc8dcbbef8cb02850f52f4037e39`. Origin/main matches the brief. AGENTS.md Hard Laws and §§4–6 read. All E2b.2 briefs and prior Step0/config/helper context read.
22:
23:E2 already resolves Intervene/Peek/Sharing, cards/catch, absences/35% letGo skip/70% working skills. E3 must expose commands and fill the remaining consent/refusal/relationship/body/venue hooks. The owner decisions are specific: extra paths and one optional pending venue/log enum extension; uncovered imported/pending routes and Player extra ordinal; timing comparison base; split above1,500 lines; eventual cleanup. Standing approval of the earlier plan is acknowledged; it does not resolve these new choices or cancel this brief's explicit Step0 HOLD.
24:
25:## Read lessons; no later-stage action performed
26:
27:1. RED must compile: typecheck exit0 before its run, use unknown/reflection for not-yet-existing exports and public dispatcher strings so missing product modules do not cause a setup/typecheck failure. Exact assertions only. Keep all old controls; never change an accepted RED assertion without a release.
28:2. Keep existing BOM/line endings during later edits; pin committed Git blobs rather than comparing CRLF working bytes. Draft output is UTF-8/LF, no blank final line. Oracle line-ending repair from E2b.2 is context only; this turn performs **no deletion or repair**.
29:3. Every written NPC must own its copy before any write (R-038). Preserve all Earlier body records. Two failed fixes on the same issue end in HOLD; no unapproved refactor/timeout/threshold/salt/golden changes.
30:4. Quiet30/50 runs only immediately before later timing; retain cold/32 warm-ups/200 samples and across60's600000ms timeout. One permitted timing rerun must have a new label. Do not add unrelated archive checks.
31:5. Builder evidence is relayed by T3 Claude to the mailbox, add/overwrite only. No evidence branch, checkout, install, product/test edit, test, build, server, stash/reset/clean, commit or push in Step0. The only repository metadata mutation was the explicitly permitted fetch.
32:
33:## Retained environments and item9 follow-up
34:
35:Tân approved deletion if clean, verbatim **"ok"**. T3 Claude independently resolved the Playwright shim finding as standard npm-generated output for direct devDependency `@playwright/test`, then instructed one status/ancestry retry and the two exact cleanup commands. Both checks exited0; status was empty. No new checker was written.
36:
37:`git worktree remove C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2` exited0. `git branch -d feat/p7e-e2b2-ntr-behaviour` then exited1: `error: the branch 'feat/p7e-e2b2-ntr-behaviour' is not fully merged`. Work stopped, branch retained; no force deletion or retry. Regular folder content before removal118,105,540 bytes /6,684 files → after0 bytes /0 files: **118,105,540 logical bytes reclaimed**. Five dangling npm workspace junctions/directories remain untouched. See STEP0-HOLD.md item9 and HOUSEKEEPING-REMOVAL.json. FINAL-VERIFICATION.json and prior checker files are historical pre-removal evidence.
38:
39:Main clone and unrelated city worktree are retained and untouched. E2b.2's local-drafts delivery is retained and untouched. The planned E3 worktree is absent; delivery/runner is not created. No product, test, save-round-trip, benchmark or CI PASS is claimed.
40:
41:Next action (under two minutes): relay the successful worktree removal and exact branch refusal; retain the local branch and dangling junctions.
42:

## origin/main:packages/simulation/src/npc-bonds-week.ts

Blob 3db7f89ba1ed959270c4fe19b1ba90eda1873fea; SHA256 71a85d1161d2db1e2461ea74c295bb454ef9b95c3b9f38bcd07fc35952c35516

1:import {
2:  buildingWorkerCap, intentScores, NPC_BONDS, NPC_INTERACTION, npcLifeRandom,
3:  type CharacterLifeSessionState, type InteractionReport, type NpcBond, type NpcWorldSessionState, type WorldNpc,
4:} from '@haven/core';
5:
6:const clamp = (value: number) => Math.min(100, Math.max(0, Math.trunc(value)));
7:const byId = (a: WorldNpc, b: WorldNpc) => a.character.id < b.character.id ? -1 : a.character.id > b.character.id ? 1 : 0;
8:
9:// The caller owns the detached closing session. Drives precede all intent scores.
10:export function runNpcDrives(session: CharacterLifeSessionState): void {
11:  for (const npc of [...session.npcs].sort(byId)) {
12:    npc.character.needs.intimacy = clamp(npc.character.needs.intimacy - NPC_BONDS.drives.needDecay);
13:    npc.character.needs.recognition = clamp(npc.character.needs.recognition - NPC_BONDS.drives.needDecay);
14:    npc.character.emotions.joy = clamp(npc.character.emotions.joy - NPC_BONDS.drives.emotionEase);
15:    npc.character.emotions.sadness = clamp(npc.character.emotions.sadness - NPC_BONDS.drives.emotionEase);
16:  }
17:}
18:
19:export function runIntentStep(session: CharacterLifeSessionState, input: { week: number; seed: number }): { requests: string[]; unasked: string[] } {
20:  const candidates: { npc: WorldNpc; score: number }[] = [];
21:  for (const npc of [...session.npcs].sort(byId)) {
22:    const scores = intentScores(session, npc);
23:    const highest = Math.max(...scores.map(row => row.score));
24:    const tied = scores.filter(row => row.score === highest);
25:    const chosen = !npc.life.working ? scores.find(row => row.id === 'rest')! : tied.length === 1 ? tied[0]
26:      : tied[Math.floor(npcLifeRandom(input.seed, `intent:${input.week}:${npc.character.id}`)() * tied.length)];
27:    const venueHobby = npc.life.hobbies.find(hobby => session.city.tiles.some(({ building }) => building !== null &&
28:      building.enabled && NPC_BONDS.venues[building.typeId] === hobby && building.workers === buildingWorkerCap(building.typeId, building.level)));
29:    const hobby = chosen.id === 'hobby' ? venueHobby ?? npc.life.hobbies[input.week % npc.life.hobbies.length] : null;
30:    npc.intent = { id: chosen.id, week: input.week, hobby, factors: chosen.top };
31:    const outcomes = NPC_BONDS.outcomes;
32:    switch (chosen.id) {
33:      case 'rest': npc.life.stress = clamp(npc.life.stress + outcomes.restStress); break;
34:      case 'hobby':
35:        npc.life.stress = clamp(npc.life.stress + outcomes.hobbyStress);
36:        npc.character.emotions.joy = clamp(npc.character.emotions.joy + outcomes.hobbyJoy);
37:        break;
38:      case 'socialise': npc.character.needs.recognition = clamp(npc.character.needs.recognition + outcomes.socialiseRecognition); break;
39:      case 'seekNpcPartner':
40:        npc.life.arousal = clamp(npc.life.arousal / outcomes.partnerArousalDivisor);
41:        npc.character.needs.intimacy = clamp(npc.character.needs.intimacy + outcomes.partnerIntimacy);
42:        break;
43:      case 'seekPlayer':
44:        if (!npc.ntr.letGo && npc.household.notice === null) candidates.push({ npc, score: chosen.score });
45:        break;
46:    }
47:  }
48:  candidates.sort((a, b) => b.score - a.score || byId(a.npc, b.npc));
49:  const requests = candidates.slice(0, NPC_INTERACTION.requests.perWeek).map(({ npc }) => {
50:    npc.household.notice = 'request';
51:    return npc.character.id;
52:  });
53:  return { requests, unasked: candidates.slice(NPC_INTERACTION.requests.perWeek).map(({ npc }) => npc.character.id) };
54:}
55:
56:export function dropNpcBonds(session: NpcWorldSessionState, id: string): void {
57:  session.bonds = session.bonds.filter(bond => bond.a !== id && bond.b !== id);
58:}
59:
60:function met(a: WorldNpc, b: WorldNpc, week: number): boolean {
61:  return a.household.home === b.household.home || (a.intent?.week === week && b.intent?.week === week &&
62:    a.intent.id === 'hobby' && b.intent.id === 'hobby' && a.intent.hobby !== null && a.intent.hobby === b.intent.hobby);
63:}
64:
65:const pairOrder = (a: NpcBond, b: NpcBond) => a.a < b.a ? -1 : a.a > b.a ? 1 : a.b < b.b ? -1 : a.b > b.b ? 1 : 0;
66:const pairKey = (a: string, b: string) => JSON.stringify([a, b]);
67:
68:export function runBondStep(session: CharacterLifeSessionState, input: { week: number; seed: number }): NonNullable<InteractionReport['bonds']> {
69:  const rules = NPC_BONDS.bonds, ordered = [...session.npcs].sort(byId);
70:  const npcs = new Map(ordered.map(npc => [npc.character.id, npc]));
71:  const minds = new Map(ordered.map(npc => [npc.character.id, npc.life.mind]));
72:  const before = new Map(session.bonds.map(bond => [pairKey(bond.a, bond.b), { ...bond }]));
73:  const degree = new Map(ordered.map(npc => [npc.character.id, 0]));
74:  for (const bond of session.bonds) {
75:    degree.set(bond.a, degree.get(bond.a)! + 1);
76:    degree.set(bond.b, degree.get(bond.b)! + 1);
77:  }
78:  const pairs: [string, string][] = [];
79:  for (let i = 0; i < ordered.length; i++) for (let j = i + 1; j < ordered.length; j++) {
80:    const a = ordered[i], b = ordered[j];
81:    if (!before.has(pairKey(a.character.id, b.character.id)) && met(a, b, input.week)) pairs.push([a.character.id, b.character.id]);
82:  }
83:  const random = npcLifeRandom(input.seed, `bond-meet:${input.week}`);
84:  for (let i = pairs.length - 1; i > 0; i--) {
85:    const j = Math.floor(random() * (i + 1));
86:    [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
87:  }
88:  const added = new Map<string, number>();
89:  for (const [a, b] of pairs) {
90:    if (degree.get(a)! >= rules.maxPerNpc || degree.get(b)! >= rules.maxPerNpc ||
91:      (added.get(a) ?? 0) >= rules.newPerWeek || (added.get(b) ?? 0) >= rules.newPerWeek) continue;
92:    session.bonds.push({ a, b, closeness: rules.startCloseness, rivalry: 0, lovers: false, since: input.week });
93:    degree.set(a, degree.get(a)! + 1); degree.set(b, degree.get(b)! + 1);
94:    added.set(a, (added.get(a) ?? 0) + 1); added.set(b, (added.get(b) ?? 0) + 1);
95:  }
96:  for (const bond of session.bonds) {
97:    if (!before.has(pairKey(bond.a, bond.b))) continue; // First meetings do not drift again this week.
98:    const a = npcs.get(bond.a)!, b = npcs.get(bond.b)!;
99:    const shared = a.life.hobbies.some(hobby => b.life.hobbies.includes(hobby));
100:    bond.closeness = clamp(bond.closeness + (met(a, b, input.week) ? rules.met + (shared ? rules.sharedHobby : 0) : rules.notMet));
101:    const jealous = [a, b].every(npc => !npc.ntr.letGo && npc.character.emotions.jealousy >= rules.rivalJealousy.jealousyMin &&
102:      npc.character.relationshipToPlayer.affection >= rules.rivalJealousy.affectionMin);
103:    const gap = Math.abs(minds.get(bond.a)! - minds.get(bond.b)!) >= rules.rivalMind.gap;
104:    const rise = (jealous ? rules.rivalJealousy.add : 0) + (gap ? rules.rivalMind.add : 0);
105:    bond.rivalry = clamp(bond.rivalry + (rise > 0 ? rise : rules.rivalDecay));
106:    if (bond.lovers && bond.closeness < rules.lovers.endBelow) bond.lovers = false;
107:  }
108:  const paired = new Set(session.bonds.filter(bond => bond.lovers).flatMap(bond => [bond.a, bond.b]));
109:  const canonical = [...session.bonds].sort(pairOrder);
110:  for (const bond of canonical) {
111:    if (bond.lovers || bond.closeness < rules.lovers.closenessMin || paired.has(bond.a) || paired.has(bond.b) ||
112:      npcs.get(bond.a)!.interaction.weeksNeglected < rules.lovers.neglectMin || npcs.get(bond.b)!.interaction.weeksNeglected < rules.lovers.neglectMin) continue;
113:    if (npcLifeRandom(input.seed, `lovers:${input.week}:${bond.a}:${bond.b}`)() < rules.lovers.chancePercent / 100) {
114:      bond.lovers = true;
115:      paired.add(bond.a); paired.add(bond.b);
116:    }
117:  }
118:  const events: NonNullable<InteractionReport['bonds']> = [];
119:  for (const bond of canonical) {
120:    const old = before.get(pairKey(bond.a, bond.b));
121:    const add = (kind: typeof events[number]['kind']) => events.push({ a: bond.a, b: bond.b, kind });
122:    if ((old?.closeness ?? 0) < rules.bands.friend && bond.closeness >= rules.bands.friend) add('friend');
123:    if ((old?.closeness ?? 0) < rules.bands.closeFriend && bond.closeness >= rules.bands.closeFriend) add('closeFriend');
124:    if ((old?.rivalry ?? 0) < rules.bands.rival && bond.rivalry >= rules.bands.rival) add('rival');
125:    if (!old?.lovers && bond.lovers) add('lovers');
126:    else if (old?.lovers && !bond.lovers) add('loversEnded');
127:  }
128:  session.bonds = session.bonds.filter(bond => bond.closeness !== 0 || bond.rivalry !== 0);
129:  const pull = new Map<string, number>();
130:  for (const bond of session.bonds) {
131:    if (bond.closeness < rules.mindPull.closenessMin) continue;
132:    const delta = Math.sign(minds.get(bond.b)! - minds.get(bond.a)!) * rules.mindPull.step;
133:    pull.set(bond.a, (pull.get(bond.a) ?? 0) + delta);
134:    pull.set(bond.b, (pull.get(bond.b) ?? 0) - delta);
135:  }
136:  for (const npc of ordered) {
137:    const delta = pull.get(npc.character.id);
138:    if (delta !== undefined) npc.life.mind = clamp(minds.get(npc.character.id)! + delta);
139:  }
140:  return events;
141:}
142:

## origin/docs/codex-handoff:docs/codex-handoff/carry-over/p7e-e3b-local/p7e-e3b-run.json

Blob deda39c91ae804cb38c07b41dc5a4ccd0a4286c2; SHA256 60082109638532d012ad675341526f8a13270accb7350de58746fd7f5df642da

1:{
2:  "quietMeanMax": 30,
3:  "quietPeakMax": 50,
4:  "quietRounds": 12,
5:  "quietIntervalSec": 300,
6:  "worktree": "C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e3b",
7:  "branch": "feat/p7e-e3b-ntr-consent-body",
8:  "delivery": "C:/Users/ADMIN/.t3/local-drafts/p7e-e3b/delivery/runner",
9:  "base": "2fdff2207835a671d79148fab1f1e50530054825",
10:  "allowlist": [
11:    "packages/core/src/interaction/rules.ts",
12:    "packages/simulation/src/npc-interaction-command.ts",
13:    "packages/core/src/interaction/types.ts",
14:    "packages/core/src/interaction/invariants.ts",
15:    "packages/core/src/data/npc-interaction.json",
16:    "packages/core/src/data/validate.ts",
17:    "packages/core/src/interaction/__tests__/npc-interaction-data.test.ts",
18:    "packages/simulation/src/__tests__/npc-interaction-consent.test.ts",
19:    "packages/simulation/src/__tests__/npc-interaction-week.test.ts",
20:    "packages/simulation/src/__tests__/npc-ntr-c14.test.ts",
21:    "packages/simulation/src/__tests__/npc-ntr-hooks.test.ts",
22:    "packages/simulation/src/__tests__/npc-ntr-command.test.ts",
23:    "packages/simulation/src/__tests__/guard-bot/commands.ts",
24:    "packages/simulation/src/__tests__/guard-bot-self.test.ts",
25:    "packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts"
26:  ]
27:}
28:

## origin/docs/p7-npc-design:docs/superpowers/plans/2026-12-17-p7e-ntr-route.md

Blob ede772f09e9ca71a6f4d76904abf4a89727342b5; SHA256 633acbdecc201a7161adf92203b50092a37a65e8407455f05b28f7cf68583cb8

1:# P7-E NTR Route Implementation Plan
2:
3:> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.
4:
5:**Goal:** NPCs who live outside the Mansion and are close to the Player can be pulled toward named men of the city through harassment and encounters, tracked per man as Live/Core lanes, warned a week ahead, answered by Intervene/Watch, Confrontation, a Boundaries grid or Let her go, and recorded on a new Body history tab.
6:
7:**Architecture:**
8:- **Data and state (E1):** one new data file `npc-ntr.json`; each NPC gets `ntr` and `body` (new last keys of `WorldNpc`); the Brothel becomes a buildable building. E1 defines the full v18 shape, so the ruleset moves once (17 → 18) with `upgrade-v17.ts`, and v14–v16 chain through it.
9:- **End Week (E2):** a new step `runNtrStep` inside `runInteractionWeek`, after the P7-D bond and arc steps, in spec §12 order; absences and the distracted cut read `ntr` where the post bonus is built.
10:- **Commands (E3):** `NTR_CHOOSE`, `NTR_CONFRONT`, `NTR_BOUNDARY`, `NTR_LET_GO`; the Corrupted and let-go rules hook into the existing consent, request, neglect and arc code; Date gains the Brothel venue.
11:- **UI (E4):** an "Outside" block on the NPC sheet, a Boundaries grid, a Body history tab, report lines and the Brothel in the build menu.
12:
13:**Tech Stack:** TypeScript, Svelte 5, Vite, Vitest, Playwright, IndexedDB (DATA-01). No new dependencies.
14:
15:**Spec:** `docs/superpowers/specs/2026-12-17-p7e-ntr-route-design.md` v0.5 on `docs/p7-npc-design` at `a005eb2`, G1 approved by Tân, 2026-12-17, verbatim: "Duyệt P7-E". Direction: `2026-11-17-p7-npc-direction.md` v0.5.
16:
17:**Plan approval:** the owner (Tân) approved this plan on 2026-12-17, verbatim: "Duyệt plan, giao E1 (Recommended)". This includes the plan's own calls (Decisions 1–13, including 12 style from existing preference/flaw and 13 Brothel in E1, the one ruleset bump 17 → 18 in E1, the per-PR allowlist and Review Focus 1–5).
18:
19:**Base:** `main` `d363679` (MAINT-01 #140).
20:
21:---
22:
23:## Global Constraints
24:
25:- **LAW-02:** core and simulation stay pure TypeScript; the UI reads state and dispatches commands only.
26:- **LAW-03:** every draw uses `npcLifeRandom(worldSeed, <salt>)` with the salts in Decision 4; no existing stream changes; reload between commands gives the same next result; End Week for 100 NPCs stays under 50 ms per tick. A save with no NPC on the route gives byte-identical End Week results to `main` apart from the new keys.
27:- **LAW-04:** a refused or invalid command changes nothing; every stat and lane value is an integer in [0, 100]; the Decision 3 invariants hold after every command and every End Week.
28:- **LAW-06:** ruleset `tile-society-18`; a v17 save upgrades through `upgrade-v17.ts` with the Decision 5 defaults and no other change; v14–v16 saves chain through it in every load path that upgrades today; older checkpoints keep their current refusal.
29:- **Data:** every number TRIAL and in `npc-ntr.json` (Brothel cost in `buildings.json`), none in code; validator errors `npc-ntr.json#<path>: <rule>`; JSON imports use `with { type: 'json' }`.
30:- **Copy:** English only, ledger style, short and non-graphic; act labels short and clinical; public text never names other games; tiers have text labels, never colour alone.
31:- **UI:** PC first; e2e at 1280 and 1600; existing 320/375 tests keep passing; every new control has a keyboard path and a disabled reason; first download stays under 200,000 B gzip (new UI goes in the lazy NPC sheet and report chunks); the E09 focus-ring audit covers every new button.
32:- **Tests:** RED before product edits (Claude dry-runs RED at the base); no assertion, value, timeout or threshold loosened; a new per-test timeout is an owner decision.
33:- **Step 0:** every PR starts with a read-only preflight HOLD listing every existing test, fixture, pin, literal or file outside the allowlist it changes, file:line before → after, each line pinned with `git show origin/main:<file> | sed -n`.
34:- **Gates** at the exact head on a quiet machine: `git diff --check origin/main...HEAD`, lint, typecheck, `check:architecture`, `test:architecture`, `npm test`, build; then `CI=1 npm run test:smoke` in the same shell. Builder runs tests only through `_shared/haven-run.cjs`.
35:- **Evidence (AGENTS.md §6):** `docs/verification/p7e-e<N>-pr<M>/`; `SHA256SUMS.txt` covers every file except itself.
36:- **Merge:** rebase each PR onto the latest main and re-run gates and smoke at the rebased head before G5. Only dot or Tân merges.
37:
38:## Decisions
39:
40:1. **Data** `packages/core/src/data/npc-ntr.json`, validated by `validateNpcNtr` in `data/validate.ts`, exported as `NPC_NTR` from `core/src/ntr/catalog.ts`. Percent values are integers; a chance is drawn as `draw < percent / 100`.
41:   ```
42:   { "marker": "TRIAL",
43:     "gate": { "bondMin": 40 },
44:     "tiers": { "curious": 25, "willing": 50, "corrupted": 75 },
45:     "coreSharePercent": 25, "settlePerWeek": 2,
46:     "neglectThresholds": { "veryClose": [80, 4], "close": [60, 6], "warm": [40, 10] },
47:     "plan": { "tierPercent": { "pure": 10, "curious": 20, "willing": 30, "corrupted": 45 },
48:               "perNeglectWeekPercent": 3, "corruptionDivisor": 10, "arousalDivisor": 20, "capPercent": 70,
49:               "encounterPercent": { "pure": 0, "curious": 50, "willing": 70, "corrupted": 85 }, "laneWeightBonus": 10 },
50:     "regulars": { "max": 3, "familiarFacePercent": 30,
51:                   "classWeights": { "tavern": { "merchants": 3, "luminaries": 3, "free": 1, "makers": 1, "bound": 1 },
52:                                     "brothel": { "makers": 3, "bound": 3, "free": 1, "merchants": 1, "luminaries": 1 },
53:                                     "slum":    { "makers": 3, "bound": 3, "free": 1, "merchants": 1, "luminaries": 1 } },
54:                   "names": ["Aldric", "Bram", "Corwin", "Dagny", "Edric", "Fenn", "Garrett", "Halvard", "Ivo", "Jory",
55:                             "Kester", "Lorne", "Merrick", "Niall", "Osric", "Pell", "Quill", "Roald", "Sten", "Tobin"] },
56:     "intervene": { "basePercent": 70, "perTierPercent": 15, "trustDivisor": 5, "clamp": [10, 90], "successLive": -5 },
57:     "outcomes": { "harassment": { "live": 4, "neglectLive": 2, "pureStress": 3, "arousal": 10 },
58:                   "encounter":  { "live": 6, "sexExp": [5, 10], "lightShame": 5, "darkCorruption": 1, "cityCorruptionCapPerWeek": 3 } },
59:     "tierBehaviour": { "curious":   { "consent": -5,  "affectionPerWeek": -1, "respectPerWeek": 0 },
60:                        "willing":   { "consent": -10, "affectionPerWeek": -1, "respectPerWeek": 0, "jealousyPercent": 50 },
61:                        "corrupted": { "consent": -20, "refusePercent": 25, "affectionPerWeek": -2, "respectPerWeek": -1, "skipPercent": 25 } },
62:     "letGo": { "skipPercent": 35, "distractedBonusPercent": 70 },
63:     "style": { "publicMin": 50,
64:                "preference": { "novelty": 15, "roleplay": 10, "privacy": -20, "tenderness": -10 },
65:                "flaw": { "proud": -10, "impatient": 5, "greedy": 5, "jealous": 0, "lazy": 0 },
66:                "coverPercent": 20, "showOff": { "joy": 10, "stress": -10 } },
67:     "gossip": { "closenessMin": 60, "percent": 25 },
68:     "pleas": [10, 7, 5, 3], "confrontationsMax": 5,
69:     "venues": ["tavern", "brothel", "slum"],
70:     "body": { "parts": { "hand": ["handjob"], "mouth": ["kissing", "oral", "swallow"], "breast": ["groped", "breastPlay"],
71:                          "vagina": ["groped", "fingering", "sex", "creampie"], "ass": ["groped", "anal"] },
72:               "intimacyAct": { "hand": "handjob", "mouth": "oral", "breast": "breastPlay", "vagina": "sex", "ass": "anal" },
73:               "harassmentParts": { "mouth": "kissing", "breast": "groped", "vagina": "groped", "ass": "groped" },
74:               "extras": { "mouth": ["swallow", 30], "vagina": ["creampie", 30] },
75:               "labels": { "handjob": "Handjob", "kissing": "Kissing", "oral": "Oral", "swallow": "Swallow", "groped": "Groped",
76:                           "breastPlay": "Breast play", "fingering": "Fingering", "sex": "Sex", "creampie": "Creampie", "anal": "Anal",
77:                           "earlier": "Earlier" } },
78:     "text": { "warning": { "harassment": "Someone keeps lingering near {name} at the {venue}.", "encounter": "{name} seems restless about the {venue}." },
79:               "excuse": ["{name} said she was helping at the {venue} late.", "{name} said she lost track of time.", "{name} said a friend needed her."],
80:               "event": { "harassment": "A man bothered {name} at the {venue}.", "encounter": "{name} spent the night with {man} at the {venue}." },
81:               "tierUp": { "curious": "{name}: \"Some of the men here look at me differently now.\"",
82:                           "willing": "{name}: \"I don't need you to wait up for me.\"",
83:                           "corrupted": "{name}: \"You were never there. They were.\"" },
84:               "stranger": "a stranger", "letGo": "{name} is no longer yours to keep. She goes where she likes." } }
85:   ```
86:   `bondMin` reads the integer mean of `relationshipToPlayer.affection` and `.attraction`. Lanes are ordered `strangers`, `r1`, `r2`, `r3`. `venue` "slum" means any Slum-ring tile. The style preference and flaw values replace spec call 6 (Decision 12).
87:2. **Types** in `core/src/ntr/types.ts`:
88:   ```
89:   type LaneId = 'strangers' | 'r1' | 'r2' | 'r3';
90:   type NtrTier = 'pure' | 'curious' | 'willing' | 'corrupted';
91:   type NtrEventKind = 'harassment' | 'encounter';
92:   type NtrVenue = 'post' | 'tavern' | 'brothel' | 'slum';
93:   interface NtrLane { id: LaneId; live: number; core: number }
94:   interface NtrRegular { id: Exclude<LaneId, 'strangers'>; name: string; socialClass: 'free' | 'makers' | 'luminaries' | 'merchants' | 'bound' }
95:   interface NtrPlanned { week: number; kind: NtrEventKind; laneId: LaneId; venue: NtrVenue; part: SexPart; absent: boolean }
96:   interface NtrConfrontation { id: string; laneId: LaneId; kind: NtrEventKind; week: number }
97:   interface NpcNtr {
98:     lanes: NtrLane[]; regulars: NtrRegular[]; sharing: { live: number; core: number }; pleas: number;
99:     planned: NtrPlanned | null; choice: 'intervene' | 'watch' | null; discovered: LaneId[];
100:     confrontations: NtrConfrontation[]; letGo: boolean; boundaries: Partial<Record<LaneId, { harassment: boolean; encounter: boolean }>>;
101:     lastTier: NtrTier }
102:   type NpcBody = Partial<Record<string, Partial<Record<string, Partial<Record<string, number>>>>>>; // part → act → partner → count
103:   ```
104:   `WorldNpc` gains `ntr: NpcNtr; body: NpcBody` after `secret`. Partner keys are `player`, `strangers`, `r1`–`r3`. `planned.absent` is true when she will miss work that week (an encounter, a Corrupted skip or a let-go skip). `discovered` lists lanes whose stage the Player has seen.
105:3. **Invariants** in `core/src/ntr/invariants.ts` (`isNpcNtr(raw, week)`, `isNpcBody(raw)`), wired into `validNpcList`: lanes ordered, `strangers` always present, one lane per regular and none without; `live ≥ core`; all values integers 0–100; `regulars.length ≤ 3`; `planned` only with `week` = current week + 1 or current week, only for an NPC outside the Mansion; `choice` only with `planned`; `confrontations.length ≤ 5`, each for an existing lane; `letGo` only when some lane's Core ≥ `tiers.corrupted` or Live ≥ it — checked at command time, stored as boolean; `boundaries` keys are existing lanes; `body` parts and acts are keys of `body.parts` plus `earlier`, partner keys known, counts positive safe integers.
106:4. **Seeded salts:** plan `ntr-plan:<week>:<npcId>`; regular draw `ntr-regular:<week>:<npcId>`; intervene `ntr-intervene:<week>:<npcId>`; cover `ntr-cover:<week>:<npcId>`; gossip `ntr-gossip:<week>:<npcId>`; refusal `ntr-refuse:<week>:<npcId>:<seq>`; skip `ntr-skip:<week>:<npcId>`; body extras `ntr-extra:<week>:<npcId>`; excuse pick `ntr-excuse:<week>:<npcId>`.
107:5. **Ruleset and upgrade (E1).** `tile-society-17` → `18` in `trial/society.ts`, `data/tuning.json`, `data/validate.ts`. New `persistence/src/upgrade-v17.ts` shaped like `upgrade-v16.ts`: each NPC gets `ntr` = `{ lanes: [{ id: 'strangers', live: 0, core: 0 }], regulars: [], sharing: { live: 0, core: 0 }, pleas: 0, planned: null, choice: null, discovered: [], confrontations: [], letGo: false, boundaries: {}, lastTier: 'pure' }` and `body` built from her counters: for each part with `sex.<part>.outsider` > 0, `body[part].earlier.strangers` = that count; for each part with `sex.<part>.player` > 0 (if present), `body[part].earlier.player` = that count; the counters stay. `generateNpc` gives new NPCs the same `ntr` and `body` from their generated counters. The Brothel: a full building definition in `buildings.json` (name "Brothel", operation "society", terrain town, maxLevel 1, maxWorkers 0, cost gold 8000 / wood 4000 / iron 2000, upkeep 1500 milli) and `reserved: false` in its tier entry; the `brothel` entry leaves `reservedNames` in `ui/src/society-view.ts`.
108:6. **End Week (E2)** inside `runInteractionWeek`, after the P7-D arc and secret steps and before lock clearing, NPC id order: (a) gate (spec §4); (b) resolve this week's `planned` with `choice` (spec §7, §7.1, §9.1); (c) gossip (§9.2); (d) tier behaviour and settling (§8, §5.2), tier-up lines; (e) plan next week (§6), including Corrupted and let-go skips into `planned.absent`. The post bonus code (`trial/items.ts:192`, `simulation/workshop-operation.ts:15`) skips an NPC whose `planned.week` = this week and `absent`, and scales a let-go NPC's skills by `distractedBonusPercent` / 100 (rounded down) when she works.
109:7. **Report.** `InteractionReport` gains optional `ntr: { npcId: string; line: 'warning' | 'excuse' | 'event' | 'tierUp' | 'confrontation' | 'letGo'; text: string }[]`, omitted when empty, so weeks without NTR keep their bytes.
110:8. **Commands (E3)** in new `simulation/src/npc-ntr-command.ts`, routed by `character-life-command.ts`, with `expectedRevision`:
111:   - `NTR_CHOOSE { npcId, choice: 'intervene' | 'watch' }` — 1 action point; codes `UNKNOWN_NPC`, `NO_EVENT`, `ALREADY_CHOSEN`, `NO_ACTION_POINTS`, `LET_GO`, `STALE_COMMAND`.
112:   - `NTR_CONFRONT { npcId, confrontationId, answer: 'plead' | 'allow' }` — no point; `plead` lowers that lane's Live by `pleas[min(pleas, 3)]` (floor Core) and `pleas` +1; `allow` sets that lane × kind allowed; codes `UNKNOWN_NPC`, `NO_CONFRONTATION`, `STALE_COMMAND`.
113:   - `NTR_BOUNDARY { npcId, laneId, kind, allowed }` — no point; refused `PENDING` while a P7-C refusal or notice is open; `UNKNOWN_LANE`, `LET_GO`.
114:   - `NTR_LET_GO { npcId }` — no point; `NOT_CORRUPTED` when no lane Live ≥ 75; `ALREADY_LET_GO`; clears confrontations and choice.
115:   - `NPC_ACTION` date gains optional `venue: 'tavern' | 'brothel'` (default tavern); brothel needs a built Brothel (`NO_VENUE`); no hobby match at the Brothel.
116:9. **Hooks (E3).** Consent: `consentChance` adds the tier's `consent` term for date and intimacy; at Corrupted an intimacy action first draws `refusePercent` (salt `ntr-refuse`) and on a hit takes the P7-C refusal path. Let go: date and intimacy refused `LET_GO`; requests, `weeksNeglected`, jealousy over the Player and the arc step skip her. Player intimacy writes `body[part][intimacyAct[part]].player` +1 and the extra act on its draw. Approved events raise `sharing` (Live + amount, Core + share) instead of the lane.
117:10. **Guard bot.** `simulation/src/__tests__/guard-bot/` gains the four commands, the Decision 3 invariants and, in the 500-seed run, a per-seed count of NPCs reaching each tier by week 40 (report only, no threshold).
118:11. **E2 split.** If E2 Step 0 shows more than about 1,500 changed lines, E2 splits into E2a (gate, lanes, regulars, planning, warnings, outcomes, body record) and E2b (tier behaviour, style, cover, gossip, confrontations, absences, distracted cut); the split is a Step 0 decision for the owner.
119:12. **Style score (replaces spec call 6).** No new traits: the generator's draws stay unchanged. The score is Mind + the NPC's `household.will.preference` and `household.will.flaw` values from Decision 1 `style`. This needs the owner's approval with the plan.
120:13. **Brothel in E1 (replaces spec §15 placement).** The single ruleset bump carries the Brothel catalog change, so the Brothel is buildable from E1; it becomes a venue in E2 and a date venue in E3. This needs the owner's approval with the plan.
121:
122:## File allowlist
123:
124:```
125:PR E1  core: data/npc-ntr.json (new), data/validate.ts (validateNpcNtr, ruleset 18), data/tuning.json, data/buildings.json (brothel),
126:       ntr/catalog.ts, types.ts, invariants.ts, body.ts (new: bodyFromCounters, addBody), world/npc.ts (keys, validators),
127:       world/npc-generator.ts (ntr, body), trial/society.ts (ruleset), index.ts
128:       persistence: upgrade-v17.ts (new), upgrade-v16.ts (chain), session-records.ts, character-life-save.ts, world-session-save.ts, index.ts
129:       ui: character-life-session.ts, world-npc-session.ts, world-session.ts (accept v17), society-view.ts (brothel not reserved)
130:       tests: new; fixtures/society-v18 (new); golden + path diff; edits approved at Step 0
131:PR E2  core: ntr/rules.ts (new: tiers, gate, chances, style, regular draw), trial/items.ts (absent, distracted)
132:       simulation: npc-ntr-week.ts (new), npc-interaction-week.ts (order), workshop-operation.ts (absent, distracted), trial/types.ts (report)
133:       tests: new + guard-bot invariants and tier counts; edits approved at Step 0
134:PR E3  core: interaction/rules.ts (tier consent term)
135:       simulation: npc-ntr-command.ts (new), npc-interaction-command.ts (date venue, refusal draw, let-go, body record), npc-interaction-week.ts
136:       (let-go skips), npc-bonds-week.ts and npc-arcs-week.ts (let-go skips), character-life-command.ts (routing)
137:       tests: new + guard-bot commands; edits approved at Step 0
138:PR E4  ui: npc-ntr-view.ts (new), NpcOutsideBlock.svelte (new), NpcBoundariesGrid.svelte (new), NpcBodyHistory.svelte (new),
139:       NpcSheet.svelte, npc-sheet-view.ts (body tab replaces per-part counters), report-letters.ts, SoloWeekReport.svelte, build menu, date venue picker
140:       tests: new unit + tests/e2e/npc-ntr.spec.ts (new), npc-bonds.spec.ts E09 list; edits approved at Step 0
141:```
142:
143:## Review Focus
144:
145:1. **Moving an NPC into the Mansion with a planned encounter.** The event is cancelled at the next End Week (gate closed), no Live is gained, her Core is unchanged and the warning does not resolve as an event (E2).
146:2. **Selling or releasing an NPC with lanes, confrontations and a pending choice.** Her action point spent on Intervene is not refunded; nothing of hers remains in reports after the sale week; invariants hold on the next save (E3).
147:3. **A v17 save whose NPC history counters are empty or very large.** `body` gets only non-zero "Earlier" rows, and counts above 1,000,000 round-trip unchanged (E1).
148:4. **A regular lane at Live 100 while every other lane is 0.** Her level is Corrupted, Let her go is offered, and after it the Player's Date returns `LET_GO` with the state byte-identical (E3).
149:5. **An approved cell with a warned event.** Watch and Leave run it as approved (Sharing rises, no lane change, no confrontation); Intervene still stops it (E3).
150:
151:---
152:
153:## PR E1 — Data, state, Brothel, ruleset 18
154:
155:### Task E1.0: Step 0 preflight (HOLD)
156:List every test, fixture, pin and literal E1 changes (`WorldNpc` key lists, ruleset 17 literals and `historicalSocietyRuleset`, v16/v15/v14 upgrade tests and path diffs, generator pins and hashes, building catalog pins and counts, reserved-building tests and UI labels, golden files, UI loaders), file:line before → after, plus any file outside the allowlist. Confirm that no existing generator draw changes. HOLD once.
157:
158:### Task E1.1: Data file and validator
159:**Files:** `core/src/data/npc-ntr.json`, `data/validate.ts`, `ntr/catalog.ts`; test `core/src/ntr/__tests__/npc-ntr-data.test.ts` (new).
160:**Produces:** `NPC_NTR`, `validateNpcNtr(raw: unknown): NpcNtrCatalog`, type `NpcNtrCatalog`.
161:- [ ] **Step 1: RED:** the file passes; a pin for every number and string in Decision 1; each malformed field fails with `npc-ntr.json#<path>: <rule>` (tiers not ascending, a percent outside 0–100, `clamp` reversed, a class or venue not known, fewer than 3 names or a duplicate name, a part not in `SexPart`, an act missing a label, `intimacyAct` naming an act not listed for its part, `pleas` empty or not descending, a text missing `{name}`).
162:- [ ] **Step 2:** run, expect FAIL (module missing). **Step 3:** implement. **Step 4:** GREEN; commit `feat(core): npc ntr data and validator`.
163:
164:### Task E1.2: State, invariants, body record, Brothel, ruleset 18 and upgrade
165:**Files:** per allowlist E1 except Task E1.1's; tests `core/src/ntr/__tests__/npc-ntr-state.test.ts` (new), `persistence/src/__tests__/upgrade-v17.test.ts` (new).
166:**Consumes:** `NPC_NTR`. **Produces:** the Decision 2 types and Decision 3 validators, `emptyNtr(): NpcNtr`, `bodyFromCounters(counters: Record<string, number>): NpcBody`, `addBody(body: NpcBody, part: SexPart, act: string, partner: string): void`, ruleset 18, `upgradeV17City`, `upgradeV17WorldSession`, `upgradeV17NpcWorldSession`, `upgradeV17Session(raw: unknown, week: number): CharacterLifeSessionState | null`, `V17_RULESET`.
167:- [ ] **Step 1: RED:**
168:  - `generateNpc` keeps every existing field byte-identical to `main` for 50 seeds × 3 sources and adds `ntr` = `emptyNtr()` and `body` = `bodyFromCounters(her counters)`;
169:  - each Decision 3 rule rejects its broken case (lanes out of order, missing `strangers`, a lane with no regular, Live below Core, 101, a fourth regular, `choice` without `planned`, a sixth confrontation, a confrontation for an unknown lane, an unknown body act or partner, a zero count);
170:  - the Brothel is buildable on a Slum tile with the Decision 5 cost and upkeep, and no longer shown as reserved;
171:  - a v17 save upgrades with only the Decision 5 fields added (path diff); v16, v15 and v14 saves with NPCs reach v18 through the chain; every load path accepts v17; a v13 save is still refused;
172:  - the round trip of 100 NPCs with 4 lanes, 5 confrontations and a full body record each is byte-identical and ≤ 1 MiB;
173:  - Review Focus 3.
174:- [ ] **Step 2:** run, expect FAIL. **Step 3:** implement; generate `society-v18/`; regenerate the golden once with the path diff (allowed: `npcs[*].ntr`, `npcs[*].body`, the brothel catalog entry, ruleset id).
175:- [ ] **Step 4:** GREEN; commit `feat(core): npc ntr state, body record, brothel and ruleset 18`.
176:
177:### Task E1.3: E1 gates and evidence (Global Constraints).
178:
179:---
180:
181:## PR E2 — End Week
182:
183:### Task E2.0: Step 0 preflight (HOLD): END_WEEK order tests and clone-count pins, interaction report shape tests, post bonus and workshop tests, tick budget test, guard-bot invariant list; decide the Decision 11 split.
184:
185:### Task E2.1: Gate, lanes, planning, outcomes, body record
186:**Files:** `ntr/rules.ts`, `npc-ntr-week.ts`, `npc-interaction-week.ts`, `trial/types.ts`; test `simulation/src/__tests__/npc-ntr-week.test.ts` (new).
187:**Produces:** `ntrTier(live: number): NtrTier`, `npcLevel(ntr: NpcNtr): { tier: NtrTier; laneId: LaneId }`, `onRoute(session, npc): boolean`, `planChancePercent(session, npc): number`, `runNtrStep(session, input: { week: number; seed: number }): InteractionReport['ntr']`.
188:- [ ] **Step 1: RED:** gate at bond 39/40 and Mansion vs Retainers' Hall; a gate-closed NPC gets no plan and settles; tier edges 24/25, 49/50, 74/75; plan chance hand-computed for a fixture (tier + neglect × 3 + Corruption / 10 + Arousal / 20, cap 70) and the draw repeat on reload; one plan per NPC; harassment while all lanes Pure, encounter share by tier; lane pick by Live + 10; a regular appears at the 30 % draw only below 3, with class by venue weights and a seeded name; warning text never contains the man; Leave outcomes exact (harassment +4, +2 when neglected past her threshold 4/6/10, Stress +3 while Pure, Arousal +10; encounter +6, Arousal 0, intimacy met, Sex-exp in [5, 10], shame +5 Light, Corruption +1 Dark capped +3 per week); Core gains 25 % (rounded down); settling −2 toward Core with no event; body record: harassment adds Groped (or Kissing on Mouth) for the lane's partner, encounter adds the part's act and the extra at its draw; Review Focus 1; determinism; 100 NPCs × 60 weeks under the tick budget; a save with nobody on the route gives `main`'s End Week result.
189:- [ ] **Step 2:** RED. **Step 3:** implement. **Step 4:** GREEN; commit `feat(simulation): ntr lanes, planning and outcomes`.
190:
191:### Task E2.2: Tier behaviour, style, discovery, absences
192:**Files:** `ntr/rules.ts`, `npc-ntr-week.ts`, `trial/items.ts`, `workshop-operation.ts`; test `simulation/src/__tests__/npc-ntr-behaviour.test.ts` (new).
193:**Produces:** `styleScore(npc: WorldNpc): number`, `isPublic(npc): boolean`.
194:- [ ] **Step 1: RED:** weekly affection and respect losses per tier, stopping at the bond gate; style score at 49/50 with each preference and flaw value; hidden events undiscovered unless Watch; Watch on a hidden event covered at the 20 % draw (excuse line, still undiscovered); public events always discovered; Watch on a public event adds Joy +10 and Stress −10; gossip from a friend at closeness 59/60 at 25 %; one confrontation per discovered unapproved event, capped at 5 (oldest dropped); none for undiscovered or approved events; encounter and Corrupted 25 % skip set `planned.absent`; an absent NPC gives no post skills that week; tier-up lines when the level rises; guard-bot invariants and per-seed tier counts.
195:- [ ] **Step 2:** RED. **Step 3:** implement. **Step 4:** GREEN; commit `feat(simulation): ntr tier behaviour, style and discovery`.
196:
197:### Task E2.3: E2 gates and evidence.
198:
199:---
200:
201:## PR E3 — Commands, hooks, Brothel date
202:
203:### Task E3.0: Step 0 preflight (HOLD): consent and refusal tests (P7-C), date command tests, request, neglect, jealousy and arc tests, command routing tests, guard-bot command list.
204:
205:### Task E3.1: Player commands
206:**Files:** `npc-ntr-command.ts`, `character-life-command.ts`, `npc-ntr-week.ts`; test `simulation/src/__tests__/npc-ntr-command.test.ts` (new).
207:**Produces:** the four Decision 8 commands.
208:- [ ] **Step 1: RED:** each command's effects and each error code with the state byte-identical; Intervene costs 1 point and resolves at 70 % − 15 % per tier above Pure + trust / 5 within [10, 90] (edges at trust 0/5), success −5 Live and no event; Watch costs 1 point and discovers; pleas −10, −7, −5, −3, −3 and never below Core; Allow sets the cell; approved events raise Sharing only; Let her go only from Live 75; Review Focus 2, 4 and 5.
209:- [ ] **Step 2:** RED. **Step 3:** implement. **Step 4:** GREEN; commit `feat(simulation): ntr player commands`.
210:
211:### Task E3.2: Hooks and the Brothel date
212:**Files:** `interaction/rules.ts`, `npc-interaction-command.ts`, `npc-interaction-week.ts`, `npc-bonds-week.ts`, `npc-arcs-week.ts`; test `simulation/src/__tests__/npc-ntr-hooks.test.ts` (new).
213:- [ ] **Step 1: RED:** consent terms −5/−10/−20 by tier on date and intimacy; at Corrupted the 25 % outright refusal uses the P7-C refusal path; a let-go NPC refuses date and intimacy with `LET_GO`, makes no request, gains no `weeksNeglected`, gives and takes no jealousy over the Player, and her arc does not advance; Talk, Praise, Discipline and Order rest still work on her; let-go skips at 35 % and her post skills at 70 % (rounded down); Player intimacy writes the body record; date at the Brothel needs a built Brothel (`NO_VENUE`) and has no hobby match; guard-bot command list and invariants after every command.
214:- [ ] **Step 2:** RED. **Step 3:** implement. **Step 4:** GREEN; commit `feat(simulation): ntr hooks and brothel date`.
215:
216:### Task E3.3: E3 gates and evidence.
217:
218:---
219:
220:## PR E4 — UI
221:
222:### Task E4.0: Step 0 preflight (HOLD): NpcSheet tests, History tab counter tests, report letter tests, build menu tests, date picker tests, first-download pins, E09 button list.
223:
224:### Task E4.1: Outside block, boundaries grid, Body history, report lines
225:**Files:** per allowlist E4; tests `ui/src/__tests__/npc-ntr-view.test.ts` (new), `tests/e2e/npc-ntr.spec.ts` (new).
226:**Produces:** `npcNtrView(session, npcId): { level: string | null; lead: string | null; lanes: { name: string; live: number; core: number; tier: string }[]; sharing: { live: number; core: number; tier: string }; warning: string | null; choices: { choice: 'intervene' | 'watch'; enabled: boolean; reason: string | null }[]; confrontations: { id: string; text: string }[]; letGo: { offered: boolean; done: boolean } }`, `npcBodyView(session, npcId): { parts: { id: string; name: string; tier: string; recorded: number; acts: { label: string; count: number; partners: string[] }[] }[] }`.
227:- [ ] **Step 1: RED:** before discovery the block shows only the last warning or excuse; after discovery the level, lead man and lane bars with a Core mark; Sharing bar with its tier label; Intervene and Watch with disabled reasons (no points, already chosen, let go); confrontation cards with Plead and Allow; the Boundaries grid (who × Harassment / Encounter) toggles cells; Let her go only at Corrupted with a confirm dialog, then a "let go" label; Body history grid of five parts with tier and recorded count, details page with Back to grid, previous and next, acts with counts and partners ("You", regular names, "Strangers") or "No recorded partners", empty image frames that read well with no image; the History tab no longer shows per-part sex counters; report lines grouped under the NPC; the Brothel in the Slum build list and the date venue picker; keyboard path; 1280 and 1600; E09 covers the new buttons; first download under 200,000 B; one 1280 screenshot each of the Outside block, the grid and Body history.
228:- [ ] **Step 2:** RED. **Step 3:** implement. **Step 4:** GREEN; commit `feat(ui): ntr outside block, boundaries and body history`.
229:
230:### Task E4.2: E4 gates and evidence.
231:
232:---
233:
234:## Corrections
235:
236:### Correction 1 (2026-12-17): Watch becomes Peek (spec v0.6 §7.2)
237:
238:Owner (Tân), 2026-12-17, verbatim: "Gộp vào P7-E (Recommended)" and "Arousal Player + có thể bị bắt gặp (Recommended)". Spec v0.6 replaces Watch with Peek. Approved with spec v0.6, verbatim: "Duyệt v0.6 (Recommended)".
239:
240:- **Decision 1 data:** add
241:  `"peek": { "playerArousal": 15, "caughtPercent": 15, "caughtMax": 3, "coverPerCatchPercent": 10, "stylePerCatch": 10,
242:             "spots": { "post": "a gap in the storeroom door", "tavern": "the back room", "brothel": "the wagon behind the Brothel", "slum": "a boarded window in the alley" } }`
243:  and texts `"peeked": "You watched through {spot}."`, `"caught": "{name} saw you watching."`. The validator requires a spot for every venue in `venues` plus `post`.
244:- **Decision 2 types:** `choice: 'intervene' | 'peek' | null`; `NpcNtr` gains `caught: number` (0–3) after `pleas`.
245:- **Decision 3 invariants:** `caught` is an integer 0–`caughtMax`.
246:- **Decision 4 salts:** add catch `ntr-caught:<week>:<npcId>`.
247:- **Decision 5 upgrade:** `emptyNtr()` and the v17 upgrade set `caught: 0`.
248:- **Decision 8 commands:** `NTR_CHOOSE { choice: 'intervene' | 'peek' }`.
249:- **Peek resolution (E2):** Player `needs.arousal` +15 (clamped) on any peeked event; on a hidden unapproved event the cover roll uses 20 % + 10 % × `caught` for a Light NPC, then the catch roll (15 %) raises `caught` (capped); a Dark NPC's style score adds 10 × `caught`; a public event is never caught; report lines `peeked` and `caught` (Decision 7 `line` gains both).
250:- **UI (E4):** the Peek button replaces Watch; after a Peek, the scene line and an empty image frame for the spot; `npcNtrView` gains `peek: { spot: string; line: string } | null`.
251:- **Tests:** E1.1 pins the new data and the missing-spot error; E1.2 rejects `caught` 4; E2.2 adds Player Arousal +15, the catch at 15 % with cap 3, cover +10 per catch (Light), style +10 per catch (Dark), and no catch on public or approved events; E3.1 renames Watch to Peek.
252:- The Activity tab idea (owner screenshots) goes to the back of the queue, not into P7-E.
253:
254:### Correction 2 (2026-12-17): five peek views (spec v0.7 §7.3)
255:
256:Owner (Tân), 2026-12-17: decision 21 (spec §2, verbatim there) and "Duyệt v0.7 (Recommended)".
257:- **Decision 1 data:** `peek` gains `"clearPercent": 50`, `"views": { "shadow": { "clear": false, "identifies": false, "playerArousal": 5 }, "blur": { "clear": false, "identifies": false, "playerArousal": 10 }, "both": { "clear": true, "identifies": true, "playerArousal": 15 }, "him": { "clear": true, "identifies": true, "playerArousal": 10 }, "her": { "clear": true, "identifies": false, "playerArousal": 15 } }` and `"spotCover": { "post": "shadow", "tavern": "blur", "brothel": "blur", "slum": "shadow" }`; `playerArousal` 15 from Correction 1 is removed. Texts per view: `"view": { "shadow": "Only shadows moved behind {spot}.", "blur": "Two shapes, blurred through {spot}.", "both": "You saw {name} and {man} clearly.", "him": "You saw {man} clearly, and part of {name}.", "her": "You saw {name} clearly; the man stayed half hidden." }`. The validator requires every `spotCover` value to be an obscured view and at least one clear view.
258:- **Decision 2 types:** `NpcNtr` gains `lastView: string | null` after `caught`; `discovered` gains a lane only when the view identifies the man; an obscured or unidentified view adds the confrontation with `laneId` kept internally and shown as "a man".
259:- **Decision 3 invariants:** `lastView` is null or a key of `peek.views`.
260:- **Decision 4 salts:** view `ntr-view:<week>:<npcId>`.
261:- **Decision 5:** `emptyNtr()` and the v17 upgrade set `lastView: null`.
262:- **E2.2 tests:** clear 50 % at the draw edge; public always clear; spot cover picks Shadow or Blur; clear view equal thirds; Arousal per view; identify rules; the confrontation text "a man" for unidentified views.
263:- **E4:** the scene shows the view line and an empty image frame for venue × view; `npcNtrView.peek` becomes `{ spot: string; view: string; line: string } | null`.
264:
265:### Correction 3 (2026-12-17): E1 Step 0 release
266:
267:Owner (Tân), 2026-12-17, verbatim: "Dùng withPlayer (Recommended)" and "Duyệt 86 file, sang RED (Recommended)".
268:- **Decision 5 body mapping:** the Player's earlier counts come from the existing key `withPlayer.<part>` (written at `simulation/src/npc-interaction-command.ts:69`); `sex.<part>.player` is read only when `withPlayer.<part>` is absent; the two are never summed; a present `withPlayer.<part>` wins even at zero; zero entries are omitted; the original counters stay. Exact tests cover the precedence.
269:- **E1 allowlist:** the 86 paths in the Builder's Step 0 `allowlist.json` (22 plan product paths, 45 existing tests, 6 new tests and baselines, 10 v18 fixtures, 3 golden and proof paths) and the before → after rows in its `BEFORE-AFTER.md`, with Corrections 1 and 2 folded into the new files. No new per-test timeout.
270:
271:### Correction 4 (2026-12-17): How it happened per part (spec v0.8)
272:
273:Owner (Tân), 2026-12-17, verbatim: "thêm vào cùng tính năng tính số lần quan hệ đối với từng bộ phận". Marriage ("Thêm cơ chế hôn nhân") is a new idea queued after P7-E, not in this plan.
274:- **Decision 2 type:** `NpcBody = Partial<Record<string, { acts: Partial<Record<string, Partial<Record<string, number>>>>; how: { together: number; cheating: number; shared: number } }>>`; a part entry exists only when it has a non-zero act; `how` keeps zeros.
275:- **Decision 3 invariants:** for every part, `together + cheating + shared` equals the sum of all act counts on that part; all are safe non-negative integers.
276:- **Decision 5:** `bodyFromCounters` puts Player "Earlier" counts into `how.together` and outsider "Earlier" counts into `how.cheating`; `addBody(body, part, act, partner, how: 'together' | 'cheating' | 'shared')`.
277:- **Writers (E2/E3):** Player intimacy → together; unapproved harassment or encounter → cheating; approved → shared.
278:- **Tests:** E1.2 adds the sum invariant (a broken sum is rejected) and the migration split; E2/E3 assert the `how` bucket of each write; E4 asserts the bar labels and counts.
279:- **E4:** `npcBodyView` parts gain `how: { together: number; cheating: number; shared: number }`; the details page shows the bar with text labels and counts (not colour alone).
280:
281:### Correction 5 (2026-12-17): Relationship tab (spec v0.9)
282:
283:Owner (Tân), 2026-12-17, verbatim: "Tab Relationship riêng (Recommended)"; Journal, moods and profile text: "Xếp sau P7-E (Recommended)" (queued).
284:- **E4 only, no state or save change:** the "Outside" block becomes a new Relationship tab on the NPC sheet with one card per bar (Player bond, each lane, Sharing, style hidden/public), each card showing Live, Core and the tier label, plus the Boundaries line and button; the warned event, Peek scene, confrontation cards and Let her go stay on this tab. `NpcOutsideBlock.svelte` in the E4 allowlist is renamed `NpcRelationshipTab.svelte`; `npcNtrView` gains `bond: { live: number; tier: string }` and `style: 'hidden' | 'public'`.
285:- E1–E3 are unchanged.
286:
287:### Correction 6 (2026-12-17): first-download budget raised to 250 KB
288:
289:E1 GREEN measured 203,425 B gzip against 198,881 B at base, which is over the 200,000 B cap. Owner (Tân), 2026-12-17, verbatim: "Nâng giới hạn", then "250 KB".
290:- **Global Constraints (UI):** the first download stays under **250,000 B gzip**. Every PR reports its delta against its base. A PR that brings the first download to 250,000 B or more is a HOLD. The +300 B per-PR growth stop from the E1 GREEN brief is withdrawn.
291:- AGENTS.md §2.3 changes from "< 200KB gzip" to "< 250KB gzip" in the next roadmap docs PR. That PR also carries the post-P7-E queue order. The owner merges it.
292:
293:### Correction 7 (2026-12-17): first-download test follows the 250 KB cap
294:
295:Owner (Tân), 2026-12-17, verbatim: "Cho sửa, thêm vào E1 (Recommended)".
296:- The E1 allowlist gains `tests/e2e/first-download.spec.ts` (87 paths). Only lines 7, 8 and 49 change: 200 KB → 250 KB, `BUDGET = 200_000` → `250_000`, and "under 200,000 B gzip" → "under 250,000 B gzip". No other assertion changes.
297:
298:### Correction 8 (2026-12-17): building-id pin in the observation test
299:
300:Owner (Tân), 2026-12-17, verbatim: "Cho sửa, chạy tiếp (Recommended)".
301:- The E1 allowlist gains `packages/simulation/src/__tests__/character-life-observation.test.ts`, making 88 paths. Only one change is allowed: append `'brothel'` to the exact building-id array at line 227. Step 0 missed this pin.
302:- If the rerun finds any further missed pin, the Builder collects all of them, with file:line, before → after and the reason for each, into one HOLD. It does not stop once per pin.
303:
304:### Correction 9 (2026-12-17): Astra round 1 fixes in E1
305:
306:Astra round 1 on PR #141 at `3ef56c3` (T3 mcp:b47e9e2c-a51e-411f-9a88-7bb386eb2e16): FAIL, four P2 and one P3. Owner (Tân), 2026-12-17, verbatim: "Sửa cả 5, Astra lần 2 (Recommended)".
307:- **F1 (P2), `packages/persistence/src/upgrade-v17.ts`:** reject a v17 (or v14–v16 chained) city that already holds a v18-only building (`brothel`) on the detached historical snapshot, before its ruleset changes. Regression: the migration refuses that checkpoint and the source bytes stay unchanged.
308:- **F2 (P2), `packages/core/src/ntr/body.ts` `addBody`:** build the new partner map, acts map and `how` record as fresh objects, then assign the finished part to `body[part]` once. Regressions: two acts that share one partner map only change the act that was written, and the sum invariant still holds; a failure in the final write leaves the body unchanged.
309:- **F3 (P2), `packages/core/src/ntr/invariants.ts` `isNpcNtr`:** when `letGo` is true, `choice` must be `null` and the confrontation list must be empty; `planned` stays independently valid. Regressions: both invalid combinations are rejected through the save validator.
310:- **F4 (P2), `packages/core/src/data/validate.ts` spotCover check:** a reference must be an own key of `peek.views` with `clear === false`. Regression: `"toString"` gives the error at `npc-ntr.json#peek.spotCover.<spot>`.
311:- **F5 (P3), `packages/core/src/ntr/__tests__/npc-ntr-state.test.ts` S002:** compare against the committed `generator-v17.json`: strip only `ntr` and `body` from each generated NPC and compare the rest directly for all 150 rows, without calling production `secretFor`.
312:- **Scope:** each fix and its regression stay inside the 88 approved paths. A fix that needs any other path, or changes a fixture, golden or value pin, is a HOLD with file:line and the reason. Tests are written first and fail at `3ef56c3` before the fix. No timeout changes. Then gates 1–7, full `CI=1` smoke and the size check run again at the new head, followed by the Tester run and Astra round 2.
313:
314:### Correction 10 (2026-12-17): Astra round 2 P3 moves to E2
315:
316:Astra round 2 on PR #141 at `0b47ce4` (T3 mcp:c0c22aa4-a7b5-4cd5-b5e4-e7338a0bf7cb): PASS, one nonblocking P3. `packages/persistence/src/__tests__/upgrade-v17.test.ts:278` re-encodes `state` and compares it with the string it just encoded, so it cannot fail; line 279 still checks the exact rejection. Owner (Tân), 2026-12-17, verbatim: "Sửa ở đầu E2, E1 gửi merge (Recommended)".
317:- E1 merges at `0b47ce4` unchanged.
318:- **E2 first step:** replace line 278 with a positive control: the same pending-choice and pending-confrontation cases with `letGo = false` must round-trip successfully. `upgrade-v17.test.ts` joins the E2 allowlist for this change only.
319:
320:### Correction 11 (2026-12-18): E2 Step 0 release, split into E2a and E2b
321:
322:E2 Step 0 HOLD (Builder `mcp:1e9ae442`, `p7e-e2/STEP0-HOLD.md`, main `e762c9d`): estimated 2,420 changed lines (E2.1 about 1,200, E2.2 about 1,220). Owner (Tân), 2026-12-18, verbatim: "Duyệt cả 5 theo A (Recommended)".
323:1. **Split (Decision 11).** E2 becomes two PRs. **E2a** = Task E2.1 (gate, lanes, regulars, planning, warnings, outcomes, body record) plus Correction 10 first and the Mansion-move prerequisite. **E2b** = Task E2.2 (tier behaviour, style, cover, gossip, confrontations, absences, distracted cut), based on main after E2a merges, with its own short Step 0 for any new pin.
324:2. **Scope.** The E2 allowlist is the 21 paths of the Step 0 `allowlist.json`, including three paths the plan named wrongly or left out: `packages/core/src/interaction/types.ts` (the report type; `simulation/src/trial/types.ts` does not exist), `packages/core/src/index.ts` (public export of the rules), and `packages/simulation/src/mansion-command.ts` (a successful move into the Mansion clears `planned` and `choice`; a failed move changes nothing). This replaces the "next End Week cancels" timing for Mansion moves.
325:   - **E2a paths (13):** `packages/core/src/ntr/rules.ts`, `packages/core/src/interaction/types.ts`, `packages/core/src/index.ts`, `packages/simulation/src/npc-ntr-week.ts`, `packages/simulation/src/npc-interaction-week.ts`, `packages/simulation/src/mansion-command.ts`, and tests `npc-ntr-week.test.ts` (new), `npc-interaction-week.test.ts`, `npc-interaction-simple.test.ts`, `mansion-command.test.ts`, `persistence/src/__tests__/upgrade-v17.test.ts` (Correction 10 only), `fixtures/p7e-e2-main-baseline.json` (new), `fixtures/p7e-e2-path-diff.ts` (new).
326:   - **E2b paths:** the rest of the 21 (`trial/items.ts`, `workshop-operation.ts`, `npc-ntr-behaviour.test.ts` new, the five guard-bot files) plus any E2a path it needs again.
327:3. **No-route contract.** A quiescent no-route save (no NTR state change pending: empty NTR or no pending event; Mansion, Hall bond 39 and mixed rosters; old body and history included) gives main's End Week result byte for byte. The oracle is `p7e-e2-main-baseline.json`, captured once at `e762c9d` before any product edit. For a closed-gate save with historical Live above Core, or a pending plan, only the specified NTR settling and cancellation fields may differ; legacy fields, body and report stay exact.
328:4. **Absence and draws.** The E1 save shape stays. Skip-only absence (Corrupted 25 %, let-go) comes from the approved NTR skip stream through one shared pure post helper, even when `planned` is null; `planned.absent` is set only when a real event exists, and no event is invented after a failed plan roll. The week and draw positions in Step 0 `DETERMINISM.md` are binding: post harassment uses the existing Slum class weights and the real post or Hall name. No new salt, number, catalog field or save key.
329:5. **Performance.** The criterion stays the quiet, warmed median under 50 ms per full End Week dispatch with 100 NPCs on the route; p95, max and cold samples are reported. Measure pinned main first, then the candidate. The existing 600,000 ms replay case is extended with 100 on-route NPCs and keeps its old no-route variant; no new per-test timeout. A failed budget is a HOLD, not a licence to optimise.
330:
331:### Correction 12 (2026-12-18): long contact for regulars (spec v0.10, E2b)
332:
333:Owner (Tân), 2026-12-18, verbatim: "Thêm 'tiếp xúc lâu' vào E2b (Recommended)", then "Duyệt v0.10 (Recommended)" (spec §5.1.1, decision 24).
334:- **E2a unchanged:** it ships the flat familiar-face chance (30 %) and the venue class weights.
335:- **E2b adds:** familiar-face chance = 10 % + Strangers Live / 4, +15 % when the event is at her own post, capped at 60 %; a regular met at her post is drawn from the post's class weights, one met at a venue keeps the venue weights. All values are TRIAL in `npc-ntr.json` with validator rules (base, divisor, post bonus, cap in [0, 100]; post class weights cover every post building). No new save key and no new draw: it reuses the familiar-face draw and the regular-class draw at the same stream positions.
336:- **E2b allowlist gains** `packages/content/data/npc-ntr.json` (or its actual path), `packages/core/src/data/validate.ts` and the NTR data test file. The E2b Step 0 lists the exact paths and every pin of the 30 % value.
337:
338:### Correction 13 (2026-12-18): E2a missed report pin (14th path)
339:
340:E2a gate 6 at `7f3f844` (Builder `mcp:1e9ae442`, `p7e-e2/delivery/MISSED-PIN.json`): 4,500 passed, 1 failed. `packages/simulation/src/__tests__/npc-intents.test.ts:119` ("ranks Seek Player requests by score then id with an exact unasked remainder") pins the full week report; its fixture meets the NTR route gate, so the report now carries the specified `ntr` warning rows. The Step 0 inventory missed this file. Owner (Tân), 2026-12-18, verbatim: "Thêm file 14, sửa 2 kỳ vọng (Recommended)".
341:- `npc-intents.test.ts` joins the E2a allowlist (14 paths), for this change only.
342:- Exactly two expectations on line 119 change: the full report expectation gains the two observed `ntr` warning rows (values from `MISSED-PIN.json`), and the exact `Object.keys` order gains `ntr` last. No fixture, other assertion or product change.
343:- Gates 1–7, full `CI=1` smoke and the size check run again at the new head.
344:
345:### Correction 14 (2026-12-18): Astra round 1 fixes in E2a
346:
347:Astra round 1 on PR #142 at `1018fdf` (T3 mcp:b74c21c1-aa8a-494d-bc0c-2ad6d8c5d3ee): FAIL, 4 P2 + 1 P3; no-route oracle and 14-path scope held. Owner (Tân), 2026-12-18, verbatim: "Sửa cả 5, Astra lần 2 (Recommended)".
348:1. **Gate closes mid-week.** A successful command that drops an NPC below the route gate (e.g. declining a request, `household-week.ts:145`) clears that NPC's `planned` and `choice` before final validation; the command succeeds and applies its normal effects. Regression through the dispatcher: decline succeeds, affection loss applied, both fields cleared, input unchanged.
349:2. **Resolve before planning (spec §12).** The week uses the sorted roster in two passes: first resolve due events and settle lanes for every NPC, then plan against the final city state (Corruption included). Regression: two NPCs where a later NPC's Dark encounter moves the earlier NPC's plan chance across the roll.
350:3. **Skip-only absence (C11.4).** One shared pure predicate uses draw 1 of `ntr-skip:<workWeek>:<npcId>` with the existing Corrupted 25 % and let-go 35 % catalog values; a real plan mirrors it into `planned.absent`; an event-free week evaluates it with `planned === null`. Post bonus and distracted cut stay in E2b.
351:4. **Plan part matches kind.** The save validator rejects a planned part that the event kind's catalog does not allow; an already-accepted v18 save with an incompatible part recovers deterministically (the plan is dropped, no body act is invented). Regression: load then `END_WEEK`.
352:5. **Legacy RNG pin (P3).** Representative legacy stream calls and outputs are pinned to values captured at `e762c9d`, through the real dispatcher for an active event; the NTR planning-salt assertion stays.
353:- **Scope:** the E2a allowlist gains `packages/simulation/src/household-week.ts`, `packages/core/src/ntr/invariants.ts` and the test files that hold their regressions (Builder lists the exact paths before editing; any further path is a HOLD). Tests first, failing at `1018fdf`. No timeout change. Then quiet check, gates 1–7, full `CI=1` smoke, size and the 50 ms timing at the new head, followed by the Tester run and Astra round 2.
354:- **C14 scope note (Orchestrator, brief error):** item 4's load recovery cannot run after strict v18 validation, so it needs the loader. The C14 allowlist is exactly: `packages/simulation/src/household-week.ts`, `packages/core/src/ntr/invariants.ts`, `packages/persistence/src/character-life-save.ts` (narrow recovery on the decoded copy before strict validation: drop an incompatible `planned` and its `choice`, no body act, every other malformed shape still rejected) and the new test `packages/simulation/src/__tests__/npc-ntr-c14.test.ts`. E2a total: 18 paths.
355:
356:### Correction 15 (2026-12-18): Astra round 2 fixes in E2a
357:
358:Astra round 2 on PR #142 at `c193d31` (T3 mcp:f17ad0c4-d7d9-4c34-9e73-76047c5e508c): FAIL, 2 P2. C14 items 2, 3 and 5 held; items 1 and 4 are fixed on the reported routes but reachable through others. Owner (Tân), 2026-12-18, verbatim: "Sửa cả 2, Astra lần 3 (Recommended)".
359:1. **Gate closes on a forced refusal.** A successful `ANSWER_REFUSAL` force outcome on a servant can drop affection below the route gate (`npc-interaction-command.ts:146`) while `planned` stays, so final validation rolls the command back. Apply the same gate cleanup as C14.1 (shared helper, no copy) to the detached NPC before final validation. Regression through the dispatcher: Hall servant affection 40, attraction 40, pending plan, successful force on an intimacy refusal; asserts affection 35, refusal settled (`forced`), `planned` and `choice` cleared, input unchanged.
360:2. **Stored-slot v18 recovery.** `recordsToSession` (`session-records.ts:196`) validates a stored v18 NPC with `isWorldNpcList` before any recovery, so a checkpoint the JSON importer recovers is reported damaged. Reuse the C14.4 narrow recovery (same function, on a detached copy) in the record-loading path before the strict list check. Regression: a stored slot with an incompatible `harassment` part loads, then `END_WEEK` succeeds; only `planned` and `choice` are cleared; the source records are unchanged; a second malformed field still rejects.
361:3. **Sweep (no third miss).** Before editing, the Builder lists every command that can change a route-gate input (affection, attraction, household status, residence) and every path that loads a v18 session, and states for each whether it already clears or recovers. Each uncovered route beyond the two above is a HOLD with its file:line; no further path is added without the owner.
362:- **Scope:** the E2a allowlist gains exactly `packages/simulation/src/npc-interaction-command.ts`, `packages/persistence/src/session-records.ts` and `packages/persistence/src/__tests__/session-records.test.ts`; the dispatcher regression goes in `npc-ntr-c14.test.ts`. E2a total: 21 paths. Tests first, failing at `c193d31`. No timeout or threshold change. Then quiet check, gates 1–7, full `CI=1` smoke, size and the 50 ms timing at the new head, followed by the Tester run and Astra round 3.
363:
364:### Correction 16 (2026-12-19): E2b Step 0 release, split into E2b.1 and E2b.2
365:
366:E2b Step 0 HOLD (Builder on TUF, T3 thread `mcp:launch:a6a3e3a73661705d95dc27d4b59579025fed931d892bbd29b73a18cd668a4e24`, brief `52b8217`, output `docs/codex-handoff:docs/codex-handoff/carry-over/p7e-e2b-local/` at `8c25605`), base `main` `d1265edd` (E2a #142 merged). Five owner decisions. Owner (Tân), 2026-12-19, verbatim: "Duyệt cả 5 theo A".
367:1. **Scope.** The E2b allowlist is the 19 paths of the Step 0 `allowlist.json`, including `packages/core/src/ntr/catalog.ts` (its typed `familiarFacePercent` field must change). The frozen `p7e-e2-main-baseline.json` is excluded and never recaptured. No persistence, UI, CI, dependency or save-shape edit.
368:2. **Long-contact data (spec §5.1.1).** `regulars.familiarFacePercent` becomes `regulars.familiarFace = { basePercent: 10, liveDivisor: 4, postBonusPercent: 15, capPercent: 60 }`, plus `regulars.postClassWeights` with one row for each of the 16 manager buildings, keys ordered merchants, luminaries, free, makers, bound, using the Step 0 `DETERMINISM.md` table: basic posts free 1, bound 1; Makers posts makers 1; Merchants posts merchants 1; Luminaries posts luminaries 1; drug-store (staff `null`) uses the Slum clientele weights. The threshold reads Strangers Live before this event's gain or rerouting, with no rounding of Live / 4; the +15 applies only when `venue === 'post'` and her current post is a manager building. An unposted Hall resident keeps the Slum fallback and gets no post bonus. Validator: base, bonus and cap integers in [0, 100]; divisor integer in [1, 100]; each post row covers exactly the 16 buildings with nonnegative integer weights and a positive row sum. Class draws multiply these weights by the existing class populations; venue weights are unchanged. No new draw or draw position: familiar face, class and name stay draws 1, 2 and 3 of `ntr-regular`.
369:3. **Report text in data.** Add `text.unidentifiedMan = "a man"` and `text.confrontation = "{name} has an unanswered confrontation."` with catalog fields, validator rules and exact data pins. Gossip reuses the existing event template and report variants; no `gossip` variant.
370:4. **Timing.** Keep the `across60` case and its 600,000 ms timeout. Extend only its measurement helper to name `d1265edd` as the E2b comparison base, without changing the oracle's `MAIN`, `TREE` or hash, and add one bounded behaviour checkpoint (100 eligible NPCs with populated lanes and cards, high tiers, Peek choices and let-go controls, valid unique posts). Run the identical fixtures on pinned `d1265edd` and the candidate: cold, 32 warm-ups, 200 samples, median, p95, max. The warmed full-dispatch median stays strictly under 50 ms. No new per-test timeout.
371:5. **Split.** E2b becomes two PRs, each based on the latest `main` with its own Step 0 check, RED, gates, smoke, evidence, review and G5:
372:   - **E2b.1 — long contact** (item 2 only, about 350 lines). Paths (7): `packages/core/src/ntr/catalog.ts`, `packages/core/src/data/npc-ntr.json`, `packages/core/src/data/validate.ts`, `packages/core/src/ntr/__tests__/npc-ntr-data.test.ts`, `packages/core/src/ntr/rules.ts`, `packages/simulation/src/npc-ntr-week.ts`, `packages/simulation/src/__tests__/npc-ntr-week.test.ts`. Pins that change (Step 0 `BEFORE-AFTER.md`): the flat-30 data and catalog pins; the `regulars.familiarFacePercent` malformed-field rows (replaced by the new paths, divisor 0 rejected); `npc-ntr-week.test.ts:154–164` edge `0.299999/0.3` → `0.099999/0.1` (unposted, Live 0) with separate own-post `0.249999/0.25` and growing-Live cases; the `:235–244` description renamed to the unposted Hall fallback with its histogram unchanged; new actual-post class histograms in the same file. The 30 % extra-act edges (`npc-ntr-week.test.ts:197–201`, `npc-ntr.json:225,229`) are a different mechanic and stay. Timing: the existing `across60` gate runs unchanged (item 4 belongs to E2b.2); the 50 ms warmed median is reported at the head.
373:   - **E2b.2 — tier behaviour, style, Peek cover, gossip, confrontations, absences, distracted cut, guard bot** (items 3 and 4, about 1,280 lines): the remaining 12 paths plus any E2b.1 path it needs again, based on `main` after E2b.1 merges.
374:- Any pin or route the Step 0 did not list is a collected HOLD, not an automatic edit. Step 0 `SHA256SUMS.txt` and the housekeeping section were left as placeholders; the E2b.1 RED report replaces them with a real manifest.
375:
376:### Correction 17 (2026-12-19): E2b.2 Step 0 check, timing base
377:
378:E2b.2 Step 0 HOLD (Builder on TUF, T3 thread `mcp:launch:f90f1ff65c0f3fda2e0d270eeb559b50268832565aca7cc3e8385c21308a30c8`, brief `d9fb3b05`, output `docs/codex-handoff:docs/codex-handoff/carry-over/p7e-e2b2-local/` at `f753efe3`), base `main` `000cf9744f44da28df01acddae0e29151889d37e` (E2b.1 #144 merged).
379:1. **Timing base.** Owner (Tân), 2026-12-19, verbatim (relayed by T3 Claude on TUF): "A đi".
380:   - Correction 16 item 4 named `d1265edd` as the E2b comparison base. For E2b.2, the measurement helper instead names the E2b.1 merge `000cf9744f44da28df01acddae0e29151889d37e` (tree `3874891e8cffe9586fbbb1c42a69490280edc64f`), so the timing isolates the E2b.2 increment.
381:   - The rest of item 4 is unchanged: identical S1/S12 and bounded behaviour checkpoint inputs on base and candidate; cold, 32 warm-ups and 200 samples; median, p95 and max; warmed full-dispatch median strictly under 50 ms; the existing 600,000 ms timeout; no oracle change.
382:2. **Scope.** The 19-path union of Correction 16 item 1. E2b.1 already changed 7 of these paths; E2b.2 may change any of the 19, each with the reason given in Step 0 `BEFORE-AFTER.md`. No extra path.
383:3. **Size.** Step 0 estimate: 1,375 changed lines (305 product, 970 tests, 100 fixtures; range 1,200–1,500). No split. If the RED or GREEN range goes above about 1,500 lines, the Builder collects one HOLD for the owner.
384:4. **RED must compile.** Lesson from E2b.1 r4: the RED run includes `npm run typecheck`, which must exit 0. New exports are read through `unknown`, as in D003.
385:
386:### Correction 18 (2026-12-21): E3 Step 0 release, split into E3a and E3b
387:
388:E3 Step 0 HOLD:
389:- Builder on TUF, T3 thread "P7-E E3 Step 0".
390:- Brief `47bb3b20`.
391:- Output: `docs/codex-handoff:docs/codex-handoff/carry-over/p7e-e3-local/` at `ef814393`.
392:- Base: `main` `618a0e9372e9496bcb6b5d7858adf40031d12794` (E2b.2 #146 merged).
393:
394:Five owner decisions. Owner (Tân), 2026-12-21, verbatim: "Duyệt theo A".
395:
396:1. **Scope and save/log contract.** The E3 allowlist is the 24-path union of the Step 0 `allowlist.json`. It adds twelve paths beyond the PR E3 row; their reasons are in Step 0 `BEFORE-AFTER.md` §1.
397:   - `LogAction` gains `ntrChoose`. It is an action-log entry that charges the one action point of `NTR_CHOOSE`. It is omitted from the report's `actions` and is not refunded on sale or release.
398:   - `PlayerActionLog.pending` gains an optional date-only `venue` (`'tavern' | 'brothel'`). An old four-key pending record loads as Tavern.
399:   - `NPC_INTERACTION.history.date` gains a venue template.
400:   - The ruleset stays `tile-society-18`.
401:   - No new salt, numeric tuning value, body shape or dependency.
402:2. **Routes R01–R08 and draws** (Step 0 `BEFORE-AFTER.md` §4, `DETERMINISM.md`), as proposed. In short:
403:   - **Pending refusal.** `NTR_CHOOSE` returns `REFUSAL_OPEN` while a P7-C refusal is open. `NTR_LET_GO` returns `PENDING` while that NPC has a pending refusal. Confrontation Allow shares the grid's `PENDING` guard.
404:   - **Let go.**
405:     - Force and imported request acceptance return `LET_GO` for a let-go target.
406:     - Let go clears an existing request without its expiry penalty.
407:     - Imported residual let-go requests cannot be accepted or penalised.
408:     - A let-go NPC is excluded from attention in both directions, her neglect is frozen, and she is excluded from Player-jealousy rivalry.
409:   - **Body record.** One shared body append for every completed Player intimacy.
410:   - **Extras.** Player extras reserve `ntr-extra` draw 1 and use draw 2. Repeated same-week completions reuse that result.
411:   - **Sale or release.** After a paid choice, the entry is kept, no report row is written, and nothing of hers resolves later.
412:3. **Timing base.** The measurement helper's comparison base moves from `000cf974` / `3874891e` to the E2b.2 merge `618a0e9372e9496bcb6b5d7858adf40031d12794` / `a1132ace5cf36de7ed63fcad214ec5ec3c6b8628`. The rest of Correction 16 item 4 is unchanged:
413:   - the same `across60` case and 600,000 ms timeout;
414:   - identical S1/S12/B input bytes;
415:   - cold, 32 warm-ups, 200 samples;
416:   - warmed full-dispatch median strictly under 50 ms;
417:   - no oracle change.
418:4. **Split.** E3 becomes two PRs, each based on the latest `main` with its own RED, gates, smoke, evidence, review and G5. The Step 0 estimate is 1,820 lines (range 1,550–2,150).
419:   - **E3a: commands and let go** (about 1,265 lines). Contents:
420:     - the four Decision 8 commands (with Correction 1 names);
421:     - the action-log entry, its schema and label;
422:     - the complete let-go behaviour (weekly attention, request, neglect, jealousy and arc filters; imported Force and request guards);
423:     - guard-bot command generation and list pins;
424:     - sale, reload and Review Focus 2, 4 and 5 tests;
425:     - the timing metadata (item 3).
426:
427:     Base: `main` `618a0e93`. Paths: the subset of the 24 that this content needs, fixed in the E3a RED report, with no path outside the 24.
428:   - **E3b: consent, refusal, body and Brothel date** (about 555 lines). Contents:
429:     - the tier consent terms;
430:     - the Corrupted 25 % refusal on the P7-C path;
431:     - the Player body record and extras;
432:     - the Brothel date with the pending venue and history template;
433:     - the exact old-test body and catalog pins.
434:
435:     It is based on `main` after E3a merges, with a short Step 0 check that re-pins its base and timing metadata.
436:5. **Housekeeping.** The TUF worktree `p7e-e2b2` was removed (118,105,540 bytes reclaimed). `git branch -d` refused, because it compares with the docs checkout's HEAD. Since `cba2b674` is in `main`, the Builder may delete the local branch `feat/p7e-e2b2-ntr-behaviour` with `-D`, after checking `git merge-base --is-ancestor cba2b674 origin/main` exits 0. The five dangling workspace junctions stay; removing them is a separate owner decision.
437:- Any pin or route the Step 0 did not list is a collected HOLD, not an automatic edit.
438:

## origin/docs/p7-npc-design:docs/superpowers/specs/2026-12-17-p7e-ntr-route-design.md

Blob b176fd1d21abcc8dcbbef8cb02850f52f4037e39; SHA256 bdfe6811b8f5900fc67a8381b3f8a70b37983ac81ba23ebf018f6df5f6c2afc1

1:# P7-E — NPC ↔ city men: the NTR route (design spec v0.2)
2:
3:**Status:** v0.10 **G1 approved** by the owner (Tân), 2026-12-18, verbatim: "Duyệt v0.10 (Recommended)": v0.10 adds long contact to how regulars appear (§5.1.1, decision 24); it changes E2b only. v0.9 **G1 approved** by the owner (Tân), 2026-12-17: v0.9 moves the NTR bars to a Relationship tab (§13, decision 23); v0.8 adds "How it happened" per body part (§13.1, decision 22); v0.7 was approved verbatim: "Duyệt v0.7 (Recommended)" (v0.7 adds the five peek views, §7.3, decision 21; v0.6 was approved with "Duyệt v0.6 (Recommended)"). v0.5 (`a005eb2`) was **G1 approved** by the owner (Tân), 2026-12-17, verbatim: "Duyệt P7-E"; v0.6 only replaces Watch with Peek (§7.2, decisions 19–20) and records the plan's approved style rule (§9.1, plan `ffe0771` Decision 12). Claude's calls in §17 stand as written. It was rewritten after the owner's brainstorm of 2026-12-17 (v0.1 `6682272` is superseded). The implementation plan comes next; this document alone does not authorise code, a push or a PR.
4:
5:- **Base:** `main` `d363679` (MAINT-01 #140). Ruleset today `tile-society-17`.
6:- **Direction:** `2026-11-17-p7-npc-direction.md` v0.5 §5.5, §6.3, §7, §12 — §7.2–§7.6 are replaced by this spec. P7-C spec `2026-12-07-p7c-npc-player-design.md`; P7-D spec `2026-12-12-p7d-intents-bonds-design.md`.
7:- **Reference study:** a structure-only study of one reference game, owner-supplied (local note `docs/research/2026-12-17-ntr-reference-study.md`, not committed). Nothing is copied; every mechanic below is rebuilt on Haven's weekly loop.
8:
9:All NPCs are female adults (18+). Adult content is mechanics only: stats, counters, outcomes and short non-graphic report lines. UI and data text is English. Public text never names other games. Every number marked TRIAL is a starting value for balance and lives in a data file.
10:
11:## 1. Intent
12:
13:The NTR route is a slow pull, not a single punishment. Men in the city first harass an NPC; she is embarrassed or annoyed. If it keeps happening and the Player is not there for her, she starts to enjoy it, pulls away from him, and slips away from work to meet men. A Light NPC hides it and makes excuses; a Dark NPC does it in the open and wants him to see. At the deepest level she stays in the city but refuses him and looks down on him.
14:
15:The Player has two answers: **prevent** it (attention, protection, stepping in) or **approve** it (set what she may do and with whom). Everything he approves stops being betrayal.
16:
17:The Player should feel: "I can see her slipping, I know who is pulling her, and I chose what happened — by acting, by allowing it, or by not being there."
18:
19:## 2. Authority (owner decisions, verbatim)
20:
21:Earlier decisions (Tân, 2026-11-17 unless noted):
22:1. P7 focus: "Tập trung mạnh vào việc tương tác giữa NPC - Player, NPC-NPC, NPC với người dân trong thành (NTR Route)".
23:2. NTR trigger = a close bond plus neglect; NTR is "Always on".
24:3. "NTR chỉ diễn ra đối với các NPC nằm ngoài mainson".
25:4. Defection to the bandits needs P7-G (direction §7.10).
26:5. Roadmap (2026-12-16): "road-map -> gói dọn -> P7-E còn voice từ từ tính".
27:
28:P7-E brainstorm (Tân, 2026-12-17):
29:6. Scope: "Đủ vòng NTR, 'Lost' chờ P7-G (Recommended)".
30:7. Timings: "Chậm hơn (x2)".
31:8. Brothel: "Mở Brothel + nơi hẹn hò (Recommended)".
32:9. The owner's route, verbatim:
33:   > NTR sẽ xảy ra theo từng mức độ
34:   > Ban đầu đối tượng tiếp cận NPC chỉ theo hướng Harrasment (đụng chạm mông,ngực,môi,bộ phận sinh dục,...). Thái độ lúc này là ngượng ngùng hoặc khó chịu khi bị harrasment
35:   > sau khi bị harrasment quá nhiều + Player ko quan tâm thì NPC sẽ sinh ra cảm giác thích thú và rời xa từ từ player. Thái độ lúc này sẽ né tránh và ngượng ngùng với Player. Thỉnh thoảng NPC đó sẽ biến mất (ko làm việc) để đi giao hợp với các NPC nam ở ngoài tại các khu vực như brothel, DJ bar, slum,....
36:   > Ngoài ra NTR có 2 dạng đc kê thêm vào như NTR kín -> hoạt động khiến Player ko biết hoặc tạo các tiếng động, hành động lúc Player tỏ ra nghi vấn. Vẫn ham muốn NTR nhưng ko muốn Player phát hiện
37:   > NTR public -> hoạt động các hành động giao cấu tại nơi đông người hoặc ngay trước mặt Player và tỏ ra ý muốn player thấy được nó. Player thấy đc thì mức độ pleasure và tinh thần tăng
38:   > ở mức độ cuối sẽ có % từ chối giao hợp với Player và sẽ có những thái độ khinh thưởng hoặc tỏ ra ko muốn cùng Player. Tần suất biến mất trong lúc làm việc tăng mạnh hơn. Hầu hết ở mức độ cuối NTR Public sẽ trở nên mạnh và nhiều hơn
39:10. Hidden or public: "theo Mind: Light thì kín, Dark thì công khai / Ngoài ra kết hợp với tính cách hoặc trait".
40:11. Final level: "Ở lại, mức cuối là trạng thái kéo dài (Recommended)" — this replaces decision "Bỏ trốn khỏi thành (Recommended)" given earlier the same day.
41:12. The men: "Vài gã quen mặt có tên (Recommended)".
42:13. Player answers: "nên có 2 cách là ngăn chặn và chấp thuận".
43:14. From the reference study: "Live/Core (Recommended)", "Thanh riêng cho từng gã (Recommended)", "Báo trước + 3 lựa chọn (Recommended)", "Bảng ranh giới".
44:15. Letting her go: "Khi NPC trở nên quá sâu thì Player có thể buông và cho NPC hoạt động như bình thường nhưng tỉ lệ lơ đãng và trốn việc để gặp tình nhân vẫn cao khiến hiệu suất công việc giảm" (§9.3).
45:16. Body history: "tôi cần NPC có bản thiết kế status cơ thể giống như thế này" (owner screenshots of a body-history panel), placed by "Gộp vào P7-E (Recommended)" (§13.1).
46:17. Future body parts: "sau này sẽ thêm các bộ phận khác như armpit, foot,... nhưng là cơ chế sau này trước mắt chưa cần nhưng nên chuẩn bị để nhớ" (§13.1, §14).
47:18. Meaning of letting her go: "\"Buông\" có nghĩa là người chơi (Player) sẽ ko để tâm hay cố gắng tạo quan hệ với NPC đó nữa và cho NPC tự do làm" (§9.3).
48:19. Peeking: "tôi khá thích cơ chế có địa điểm mà NPC đó lén lút giao hợp với người khác và Player có thể chọn để rình và xem trộm", placed by "Gộp vào P7-E (Recommended)" (§7.2).
49:20. What a peek gives: "Arousal Player + có thể bị bắt gặp (Recommended)" (§7.2).
50:21. Peek views: "2 mức là mức chỉ thấy bóng đen sau vật thể như bạn đề xuất / Mức thấy được mờ là cơ thể của 2 người nhưng bị mờ do: ánh đèn, hơi nước, rèm che... / còn 3 mức là / Thấy toàn bộ cơ thể 2 người như hình / Thấy chỉ 1 nửa cơ thể NPC (Nữ) và toàn thân với Nam / Thấy toàn bộ cơ thể NPC (nữ) và 1 phần cơ thể (thường dương vật, tay, chân,..) của nam"; values approved with "Duyệt v0.7 (Recommended)" (§7.3).
51:22. How it happened: "thêm vào cùng tính năng tính số lần quan hệ đối với từng bộ phận" (§13.1, §14). Marriage: "Thêm cơ chế hôn nhân" — a new idea, queued after P7-E, not in this spec.
52:23. Relationship tab: "Tab Relationship riêng (Recommended)" (§13). Journal, moods (Horny/Lonely) and the About me / perspective / loved gifts profile: "Xếp sau P7-E (Recommended)" — queued, not in this spec.
53:24. Who seduces her: "Thêm 'tiếp xúc lâu' vào E2b (Recommended)" — long contact makes a regular more likely, and the regular comes from the place she spends time (§5.1.1). Making every man in the city an individual is not in this spec.
54:
55:## 3. Goals, non-goals, anti-goals
56:
57:**Goals**
58:1. Per-NPC NTR lanes — one per named regular (at most 3) and one for strangers — each with Live and Core values 0–100 and four tiers (§5).
59:2. Harassment and encounter events, warned one week ahead, with three Player choices (§6, §7).
60:3. Tier behaviour: discomfort, avoidance, absences from work, refusal and contempt (§8).
61:4. Hidden and public styles from Mind and traits; discovery and confrontation (§9).
62:5. A per-NPC Boundaries grid; approved events raise a separate Sharing value instead of NTR (§10).
63:6. The Brothel: buildable in the Slum, a venue and a Player date venue (§11).
64:7. A Body history tab: per body part, its tier, a recorded count, and counts per act with the partners recorded (§13.1).
65:
66:**Non-goals (later phases)**
67:- Defection to the bandits on kidnap, rescue missions (P7-G). P7-G reads the lanes defined here.
68:- Posting NPCs to work at the Brothel, Brothel income, paid encounters (P7-F).
69:- Wandering women and netori (P7-H). Descriptions, outfits (P7-DESC). Illustrations (P7-ART).
70:- Pregnancy: a large future mode the owner plans after the first playtest build (2026-12-17); not part of P7-E. Nothing here should block it (the body record and lanes keep partner identity).
71:- A new "DJ bar" building: P7-E uses the Tavern at night, the Brothel and the Slum ring as venues; a new building is a separate owner decision.
72:
73:**Anti-goals (a failure even if it works)**
74:- An NPC reaching the final level with no warning line the Player could have read first.
75:- Graphic text in any report line, letter or label.
76:- A Mansion NPC, or an NPC with no bond to the Player, losing anything to the route.
77:- Any change to the result of a week for a save with no NPC on the route.
78:
79:## 4. Who is on the route
80:
81:Same gate as v0.1: she lives in a Retainers' Hall (not the Mansion) and her bond to the Player — the integer mean of `affection` and `attraction` — is at least 40 (TRIAL). While the gate is closed no new event is planned for her and her Live values settle toward Core (§5.2); her Core values never fall. Moving her into the Mansion is the strongest protection.
82:
83:A Dark NPC with no bond may still visit the Brothel by her own intent: behaviour, not NTR, no lane change.
84:
85:## 5. Lanes, Live and Core
86:
87:### 5.1 Lanes
88:Each NPC on the route has up to four lanes: **Strangers** (anonymous men) and up to **3 named regulars**. A regular is a light record `{ name, class }` drawn by seed from the five classes, weighted by class size and venue (Tavern → Merchants and Luminaries; Brothel and Slum → Makers and Bound; TRIAL). A new regular appears when a stranger-lane harassment event rolls a "familiar face" (TRIAL 30 %) and she has fewer than 3. Each lane has `live` and `core`, 0–100.
89:
90:#### 5.1.1 Long contact (decision 24, E2b)
91:The Strangers lane stands for every man in the city. The longer she is in contact with them, the more likely one of them becomes a named regular.
92:- **Familiar-face chance** after a stranger-lane harassment = 10 % + Strangers Live / 4, plus 15 % when the event happens at her own post, capped at 60 % (all TRIAL, in `npc-ntr.json`). Strangers Live already carries the contact: every harassment raises it, quiet weeks let it settle.
93:- **Where he comes from:** a regular met at her post is drawn from the classes that work there (the post's own class weights in data); one met at a venue keeps the venue weights of §5.1.
94:- Still at most 3 regulars and 4 lanes. No new save key: contact is read from existing state (Strangers Live, her post, the event venue). E2a ships the flat 30 % first; E2b replaces it with this rule and moves no other draw.
95:
96:### 5.2 Live and Core
97:- **Live** drives behaviour now. **Core** is a lasting floor: Live never falls below it.
98:- Each NTR gain adds its full amount to Live and a share to Core (TRIAL 25 %).
99:- Each week with no event in a lane, its Live settles toward Core by 2 (TRIAL).
100:- The NPC's **level** is the tier of her highest Live lane. Her **lead man** is that lane.
101:
102:### 5.3 Tiers (owner levels, decision 9)
103:| Live | Tier | Owner's level |
104:|---|---|---|
105:| 0–24 | **Pure** | harassed; embarrassed or annoyed; still turns to the Player |
106:| 25–49 | **Curious** | starts to enjoy it; avoids him, shy around him; slips away now and then |
107:| 50–74 | **Willing** | slips away more; hidden or public encounters |
108:| 75–100 | **Corrupted** | final level (lasting): refuses him by chance, contempt, slips away often, mostly public |
109:
110:## 6. Weekly events and warnings
111:
112:End Week plans at most **one event per NPC for the next week** (TRIAL) and writes a warning line in the report. The event resolves in the following End Week.
113:
114:- **Chance to plan an event:** base from her highest Live tier (Pure 10 %, Curious 20 %, Willing 30 %, Corrupted 45 %; TRIAL, already halved for decision 7), + `weeksNeglected` × 3 %, + city Corruption / 10 %, + her Arousal / 20 %, capped at 70 %.
115:- **Kind:** **Harassment** while every lane is Pure; from Curious on, an **Encounter** (she slips away to a venue) or Harassment, weighted by tier.
116:- **Man:** a lane picked by weight (Live + 10); Strangers or a regular.
117:- **Venue:** her post's building for harassment; the Tavern (night), the Brothel if built, or the Slum ring for encounters.
118:- **Warning line:** one vague report line naming her and the venue, never the man (TRIAL text in data), e.g. "Someone keeps lingering near her at the Tavern."
119:
120:## 7. Player choices on a warned event
121:
122:During planning, the Player may answer a warned event on the NPC sheet. If he does nothing, **Leave** applies.
123:
124:| Choice | Cost | Effect |
125:|---|---|---|
126:| **Intervene** | 1 action point | a seeded roll: success stops the event and lowers that lane's Live by 5; failure lets it happen and the Player does not see it. Chance = 70 % − 15 % per tier above Pure + her trust / 5 %, clamped [10 %, 90 %] (TRIAL) |
127:| **Peek** | 1 action point | the event happens; the Player goes to its hiding spot and watches it unseen (§7.2) |
128:| **Leave** | — | the event happens unseen (a public event is still seen, §9.1) |
129:
130:An event the Boundaries grid allows (§10) still shows its warning, but Intervene is the only choice that changes it; Peek and Leave let it run as approved (a Peek still gives the Player's Arousal, never a catch).
131:
132:### 7.1 Outcomes (unapproved)
133:- **Harassment:** that lane Live +4 (+2 more if `weeksNeglected` ≥ her threshold from v0.1 §5.1, doubled: 4/6/10); her Stress +3 while Pure; her Arousal +10.
134:- **Encounter:** that lane Live +6; she misses work that week (post bonus lost, §8); Arousal → 0, `intimacy` met; Sex-exp +5–10 to one part; history counter "with outsiders" +1; a Light NPC gains `shame` +5; a Dark NPC adds city Corruption +1 (capped +3 per city per week).
135:
136:### 7.2 Peek (owner decisions 19–20)
137:- **Hiding spot:** each venue has one spot in data (TRIAL text): post "a gap in the storeroom door", Tavern "the back room", Brothel "the wagon behind the Brothel", Slum "a boarded window in the alley". The warning names the venue, never the spot or the man.
138:- **Scene:** the report and her sheet show a short line ("You watched through a boarded window in the alley.") and an image frame for the spot. Images stay empty until P7-ART; the frame reads well empty.
139:- **Result:** the Player's Arousal by view (§7.3). On an unapproved event, the event is **discovered** (§9.2) unless she covers it (§9.1).
140:- **Caught:** on a hidden, unapproved event, a seeded roll (TRIAL 15 %) means she notices him. The report says so. Her `caught` count rises by 1 (max 3):
141:  - Light (style < 50): she hides harder: her cover chance +10 per catch.
142:  - Dark (style ≥ 50 after the catch): her style score +10 per catch, so she turns public sooner.
143:  - A public event is never "caught": she wants to be seen.
144:
145:### 7.3 Peek views (owner decision 21)
146:A peek that is not covered shows one of five views (seeded, TRIAL):
147:1. **Obscured or clear:** 50 % / 50 %; a public event is always clear.
148:2. **Obscured views**, chosen by the spot's cover in data (tent, screen, wall → Shadow; steam, curtain, lamp glare → Blur). The event is discovered but the man is **not identified**: its confrontation card reads "a man" and his lane stays hidden.
149:   - **Shadow:** dark shapes behind the cover. Player Arousal +5.
150:   - **Blur:** both bodies, blurred by light, steam or a curtain. Player Arousal +10.
151:3. **Clear views**, one of three with equal chance:
152:   - **Both:** both bodies in full. The man is identified. Arousal +15.
153:   - **Him:** half of her, all of him. The man is identified. Arousal +10.
154:   - **Her:** all of her, part of him. The man is not identified. Arousal +15.
155:- An identified man's lane is shown on her sheet as discovered. Each view has an image slot per venue in data, empty until P7-ART; more views need data only.
156:
157:## 8. Tier behaviour
158:
159:| Tier | Toward the Player | Work |
160:|---|---|---|
161:| Pure | none | none |
162:| Curious | consent −5 for date and intimacy; affection −1 per week | Encounters cost her post that week |
163:| Willing | consent −10; affection −1 per week; jealousy toward his other close NPCs halved | as Curious, encounters more often (§6) |
164:| Corrupted | consent −20, and a 25 % chance to refuse intimacy outright (refusal uses the P7-C refusal flow); affection −2 per week; respect −1 per week (contempt) | an extra 25 % weekly chance to skip work even with no event |
165:| Corrupted, let go (§9.3) | none | skips work 35 % of weeks; post bonus −30 % in weeks she works |
166:
167:All values TRIAL. The weekly affection loss stops at her bond gate (40): the route never removes itself by pushing her below the gate.
168:
169:## 9. Hidden and public
170:
171:### 9.1 Style
172:Each NPC has a **style score** = her Mind (0 Light … 100 Dark) + her existing preference and flaw values (TRIAL, plan Decision 12: `novelty` +15, `roleplay` +10, `privacy` −20, `tenderness` −10, `proud` −10, `impatient` +5, `greedy` +5) + 10 per catch if Dark (§7.2). No new traits. Score ≥ 50 → **public**, else **hidden**. The score is read each event, so a Light NPC can turn public as her Mind darkens.
173:- **Hidden:** the event is unknown unless discovered. The report shows an **excuse** line instead ("She said she was helping at the Tavern late."). Peek on a hidden event has a chance she covers it (TRIAL 20 %, +10 per catch for a Light NPC): the Player sees only the excuse and it stays undiscovered.
174:- **Public:** the event is always discovered. If the Player chose Peek, the event "shows off": her Joy +10 and Stress −10 (decision 9: "Player thấy đc thì mức độ pleasure và tinh thần tăng").
175:
176:### 9.2 Discovery and confrontation
177:- An unapproved event becomes **discovered** by Peek, by being public, or by gossip (a close friend, P7-D closeness ≥ 60, has a 25 % weekly chance to tell; TRIAL).
178:- Each discovered unapproved event creates one **Confrontation** card on her sheet, answered with no action point:
179:  - **Plead:** that lane Live −10, then −7, −5, −3… for each later plea on the same NPC (TRIAL); never below Core.
180:  - **Allow from now:** adds that man (or Strangers) and that event kind to her Boundaries grid (§10).
181:
182:- Undiscovered events never create cards. Approved events never create cards.
183:
184:### 9.3 Let her go (owner decisions 15 and 18)
185:When her level is **Corrupted**, the sheet offers **Let her go** (no action point, confirmed by a dialog). It means the Player gives up on her as a partner: he stops caring for the relationship and leaves her free.
186:- **The relationship stops:** Date and Intimacy are no longer offered to her; she makes no requests to the Player; she leaves the attention count (no `weeksNeglected`, no jealousy toward or from her over the Player); her bond arc (P7-D) stops advancing. Talk, Praise, Discipline and Order rest stay, as with any household member.
187:- **No more conflict:** the Corrupted rows of §8 toward the Player (consent penalty, refusal chance, affection and respect loss) stop; her Confrontation cards are cleared and no new ones are made; no warning choices are offered.
188:- **She is free:** her encounters still happen, as open report lines; her lanes keep their values and still grow; they never raise Sharing (the Player did not share her, he let her go).
189:- **Work suffers:** she skips work 35 % of weeks (TRIAL); in weeks she works, her post bonus is cut by 30 % (TRIAL, "distracted").
190:- She stays in the household: she can still be moved, posted or sold as today.
191:- Let her go is lasting in P7-E: it cannot be undone. P7-G may read it (a let-go NPC is more likely to turn on a kidnap).
192:
193:## 10. Boundaries grid (approve)
194:
195:Per NPC, a grid of **who** (Strangers, each named regular) × **what** (Harassment, Encounter). Every cell starts **Not allowed**. The Player can set cells at any time on her sheet (no action point), refused while a P7-C refusal or notice is pending.
196:
197:An allowed event:
198:- raises her **Sharing** value (Live/Core like a lane, same 25 % Core share) instead of the man's NTR lane;
199:- never creates a Confrontation, never adds tier behaviour of §8 by itself;
200:- still applies the encounter outcomes of §7.1 except affection loss and jealousy;
201:- shows in the report as an open line (it is not hidden).
202:
203:Sharing has tiers for the UI only (Loyal 0–24, Intrigued 25–49, Open 50–74, Shared 75–100). It has no effect in P7-E beyond the report; later phases (P7-F paid work, endings) may read it.
204:
205:## 11. The Brothel
206:
207:Unchanged from v0.1 §11: `brothel` becomes buildable in the Slum ring (TRIAL cost and upkeep), it is an encounter venue and a Player date venue with no hobby match; posting NPCs to work there waits for P7-F. One ruleset bump to `tile-society-18`.
208:
209:## 12. Order inside End Week
210:
211:After the P7-D intent and bond steps, before the report:
212:1. Gate check (§4).
213:2. Resolve last week's warned events with the Player's choices (§7), outcomes (§7.1), discovery (§9).
214:3. Gossip discovery (§9.2).
215:4. Tier behaviour (§8) and settling (§5.2).
216:5. Plan next week's events and write warnings (§6).
217:
218:All rolls use new seeded streams of their own.
219:
220:## 13. UI (PC first)
221:
222:- **NPC sheet, Relationship tab** (new tab, owner decision 23; it replaces the "Outside" block planned for the Profile tab): one card per bar, each with Live, Core and tier label — her bond with the Player, each lane, Sharing and her style (hidden / public) — plus a Boundaries line and button. Its content: her level and lead man **only for what is discovered**, otherwise the last warning or excuse line; each lane as a bar with a Core mark (Strangers, regulars by name); her Sharing bar; the warned event with Intervene / Peek buttons; after a Peek, the scene line and the spot's image frame; Confrontation cards; a Boundaries button opening the grid; at Corrupted, a Let her go button with a confirm dialog, and a "let go" label afterwards.
223:- **Week report:** warnings, excuses, discovered events and tier-up lines grouped under the NPC, P7-D letter style. A tier-up line is written in her voice, short and non-graphic (TRIAL text in data).
224:- **Build menu:** the Brothel. **Date:** the Brothel as a venue.
225:- The E09 focus-ring audit covers the new buttons at 1280 and 1600 px.
226:
227:### 13.1 Body history tab (owner decision 16)
228:A new tab on the NPC sheet, **Body history**, replacing the per-part sex counters now on the History tab (the 18+ tab keeps Lust, Arousal, Beauty).
229:- **Grid:** one card per body part, the five parts Haven already uses (Hand, Mouth, Breast, Vagina, Ass). Each card: an image slot, the part name, her Sex-exp tier for that part (Novice, Professional, Expert, as today), the total recorded count, and "Open details".
230:- **Details page:** "Back to grid", previous/next part buttons, the image slot, and one row per act for that part: the act name, its count, and the partners recorded ("You", each regular by name, "Strangers"), or "No recorded partners".
231:- **Parts and acts come from data, not code:** the part list and each part's acts are entries in the data file, and the record is keyed by their ids, so later parts (the owner named armpit and foot, decision 17) are a data addition plus their image slots, with no save shape change. P7-E ships only the five parts below.
232:- **Acts per part (TRIAL list in data, labels short and clinical):** Hand — Handjob; Mouth — Kissing, Oral, Swallow; Breast — Groped, Breast play; Vagina — Groped, Fingering, Sex, Creampie; Ass — Groped, Anal. "Groped" is what harassment events record (§7.1): the part touched is drawn by seed from Breast, Vagina, Ass and Mouth (a forced kiss counts as Kissing).
233:- **Images:** empty frames in P7-E. Claude does not draw; the art step (P7-ART) fills them. The page must read well with no image.
234:- Player intimacy actions (P7-C) and NTR encounters both write to this record; Sex-exp gains stay as today.
235:
236:- **How it happened (owner decision 22):** each part's details page shows a segmented bar with counts above the act rows: **Together** (with the Player), **Cheating** (an unapproved event), **Shared** (an event the Boundaries grid allowed). Every act recorded on a part adds 1 to exactly one of the three. The "Earlier" rows count as Together for the Player and Cheating for outsiders.
237:
238:## 14. Data, save and checks
239:
240:- **New per-NPC state:** `ntr: { lanes: [{ manId: 'strangers' | regular id, live, core }], regulars: [{ id, name, class }], sharing: { live, core }, pleas, planned: { kind, laneId, venue } | null, choice: 'intervene' | 'peek' | null, caught: 0–3, lastView: view id | null, confrontations: [{ id, laneId, kind, week }], letGo: boolean, boundaries: { [laneId]: { harassment: boolean, encounter: boolean } } }`. Confrontation cards are capped at 5 per NPC (oldest dropped). About 300 bytes per NPC; 100 NPCs stay far inside the 1 MiB cap.
241:- **Body record per NPC:** `body: { [part]: { acts: { [act]: { [partnerKey]: count } }, how: { together, cheating, shared } } }`, partner keys `player`, `strangers` and regular ids; zero entries are not stored. Old per-part counters migrate into a single row per part labelled "Earlier" with partners "You" and "Strangers", so no history is lost. About 300 bytes per NPC at most.
242:- One save version bump in E1, with a migration: empty lanes, no regulars, Sharing 0, nothing planned, all cells Not allowed, `letGo` false.
243:- **Data file** `npc-ntr.json` with validator (DATA-01 pattern): every TRIAL value above, venue and class weights, regular names, warning, excuse and tier-up texts.
244:- **Invariants:** Live ≥ Core; all values in [0, 100]; at most 3 regulars and 4 lanes; a planned event only for a gated NPC; a Mansion NPC has no planned event and no new Live gain; confrontations only for unapproved discovered events and never while `letGo`; `letGo` only at Corrupted or above Core 75 at the time it was set.
245:- **A1 guard bot:** gains the new commands and invariants; the 500-seed run reports, per seed, how many NPCs reach each tier by week 40 (report only).
246:
247:## 15. Delivery (4 PRs, the P7-D pattern)
248:
249:| PR | Content |
250:|---|---|
251:| **E1** | state, save bump and migration (including the body record and the old counters), data file and validator, invariants, `caught` field; no behaviour change |
252:| **E2** | End Week: gate, lanes, Live/Core, regulars, event planning and warnings, outcomes, tier behaviour, style, gossip |
253:| **E3** | Player commands: Intervene, Peek, Confrontation answers, Let her go, Boundaries grid, Sharing; the Brothel unlock and ruleset bump |
254:| **E4** | UI: sheet block and buttons, boundaries grid, Body history tab, report lines, build menu, date venue |
255:
256:## 16. Risks
257:
258:- **Size:** this is larger than v0.1 (four lanes, a grid, three choices). Mitigation: E2 can split into E2a (lanes, events, outcomes) and E2b (tier behaviour, style, gossip) if Step 0 shows it is too big.
259:- **Balance:** event chances and the Core share decide whether the route is common or rare. The A1 bot's tier counts per 500 seeds are the check; every value is TRIAL in data.
260:- **Readability:** four bars per NPC can overwhelm; the sheet shows lanes only once something is discovered.
261:- **Text tone:** every warning, excuse and tier-up line is reviewed for non-graphic wording.
262:
263:## 17. Calls made by Claude (check while reading)
264:
265:1. Bond gate = mean of affection and attraction ≥ 40, as v0.1.
266:2. "Slower x2" is kept by halving the event chances against the reference-style pace and doubling the neglect thresholds (4/6/10).
267:3. At most one planned event per NPC per week; warnings never name the man.
268:4. Intervene success uses her tier and her trust, because the Player has no skills yet.
269:5. Venues for "DJ bar": the Tavern at night; no new building.
270:6. The style score reads her existing preference and flaw (plan Decision 12, approved); no new traits.
271:7. Confrontation answers are Plead / Allow from now. The earlier "Release her" answer is replaced by Let her go (§9.3), offered only at Corrupted and lasting. After it, Date and Intimacy are closed to her and her bond arc stops; Talk, Praise, Discipline and Order rest stay.
272:8. Sharing has no gameplay effect in P7-E beyond the report.
273:9. Corrupted's weekly affection and respect losses stop at the bond gate, so the final level lasts (decision 11).
274:10. Confrontation cards capped at 5 per NPC.
275:11. Body history keeps Haven's five parts (not four) and the act list above; a regular who is later replaced keeps his name in her record.
276:12. Old per-part counters become an "Earlier" row instead of being guessed into acts.
277:13. The difficulty knobs in the owner's screenshot (NTR gain, Core pressure, recovery speed) are a new idea and go to the back of the queue, not into P7-E.
278:14. Peek values (TRIAL): Player Arousal +15, catch 15 %, cover +10 or style +10 per catch, at most 3 catches; one hiding spot per venue; the Activity tab in the owner's screenshots (who was involved, how it happened, body mix) is a new idea and goes to the back of the queue.
279:
280:## 18. Open questions for the owner (G1)
281:
282:None beyond approving the spec and the calls in §17.
283:

## 6a88830b6d3f342614584aa2b6bfbf1b8708382b:docs/codex-handoff/carry-over/briefs/e4-step0-tuf.md

Blob 5f22c04e2ca8c651bad311b95db3baabda8b8c4c; SHA256 c673be1de14a5f6e9830c4a7e51bf48be7047b4ef71f4ba6154fb53130815b8d

1:# Orchestrator brief — P7-E E4 (UI) Step 0 preflight (read only), TUF Builder
2:
3:From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder (gpt-6.1-sol xhigh fast) on the TUF PC, in a NEW thread named "P7-E E4 Step 0". Read this whole file before running anything. `<T3>` = your `.t3` folder on TUF.
4:
5:This turn is Step 0 only. Do not edit product or test files, create a branch, install, build, run tests, start servers, commit or push. The only writes to a git checkout allowed this turn are the step 9 housekeeping commands.
6:
7:## Context
8:
9:- E3b is merged: PR #149 → `main` `f2f0227d15939bf5ff252e469b48282f17339d89`. The merge tree `df062e6d5118213d96fb3c999c4e23c7f9d64862` equals your tested head `349a776e`. `main` CI was still running when this brief was written; if it ends red, the Orchestrator stops you.
10:- P7-E state: E1, E2a, E2b.1, E2b.2, E3a and E3b are merged. **E4 is the last PR of the plan: the UI.**
11:- Roles:
12:  - you build;
13:  - Claude orchestrates and tests;
14:  - Codex Cloud is the independent G4 reviewer;
15:  - only dot or the owner merges.
16:- All NPCs are adult women (18+). Text is mechanics only, short and non-graphic, and public text never names other games. **Images stay empty frames**: the art step fills them later, and the page must read well without them.
17:
18:Owner (Tân), verbatim:
19:- "Duyệt plan, giao E1 (Recommended)" (plan approval, including the E4 scope and allowlist);
20:- "tiếp tục làm và xây đi" (2026-12-21, keep building);
21:- standing approval (mailbox v1.6): "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy".
22:
23:Step 0 ends in a HOLD for the owner.
24:
25:## Binding documents (read fully, from git)
26:
27:- **Plan** `docs/superpowers/plans/2026-12-17-p7e-ntr-route.md` on `origin/docs/p7-npc-design` (latest, Correction 18 at `50ff8de5`). Scope:
28:  - PR E4 (Tasks E4.0–E4.2);
29:  - Global Constraints: UI, copy, E09, first download;
30:  - Correction 1 (Peek replaces Watch; `npcNtrView.peek`);
31:  - Correction 2 (views; `peek: { spot, view, line }`);
32:  - Correction 4 (`npcBodyView` parts gain `how`; the segmented bar uses text labels and counts, not colour alone);
33:  - Correction 5 (a Relationship tab instead of the Outside block; `NpcOutsideBlock.svelte` → `NpcRelationshipTab.svelte`; `npcNtrView` gains `bond` and `style`);
34:  - Corrections 6 and 7 (first-download cap 250,000 B);
35:  - Correction 18 (E3 commands and codes that the UI dispatches, `ntrChoose`, the date `venue`).
36:- **Spec** `docs/superpowers/specs/2026-12-17-p7e-ntr-route-design.md` v0.10 (`f4cb4d43`): §7.2, §7.3, §9.3, §10, §11, §13 and §13.1.
37:- **Your earlier Step 0s**, for format: E3 (`carry-over/p7e-e3-local/`) and E2b.2.
38:- **`AGENTS.md`:** Hard Laws (LAW-02: the UI reads state and dispatches commands only), Quality Guidelines 2 and 3, §4, §5 and §6.
39:
40:## Read-only rules
41:
42:- Use the existing TUF main clone. Running `git fetch origin main docs/p7-npc-design docs/codex-handoff` is fine.
43:- Check that `git rev-parse origin/main` = `f2f0227d15939bf5ff252e469b48282f17339d89`. If it has moved, use the new tip and say so.
44:- Read with `git show origin/main:<file>` and `git grep -n ... origin/main -- <paths>`.
45:- No sed, native text pipes, or inline `python -c` in PowerShell.
46:
47:## Step 0 items
48:
49:For each item give file:line, the current text pinned from `origin/main`, and before → after.
50:
51:1. **Allowlist.** The exact E4 path list, starting from the plan's PR E4 row with the Correction 5 rename:
52:   - `npc-ntr-view.ts` (new);
53:   - `NpcRelationshipTab.svelte` (new);
54:   - `NpcBoundariesGrid.svelte` (new);
55:   - `NpcBodyHistory.svelte` (new);
56:   - `NpcSheet.svelte` and `npc-sheet-view.ts` (the body tab replaces the per-part counters);
57:   - `report-letters.ts` and `SoloWeekReport.svelte`;
58:   - the build menu (Brothel) and the date venue picker;
59:   - the new tests `ui/src/__tests__/npc-ntr-view.test.ts` and `tests/e2e/npc-ntr.spec.ts`;
60:   - the E09 list in `npc-bonds.spec.ts`.
61:
62:   Name each real file path, and every other path E4 truly needs, each with its reason. Flag anything outside the plan row as an owner decision.
63:2. **View contracts.** Write the final `npcNtrView` and `npcBodyView` shapes after Corrections 1, 2, 4 and 5:
64:   - choices `intervene | peek` with disabled reasons (no points, already chosen, let go, refusal open);
65:   - `peek: { spot, view, line } | null`;
66:   - `bond`, `style`, the lanes with Core marks and tier labels, and Sharing;
67:   - confrontation cards (Plead / Allow);
68:   - `letGo: { offered, done }`;
69:   - body parts with tier, recorded count, `how` and act rows with partners ("You", regular names, "Strangers", or "No recorded partners").
70:
71:   Map every field to the core state it reads, and confirm the UI only reads state and dispatches the E3 commands (LAW-02).
72:3. **Pins E4 changes.** Search the whole repo, all packages and `tests/e2e`, for every assertion, fixture, golden or literal whose value changes when E4 lands:
73:   - NpcSheet tab lists and tab order;
74:   - History tab per-part counter tests (they move to Body history);
75:   - report letter tests and full-report snapshots (NTR lines grouped under the NPC);
76:   - build menu lists (the Brothel is now buildable);
77:   - date picker tests;
78:   - first-download pins and chunk names;
79:   - the E09 focus-ring button list;
80:   - any 320/375 tests that must keep passing.
81:
82:   Lessons: E1 missed two pins, E2a missed one pin and two routes, and E3a's RED needed a fixture precondition. List everything now.
83:4. **Commands from the UI.** For each new control, give:
84:   - the command it dispatches, with `expectedRevision`;
85:   - its disabled reason;
86:   - its keyboard path;
87:   - how a refusal or error code (Decision 8, R01–R08) is shown.
88:
89:   Include: Intervene/Peek; Plead/Allow; Boundaries cells; Let her go with a confirm dialog; the date venue.
90:5. **Bundle and performance.**
91:   - First download at `f2f0227d` (E3b measured 209,620 B, cap 250,000 B). New UI goes in the lazy NPC sheet and report chunks. Estimate the first-download change, and name which chunk each new component lands in.
92:   - Confirm no End Week path changes. The E4 timing gate is then the existing `across60` case unchanged; say whether a timing run is needed at all (owner decision, with your recommendation).
93:6. **e2e plan.** List the new `npc-ntr.spec.ts` cases at 1280 and 1600 (keyboard path, E09, one 1280 screenshot each of the Relationship tab, the Boundaries grid and Body history), and the fixtures or saves they need, including how a test reaches a state with lanes, cards, a Peek scene and let go without new product hooks.
94:7. **Line estimate.** Give product, tests, e2e and fixtures separately. Above about 1,500 lines, propose a split (for example E4a Relationship tab and Boundaries / E4b Body history, report lines, build and date) as an owner decision with your recommendation.
95:8. **Runner config.** Write `<T3>/local-drafts/p7e-e4/p7e-e4-run.json`, modelled on your E3b config:
96:   - base `f2f0227d…`;
97:   - branch `feat/p7e-e4-ntr-ui`;
98:   - worktree `<T3>/worktrees/Build-Settlement/p7e-e4` (do not create it now);
99:   - delivery `<T3>/local-drafts/p7e-e4/delivery/runner`;
100:   - the item 1 allowlist.
101:
102:   Do not run it.
103:9. **Housekeeping** (AGENTS.md §5.7, approved with this brief). E3a and E3b are merged, so the worktrees `<T3>/worktrees/Build-Settlement/p7e-e3a` and `p7e-e3b` are no longer needed. For each, check:
104:   - `git status --porcelain` is empty;
105:   - `git merge-base --is-ancestor HEAD origin/main` exits 0;
106:   - the untracked and ignored files, nested repositories, and any process using the folder;
107:   - its size on disk.
108:
109:   Only if it is clean (ignored files limited to reproducible `node_modules`, `dist`, `test-results` and caches), run:
110:   - `git worktree remove <path>` (no `--force`);
111:   - then delete the local branch. Use `git branch -d`; if `-d` refuses only because it compares with the docs checkout, check `git merge-base --is-ancestor <branch> origin/main` and use `-D`, as Correction 18 item 5 allowed for E2b.2.
112:
113:   Report the bytes reclaimed. Anything unexpected: keep it and report. Leave the delivery folders.
114:
115:## Output and HOLD
116:
117:Write to `<T3>/local-drafts/p7e-e4/` only:
118:- `STEP0-HOLD.md` (UTF-8): the owner decisions in one numbered section at the top, each with its options and your recommendation;
119:- `allowlist.json`;
120:- `BEFORE-AFTER.md`;
121:- `VIEWS.md` (item 2);
122:- `E2E-PLAN.md`;
123:- `LINE-ESTIMATE.md`;
124:- `README.md`;
125:- `SHA256SUMS.txt`.
126:
127:Then HOLD once. Reply in the T3 thread with:
128:- model and effort;
129:- a short summary;
130:- the folder path;
131:- the step 9 result.
132:
133:T3 Claude on TUF relays the folder to `docs/codex-handoff` under `carry-over/p7e-e4-local/`, add/overwrite only.
134:
135:Lessons, unchanged:
136:- Exact assertions only.
137:- Check fixture preconditions.
138:- Keep BOM and line endings, and compare committed blob ids. No blank line at the end of a file.
139:- R-038.
140:- No `git stash`, `reset` or `clean`.
141:- RED must compile.
142:- Never re-run a one-time transition.
143:- Anti-loop: two failed attempts on the same issue is a HOLD.
144: