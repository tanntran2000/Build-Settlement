# Remaining-step order and offline ruling

Received on 2026-12-23.

The Orchestrator changed only the order: verify unchanged clean HEAD and all seven recorded passing gates, push first with no force and no PR, deliver part 1 with smoke/size/timing PENDING, then run a fresh whole smoke as smoke-r2 and deliver the remaining evidence as part 2. Machine-offline cut-offs are not failed attempts, do not consume the one evidence-script repair, and a further offline cut-off is not HOLD. Earlier metadata saying evidence recovery 1/1 is used up is superseded. All existing logs, files and artifacts remain preserved.
