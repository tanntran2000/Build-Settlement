# Proposed fixture-only correction — NOT APPLIED

Four setup failures share two setup blocks in packages/simulation/src/__tests__/npc-ntr-week.test.ts. The familiar-face table is at lines 154–163 and the successor table at 245–251. Each sets Free=0, all Bound=0 and Makers common=100, and preserves the starting Farm's two Basic workers. The main validator at packages/core/src/trial/state.ts:75 rejects assigned.basic=2 > floor(0/10)+floor(0/10)=0. The Processor's two Maker workers remain within floor(100/10)=10.

Recommended narrow correction: insert exactly this fixture setup line after cohort counts are assigned in each of the two blocks, before calling step:

```ts
s.city.tiles.find(tile => tile.id === 'field-1')!.building!.workers = 0;
```

Before → after: inherited Farm workers 2 → 0, Basic capacity stays 0, so 2 <= 0 (invalid) → 0 <= 0 (valid). Maker-only population, partner/class/name expectations, the expected familiar-face edge outcomes, source-history assertions and all other assertions stay identical. No golden or oracle regeneration; no product, measurement, timeout, threshold or allowlist change. No command or source change in this proposal has been executed.

After an explicit process release, rerun the five selected RED files once as red:e2a-contracts-r2. The same-head main timing already succeeded; this fixture-only proposal does not change its input or helper. Any remaining setup failure, unexpected pass or timeout is a HOLD. No release is inferred here.
