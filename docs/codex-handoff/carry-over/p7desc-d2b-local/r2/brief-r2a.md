# Orchestrator release r2a: P7-DESC D2b, the guard bot moves to the cloud

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, thread "P7-DESC D2b". This changes one step of `p7desc-d2b-r2-tuf.md`.

**Why.** The 500-seed run (seeds 1000 to 1499, 104 weeks, both difficulties) cannot finish inside the test's own limit of 60 minutes in one process. In the cloud, two processes of 250 seeds took 64 minutes each: all 1,000 runs (1,103,936 steps) completed with **0 failures in P1 to P6**, but the command exits 1 because of the time limit.

**Change.**
- The Builder no longer runs the 500-seed guard bot. Claude runs it in the cloud at the pushed tree, split into four parts of 125 seeds, each inside the limit. The limit in the test file stays as it is.
- If your guard-bot run is in progress, stop that process of yours and record it as "stopped, moved to the cloud". If it has already ended with only "Test timed out in 3600000ms" and no property failure, that is **not** a HOLD: keep the output and go on.
- A property failure (P1 to P6) is still a HOLD, with its replay file.
- Everything else stays: gates 1–7, smoke 613, size, timing, balance numbers, push, report.
