# P7-DESC D1a Fix1 — pushed Builder delivery

Head: f2d7ef36a29942bbd0e8bc7ee30486216addb443
Tree: 20de3b763215721c27fd126a8cc599f8f7492331
Fix base / parent: 59f64f5109c278fb449e4daa5fbff26fa94323e9
PR base: 2d9baa377966e9c58cd86803076b909b25f4686d
Verified remote ref: refs/heads/feat/p7desc-d1a-condition-data
Builder: gpt-6.1-sol, xhigh. Existing PR: https://github.com/tanntran2000/Build-Settlement/pull/152
Release: 9b35d1a7b8109bf259c0eda87fb9e220367a8f04, extending 7bc8e02ff7c690c699f2a763f2bd85ac73655b82.
Standing owner approval: “Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy”.

The two TASK-21 P2 findings are fixed. Shared object() passes undefined for absent own fields without reading Object.prototype; optional-field behaviour is retained. Condition templates check required tokens in the original text and replace known tokens with spaces before checking leftover braces, so removal cannot synthesize a placeholder. D110 adds three joined-fragment regressions; D111 adds getter/value prototype regressions. No prior assertion changed. Exactly two approved paths changed, +24/−7 lines.

| Check | Actual result | Raw evidence |
|---|---|---|
| Expected RED | Exactly 5 failures: D110 ×3, D111 ×2; 43 pass; child exit1, expected-RED runner exit0 | runner/d1a-fix1-red.txt; RED.patch |
| Focused GREEN | 48/48, exit0 | runner/d1a-fix1-green.txt |
| Precommit typecheck / lint | Both exit0; Svelte 0 errors and 0 warnings | runner/d1a-fix1-typecheck.txt; d1a-fix1-lint.txt |
| Exact-head gates1–7 | Seven exit0; 4891/4891 unit tests across 214 files; 154/154 architecture tests; build exit0 | runner/d1a-fix1-gates.txt |
| Full CI=1 smoke | 610 passed (28.2m), exit0 | runner/d1a-fix1-smoke.txt |
| First-download suite | 11 pass; 0 unexpected/flaky/skipped; exit0; 211874 B gzip <250000 | runner/d1a-fix1-size.txt; size-results.json |
| Fast-forward push and remote readback | Both exit0; remote exactly f2d7ef36a29942bbd0e8bc7ee30486216addb443 | runner/d1a-fix1-push.txt |

The approved d1a-fix1.cjs was copied through cmd git show and independently checked with Get-FileHash: ED276F6E99458B68B18DF6F3B4BE50792244DBBC044B6E3446AE17EC01ABFB88. Its pre/post checks passed for both edits. Committed post-hashes match the release: test 56299d6cbfcb4c2d5daaacefe961bcba2eb83dfd3dbf11778d2b0a7e793ea8f8, validator d81092ee3dbce964790856db1fb03e933b934daf2f6a03e032235412eb9373e3. RESULTS.json pins each blob and working-file format. Test LF and validator CRLF are preserved, without BOM. Commit message is UTF-8 LF without BOM and was passed as a file to R commit:d1a-fix1-commit.

Every listed gate, full smoke, size and push log starts at this exact committed head/tree. No failed GREEN, gate or smoke rerun occurred. The sole expected RED is not a HOLD. All execution used the unchanged shared runner; its byte-exact copy and SHA-256 are included. Source remained clean after commit and verification. FINAL.patch is the fix delta on top of the original D1a commit; RED.patch is the test-only delta.

First download differs by 6 B from the previous measured D1a result (211868 B), and by 2012 B from the release-supplied main baseline (209862 B). Those baselines were not remeasured. The existing first-download script, raw Playwright JSON and exact annotated JS/CSS plus entry HTML are included. No extra measurement ran. Build retains Vite's existing >500kB minified-chunk advisory; smoke retains the NO_COLOR/FORCE_COLOR environment warning. Both exit0; no thresholds, timeouts or warning settings changed.

Retained W=C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b for the existing feature branch. Old feat/p7e-e4b-ntr-body-history, main checkout and unrelated retained checkout are untouched. No install, new branch/worktree or cleanup; reclaimed0 B. No new PR opened or merge performed. PR152 was linked to this thread. The Orchestrator owns the subsequent independent Tester/Cloud review and refresh of evidence in git before G5; this local delivery is ready for relay.

Delivery: C:/Users/ADMIN/.t3/local-drafts/p7desc-d1/delivery-d1a/fix1/. Relay add/overwrite only to carry-over/p7desc-d1a-local/fix1/. Every file is under5000000 B. No trace.zip is included.