---
name: data-storage-direction
description: "Tân 2026-11-12 - all game data (saves AND content catalogs) must live in structured, inspectable storage, not ad-hoc files; long-term for both HTML and EXE; Claude to choose the best design (DATA-01 before P6-A)"
metadata:
  node_type: memory
  type: project
  originSessionId: e7d04773-dfa7-4a71-9bc5-09bb6a13d94b
  modified: 2026-11-12T01:34:31.500Z
---

Tân, 2026-11-12, reacting to the P6-A spec (catalog constants in code, save as one JSON blob):

- "data phải lưu vô database, chứ bạn để trong các file lẻ thì sau không làm việc gì được, hoặc rất chậm".
- Asked which approach: "Hãy làm theo cách mà bạn thật tốt nhất. Về lâu dài vẫn sử dụng ổn cho dòng game này vì ngoài việc chơi bằng HTML thì bản EXE là 1 điều quan trọng không kém".
- Asked which data: "bao gồm data của toàn bộ game để khi truy xuất và xem sẽ biết ở đâu. Khả năng cao sau này sinh bug khi fix sẽ biết được lỗi ở data nào".

**Why:** traceability and debugging. When a bug appears, it must be clear which data record is wrong. The design must also scale as NPCs, items, history and the Mansion grow, and work long term for both the HTML and the EXE build.

**How to apply:**
- Treat storage as its own foundation sub-project, **DATA-01**, designed before P6-A is implemented.
- Claude's proposed direction is in the 2026-11-12 chat and still needs Tân's approval:
  - one storage adapter with two backends: IndexedDB on the web, a SQLite file in the EXE;
  - saves split into tables (city, npcs, items, history, reports) with stable ids;
  - all content catalogs (buildings, items, laws, events) as schema-validated data files in the content package, with stable ids, versioned in git;
  - a dev-only data inspector;
  - JSON export and import kept.
- The P6-A spec §8 must reference DATA-01 storage once that design is approved.

Related: [[haven-product-vision]], [[p6-items-design-notes]].

**Status (2026-11-13):** DATA-01 spec and plan approved ("Approve both", "Approve, Builder A"; 3 PRs). **PR A (IndexedDB game store) merged as PR #90** (main 5cc2522, tree bb128a7 = accepted head 1ad295b; main CI 43363208511, smoke 350). G6 is recorded in tracker commit 273e953 on docs/codex-orchestrator-handoff, and the evidence is docs/verification/data01-pr90 at 7f410dc on docs/p6a-items-design. It took fix rounds 1–7b; dot held G5 three times (Continue wait, consolidated test-migration audit, proof that the smoke ran with CI=1). Lesson: get the reviewer to read the whole test diff in round 1, with line counts checked against numstat, and record CI=1 in the gate log itself. Next is PR B (catalogs + golden), then PR C (inspector); each needs Tân to start it.

**PR B merged (2026-11-13):** PR #91 (main 5ff521e, tree 9b1082d = head 7a92d4c; main CI 43390188544, smoke 350). G6 is in tracker commit 82e472e, and the evidence is data01-pr91 at 13e2e66. Owner approved "A, cho 20s" (20 s timeout for the golden tests only). Lessons: Playwright under Node 24 needs `with { type: 'json' }` on JSON imports; the Tester runner now echoes CI=1 into the log (run-gates-ci.sh). Next: PR C (inspector).

**DATA-01 COMPLETE (2026-11-13):** PR C merged as #92 (main c4d3dc4, tree 914488a = head cd00003; main CI 43425512822, smoke 350). G6 is in tracker commit b490d9e, and the evidence is data01-pr92 at 5f5dc9d. Plan correction 5 (6831e8f): catalog refs `catalog:<file>#<id>`; PR C added the API and tests only, with call-site wiring still open as a P6-A/P7 follow-up. Owner approved "A, cho 60s" for the build test. Next: write the P6-A plan (spec G1-approved on docs/p6a-items-design).
