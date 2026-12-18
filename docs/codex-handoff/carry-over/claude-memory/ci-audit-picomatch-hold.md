---
name: ci-audit-picomatch-hold
description: 2026-11-18 required CI npm audit fails on all PRs (picomatch GHSA-fc5q-39xc-vjpf, no fix); Tân chose wait, check for 4.0.8, ask again 2026-11-25
metadata:
  type: project
---

Required CI `quality-gate` fails at "Verify dependencies (npm audit)" since advisory GHSA-fc5q-39xc-vjpf (picomatch ReDoS, high) was widened on 2026-11-17 15:56Z to `<= 4.0.7` with no patched version. picomatch 4.0.7 is only pulled in by dev tools (vite, vitest, svelte-check), not the game bundle. main has the same lockfile, so every PR is blocked. First seen on PR #100 head b94d308 (run 44219449060); main CI 44096764229 at 13:50Z on 11-17 passed before the change.

Tân chose (2026-11-18): "Wait a few days, then decide (Recommended)".

**How to apply:**
- PR #100 G5 is held until CI is green. Do not build the p7a-pr100 evidence folder until the head is final (updating from main changes the head and needs a full re-test).
- At each session, run `npm view picomatch versions` and `gh api advisories/GHSA-fc5q-39xc-vjpf --jq .vulnerabilities`. When a patched version ships: a small deps PR that only refreshes the lockfile (no package.json range change unless needed), then PR #100 updates from main, Claude re-runs gates and smoke, Astra re-checks.
- If still unpatched on 2026-11-25, ask Tân again (option: a narrow, expiring audit exception for this one advisory in a separate CI PR; LAW-08 needs his explicit OK).
- Never add continue-on-error, `|| true` or a blanket audit skip.

Related: [[p7a-npc-core-status]], [[evidence-in-git-mandatory]].

**Update 2026-11-19:** GitHub WITHDREW GHSA-fc5q-39xc-vjpf at 2026-11-18T15:38:56Z (no picomatch release). Local `npm audit --audit-level=moderate` at b94d308: 0 vulnerabilities. Tân asked "bạn có thể tự kiểm tra và vá lỗi này ko?"; Claude re-ran required CI 44219449060 on PR #100 (attempt 2). No lockfile, package.json or CI change was needed. Lesson: before any CI exception, re-check the advisory with `gh api advisories/<id> --jq .withdrawn_at`.
