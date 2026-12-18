# WP-E2E-EVIDENCE-PATH-01 — Browser smoke evidence leaves the checkout clean (v1.0 — Approved)

> **Approval provenance**: Owner approved draft v0.1 on 2026-12-18 in the Builder's cloud session, verbatim: "Approve WP v0.1". Approved draft: commit `210652f30fdffcc5ce27ee5f0ff8ad5602fd7e3e`, file SHA-256 `1a36c13505356f28a4092dba3f1eea36727235335f6ab6bf051fc82013ab8e4c`. v1.0 changes only this header block; the plan below is the approved v0.1 text.
> **Not yet authorized**: opening the PR (G4). The Builder asks the owner before opening it.
> **Base**: `main` at `e762c9d0ca3025347f17b38caba02ae9addec0d8` (Merge PR #141).
> **Branch**: `claude/loving-gauss-7fdbbr` (the cloud session's assigned branch; WP, code and evidence all live here).
> **Builder**: Claude (cloud session). **Tester / Reviewer**: independent, assigned by the owner or orchestrator. **Merge**: dot or Tân only (G5).

## G0 — Problem and scope

Two browser smoke specs hard-code a Windows path for accessibility and screenshot evidence:

| File:line | Value |
| --- | --- |
| `tests/e2e/crafting.spec.ts:139` | `const evidence = 'C:/Users/Admin/.t3/local-drafts/p6b-prC';` |
| `tests/e2e/items.spec.ts:45` | `const evidence='C:/Users/Admin/.t3/local-drafts/p6a-prC';` |

- On Linux (CI, cloud containers) the path is relative, so `CI=1 npm run test:smoke` creates an untracked `C:/Users/Admin/.t3/local-drafts/{p6a-prC,p6b-prC}/{accessibility,screenshots}` tree inside the checkout. The worktree is dirty after the smoke (seen 2026-12-18 in a cloud Tester run at `8975226`).
- On another Windows PC (TUF, user ADMIN) it writes outside the repo into a folder that may not exist for that user.

**Player-facing outcome**: none. This is test tooling only.

**Goal**: by default, evidence goes to Playwright's per-test output folder (`test.info().outputPath(...)` under the already git-ignored `test-results/`). An opt-in environment variable sends it to one folder of the tester's choice instead. Nothing is written into the checkout by default.

**Will not do in this WP**:
- Change any assertion, test name, test count, viewport or fixture.
- Change `playwright.config.ts`, `.gitignore`, `package.json`, CI workflows or any helper other than the one new file below.
- Touch `packages/simulation/src/__tests__/fixtures/p7c-path-diff.ts:106`. It also writes to `C:/Users/Admin/.t3/local-drafts/p7c-prC1/...`, but it is a manual Node script (not matched by vitest's `packages/**/*.test.ts`, not run by any gate) and `p7d-d1-path-diff.ts:73` lists it among frozen old tools. It needs a separate decision if the owner wants it fixed.
- Delete stray `C:/...` folders that earlier smoke runs left in other checkouts (AGENTS.md §5.8). The README will say how to recognise them.

## Design

New file `tests/e2e/evidence.helpers.ts` (not matched by Playwright's default `*.spec|test.ts` pattern, so it is not a test):

```ts
import { test } from '@playwright/test';
import { isAbsolute, join } from 'node:path';

// Evidence goes to the running test's Playwright output folder (test-results/, git-ignored).
// Set HAVEN_E2E_EVIDENCE_DIR to an absolute folder to collect it there instead, under <folder>/<set>/.
export function evidencePath(set: string, ...parts: string[]): string {
  const root = process.env.HAVEN_E2E_EVIDENCE_DIR;
  if (!root) return test.info().outputPath(...parts);
  if (!isAbsolute(root)) throw new Error('HAVEN_E2E_EVIDENCE_DIR must be an absolute path');
  return join(root, set, ...parts);
}
```

In each spec the `const evidence = '…'` line is removed and each `${evidence}/x/y` becomes `evidencePath('p6b-prC', 'x', 'y')` (crafting) or `evidencePath('p6a-prC', 'x', 'y')` (items). The `mkdir(..., { recursive: true })` calls stay, pointed at the new paths. File names inside the folders do not change.

Notes:
- A relative `HAVEN_E2E_EVIDENCE_DIR` is refused with a clear error, so the opt-in path cannot recreate this bug.
- On the Admin PC, `HAVEN_E2E_EVIDENCE_DIR=C:/Users/Admin/.t3/local-drafts` reproduces the old layout exactly (`…/p6a-prC/…`, `…/p6b-prC/…`). Without it, evidence for each test is in `test-results/<test>/accessibility|screenshots/`, which Playwright clears at the start of each run, as for the other specs that already use `outputPath` (`acquisition`, `npc-bonds`, `title`).
- `test.info()` is valid here because every call site runs inside a test body (`auditPanel`, `auditItems` and three test bodies).
- One helper instead of a copy in each spec keeps the env-var rule in one place, at the cost of one new file.

## Related laws

- **LAW-01**: diff limited to the allowlist below.
- **LAW-07**: every claim backed by the committed log at the exact head.
- **LAW-08**: no CI weakening; no secrets or personal paths added.
- LAW-02/03/04/05/06: not touched (no `packages/` code, no save format, no gameplay).
- Save/content risk: none.

## Exact allowlist

**Create**
- `tests/e2e/evidence.helpers.ts`
- `docs/work_packages/WP-E2E-EVIDENCE-PATH-01.md` (this file; v1.0 records the approval)
- `docs/verification/e2e-evidence-path-01-pr<N>/README.md`
- `docs/verification/e2e-evidence-path-01-pr<N>/gates-1-7.txt`
- `docs/verification/e2e-evidence-path-01-pr<N>/smoke-and-worktree.txt`
- `docs/verification/e2e-evidence-path-01-pr<N>/baseline-repro.txt`
- `docs/verification/e2e-evidence-path-01-pr<N>/opt-in-check.txt`

**Modify**
- `tests/e2e/crafting.spec.ts`: one import line, remove line 139, the evidence paths on lines 198, 199, 211, 213, 214.
- `tests/e2e/items.spec.ts`: one import line, remove line 45, the evidence paths on lines 62, 70, 136, 160, 161, 170.
- `docs/INTERNAL_PROGRESS_TRACKER.md`: G6 entry only (merge SHA, tree hashes, main CI run), after merge.

**Frozen**: everything else, explicitly `playwright.config.ts`, `.gitignore`, `package.json`, `package-lock.json`, `.github/workflows/*`, `tests/e2e/character-life-navigation.helpers.ts`, `packages/simulation/src/__tests__/fixtures/p7c-path-diff.ts`, and every `expect(` line in both specs.

## Acceptance tests

| ID | Check | Pass condition |
| --- | --- | --- |
| A1 | Baseline repro at `e762c9d` (before the change): build the regression UI, run the two specs, then `git status --porcelain` | Shows `?? C:/` (proves the bug and the check). |
| A2 | After the change: full `CI=1 npm run test:smoke` on Linux | Same test count as A1's full-smoke baseline, 0 failed. |
| A3 | `git status --porcelain` right after A2 | Empty. |
| A4 | `HAVEN_E2E_EVIDENCE_DIR=<absolute scratch dir>` run of the two specs | Files appear under `<dir>/p6a-prC/` and `<dir>/p6b-prC/` with the old names; `git status --porcelain` empty. |
| A5 | `HAVEN_E2E_EVIDENCE_DIR=relative/dir` | Specs fail with "must be an absolute path"; nothing written in the checkout. |
| A6 | `git grep -n "C:/Users" -- tests/e2e` | No match. |
| A7 | `git diff -U0 origin/main...HEAD -- tests/e2e \| grep -E '^[-+].*expect\('` | Empty (no assertion changed). |
| A8 | `git diff --name-only origin/main...HEAD` | Only allowlisted paths. |
| A9 | Gates 1–7 of AGENTS.md §6 at the exact head, plus full smoke | All exit 0, logged with UTC times, HEAD and tree. |

Evidence for A1–A9 is committed under `docs/verification/e2e-evidence-path-01-pr<N>/` before G5, per AGENTS.md §6. The PR body links it and quotes the owner's approval verbatim.

## Steps

1. G1: owner approves this version. Builder records the approval and SHA-256 in v1.0.
2. A1 baseline (smoke total and the stray `C:/` tree) on the unchanged base.
3. Add the helper and edit the two specs (one commit).
4. A2–A8, then gates 1–7 at the head; write the evidence folder (one commit, UTF-8 checked).
5. G3/G4: push, open the PR only once the owner has said to, independent review; Builder records the review verdicts and T3 thread ids that the owner or orchestrator supplies.
6. G5: dot or Tân merges. G6: tracker entry.

## Risks and HOLD

- If either spec fails after the change for a reason other than the path (for example a pre-existing flake), the Builder records it, does not touch assertions, and goes to HOLD after 2 fix attempts (AGENTS.md §4).
- The Admin PC loses automatic evidence collection in `C:/Users/Admin/.t3/local-drafts` unless the variable is set. This is intended: the default must not write outside Playwright's output folder.
