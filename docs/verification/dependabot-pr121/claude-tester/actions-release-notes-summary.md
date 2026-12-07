# Release notes v4 → v7, as they bear on Haven's workflows (Claude's summary)

Read by Claude on 2026-12-07 from the GitHub releases of `actions/checkout`, `actions/setup-node` and `actions/upload-artifact` (`gh api repos/actions/<name>/releases`, major tags v5.0.0, v6.0.0, v7.0.0). Summary in Claude's words; upstream text, contributor names and links are not copied.

| Action | Major change | Haven's use | Effect |
|---|---|---|---|
| checkout v5 | Runs on Node 24; needs runner ≥ 2.327.1 | GitHub-hosted `ubuntu-latest` in all three workflows | None (hosted runners are current) |
| checkout v6 | Persisted credentials go to a separate file | No workflow pushes or runs git with the token after checkout | None |
| checkout v7 | ESM module; refuses to check out a fork PR on `pull_request_target` and `workflow_run` | Triggers are `push`, `pull_request`, `issue_comment`, `pull_request_review_comment`, `issues`, `pull_request_review` | None |
| setup-node v5 | Node 24; automatic caching when `package.json` has `packageManager` | No `packageManager` field; `ci.yml` sets `cache: "npm"` explicitly | None (cache restored in the PR run) |
| setup-node v6 | Automatic caching limited to npm | npm | None |
| setup-node v7 | ESM; cache key outputs; no dummy `NODE_AUTH_TOKEN` export | No npm publish or registry auth | None |
| upload-artifact v5 | Supports Node 24 but still defaults to Node 20 | Hosted runner | None |
| upload-artifact v6 | Node 24 becomes the action runtime; runner ≥ 2.327.1 | Hosted runner | None |
| upload-artifact v7 | ESM; optional `archive: false` for single files (default unchanged: zipped) | `git-evidence` (always) and `playwright-failure` (on smoke failure) with `name`/`path`/`retention-days` | None; the PR run uploaded `git-evidence` (450 bytes) with v7 |

Proof in the PR run at the head: `ci-run-47695646377-excerpt.txt` (action SHAs resolved for v7, Node v24.22.3, audit pass, 3,720 unit, 473 smoke, artifact upload, zero GitHub Actions warning/error annotations; the raw log keeps ordinary npm, Vite and git warnings, as on main). Not exercised at the head: the `playwright-failure` upload, which runs only when the smoke fails; it uses the same inputs as `git-evidence`.
