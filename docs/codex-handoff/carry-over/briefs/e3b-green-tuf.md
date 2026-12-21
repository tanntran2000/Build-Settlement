# Orchestrator release: P7-E E3b (consent, refusal, body record, Brothel date): GREEN, timing, gates, smoke, push

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in the SAME thread "P7-E E3 Step 0". Read this whole file before running anything. `R`, W, `<T3>` and `<delivery>` keep their meanings from the E3b briefs; `<delivery>` = `<T3>/local-drafts/p7e-e3b/delivery`.

This release runs under the owner's standing approval (mailbox v1.6), verbatim: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy". The scope is Correction 18, approved by the owner with "Duyệt theo A". This release changes no scope, assertion or threshold.

## RED accepted

- Your RED (relay `b96fe41b`): 306 focused tests, 58 intended failures and 248 protected passes. Typecheck 0, lint 0, baseline 236 / 236. The oracle repair passed.
- I applied your `RED.patch` at `2fdff220` in the cloud and got the same: 306 / 58 / 248, every failure an AssertionError, typecheck 0, lint 0.
- I also checked the body expectations. Each extra act adds one `how` count, the same as the E2 encounter path (`npc-ntr-week.ts:84–86` through `addBody`).
- The eight RED test files are frozen. These are the first 16 characters of the LF-normalised SHA-256 of each:
   - `packages/core/src/interaction/__tests__/npc-interaction-data.test.ts` `87f6121b6deaa2fb`;
   - `packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts` `d6c2766e7794468f`;
   - `packages/simulation/src/__tests__/guard-bot-self.test.ts` `55fe4c895d11aca3`;
   - `packages/simulation/src/__tests__/npc-interaction-consent.test.ts` `e6a1444e14b8690d`;
   - `packages/simulation/src/__tests__/npc-interaction-week.test.ts` `2b7318a39e94d825`;
   - `packages/simulation/src/__tests__/npc-ntr-c14.test.ts` `d925305e64f640a6`;
   - `packages/simulation/src/__tests__/npc-ntr-command.test.ts` `bfb4b94ebefb9ddf`;
   - `packages/simulation/src/__tests__/npc-ntr-hooks.test.ts` `f5f4ef6878e90fd0`;

  A test edit after RED needs a release. A missing-precondition fix, such as a building or a status, is the only kind the Orchestrator can release, as in E3a r1.

Binding documents:
- plan `50ff8de5`, Correction 18;
- spec v0.10;
- your E3 Step 0 (`ef814393`);
- your E3b `STEP0-CHECK.md` and `allowlist.json` (15 paths).

## Steps

1. **Check.**
   - Run `git fetch origin main docs/p7-npc-design docs/codex-handoff`.
   - `origin/main` must still be `2fdff220`. If `main` CI for `2fdff220` ended red, the Orchestrator stops you before this point.
   - W must be on `feat/p7e-e3b-ntr-consent-body` at `2fdff220`, with exactly the eight RED paths changed, matching the hashes above, and nothing staged.
   - Move `<delivery>/runner/HOLD.txt` to `<delivery>/runner/released/HOLD-e3b-red-accepted.txt`, and the RED delivery files into `<delivery>/red-accepted/`.

   Any mismatch is a HOLD.
2. **GREEN.** Implement E3b exactly as your RED pins it, in the product paths of the 15 only:
   - tier consent terms;
   - the Corrupted refusal at `ntr-refuse` draw 1, with the saved seq;
   - one shared Player body append on every completed intimacy route, with extras at `ntr-extra` draw 2 and rollback on overflow;
   - the Brothel date, `NO_VENUE`, no hobby match, and the optional pending venue (an old record is Tavern);
   - the history template and its validator;
   - guard date-venue generation.

   No other draw. R-038: copy each NPC record before any write. Any need for a path outside the 15 is a HOLD.

   Then:
   - `R run:e3b-green-typecheck -- npm run typecheck`, exit 0;
   - `R run:e3b-green-lint -- npm run lint`, exit 0;
   - `R red:e3b-green -- npx vitest run <the 7 focused test files>`: all 306 pass.

   Check that any helper script parses before you run it. If one case fails only because a fixture lacks a precondition, HOLD with the exact error code; do not edit the test.
3. **Size.** Report `git diff --stat` plus the line counts of new files. If it is above about 1,500 lines, HOLD.
4. **Commit.** Run `R commit:e3b-commit "feat(simulation): ntr consent terms, refusal, body record and brothel date (E3b)"`. That is one commit with exactly the changed allowlist paths.
5. **Timing.** Base `2fdff220`, tree `94f8968b`, per Correction 18. Use the same method as E3a: your timing helper with **base** mode once and **candidate** mode once, then the measured runs.
   - Do not write LF bytes over files that git checks out as CRLF.
   - If the candidate transition fails only on EOL-only ` M` paths (no content diff, nothing staged), clear them with `git update-index --refresh` and then `git checkout --` on those paths only. Never re-run a transition.

   Run in this order:
   - `R quiet:e3b-quiet-base`, then base timing;
   - `R quiet:e3b-quiet-candidate`;
   - with `P7E_E2_MEASURE_CANDIDATE = <delivery>/e3b-timing.json` and `P7E_E2_EXPECT_HEAD = <commit>`, run `R run:e3b-timing -- npm test -- packages/simulation/src/__tests__/npc-interaction-simple.test.ts --testNamePattern=across60`.

   Pass: every warmed median under 50 ms, with the same S1, S12 and B input bytes on both sides. One rerun is allowed (`run:e3b-timing-b`); a second failure is a HOLD.
6. **Gates.** `R gates:e3b-gates`.
7. **Smoke and size.** `R smoke:e3b-smoke`, then `R run:e3b-size -- npx playwright test tests/e2e/first-download.spec.ts --reporter=json`. Report the first-download gzip bytes (cap 250,000 B; E3a 209,134 B).
8. **Push.** `R push:e3b-push e3b-gates e3b-smoke` to the new branch `feat/p7e-e3b-ntr-consent-body`. Never force; no PR.
9. **Relay and report.** T3 Claude on TUF relays `p7e-e3b/`, add/overwrite only. The report gives:
   - commit SHA and tree;
   - GREEN totals;
   - typecheck and lint exits;
   - size;
   - quiet rounds;
   - the timing table with hashes;
   - gate and smoke totals;
   - first-download bytes;
   - the remote ref.

Do not add checks that this brief does not list.

Unchanged rules:
- Shared runner only.
- No `git stash`, `reset` or `clean`.
- No sed, native text pipes, inline `node -e` or inline `python -c` in PowerShell, and no `.ps1` files.
- No new per-test timeout or threshold.
- Keep BOM and line endings; no blank line at the end of a file.
- The frozen oracle is never rewritten.
- All NPCs are adult women (18+). Mechanics only, non-graphic. Public text never names other games.
- Any failure is a HOLD with the exact output.
- Anti-loop: two failed attempts on the same issue is a HOLD.
