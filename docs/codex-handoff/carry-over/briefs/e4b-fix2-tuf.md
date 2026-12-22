# Orchestrator release fix-2: E4b, TASK-19 P3 (long counts overlap the partner text)

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in the SAME thread "P7-E E4 Step 0". `R`, W, `<T3>` and `<delivery>` keep their meanings from the E4b briefs.

This release runs under the owner's standing approval (mailbox v1.6), verbatim: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy". Both files are in your 16-path E4b allowlist. No existing assertion, expected value, threshold or scope changes.

## Why

Codex Cloud TASK-19 (`reports/TASK-19.md`, `25a98e1d`) reviewed `cf39bd46`: **VERDICT FAIL**, one new P3. All three fix-1 findings are closed.

Fix-1 put `white-space: nowrap` on the whole Count column, number cells included. A very long count then paints over the Partners cell. The fix-1 brief suggested `nowrap` without limiting it to the header, so this is the Orchestrator's miss.

## The fix, already verified in the cloud at `cf39bd46`

- `e4b-fix2-test.cjs` adds the case `E4B_FIX2_COUNT` to `tests/e2e/npc-ntr.spec.ts`. It records a count of 1,000,000,000 and checks at the desktop width, 375 and 320 that the number fits its cell and ends before the partner text starts.
- `e4b-fix2-css.cjs` changes one rule in `NpcBodyHistory.svelte`. The column width stays, and `nowrap` applies to `thead th:nth-child(2)` only.
- Cloud results:
  - before the CSS fix, only the new case fails: 99 px in a 64 px cell at 1280, 116 px in a 73 px cell at 1600;
  - after it: unit 56/56, browser 144/144 over the 4 focused specs, typecheck 0, lint 0.
- Both scripts check hashes, keep line endings and refuse a second run. Both were tested on CRLF and LF copies.

## Steps

1. **Check.** W is at `cf39bd46bfe8eb26fa11356bffcd24ade3039390` on `feat/p7e-e4b-ntr-body-history`, clean. Any mismatch is a HOLD.
2. **Copy, byte-exact**, with `cmd /c "git show <mailbox commit>:<path> > <file>"`, then check with `Get-FileHash`:
   - `carry-over/p7e-e4b-local/e4b-fix2-test.cjs` = `C0A8B375784FCCF751AC5565DEEA4150473E6531152208C09E43EA098818BDD6`
   - `carry-over/p7e-e4b-local/e4b-fix2-css.cjs` = `59477A4F688C4BE0B4F890DDFA9700C3504D449E005531EF860F9F48A8F085BB`
3. **RED.** Apply the test script, run `npm run build`, then run `tests/e2e/npc-ntr.spec.ts`. Only `E4B_FIX2_COUNT` fails, at both widths. Anything else is a HOLD.
4. **GREEN.** Apply the CSS script. Then typecheck 0, lint 0, unit 56/56, build, and the 4 focused specs 144/144. Keep new 1280 details and grid screenshots.
5. **Commit** once on top of `cf39bd46`, with exactly these 2 paths: `fix(ui): keep long body counts inside their cell (E4b TASK-19)`.
6. **Gates, full smoke, first-download size, push** with new `e4b-fix2-*` labels. The push is a fast-forward, never force. The expected smoke total is 610.
7. **Relay** `p7e-e4b/`, add/overwrite only, and report commit, tree, RED/GREEN results, gate and smoke totals, and first-download bytes.

Do not add checks that this brief does not list. The unchanged rules of `e4b-fix1-tuf.md` still apply.

Anti-loop: this is the second fix round that touches the Count column. If the re-review finds the Count column wrong again, that is a HOLD to the owner (AGENTS.md §4).
