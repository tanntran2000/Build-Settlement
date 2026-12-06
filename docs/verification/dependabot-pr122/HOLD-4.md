# Dependabot PR #122 HOLD 4 (2026-12-06, Astra round 4)

- Astra 6.2 high, thread mcp:2e13923e-d0aa-4d1a-9595-a82311a16c93, verdict FAIL (file astra-review/astra-round4.md, SHA-256 532ec69e7a02b409c02a84ac189baec3c0ed336c198f04b2a9ab4151e022a379). Same head 3ea7050, evidence deaad8b.
- Round 3's P1 closed: live PR body links deaad8b (36/36) and quotes all seven owner decisions; all 36 hashes match; checks unchanged.
- New P1: claude-tester/pr122-body-after-hold3.md (added by Claude in deaad8b) is a full copy of the PR body, including Dependabot's upstream release notes with 33 contributor credits linking 10 GitHub profiles. AGENTS.md §6.6 allows personal data only in the owner's quoted decisions. Cause: Claude saved the whole read-back body instead of only the Haven section.
- No P2. Nothing changed. Fourth FAIL on #122; each round so far closed the previous finding and found a new one in material Claude added → owner (AGENTS.md §4).
- Note: the file stays in git history at deaad8b (removing it from history would need a force-push, which is not allowed); the same text is public in the PR body itself.

## Release (2026-12-06)

Owner (Tân), verbatim: "Duyệt sửa bản sao". Decision: replace claude-tester/pr122-body-after-hold3.md with the Haven verification section only plus a SHA-256 of the omitted Dependabot text; add HOLD 4 and Astra round 4 to the evidence; refresh README, SHA256SUMS, owner record and the PR body; then Astra round 5 on that delta, then G5.
