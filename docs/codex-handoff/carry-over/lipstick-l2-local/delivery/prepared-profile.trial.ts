import { expect, it, vi } from 'vitest';
import * as core from '@haven/core';
import { ALL_COMMAND_TYPES, drawCommand } from 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1/packages/simulation/src/__tests__/guard-bot/commands.js';
import * as properties from 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1/packages/simulation/src/__tests__/guard-bot/properties.js';
import { fixture, item, npc, ok, reload, seedFor, tavern } from 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1/packages/simulation/src/__tests__/lipstick-fixture.ts';
import { executeCharacterLifeCommand } from 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1/packages/simulation/src/character-life-command.ts';

vi.mock('C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1/packages/core/src/data/npc-lipstick.json', async load => {
  const module = await load<{ default: core.NpcLipstickCatalog }>();
  return { default: { ...module.default, scene: { ...module.default.scene, enabled: true } } };
});

it('L2.4 guard generates the three new command shapes', () => {
  expect(ALL_COMMAND_TYPES).toEqual(expect.arrayContaining(['APPLY_LIPSTICK', 'BATHE', 'ANSWER_SCENE']));
  const s = fixture(), random = core.createSeededRandom(42), seen = new Set<string>();
  for (let i = 0; i < 10000 && seen.size < 3; i++) {
    const raw = drawCommand(s, random) as Record<string, unknown> | null;
    if (raw && ['APPLY_LIPSTICK', 'BATHE', 'ANSWER_SCENE'].includes(raw.type as string)) seen.add(raw.type as string);
  }
  expect([...seen].sort()).toStrictEqual(['ANSWER_SCENE', 'APPLY_LIPSTICK', 'BATHE']);
});
it('L2.4 seeded guard exercise accepts Apply, Answer and Bath and checks every transition', () => {
  let s = tavern(fixture()); npc(s).ntr.lanes[0].live = 30; item(s, 'cherry-lipstick');
  const random = core.createSeededRandom(2026), accepted: string[] = [];
  const generated = (type: string) => {
    for (let i = 0; i < 10000; i++) {
      const raw = drawCommand(s, random) as Record<string, unknown> | null;
      if (raw?.type !== type) continue;
      const bytes = JSON.stringify(s), result = executeCharacterLifeCommand(s, raw);
      expect(properties.checkStep(s, bytes, result, false)).toBeNull();
      if (result.success) { s = result.next; accepted.push(type); return; }
    }
    throw Error('Generator did not complete ' + type);
  };
  generated('APPLY_LIPSTICK');
  seedFor(s, seed => core.actionRoll(seed, s.city.world.week, 0, 'consent') < core.consentChance(s, npc(s), 'date').percent && core.npcLifeRandom(seed, `scene-away:${s.city.world.week}:0`)() < 0.1);
  s = ok(s, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'date' }).next;
  expect(s.player.scene?.answer).toBeNull(); expect(s.player.prints).toHaveLength(1);
  generated('ANSWER_SCENE'); generated('BATHE');
  expect(accepted).toStrictEqual(['APPLY_LIPSTICK', 'ANSWER_SCENE', 'BATHE']); expect(s.player.prints).toStrictEqual([]);
  console.log('GUARD_LIPSTICK_EXERCISE', JSON.stringify({ accepted, violations: 0 }));
});
it('L2.4 independent lipstick property rejects overflow, expiry and an opening Pure or Mansion scene', () => {
  const fn = Reflect.get(properties, 'checkLipstick') as ((before: core.CharacterLifeSessionState, next: core.CharacterLifeSessionState) => unknown) | undefined;
  expect(typeof fn).toBe('function'); const s = fixture(); expect(fn!(s, s)).toBeNull();
  const p = { from: 'gone', name: 'Mira', colour: 'cherry' as const, region: 'neck' as const, untilWeek: s.city.world.week };
  const overflow = structuredClone(s); overflow.player.prints = Array.from({ length: 7 }, () => p); expect(fn!(s, overflow)).not.toBeNull();
  const expired = structuredClone(s); expired.player.prints = [{ ...p, untilWeek: s.city.world.week - 1 }]; expect(fn!(s, expired)).not.toBeNull();
  const opening = structuredClone(s); opening.player.scene = { npcId: npc(s).character.id, kind: 'away', laneId: 'strangers', week: s.city.world.week, mood: 'middle', colour: null, lips: null, act: 'kissing', answer: null, view: null };
  expect(fn!(s, opening)).not.toBeNull(); npc(opening).ntr.lanes[0].live = 25; expect(fn!(s, opening)).toBeNull();
  npc(opening).household.home = 'estate-1'; expect(fn!(s, opening)).not.toBeNull();
});
it('L2 decision 7: prepared-start random play accepts all three new commands under guard checks', () => {
  const accepted: Record<string, number> = { APPLY_LIPSTICK: 0, BATHE: 0, ANSWER_SCENE: 0 };
  let played = 0, steps = 0;
  for (const seed of [1, 2, 3]) {
    let s = tavern(fixture(6)); s.city.world.worldMetadata.worldSeed = seed;
    s.city.tiles.find(t => t.id === 'slum-1')!.building = { typeId: 'drug-store', level: 1, workers: 0, enabled: true };
    s.npcs.forEach((n, i) => { n.ntr.lanes[0].live = 40; n.ntr.lastTier = 'curious'; n.interaction.tsundere = i % 2 === 0; n.life.mind = i * 20; });
    s.bonds = [{ a: npc(s).character.id, b: npc(s, 1).character.id, closeness: 95, rivalry: 0, lovers: true, since: 1 }];
    const random = core.createSeededRandom(seed); let weeks = 0, acts = 0;
    for (let step = 0; step < 400 && weeks < 8 && s.city.society!.crisis.stage !== 'fallen'; step++) {
      const base = { expectedRevision: s.city.revision }, roll = random();
      const who = s.npcs.length ? s.npcs[Math.floor(random() * s.npcs.length)].character.id : 'missing';
      let raw: unknown;
      if (s.city.phase === 'report') raw = { type: 'NEXT_WEEK', ...base };
      else if (s.city.society!.pendingCard) {
        const society = s.city.society!, card = society.pendingCard!, stock = s.city.world.settlements[s.city.world.activeSettlementId!].inventory;
        const option = core.crisisOptions(card.kind, { population: core.societyPopulation(society), goldMilli: stock.gold, security: society.order.security, promisePending: society.crisis.promise !== null }).find(row => row.available)!;
        raw = { type: 'CHOOSE_CARD_OPTION', ...base, cardId: card.id, option: option.option };
      } else if (s.player.purse.robbery) raw = { type: 'ANSWER_ROBBERY', ...base, option: 'let-go' };
      else if (acts > 14) raw = s.player.actions.pending ? { type: 'ANSWER_REFUSAL', ...base, choice: 'accept' } : { type: 'END_WEEK', ...base, expectedWeek: s.city.world.week };
      else if (s.player.scene?.answer === null && roll < 0.5) raw = { type: 'ANSWER_SCENE', ...base, answer: ['ask', 'silent', 'follow'][Math.floor(random() * 3)] };
      else if (roll < 0.15) raw = { type: 'BUY_DRUG', ...base, tileId: 'slum-1', defId: core.LIPSTICK_COLOURS[Math.floor(random() * 6)] + '-lipstick' };
      else if (roll < 0.35) raw = { type: 'APPLY_LIPSTICK', ...base, npcId: who, itemId: s.city.society!.items.consumables.find(i => i.defId.endsWith('lipstick'))?.id ?? 0 };
      else if (roll < 0.6) raw = { type: 'NPC_ACTION', ...base, npcId: who, action: random() < 0.6 ? 'date' : 'talk' };
      else if (roll < 0.65) raw = { type: 'BATHE', ...base };
      // This fixture has no market history; acquisition would make even main unsavable.
      while (!raw || ['BUY_NPC', 'BID_NPC', 'SELL_NPC', 'RELEASE_NPC'].includes((raw as { type?: string }).type ?? '')) raw = drawCommand(s, random) ?? { type: 'MALFORMED' };
      const before = JSON.stringify(s), result = executeCharacterLifeCommand(s, raw), type = (raw as { type?: string }).type ?? 'MALFORMED';
      expect(properties.checkStep(s, before, result, false), JSON.stringify({ seed, step, raw })).toBeNull(); steps++; acts++;
      if (result.success) {
        s = result.next; if (Object.hasOwn(accepted, type)) { accepted[type]++; if (type !== 'APPLY_LIPSTICK') process.stdout.write('COVERAGE_POSITION ' + JSON.stringify({ seed, step, weeks, type }) + '\n'); }
        if (type === 'NEXT_WEEK' || type === 'ANSWER_SCENE' || type === 'APPLY_LIPSTICK') reload(s);
        if (type === 'END_WEEK') { weeks++; played++; acts = 0; expect(s.player.scene).toBeNull(); s.player.purse.moneyMilli += 20_000; }
      }
    }
  }
  process.stdout.write('L2_PREPARED_GAME ' + JSON.stringify({ played, steps, accepted }) + '\n');
  for (const type of Object.keys(accepted)) expect.soft(accepted[type], type).toBeGreaterThan(0);
}, 10_000);
