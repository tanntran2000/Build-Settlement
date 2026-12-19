# Orchestrator release GREEN r1: E2b.2, fixed implementation helper plus a four-value test arithmetic fix, then GREEN steps 2–10

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in the SAME thread "P7-E E2b.2 Step 0". This release applies on top of `e2b2-green-tuf.md` (`86e07939`), and every rule there still holds except where this release changes it. `R`, W, `<T3>`, `M` and `<delivery>` keep their meanings.

Owner (Tân), 2026-12-19, verbatim: "Duyệt gửi GREEN r1".

## GREEN HOLD (relay `855fe4b6`)

Your helper `implement-green.cjs` (SHA-256 `1226daf6…`) failed to parse at line 84: an inner template literal sat inside the outer template. No file was written.

Orchestrator check in the cloud, at `000cf974` with your accepted `RED.patch` (`a60d2468`):
1. **Helper fix.** I changed your five salt literals (lines 84, 85, 89, 103, 111) to plain concatenation, for example `"ntr-cover:" + event.week + ":" + npc.character.id`. The stream names, the event week and the NPC id are unchanged. Nothing else in the file changed. The result is `M/p7e-e2b2-local/implement-green-r1.cjs`, SHA-256 `28e7168e9a7b15e82f0e06724e91828de529fb86538474287e04d8bba2a28286`. It parses and writes 11 files. Typecheck exit 0, lint exit 0.
2. **Two RED tests still failed** (338 / 340): `E2B2_POST` and `E2B2_WORKSHOP` in `npc-ntr-behaviour.test.ts`. The cause is arithmetic in the hand-authored expected values, not the product:
   - Ledger of Plenty is legendary. Its secondary bonus is +4 (`items.json` `bonuses.legendary.secondary`, applied by the unchanged `effectiveSkills`), so management 81 → **85**, not 87.
   - The distracted 70 % gives floor(85 × 0.7) = **59**, not 60. The workshop wheat gain follows: **2120**, not 2140.
   - The main-stat values (technical 79 + 12 = 91) and the other skills were already right.
3. **With those four numbers corrected**, nothing else changed:
   - focused GREEN: 340 / 340;
   - `npm test`: 4,633 / 4,633 tests in 210 files;
   - architecture: check exit 0, test 154 / 154;
   - typecheck exit 0, lint exit 0;
   - size: 18 tracked files +378 / −33, plus the new 378-line test, about 790 lines in total (under 1,500).

The owner approved this release, including the four expected-value corrections. Changing an expected value after RED is allowed here only for that reason. No other test change is allowed.

## Steps

1. **Release.** Move `<delivery>/runner/HOLD.txt` to `<delivery>/runner/released/HOLD-e2b2-green-helper.txt`. Move `GREEN-HOLD.md` and `GREEN-RESULTS.json` into `<delivery>/green-hold-1/`. W must be unchanged since the HOLD: HEAD `000cf974`, the 8 RED paths, nothing staged. The LF-normalised SHA-256 of `npc-ntr-behaviour.test.ts` must be `204ad357…`. Any mismatch is a HOLD.
2. **Copy, byte-exact**, from a checkout that has fetched `origin/docs/codex-handoff`. Use `cmd` redirection, never PowerShell `>`:

   ```text
   cmd /c "git show origin/docs/codex-handoff:docs/codex-handoff/carry-over/p7e-e2b2-local/implement-green-r1.cjs > C:\Users\ADMIN\.t3\local-drafts\p7e-e2b2\implement-green-r1.cjs"
   cmd /c "git show origin/docs/codex-handoff:docs/codex-handoff/carry-over/p7e-e2b2-local/green-testfix-r1.cjs > C:\Users\ADMIN\.t3\local-drafts\p7e-e2b2\green-testfix-r1.cjs"
   ```

   Then check both with `(Get-FileHash -Algorithm SHA256 <file>).Hash`:
   - `implement-green-r1.cjs` = `28E7168E9A7B15E82F0E06724E91828DE529FB86538474287E04D8BBA2A28286`;
   - `green-testfix-r1.cjs` = `DBE7136269CCF267414F713AA5AF70DCB67EE1E90515CF41585AA15DCED0366F`.

   A missing file or a wrong hash is a HOLD, before any runner call.
3. **Apply.**
   - `R run:e2b2-implement-green-r1 -- node <T3>/local-drafts/p7e-e2b2/implement-green-r1.cjs W`
   - `R run:e2b2-green-testfix-r1 -- node <T3>/local-drafts/p7e-e2b2/green-testfix-r1.cjs W`. It checks pre `204ad357…` and post `edb8123a…` on the LF-normalised text and keeps line endings.
4. **GREEN steps 2–10 of `e2b2-green-tuf.md`**, from the typecheck onward, unchanged:
   - typecheck and lint, both exit 0;
   - focused GREEN 340 / 340;
   - size; commit;
   - quiet and timing (one rerun allowed);
   - gates 1–7; smoke and first-download size;
   - push `feat/p7e-e2b2-ntr-behaviour`;
   - relay and report.

   Any failure is a HOLD with the exact output. Do not change a helper or a test yourself.

Do not add checks that this release does not list. Anti-loop: this is the first attempt on the helper and on the arithmetic. A second failure on either is a HOLD to the owner.
