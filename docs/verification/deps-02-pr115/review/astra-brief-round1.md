DEPS-02 independent review, round 1 (Astra). You are the independent Reviewer for Haven (tanntran2000/Build-Settlement). Follow AGENTS.md. Read-only: do not edit, commit, push, install, build or run tests. Use git object commands (git show / git diff on commits) and read-only network lookups only; the working tree is in use by the Tester.

PR: https://github.com/tanntran2000/Build-Settlement/pull/115, head a0b8f2729b27fc4df44a9fb9a1c576f60056b07b (tree 74af591e4a9567559b543e47b4054546bb145730), base main 78b663228a977c623943fb7466db5d30ac4ba6a3.
Binding WP: docs/superpowers/plans/2026-12-02-deps-02-minimatch.md at 23bf0c73186ef1164e77befa2483fbb897e0c870 (branch docs/deps-02). Read it first, including the expected diff.
Owner (Tân), verbatim: "Duyệt cách A".

Check and report:
1. The diff main...head is exactly the WP's expected diff: package.json overrides.minimatch 11.0.3 → 11.0.10 (1 line) and package-lock.json 8 lines in node_modules/minimatch and node_modules/@isaacs/nonrecursive-glob-match; no other file, no line-ending change (0 CR bytes in both committed blobs), commit subject as in the WP.
2. Both integrity values equal the registry's `npm view <pkg>@<version> dist.integrity`; the resolved URLs are the official registry tarballs.
3. minimatch 11.0.10's published dependencies and engines match the lockfile entry; @isaacs/nonrecursive-glob-match 1.1.0 has no further dependencies missing from the lockfile; Node 24 (CI) satisfies `20 || >=22`; nothing else in the lockfile needs to change and the override still covers every minimatch consumer (eslint 10.12.0, @eslint/config-array 0.23.5, @typescript-eslint/typescript-estree 8.71.2).
4. GHSA-cf2h-pxjq-68xw, GHSA-c859-jr93-m5j4, GHSA-hqmv-qgp3-jx75: still active (withdrawn_at null), ranges cover 11.0.3, and 11.0.10 is outside all three. Note anything unusual about the 11.0.8–11.0.10 and nonrecursive-glob-match 1.1.0 releases from public metadata (maintainers, publish dates).
5. No project source imports minimatch; the change cannot reach the game bundle.
6. No CI weakening, no audit exception, nothing outside WP scope (LAW-01, LAW-08).

Write the verdict to C:/Users/Admin/.t3/local-drafts/deps-02/astra-review/astra-round1.md: first line `VERDICT: PASS` or `VERDICT: FAIL`, then findings by severity (P1/P2/P3) with evidence (commands and outputs). Reply with the verdict and the file's SHA-256.
