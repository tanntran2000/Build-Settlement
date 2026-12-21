# Orchestrator release GREEN r1: E4a, post-export navigation in the new spec, and the Let go dialog focus trap, then GREEN steps 3–9

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in the SAME thread "P7-E E4 Step 0". This release applies on top of `e4a-green-tuf.md` (`f8bb8b4e`). Every rule there still holds except where this release changes it.

It runs under the owner's standing approval (mailbox v1.6), verbatim: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy". It changes no assertion and no expected value.

## HOLD (relay `165e1dfa`)

Unit 38 / 38; browser 94 / 110. All 88 existing cases pass. 16 of the 22 new cases fail.

Orchestrator diagnosis in the cloud. I applied your `GREEN.patch` at `f2f0227d`, ran `npm run build`, then ran the 4 specs with the Chromium override.

1. **14 failures: a test precondition.** E02, E05, the four E07 variants and E08 fail at both widths.
   - `exportLife()` (frozen helper) switches to the Session view and does not come back.
   - The next steps in those cases then look for Relationship controls that are no longer on screen.
   - E06 has the same problem after its Escape and Cancel exports.
2. **2 failures: a product fix.** E06 fails at both widths on focus containment. In the cloud it failed on Shift+Tab, at line 100.
   - The native `<dialog>` does not keep Tab and Shift+Tab inside the dialog.

## The fixes (both tested in the cloud)

**`e4a-testfix-r1.cjs`** changes only `tests/e2e/npc-ntr.spec.ts` and `tests/e2e/npc-ntr.helpers.ts`.
- **Helper.** It adds `ntrReturn(page, id)`, which runs `selectPerson`, then `selectArea('Description')`, then `openRelationship`.
- **Where it is called.** After each mid-case export in E02, E05, E06 (both), E07 and E08.
- **Two step changes, same intent.**
  - E05 reopens the grid with `keyActivate(page, opener)` before its existing cell assertions.
  - E02's second key press becomes `keyActivate(page, button)` on the same disabled button. It still checks that nothing is dispatched.
- **Unchanged.** No assertion or expected value changes.
- **Hashes.** LF-normalised SHA-256, pre-edit to post-edit: spec `a00b1974…` → `f1168d85…`; helpers `862df385…` → `cbd66d38…`.

**`e4a-dialogfix-r1.cjs`** changes `packages/ui/src/NpcRelationshipTab.svelte`, a path on your allowlist.
- **Change.** It adds `trapFocus(event)` and `onkeydown={trapFocus}` on the dialog. Tab on the last button goes to the first; Shift+Tab on the first goes to the last.
- **Hashes.** On your GREEN file: `b00f973a…` → `e3d1d774…`.

Both scripts keep line endings and refuse a second run. I tested each on CRLF and LF copies.

**Cloud result with both fixes:**
- typecheck 0, with svelte-check showing 0 errors and 0 warnings;
- lint 0;
- build 0;
- unit 38 / 38;
- browser 110 / 110 across the 4 specs at 1280, 1600, 320 and 375, with no flaky tests.

## Steps

1. **Release.** Move `<delivery>/runner/HOLD.txt` to `<delivery>/runner/released/HOLD-e4a-green-browser.txt`, and `GREEN-REPORT.md` to `<delivery>/green-hold-1/`.
   - W must be unchanged since the HOLD: HEAD `f2f0227d`, your GREEN edits in place, nothing staged.
   - Any mismatch is a HOLD.
2. **Copy, byte-exact.** Use `cmd`, never PowerShell `>`.

   ```text
   cmd /c "git show origin/docs/codex-handoff:docs/codex-handoff/carry-over/p7e-e4a-local/e4a-testfix-r1.cjs > C:\Users\ADMIN\.t3\local-drafts\p7e-e4a\e4a-testfix-r1.cjs"
   cmd /c "git show origin/docs/codex-handoff:docs/codex-handoff/carry-over/p7e-e4a-local/e4a-dialogfix-r1.cjs > C:\Users\ADMIN\.t3\local-drafts\p7e-e4a\e4a-dialogfix-r1.cjs"
   ```

   Check both with `Get-FileHash`:
   - `e4a-testfix-r1.cjs` = `73855EFF22EDE4F7AA1987A144C1F49ECA9EF746B448704C9B60D845478AC4F8`;
   - `e4a-dialogfix-r1.cjs` = `D59F33880F16527595E8F3765A4ECA43F65C48B87593C75891640D616DD941D6`.

   A missing file or a wrong hash is a HOLD.
3. **Apply.**
   - `R run:e4a-testfix-r1 -- node <T3>/local-drafts/p7e-e4a/e4a-testfix-r1.cjs W`
   - `R run:e4a-dialogfix-r1 -- node <T3>/local-drafts/p7e-e4a/e4a-dialogfix-r1.cjs W`
4. **Re-verify.** Use new labels: typecheck and lint must exit 0; unit 38 / 38; `npm run build`; the same browser command must give 110 / 110.
   - The new frozen hashes of the two test files are the post-edit values above.
   - Keep both 1280 screenshots: Relationship, and Boundaries, which is now reachable.
5. **Continue** with steps 3–9 of `e4a-green-tuf.md`, unchanged: size, commit, gates, full smoke and first-download size, push with no force, then relay and report.

Do not change a test or product file yourself for this.

Anti-loop: this is the first fix for each issue. A second failure on either is a HOLD to the owner, with the exact output.
