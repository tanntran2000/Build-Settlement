# Orchestrator release fix-1: E2b.2, TASK-11 P2 (confrontation card id), then commit, timing, gates, smoke, push, TASK-12 launch

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in the SAME thread "P7-E E2b.2 Step 0", and to T3 Claude on TUF (step 11 only). Read this whole file before running anything. `R`, W, `<T3>`, `M` and `<delivery>` keep their meanings from `e2b2-green-tuf.md` (`86e07939`), and every rule there still holds except where this release changes it.

Owner (Tân), 2026-12-19, verbatim, standing approval (mailbox v1.6): "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy" and "Ưu tiên tự động vận hành có lỗi hoặc cần brainstorming quan trọng để tạo tính năng mới thì kêu tôi / Hoặc những lỗi nghiêm trọng cần tôi quyết định". This release is a confirmed in-scope review fix: two allowlisted paths, no existing assertion or expected value changed, no threshold change. It runs under that approval, with no new owner message.

## Why

Codex Cloud TASK-11 (`reports/TASK-11.md`, `b7dcede4`) reviewed PR #146 at `ff34a58d`: checks 1–4 and 6–9 passed, VERDICT FAIL on one P2.

- `packages/simulation/src/npc-ntr-week.ts:143–145` skips the new card when any existing card already has id `ntr-<week>`. The v18 validator accepts any unique text id, whatever the card's week.
- So a valid older card (for example id `ntr-101` with week 100) suppresses week 101's confrontation. The player sees the event but cannot answer it (spec §9.2).

Orchestrator check in the cloud at `ff34a58d`:
1. **Fix.** A card is skipped only when a card for the same event week already exists. The new id is the first unused of `ntr-<week>`, `ntr-<week>-2`, `ntr-<week>-3`, … The loop is bounded, because the list holds at most `confrontationsMax` cards. Discovery is unchanged, as are the card fields and oldest-first eviction. No draw is added.
2. **Test.** One new `it.each` with two cases, `E2B2_CARD_ID … (collide)` and `(other)`, appended to `npc-ntr-behaviour.test.ts`:
   - an older card is put on the NPC, then the state goes through save and reload;
   - after END_WEEK, both cards are present, with the expected id, and there is exactly one confrontation line.
3. **Results.**
   - On the old code, `collide` fails and `other` passes. With the fix, both pass.
   - Behaviour file 51 / 51; focused 7 files 342 / 342 (340 + 2).
   - `npm test` 4,635 / 4,635 in 210 files; typecheck exit 0; lint exit 0.
   - Size: 2 files, +16 / −2.
4. **Script.** `fix1-card-id.cjs` makes both edits.
   - It checks the LF-normalised SHA-256 of each file before and after the edit: `npc-ntr-week.ts` `ea9800ad…` → `c52ab959…`; `npc-ntr-behaviour.test.ts` `edb8123a…` → `7e6eb331…`.
   - It keeps CRLF or LF as found, and refuses a second run.
   - It was tested on both CRLF and LF copies.

## Steps

1. **Check and fast-forward.** Run `git fetch origin main feat/p7e-e2b2-ntr-behaviour docs/codex-handoff`.
   - W must be on `feat/p7e-e2b2-ntr-behaviour` at HEAD `1db3bf9ee9ce2e31dcc02e6592f22bd3769692ba`, with nothing staged and no tracked file changed.
   - `origin/feat/p7e-e2b2-ntr-behaviour` must be `ff34a58db1945ea26bbd87db3ede0a7718396cc2`. That is the GitHub "update branch" merge of `main` `6183641e`, done by the Orchestrator.
   - Then run `git merge --ff-only origin/feat/p7e-e2b2-ntr-behaviour`. It only moves W to `ff34a58d` (tree `327e0f85072483db1e9c01e98c359db6688d4bd4`) and creates no commit. This is the one merge this release allows. Any other merge or any rebase is still forbidden.
   - Any mismatch or refusal is a HOLD.
