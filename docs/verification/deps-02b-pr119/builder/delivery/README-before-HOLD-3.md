# DEPS-02B Builder evidence — smoke running

Owner (Tân), verbatim, 2026-12-05: "DEPS-02 cách B"; "Duyệt G1"; HOLD 1 release: "Ok vậy làm b"; HOLD 2 release: "Duyệt chạy lại".

Builder: Codex, gpt-6.1-sol, xhigh. Recorded UTC: 2026-12-05T11:04:24.089Z. PR creation belongs to the Orchestrator; no PR opened by Builder.

Branch: `chore/deps-02b-drop-minimatch-override`. Tested head: `1687631768e9840e8c696a0bd6015447d07ee210`; tested tree: `42107c45ce922aa6494403103b51d64301ace0fe`; base: `a00a1a0db5e7d2fb26997731831687e0905a039e` (tree `0badc84fc430d7e42a464786d0675fe454a572db`). WP docs commit: `7d540b955a69c18843ab1705e23eb733508d801b`, SHA-256 `778f1ce670446872e8ba700cd86c6156092be7f1983a741f5fa23e280012ea2a`. Shared runner SHA-256 matched `e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9`. Patch SHA-256 matched `0902146d6efc79e30aafd1dbe497942c2edbbc61151d38d1be32ffb164b9b450`.

| Check | Result |
|---|---|
| Clean restore / approved normalized blob IDs | Passed |
| Exact committed diff | 2 files, 55 insertions(+), 52 deletions(-) |
| npm ci | Exit 0; 190 packages added |
| minimatch | One deduplicated 11.0.10, no override |
| Base and post-change audit | Exit 0, 0 vulnerabilities |
| Pre-commit lint / typecheck | Exit 0; no lint warnings; Svelte 0 errors, 0 warnings |
| Pre-commit unit | 3,719 tests / 179 files passed |
| Committed blobs | Correct IDs and LF SHA-256; 0 CR bytes each; see blob-checks.json |
| Quiet before gates | First round; CPU mean 5.6%, max 15%; ports 4173/4174 free |
| Exact-head gates 1–7 | All exit 0, in mandatory order |
| Gate architecture tests | 154 passed, 0 failed |
| Gate unit rerun | 3,719 tests / 179 files passed |
| Quiet before smoke | First round; CPU mean 1.4%, max 4%; ports free |
| Full CI=1 smoke | RUNNING; no result yet |
| Push / remote branch SHA | Pending smoke |

The pre-commit unit run and gate unit rerun are both required by the brief; neither was a failure retry. npm ci emitted an esbuild install-script approval notice; build emitted a chunk-size advisory. Both commands exited 0 and their full stdout/stderr are preserved. No lint warning occurred.

HOLD 1: original WP wrongly required LF working files although approved hashes described CRLF; released by "Ok vậy làm b" and corrected to committed-blob checks. HOLD 2: Builder setup tool error `wpText is not defined`, before resumed runner commands; released by "Duyệt chạy lại". Previous reports, checks, exit records and HOLD-1.txt / HOLD-2.txt are preserved. This continuation used self-contained reads, unchanged runner, and the new labels prescribed by the release; no line-ending setting was changed.

All runner phases, their UTC times, HEAD/tree and command exit codes are in runner-exits.json; full outputs are in runner/*.txt. The final manifest will be refreshed after smoke and push.

The original test/r033-p3-precision branch remains unchanged. Assigned worktree retained for completed code and verification tooling; no worktree created or removed, reclaimed storage 0 bytes. Tester bundle comparison/sleep check, independent review, CI, PR and G5/G6 belong to the Orchestrator/Tester workflow. Final exact-head evidence must be committed on the docs branch under AGENTS.md §6 before G5.
