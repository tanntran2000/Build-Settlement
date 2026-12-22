# Orchestrator release: P7-DESC D1b, release 1 (pins resolved, continue to push), TUF Builder

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in the SAME thread. Your HOLD (`2179e019`) was right. This release resolves it and continues from your draft to push in one turn. `briefs/p7desc-d1b-tuf.md` stays in force except where this file differs.

## Decision

The missing pins are released. They follow from approved rules: the ruleset 19 shape (`strayed`, `condition`) and the approved look lists. Owner (Tân), verbatim: "Duyệt cả 4 theo A" and "Duyệt plan, giao D1"; plan Global Constraints: an existing test that changes is released when it follows from a rule in the spec. All paths are already on the allowlist. No assertion is loosened.

I applied your `FINAL.patch` on `118ab4ff` in the cloud, read the product code, and ran everything. Your product files need no change. These are the edits I needed, also in `carry-over/p7desc-d1b-local/release-1/cloud-fix.patch`:

1. `packages/ui/src/__tests__/v16-load.test.ts`: `E1_NTR` ends with `lastTier: 'pure', strayed: false`; `expected()` adds the same literal `condition` after `body` as your `v17-load.test.ts`. Your two `v17-load.test.ts` additions are released as drafted.
2. `packages/simulation/src/__tests__/npc-interaction-imports.test.ts:160`: `envelope(candidate, 18)` → `envelope(candidate, 19)`. The candidate is a current-version save; with 18 the text is refused for the wrong reason.
3. `packages/core/src/world/__tests__/npc-generator.test.ts:217`: the generator catalog hash. Keep the old hash `ad57befa…` and prove it against the catalog with the OLD look lists put back; then pin the new catalog hash `ffd3d216d249816c552bf9418caa1a1d310f88a5afc9f48859a00d60c4cbc361`. The exact lines are in the patch. This shows that only the look lists changed.
4. `packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts:119`: `const input: string = JSON.stringify(state)` (TS7022, type only).
5. `packages/ui/src/__tests__/v18-load.test.ts:31`: `result.next.npcs as core.WorldNpc[]` (svelte-check, type only).

Cloud result with your draft, these five edits, and v19 fixtures made from v18 by changing only the version strings: `typecheck`, `lint`, `test:architecture`, `build` exit 0; unit **4,986 / 4,986** in 218 files. A full cloud smoke of this trial is running; I send its result only if something fails.

## Steps

1. Same worktree, same branch `feat/p7desc-d1b-condition-state`, your uncommitted draft as it stands. Do not recapture the snapshot. Keep `HOLD.txt`; do not delete it. New runner delivery directory: `<T3>/local-drafts/p7desc-d1/delivery-d1b/release-1/runner` (new and empty), new config `p7desc-d1b-r1-run.json`, same allowlist.
2. Apply the five edits by hand or with `git apply` (keep each file's BOM and line endings).
3. Generate `society-v19/` with the repo's own generator and refresh `catalog-golden.json` once, then the path-diff script and report. Cross-check: LF-normalised SHA-256 of each file must equal `release-1/expected-fixture-sha256.txt`. A difference is a HOLD.
4. Focused run of the new suites and the changed pins, then brief steps 5 to 9 unchanged: commit(s), `d1b-gates`, `d1b-smoke`, `d1b-size`, `d1b-push`, report. No RED rerun is needed; state in `REPORT.md` that edits 1 to 3 came after RED and cite this release.
5. Another pin of the same kind (a current-version literal `18`, a missing `strayed` or `condition` in a CURRENT expected shape, on an allowlisted path) may be fixed without a HOLD; list it file:line before → after in the report. Anything else unexpected is a HOLD as before.

Deliver to `delivery-d1b/release-1/`; T3 Claude on TUF relays it under `carry-over/p7desc-d1b-local/release-1/`, add/overwrite only, without trace.zip files. Open no PR.
