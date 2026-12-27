# Scope proof

Base: b8a2b5a38ed1a0c9625798bfe205a02992ff04a3. Plan: 67b3edf6ff474d51193755a9f3bce950c784efa5.

The sole product file outside the expanded allowlist is `packages/simulation/src/index.ts` (+1/-0). It exports the five new command/availability APIs through the package entry point. Main already exports `careAvailability` and `giftAvailability` from their command modules (lines 5 and 6); `npc-gift-command.ts` already declares `export function giftAvailability`. This follows the existing public API pattern. Owner confirmation is still required for this extra file.

`core/src/trial/acquisition.ts` and `ui/src/acquisition-view.ts` are in the clarified allowlist (items 7 and 10). The observation has no diff. All historical v21 fixture bytes have no diff.

Main entry point, verbatim:

```ts
export * from "./weekly.js";
export * from "./tile-trial.js";
export * from "./world-npc.js";
export * from "./character-life-command.js";
export { careAvailability } from "./npc-care-command.js";
export { giftAvailability } from "./npc-gift-command.js";
export { ACQUISITION_MESSAGES, isAcquisitionCommand } from './npc-acquisition.js';
export { auctionTranscript } from './npc-auction.js';
export * from "./character-life-observation.js";
export * from "./society-week.js";
export * from "./order-week.js";
export { resolveWorkshopOperation, type WorkshopTileOperation } from "./workshop-operation.js";
export { runIntentStep, runBondStep, dropNpcBonds } from "./npc-bonds-week.js";
export { runArcStep, runSecretStep } from "./npc-arcs-week.js";
```
