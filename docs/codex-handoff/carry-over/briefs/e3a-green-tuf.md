# Orchestrator release: P7-E E3a (commands and let go): GREEN, timing, gates, smoke, push

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder (gpt-6.1-sol xhigh fast) on TUF, in the SAME thread "P7-E E3 Step 0". Read this whole file before running anything. `R`, W, `<T3>` and `<delivery>` keep their meanings from the E3a RED brief (`8313d058`). `<delivery>` = `<T3>/local-drafts/p7e-e3a/delivery`.

This release runs under the owner's standing approval (mailbox v1.6), verbatim: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy". The plan and Correction 18 are owner-approved ("Duyệt theo A"); this release changes no scope, assertion or threshold.

## RED accepted

- RED (relay `03aae81e`): 137 focused tests, 91 intended failures at their target assertions, 46 protected controls passing. Typecheck exit 0, lint exit 0. The baseline was 48 / 48.
- The Orchestrator applied your `RED.patch` at `618a0e93` in the cloud and got the same result: 137 tests, 91 failed (all AssertionError), 46 passed. Typecheck exit 0, lint exit 0.
- Frozen RED test files, by the first 16 characters of their LF-normalised SHA-256:
  - `npc-ntr-command.test.ts` `d181de174abefafe`;
  - `npc-ntr-hooks.test.ts` `e46f750329815c54`;
  - the four edited files keep the `afterSha256` values of your `RED-EDIT.json`.

  A test edit after RED needs an owner release. The only exception is a pure typo in a test name, which you list.

Binding documents:
- the plan at `50ff8de5` (Correction 18 and everything it cites);
- spec v0.10;
- your E3 Step 0 (`ef814393`): `BEFORE-AFTER.md` and `DETERMINISM.md`;
- your E3a `allowlist.json` (18 paths, `03aae81e`).

## Steps

1. **Check.** Run `git fetch origin main docs/p7-npc-design docs/codex-handoff`.
   - `origin/main` must still be `618a0e93`.
   - W must be on `feat/p7e-e3a-ntr-commands` at HEAD `618a0e93`, with exactly your RED paths changed and nothing staged. The four edited files must match `RED-EDIT.json`, and the two new files must match the hashes above.
   - Move `<delivery>/runner/HOLD.txt` to `<delivery>/runner/released/HOLD-e3a-red-accepted.txt`. Move the RED delivery files into `<delivery>/red-accepted/`.
   - Any mismatch is a HOLD.
2. **GREEN.** Implement E3a exactly as your RED pins it, in the 18 allowlist paths only:
   - the four Decision 8 commands, with Correction 1 names and every error code;
   - the `ntrChoose` log entry, with its schema, validator and label;
   - Intervene and Peek through the existing E2 resolver;
   - pleas, Allow and Sharing; Let go;
   - routes R01–R04, R07 and R08;
   - the complete let-go weekly filters and imported guards;
   - guard-bot generation and lists.

   Draw rules: no draw beyond your `DETERMINISM.md`, and every E2a/E2b/P7-C stream stays as it is. Every NPC record gets its own copy before any write (R-038). Any need for a path outside the 18 is a HOLD.

   Then, before any commit:
   - `R run:e3a-green-typecheck -- npm run typecheck`: exit 0;
   - `R run:e3a-green-lint -- npm run lint`: exit 0;
   - `R red:e3a-green -- npx vitest run <the 5 focused test files>`, or the runner's GREEN kind: all 137 pass.
3. **Size.** Report `git diff --stat`. If the total is above about 1,500 changed lines, HOLD before committing.
4. **Commit.** Run `R commit:e3a-commit "feat(simulation): ntr player commands and let go (E3a)"`. This makes one commit with exactly the changed allowlist paths.
5. **Quiet and timing.** Correction 18 item 3: base `618a0e93`, tree `a1132ace`.
   - Run `R quiet:e3a-quiet`. Then, in one PowerShell session:
     - set `$env:P7E_E2_MEASURE_CANDIDATE = '<delivery>/e3a-timing.json'` and `$env:P7E_E2_EXPECT_HEAD = '<your commit SHA>'`;
     - run `R run:e3a-timing -- npm test -- packages/simulation/src/__tests__/npc-interaction-simple.test.ts --testNamePattern=across60`;
     - remove both variables.
   - Use identical S1, S12 and B inputs on base and candidate: cold, then 32 warm-ups and 200 samples.
   - Pass means exit 0 and every warmed full-dispatch median strictly under 50 ms.
   - Report median, p95, max, cold and result hashes, for base and candidate.
   - One rerun is allowed, after a fresh quiet run: label `run:e3a-timing-b`, output `e3a-timing-b.json`. A second failure is a HOLD.
6. **Gates.** Run `R gates:e3a-gates` (gates 1–7).
7. **Smoke and size.**
   - Run `R smoke:e3a-smoke`.
   - Run `R run:e3a-size -- npx playwright test tests/e2e/first-download.spec.ts --reporter=json`, and report the first-download gzip bytes (cap 250,000 B; E2b.2 208,218 B).
8. **Push.** Run `R push:e3a-push e3a-gates e3a-smoke`. This creates the new branch `feat/p7e-e3a-ntr-commands`. Never force. Do not open a PR: the Orchestrator opens it after the Tester pass.
9. **Relay and report.** T3 Claude on TUF relays `p7e-e3a/` to `docs/codex-handoff` under `carry-over/p7e-e3a-local/`, add/overwrite only. Report in the thread, then stop. The report gives:
   - commit SHA and tree;
   - GREEN totals, and the typecheck and lint exits;
   - size; quiet rounds; the timing table;
   - gate and smoke totals; first-download bytes;
   - the remote ref.

Do not add checks that this brief does not list.

Unchanged rules:
- Use the shared runner for every test, gate, smoke and push.
- No `git stash`, `reset` or `clean`.
- No sed, native text pipes, inline `node -e` or inline `python -c` in PowerShell, and no `.ps1` files. Write helper scripts with your file tool and run them through the runner. Check that a helper parses before you run it (lesson from the E2b.2 GREEN HOLD).
- Keep BOM and line endings (check committed blob ids). No blank line at the end of a file.
- The frozen oracle is never rewritten.
- No new per-test timeout or threshold.
- All NPCs are adult women (18+). Mechanics only, non-graphic. Public text never names other games.
- Any failure is a HOLD with the exact output.
- Anti-loop: two failed attempts on the same issue is a HOLD.
