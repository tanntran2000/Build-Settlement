import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { performance } from 'node:perf_hooks';
import { expect, it, vi } from 'vitest';
import * as core from '@haven/core';
import { populate, stock, town } from 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1/packages/simulation/src/__tests__/acquisition-fixture.ts';
import { executeCharacterLifeCommand } from 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1/packages/simulation/src/character-life-command.ts';

vi.mock('C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1/packages/core/src/data/npc-lipstick.json', async load => {
  const module = await load<{ default: core.NpcLipstickCatalog }>();
  return { default: { ...module.default, scene: { ...module.default.scene, enabled: process.env.L2_MEASURE_MODE === 'trial' } } };
});

const output = 'C:/Users/ADMIN/.t3/local-drafts/lipstick-l2-fix1/delivery/';
const mode = process.env.L2_MEASURE_MODE ?? 'base';
function fixture(seed: number, count: number, lipstick = false) {
  const s = town(seed); populate(s, Array.from({ length: count }, (_, i) => count <= 30 ? 'estate-1' : i < 50 ? 'estate-2' : 'house-5'));
  s.player.actions = core.createPlayerActionLog(s.city.world.week);
  Object.assign(stock(s), { gold: 100_000_000, food: 100_000_000, wheat: 100_000_000, wood: 100_000_000, iron: 100_000_000 });
  for (const [i, n] of s.npcs.entries()) {
    Object.assign(n.character.relationshipToPlayer, { affection: 0, attraction: 0 });
    n.household.contract = { weeksLeft: 1000, wageMilli: 1, unpaidWeeks: 0, stressHits: 0 };
    n.condition.lipstick = lipstick ? { colour: core.LIPSTICK_COLOURS[i % 6], untilWeek: s.city.world.week + (i % 6 === 2 ? 1 : 3) } : null;
  }
  expect(core.isLiveCharacterLifeSessionState(s)).toBe(true); return s;
}
function execute(s: core.CharacterLifeSessionState, type: string, fields = {}) {
  const r = executeCharacterLifeCommand(s, { type, expectedRevision: s.city.revision, ...fields });
  if (!r.success) throw Error(type + ': ' + r.error.code); return r;
}
function digest(value: unknown) {
  return createHash('sha256').update(JSON.stringify(value, (key, v: unknown) =>
    ['lipstick', 'prints', 'smearWeek', 'tsundere', 'noticed', 'lastSceneWeek', 'doorstep', 'scene'].includes(key) ? undefined : v)).digest('hex');
}
it('local TUF base/trial End Week and 40 x 30 no-route sameness', () => {
  expect(core.NPC_LIPSTICK.scene.enabled, 'trial sameness must exercise the enabled scene switch').toBe(mode === 'trial');
  const times: Record<string, unknown> = {};
  for (const lipstick of [false, true]) {
    const s = fixture(42, 100, lipstick), raw: number[] = [];
    for (let i = 0; i < 10; i++) execute(s, 'END_WEEK', { expectedWeek: s.city.world.week });
    const start = performance.now();
    do { const t = performance.now(); execute(s, 'END_WEEK', { expectedWeek: s.city.world.week }); raw.push(performance.now() - t); } while (performance.now() - start < 10000);
    const ordered = [...raw].sort((a, b) => a - b), middle = Math.floor(ordered.length / 2);
    times[lipstick ? 'all100' : 'none'] = { medianMs: ordered.length % 2 ? ordered[middle] : (ordered[middle - 1] + ordered[middle]) / 2, rawMs: raw, npcCount: 100, bytes: Buffer.byteLength(JSON.stringify(s)) };
  }
  writeFileSync(output + mode + '-timing.json', JSON.stringify(times, null, 2));
  const hashes: string[][] = [];
  for (let seed = 0; seed < 40; seed++) {
    let s = fixture(seed, 4); const rows: string[] = [];
    for (let week = 0; week < 30; week++) {
      for (const n of s.npcs) expect(core.onRoute(s, n)).toBe(false);
      if (s.city.society!.pendingCard) {
        const card = s.city.society!.pendingCard;
        const option = core.crisisOptions(card.kind, { population: core.societyPopulation(s.city.society!), goldMilli: stock(s).gold, security: s.city.society!.order.security, promisePending: s.city.society!.crisis.promise !== null }).find(o => o.available)!;
        s = execute(s, 'CHOOSE_CARD_OPTION', { cardId: card.id, option: option.option }).next;
      }
      if (s.player.purse.robbery) s = execute(s, 'ANSWER_ROBBERY', { option: 'let-go' }).next;
      const r = execute(s, 'END_WEEK', { expectedWeek: s.city.world.week }); rows.push(digest(r));
      s = execute(r.next, 'NEXT_WEEK').next;
    }
    hashes.push(rows);
  }
  if (mode === 'base') writeFileSync(output + 'base-sameness.json', JSON.stringify(hashes));
  else expect(hashes).toStrictEqual(JSON.parse(readFileSync(output + 'base-sameness.json', 'utf8')));
  writeFileSync(output + mode + '-measurement.json', JSON.stringify({ seeds: 40, weeks: 30, digests: hashes.flat().length, equalToBase: mode === 'base' ? null : true, timing: times }, null, 2));
  console.log('L2_MEASURE', JSON.stringify(Object.fromEntries(Object.entries(times).map(([k, v]) => [k, { ...(v as object), rawMs: undefined }]))));
});