2. **Copy, byte-exact.** Use `cmd` redirection, never PowerShell `>`:

   ```text
   cmd /c "git show origin/docs/codex-handoff:docs/codex-handoff/carry-over/p7e-e2b2-local/fix1-card-id.cjs > C:\Users\ADMIN\.t3\local-drafts\p7e-e2b2\fix1-card-id.cjs"
   ```

   Check it with `(Get-FileHash -Algorithm SHA256 <file>).Hash` = `5BA2AD1AE0B45525C706E3B1029771E23D881DDAEB4E5DAF3FC9404CC0C319FF`. A missing file or a wrong hash is a HOLD.
3. **Apply.** Run `R run:e2b2-fix1-apply -- node <T3>/local-drafts/p7e-e2b2/fix1-card-id.cjs W`. It prints one JSON line with both files, their end-of-line style and their hashes.
4. **Verify before commit.**
   - `R run:e2b2-fix1-typecheck -- npm run typecheck`: exit 0.
   - `R run:e2b2-fix1-lint -- npm run lint`: exit 0.
   - `R red:e2b2-fix1-focused -- npx vitest run <the same 7 test files as GREEN>` (or the runner's GREEN kind): 342 / 342 pass.
   - `git diff --stat`: exactly the 2 paths, +16 / −2.
5. **Commit.** Run `R commit:e2b2-fix1-commit "fix(simulation): unique confrontation card id (E2b.2 TASK-11 P2)"`. That is one commit with exactly those 2 paths, whose parent is `ff34a58d`.
6. **Quiet and timing.** Use the same procedure as GREEN step 5, with base `000cf974` and the same inputs.
   - Run `R quiet:e2b2-fix1-quiet`.
   - Set `$env:P7E_E2_MEASURE_CANDIDATE = '<delivery>/e2b2-fix1-timing.json'` and `$env:P7E_E2_EXPECT_HEAD = '<the fix-1 commit SHA>'`.
   - Run `R run:e2b2-fix1-timing -- npm test -- packages/simulation/src/__tests__/npc-interaction-simple.test.ts --testNamePattern=across60`, then remove both variables.
   - Pass: every warmed median is strictly under 50 ms.
   - One rerun is allowed: label `run:e2b2-fix1-timing-b`, output `e2b2-fix1-timing-b.json`. A second failure is a HOLD.
7. **Gates.** Run `R gates:e2b2-fix1-gates` (gates 1–7, in AGENTS.md §6 order). Expected unit total: 4,635.
8. **Smoke and size.**
   - Run `R smoke:e2b2-fix1-smoke` (the full `CI=1` smoke). Expected: 554.
   - Then run `R run:e2b2-fix1-size -- npx playwright test tests/e2e/first-download.spec.ts --reporter=json` and report the first-download gzip bytes.
9. **Push.** Run `R push:e2b2-fix1-push e2b2-fix1-gates e2b2-fix1-smoke`. The branch already exists, so this is a fast-forward of `feat/p7e-e2b2-ntr-behaviour`; never force. If the runner refuses an existing branch, HOLD with its output.
10. **Relay and report.**
    - T3 Claude on TUF relays the new delivery and runner files to `docs/codex-handoff` under `carry-over/p7e-e2b2-local/`, add/overwrite only.
    - Report: commit SHA and tree; typecheck, lint and focused totals; size; quiet rounds; the timing table; gate and smoke totals; first-download bytes; the remote ref.
11. **TASK-12 launch (T3 Claude on TUF), right after a successful push.** This falls under the standing approval, so no new owner message is needed.
    - TASK-12 (`tasks/TASK-12.md`, in this same mailbox commit) is the re-review of the pushed fix-1 commit.
    - Launch it with `codex exec resume --cloud 6b2642a4-2420-83ec-8cd9-8334f1d0612b` (the PR #146 thread). Use the v1.6 launch line with `< NUL`, and put the pushed SHA in the prompt.
    - Relay `reports/TASK-12.md` once it is committed.
    - Then send ONE message to the cloud Claude with: the push result, the TASK-12 launch, end and exit, and the report commit. Or send the HOLD, if any step failed.

Do not add checks that this release does not list. Any failure is a HOLD with the exact output. Do not change the script or a test yourself.

Anti-loop: this is the first fix round on this P2. If TASK-12 finds the same issue again, that is a HOLD to the owner.
