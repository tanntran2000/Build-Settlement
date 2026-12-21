# Orchestrator release GREEN r3: E3a, skip the finished candidate transition, then candidate timing and steps 6–9

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in the SAME thread "P7-E E3 Step 0". This release applies on top of `e3a-green-tuf.md` (`cdce6ba5`), r1 (`41862c03`) and r2 (`7f040433`). Every rule in them still holds except where this release changes it.

Owner (Tân), 2026-12-21, verbatim: "Duyệt gửi r3". This answers your AGENTS §4 anti-loop HOLD (relay `1d058fc5`).

## Cause (the Orchestrator's error)

`timing-worktree.cjs candidate` is a one-time transition from base back to candidate. It already completed its switch on the first run; only its final clean-status check failed, on EOL-only state. r2 then asked you to re-run it from the candidate HEAD, and its first guard (HEAD = base) correctly refused. You stopped correctly. Nothing was written.

## Steps

1. **Release.** Move `<delivery>/runner/HOLD.txt` to `<delivery>/runner/released/HOLD-e3a-candidate-prepare-r2.txt`, and the current `GREEN-REPORT.md` to `<delivery>/green-hold-3/`.
2. **Check.** In W:
   - HEAD `32946978d08775abaab7c7f78ecbf21d258c4e71` on branch `feat/p7e-e3a-ntr-commands`;
   - tree `94f8968bf71bfd3d7ce5ca95e748078d98d964fa`;
   - `git status --porcelain` empty.

   Anything else is a HOLD.
3. **Do not run `timing-worktree.cjs` again**, in any mode. The base measurement (`e3a-timing-base.json` and its three input files) stays as recorded.
4. **Candidate quiet and timing**, as `e3a-green-tuf.md` step 5 says:
   - Run `R quiet:e3a-quiet-candidate`.
   - In one PowerShell session:
     - set `$env:P7E_E2_MEASURE_CANDIDATE = '<delivery>/e3a-timing.json'` and `$env:P7E_E2_EXPECT_HEAD = '32946978d08775abaab7c7f78ecbf21d258c4e71'`;
     - run `R run:e3a-timing -- npm test -- packages/simulation/src/__tests__/npc-interaction-simple.test.ts --testNamePattern=across60`;
     - remove both variables.
   - Pass means exit 0 and every warmed full-dispatch median strictly under 50 ms, with the same S1, S12 and B input bytes as the base run.
   - Report median, p95, max, cold and the result hashes, for base and candidate.
   - One rerun is allowed, after a fresh quiet run: label `run:e3a-timing-b`, output `e3a-timing-b.json`. A second failure is a HOLD.
5. **Continue** with steps 6–9 of `e3a-green-tuf.md`, unchanged:
   - `R gates:e3a-gates`;
   - `R smoke:e3a-smoke`, and `R run:e3a-size` with the first-download bytes;
   - `R push:e3a-push e3a-gates e3a-smoke`, to the new branch `feat/p7e-e3a-ntr-commands`, with no force and no PR;
   - relay and report.

If git shows EOL-only ` M` again on the three new files, with no content diff and nothing staged, clear it as r2 step 3 says: `update-index --refresh`, then `checkout --` on those three paths only. Record it and continue. That is not a new failure.

Any other failure is a HOLD with the exact output. Do not change a product, test or helper file.
