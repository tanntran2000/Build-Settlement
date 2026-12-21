# Orchestrator release GREEN r1: E3a, one RED test input fix, then GREEN steps 2–9

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in the SAME thread "P7-E E3 Step 0". This release applies on top of `e3a-green-tuf.md` (`cdce6ba5`); every rule there still holds except where this release changes it. `R`, W, `<T3>` and `<delivery>` keep their meanings.

Under the owner's standing approval (mailbox v1.6), verbatim: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy". This is a test-only input fix: no assertion and no expected value changes.

## GREEN HOLD (relay `7b76add0`)

Focused 136 / 137. The only failure is `E3A_RF2_R08 SELL_NPC` at `npc-ntr-command.test.ts:257`: "departure succeeds after paid NTR choice", expected true.

Orchestrator diagnosis in the cloud, at `618a0e93` with your RED and GREEN edits:
- The test fixture (`mainFixture('hall-39', 1)` plus a generated slave) has **no enabled Slave Market**.
- `SELL_NPC` therefore returns `NO_BUILDING` ("An enabled acquisition building is required.") at `npc-acquisition.ts:133`, before anything E3a does. `RELEASE_NPC` has no building check, which is why it passed.
- Probe: the same fixture plus `BUILD { tileId: 'slum-1', typeId: 'slave-market' }`, then `SELL_NPC`, succeeds.
- The fault is in the RED test input, not in your implementation. Your product code must not change for this.

## The fix

`e3a-testfix-r1.cjs` changes only the setup of that `it.each`:
- `const s` becomes `let s`;
- for `SELL_NPC` only, it first builds a Slave Market at `slum-1` through the real `BUILD` command.

No assertion and no expected value changes. `RELEASE_NPC` is untouched.

The script:
- checks the LF-normalised SHA-256 of `npc-ntr-command.test.ts` before (`d181de17…`, your frozen RED file) and after (`7be64389…`);
- keeps line endings and refuses a second run;
- was tested on CRLF and LF copies, and eslint exits 0 on the result.

## Steps

1. **Release.** Move `<delivery>/runner/HOLD.txt` to `<delivery>/runner/released/HOLD-e3a-green-sell-fixture.txt`, and `GREEN-REPORT.md` to `<delivery>/green-hold-1/`.
   - W must be unchanged since the HOLD: HEAD `618a0e93`, no commit, your GREEN edits in place.
   - The frozen RED files must still match.
   - Any mismatch is a HOLD.
2. **Copy, byte-exact.** Use `cmd`, never PowerShell `>`:

   ```text
   cmd /c "git show origin/docs/codex-handoff:docs/codex-handoff/carry-over/p7e-e3a-local/e3a-testfix-r1.cjs > C:\Users\ADMIN\.t3\local-drafts\p7e-e3a\e3a-testfix-r1.cjs"
   ```

   Check it with `(Get-FileHash -Algorithm SHA256 <file>).Hash` = `4B4149A094D2E7A271420D44DE3DBAC1B18C7CA160622160DBEF7BBBCC4E09E1`. A missing file or a wrong hash is a HOLD.
3. **Apply.** Run `R run:e3a-testfix-r1 -- node <T3>/local-drafts/p7e-e3a/e3a-testfix-r1.cjs W`.
4. **Re-verify.**
   - `R run:e3a-green-typecheck-r1 -- npm run typecheck`, exit 0.
   - `R run:e3a-green-lint-r1 -- npm run lint`, exit 0.
   - `R red:e3a-green-r1 -- npx vitest run <the 5 focused test files>`: all 137 pass.
5. **Continue** with steps 3–9 of `e3a-green-tuf.md`, unchanged: size, commit, quiet and timing (base `618a0e93`), gates, smoke and size, push, relay and report. The commit includes the fixed test file.

Do not change a test or product file yourself for this.

Anti-loop: this is the first fix for this failure. If the `SELL_NPC` case still fails after the fix, that is a HOLD to the owner, with the exact error code the command returned.
