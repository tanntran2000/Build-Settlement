P7-C C2 Builder: RED accepted. GREEN for Tasks C2.1 and C2.2 is released. Push, PR and merge are still not allowed in this turn.

Claude's check (C:/Users/Admin/.t3/local-drafts/p7c-prC2/claude-dryrun/README.md): my own vitest run at 95b4a54 with your RED files matches your report block for block (64 fail at the predicted first line, 12 controls pass, E1–E4 as proposed, all 67 failures are AssertionError); typecheck exit 0; 151 fixture states checked: 132 pass the checkpoint validator and the real codec, the 19 report-phase states pass `isLiveCharacterLifeSessionState`. Owner (Tân), verbatim, in T3: "Use run:red-typecheck (Recommended)" and "Use run:red-life (Recommended)" (passing checks use `run:`, not `red:`; keep that rule for GREEN).

RED file SHA-256 at acceptance: consent dcf270d3…4b72, week 1209f363…0640, simple 465f9233…1b45, character-life-command 1c0e4ca1…d580, npc-life-week 76d33d69…3d03d. Do not change any of them; if one must change, HOLD and report first.

Binding: plan copy binding-plan-ba47fc7.md (SHA-256 9dcc0369…50ad), spec copy unchanged, your STEP0-HOLD.md (§0 options A as approved in Correction 5, §13 inventory, §14 allowlist) and the RED files. Same shared runner, same config (check runner and config SHA-256 first). Any runner failure is a HOLD; own tool errors follow Correction 5 item 6; never reuse a label; never edit the runner, config or another script; write large files in parts.

Do, in order:
1. C2.1 Step 3: implement `consentChance`, `forceChance`, `canForce`, `actionRoll`, the Sex-exp stream (Correction 5 item 2), `NPC_ACTION` date and intimacy, `ANSWER_REFUSAL`, and the `REFUSAL_OPEN` guards (including mansion-command.ts, item-command.ts and the Character Life routing), plus the observation change. Every write `clamp(Math.trunc(old + delta))`.
2. C2.1 Step 4: RUN run:green-consent-1 -- npx vitest run packages/simulation/src/__tests__/npc-interaction-consent.test.ts (must pass in full). Commit through the runner (`commit:c2-1 <msgfile>`, message file in delivery/) with message `feat(simulation): consent, refusal and force`. If any other test file in the allowlist fails at this point because it needs C2.2, say so in the report; do not change it.
3. C2.2 Step 3: implement the C2 steps of `runInteractionWeek` in the Decision 6 order, the Decision 7 hooks (lazy work Stress, `forcedThisTerm` renewal rule and reset, term-end request replacement), the request branch of `ANSWER_NOTICE`, and the report `requests` / `expired`, per Correction 5 items 3–5 and the cross-step matrix.
4. C2.2 Step 4: RUN the week, simple, character-life-command and npc-life-week files under new `run:` labels; all must pass in full. Then RUN run:unit-all -- npm test and RUN run:green-typecheck -- npm run typecheck. Commit through the runner (`commit:c2-2 <msgfile>`) with message `feat(simulation): interaction week, requests and jealousy`.
5. RUN run:green-status -- git status --porcelain (must be empty) and RUN run:green-log -- git log --oneline 95b4a54..HEAD.
6. Write delivery/GREEN-REPORT.md (UTF-8, in parts): files changed per commit (every path must be in the allowlist), each §13 inventory row done, test totals per run, and anything you could not do. Then HOLD. Claude reviews the diff before the C2.3 gates.

If a test still fails after two fix attempts, HOLD and report; do not weaken or delete a test or an assertion, add a timeout, or change a RED test. A slow test is a HOLD for the owner.

Reply with the model and effort used, the two commit SHAs, the runner phases with exit codes, test totals, and the report path.
