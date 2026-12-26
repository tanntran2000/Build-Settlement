# Execution notes

- The host Node REPL did not expose `process`; importing `node:process` was also denied by that tool. The standalone measurement script was unchanged and ran successfully using the already verified Node executable. This was an execution-environment correction, before product code.
- RED runs before the RED commit use the base HEAD plus the test-only working diff. The RED commit records that same test content; production files were byte-identical to the base during these runs.

- The first final browser attempt at 0aea9f33 passed 30 of 32 cases. Both new E08 cases stopped at Apply Peach because the test had left the NPC sheet on Profile; NpcGiftPanel is under Body (NpcSheet.svelte lines 164–165). The one permitted starting-state correction opens Body before Apply; product code is unchanged. A separate test-only commit preserves the no-amend rule. Logs and results of that attempt remain in attempt-1/. The final exact-head gates and browser suite are rerun after the correction.

- The delivery scanner initially treated URI suffixes as Windows drives. Its path recognizer was corrected to require a drive boundary. Remaining browser metadata exposed only the Node executable path; those values were redacted. The final scan has zero findings.
