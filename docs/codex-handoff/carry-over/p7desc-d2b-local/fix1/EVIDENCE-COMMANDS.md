# Commands

R = node <T3>/local-drafts/_shared/haven-run.cjs <T3>/local-drafts/p7desc-d2b/p7desc-d2b-fix1-run.json. Every execution after bootstrap used that unchanged shared runner.

| Phase | Invocation after R | Evidence |
| --- | --- | --- |
| Prepare | run:fix1-prepare -- node fix1-prepare.cjs | runner/fix1-prepare.txt |
| RED | red:fix1-red -- npx vitest run packages/simulation/src/__tests__/npc-horny-week.test.ts --reporter=verbose --reporter=json --outputFile.json=<delivery>/RED-results.json | runner/fix1-red.txt; RED-results.json |
| Apply product | run:fix1-red-check-product -- node fix1-checkpoint.cjs red-product | runner/fix1-red-check-product.txt |
| GREEN | run:fix1-green -- npx vitest run packages/simulation/src/__tests__/npc-horny-week.test.ts --reporter=verbose --reporter=json --outputFile.json=<delivery>/GREEN-results.json | runner/fix1-green.txt; GREEN-results.json |
| Typecheck | run:fix1-typecheck -- npm run typecheck | runner/fix1-typecheck.txt |
| Commit | commit:fix1-commit <delivery>/commit-fix1.txt | runner/fix1-commit.txt |
| Gates | run:fix1-gates -- node <runner> <config> gates:fix1-gates-inner | runner/fix1-gates-inner.txt |
| Smoke | run:fix1-smoke -- node <runner> <config> smoke:fix1-smoke-inner | runner/fix1-smoke-inner.txt |
| Size | run:fix1-size -- node fix1-size.cjs | first-download.json |
| Timing | run:fix1-timing -- node end-week-timing.mjs <worktree> <delivery>/end-week-timing.json | end-week-timing.json |
| Balance | run:fix1-balance -- npx vitest run packages/simulation/src/__tests__/npc-body-balance.test.ts --reporter=verbose | runner/fix1-balance.txt |
| Source checks | run:fix1-prepush -- node fix1-prepush.cjs | SOURCE-CHECKS.json |
| Push | run:fix1-push -- node <runner> <config> push:fix1-push-inner fix1-gates-inner fix1-smoke-inner | runner/fix1-push-inner.txt |
| Package | run:fix1-package -- node fix1-package.cjs | runner/fix1-package.txt |

Additional green-check and committed-check phases are in runner/. No build at RED. Gates, smoke, size and timing ran sequentially with no other evidence campaign alongside them.
