# P7-DESC D1a — pushed Builder delivery

Head: 59f64f5109c278fb449e4daa5fbff26fa94323e9
Tree: 97e08a18a2bde7805ef762856c5302e8bede3235
Base: 2d9baa377966e9c58cd86803076b909b25f4686d
Branch and verified remote: feat/p7desc-d1a-condition-data; refs/heads/feat/p7desc-d1a-condition-data
Builder: gpt-6.1-sol, xhigh. Owner: “Duyệt cả 4 theo A”, Correction1 at17de581ac55cd9c8e19a8b057707e716b14fb394. Release7bc8e02ff7c690c699f2a763f2bd85ac73655b82.

The TRIAL condition catalog, Decision2 types and validateNpcCondition now export from core. Data matches the independent Decision1 literal. Strict nested schemas reject malformed values with npc-condition.json#path diagnostics, including manager-group omissions/duplicates and missing/unknown placeholders. WorldNpc, NpcNtr, ruleset18, generator and UI are unchanged. Exactly6 approved paths, +481 lines; no dependency change.

| Check | Actual result | Raw log |
|---|---|---|
| RED at base | Missing ../catalog.js; test exit1, expected-RED runner exit0 | runner/d1a-red.txt; RED.patch |
| GREEN before commit | 43/43 new tests; typecheck0 errors/0 warnings; lint exit0 | runner/d1a-green.txt, d1a-typecheck.txt, d1a-lint.txt |
| Exact-head gates1–7 | All7 command exits0; 4886 unit tests/214 files;154 architecture tests | runner/d1a-gates.txt |
| Full CI=1 smoke | 610 passed (27.9m), exit0 | runner/d1a-smoke.txt |
| First-download suite | 11 passed, 0 unexpected, exit0; 211868 B gzip <250000 | runner/d1a-size.txt, size-results.json |
| Normal push and remote verify | Both exits0; remote head exactly 59f64f5109c278fb449e4daa5fbff26fa94323e9 | runner/d1a-push.txt |

First-download reference209862 B is supplied by the release, not a fresh baseline build; candidate difference 2006 B. The Playwright annotation records the actual asset list. Tests, thresholds and timeouts were not changed after RED. No failed GREEN/gate/smoke attempt or test rerun occurred. The same43 RED tests occur in the full unit suite; source-format.json and committed blob hashes prove the RED assertion bytes stayed unchanged.

Raw measurement inputs are preserved in size-assets/ (entry HTML plus exactly the annotated JS/CSS) and measurement-script.ts (the unchanged test at this head). No extra measurement was executed. Build output retains Vite's existing >500kB minified chunk advisory; smoke also emits the NO_COLOR/FORCE_COLOR environment warning. Both commands exited0; no warning or budget setting was changed.

Storage: reused W=C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b; npm ci skipped because lockfile blob e53161b3b1e70cf31df8f8c830331140468b9f5c equals E4b and node_modules exists. Old feat/p7e-e4b-ntr-body-history remains0121cd446496a01f951627108728a29890161e1d. Main and unrelated retained city checkout are retained. No worktree, branch or manual cache cleanup; reclaimed0 B. Existing source CRLF/no BOM preserved; new files LF/no BOM. Git's normal autocrlf add warnings are retained in the commit log.

No PR opened, merge performed, extra review agent or unlisted product check run. Independent Tester/Cloud review and GitHub CI remain the Orchestrator's next stages. General skill scaffold/review/cleanup steps were superseded by this explicit six-path/shared-runner release; no scope or contract ruling was taken beyond it. No deferred findings.

Delivery: C:/Users/ADMIN/.t3/local-drafts/p7desc-d1/delivery-d1a/. Relay add/overwrite only to carry-over/p7desc-d1a-local/. Every included file is below5000000 B; no trace.zip is included.