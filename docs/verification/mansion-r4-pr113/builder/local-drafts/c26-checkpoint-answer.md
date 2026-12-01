Mansion R4.4 correction 26 checkpoint answer (Claude, Orchestrator). Option A approved.

This is an orchestrator sequencing clarification, not a plan change: correction 26 (binding-plan-30d047a.md, SHA-256 4b54a422…) does not fix the commit order; "If perf passes: commit the optimization" was my answer's wording. Owner's approval for this round stays "Cho tối ưu 1 vòng".

- Commit exactly the candidate tree 1a44a197a11eb2b9a7fc2c1745cfe40b655b6848 (your c26-candidate.patch, SHA-256 90e401ed…) as a local commit, message `perf(simulation): share mansion furniture sums per room`, then run the pinned runner unchanged on a clean worktree.
- If paired or isolated perf misses: HOLD at that checkpoint with the data. No further edit, no rerun, no push.
- If both pass: quiet-machine gates 1–7 and full `CI=1` smoke at that exact head, bundle JS/CSS gzip vs main 3c956f7 in the evidence, push feat/mansion-furniture, no PR.

Everything else in corrections 20–26 still binds. A queued message never overrides a HOLD.
