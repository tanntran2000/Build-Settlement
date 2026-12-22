# TASK-25 · Independent G4 re-review of PR #154 · P7-DESC D1c fix-1

| Review record | Value |
|---|---|
| Inspected detached | `2d606fadaad33a3de147bddddb2e682a2e7ff289` |
| Tree | `a0bd194524911a4f59c968ebda958ca21c7bade8` |
| TASK-24 head / parent | `3d6e032922eb8ea468fe1ad7c29f1b36b1f8a99c` |
| Base | `3bd5b84cf37014a1f41f80f71c6d64d154655430` |
| Mailbox read | `475cccadc166f87ecb88cfaae416611dee2b9673` · v1.6 |
| UTC / model / launch | 2026-12-22 · GPT-6 Codex Cloud · T3 Claude on TUF, resumed PR #154 thread |
| References | Correction 2 and Global Constraints at b5529139, D1c brief at 6751e346, fix-1 brief and TASK-24 review at 2c6b287c |

| Check | Result |
|---|---|
| Scope | PASS. One commit, only packages/core/src/data/validate.ts and packages/core/src/world/__tests__/npc-figure.test.ts, +70 / −6. Tests appended only. No data, generator, snapshot or existing assertion changes. Git diff --check exited 0. |
| Hidden build | PASS. Both hidden slim variants passed the parent validator and raised CatalogError on fix-1. |
| Plain data | PASS. 613 independent malformed inputs, 613 CatalogErrors, zero getter calls at head. |
| Catalogs and generation | PASS. All 15 shipped core JSON catalogs validated. All 42,000 complete generated results matched the parent, including figures. |
| Regression cases | PASS. All 21 D1C06 messages matched on both commits. All 38 new cases failed on the parent and passed at head. |

## Findings

Both TASK-24 P2 findings are resolved. No new P1, P2 or P3 findings.

1. In `packages/core/src/data/validate.ts:1256–1265`, the builds map now goes through ntrObject before aggregation. A non-enumerable slim key fails even when its range contains valid individual integers. I repeated the original bmi10 [1, 1] reproduction and the waistCm [150, 150] variant. Both now fail at figure.builds before the affected row can escape Object.values or Object.entries.
2. In `packages/core/src/data/validate.ts:1179–1181,1250–1262,1490–1499`, the root descriptor check precedes reading figure. The nested object checks reject accessors and hidden or symbol keys before reading values. Each span uses readDenseArray before checking its two endpoints. The original root getter and inherited index reproductions now fail without invoking a getter.

## Independent evidence

I traversed the shipped figure recursively and cloned the catalog for each mutation. The 36 targets were the catalog root, 16 figure objects and 19 ranges. For the root's figure key and every nested key or index I tested a getter, hidden key, deletion, inherited value and inherited getter. At each target I also tried ordinary, symbol, hidden and accessor extras, a null prototype and a custom prototype. Including the two hidden builds, the parent accepted 359 inputs, raised 235 CatalogErrors and 19 TypeErrors, and invoked getters 349 times. The same probes at head produced only CatalogErrors.

For generation I compared separate module instances of the two revisions using deep strict equality with no omissions. For i = 0…2999 I used seed 5678+i, week 1+i%83 and name salt i%5 across all 14 source/slot pairs. I also called each shipped catalog's validator directly, including validateMansionCatalog.

| Test bodies | Parent passed | Fix-1 passed |
|---|---:|---:|
| D1C06 exact errors | 21/21 | 21/21 |
| D1C07 objects | 0/16 | 16/16 |
| D1C08 ranges | 0/19 | 19/19 |
| D1C09 root getter | 0/1 | 1/1 |
| D1C10 hidden slim | 0/2 | 2/2 |

## Limits

The checkout lacked installed project dependencies. I used Node 24.22.3 with in-memory TypeScript transformation, import resolution and type-only import removal. The parent module graph used the parent validate.ts from Git and the identical remaining production sources. I ran the D1C06–10 bodies with a small Node assertion harness. The mutation, catalog/generator and test comparison commands each exited 0. I did not run Vitest, typecheck, lint or build. TASK-25 excludes full smoke. Quality Gate CI run 51030408441 was in progress at last check. This review confers no merge authorization.

VERDICT: PASS
