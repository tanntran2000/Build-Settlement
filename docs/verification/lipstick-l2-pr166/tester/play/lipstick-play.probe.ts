import { expect, it, vi } from 'vitest';
import * as core from '@haven/core';
import { drawCommand } from './guard-bot/commands.js';
import { checkStep } from './guard-bot/properties.js';
import { call, fixture, npc, reload, tavern, type S } from './lipstick-fixture.js';
import { serializeCharacterLifeSave } from '@haven/persistence';
import { executeCharacterLifeCommand } from '../character-life-command.js';
vi.mock('../../../core/src/data/npc-lipstick.json', async load => {
  const module = await load<{ default: core.NpcLipstickCatalog }>();
  return { default: { ...module.default, scene: { ...module.default.scene, enabled: true } } };
});
const out = (...v: unknown[]) => process.stderr.write('@@ ' + v.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' ') + '\n');
function open(s: S) { npc(s).ntr.lanes[0].live = 30; npc(s).ntr.lastSceneWeek = s.city.world.week;
  s.player.scene = { npcId: npc(s).character.id, kind: 'away', laneId: 'strangers', week: s.city.world.week, mood: 'middle', colour: null, lips: null, act: 'kissing', answer: null, view: null }; return s; }
it('P1 answers while another NPC has a pending refusal', () => {
  for (const answer of ['ask', 'silent', 'follow']) {
    const s = open(tavern(fixture(2)));
    s.player.actions.entries = [{ seq: 0, action: 'date', npcId: npc(s, 1).character.id, outcome: 'refused' }];
    s.player.actions.pending = { seq: 0, action: 'date', npcId: npc(s, 1).character.id, part: null, venue: 'tavern' };
    expect(core.isLiveCharacterLifeSessionState(s)).toBe(true);
    const r = call(s, 'ANSWER_SCENE', { answer }); out('P1', answer, r.success ? 'ok' : r.error.code);
  }
});
it('P2 pending refusal and open scene of the same NPC (import)', () => {
  const s = open(tavern(fixture(2)));
  s.player.actions.entries = [{ seq: 0, action: 'date', npcId: npc(s).character.id, outcome: 'refused' }];
  s.player.actions.pending = { seq: 0, action: 'date', npcId: npc(s).character.id, part: null, venue: 'tavern' };
  out('P2 live', core.isLiveCharacterLifeSessionState(s));
  for (const [t, f] of [['ANSWER_SCENE', { answer: 'silent' }], ['ANSWER_REFUSAL', { choice: 'accept' }], ['END_WEEK', { expectedWeek: s.city.world.week }]] as const) { const r = call(s, t, f); out('P2', t, r.success ? 'ok' : r.error.code); }
});
it('P3 a second week: every field after many weeks of play with lipstick', () => {
  const count: Record<string, [number, number]> = {}, codes: Record<string, number> = {}; const sc: Record<string, number> = {}; let weeks = 0;
  for (let seed = Number(process.env.PFROM); seed < Number(process.env.PFROM) + Number(process.env.PSEEDS); seed++) {
    let s = tavern(fixture(6)); s.city.world.worldMetadata.worldSeed = seed;
    s.city.tiles.find(t => t.id === 'slum-1')!.building = { typeId: 'drug-store', level: 1, workers: core.buildingWorkerCap('drug-store', 1), enabled: true };
    s.npcs.forEach((n, i) => { n.ntr.lanes[0].live = 40; n.ntr.lastTier = 'curious'; n.interaction.tsundere = i % 2 === 0; n.life.mind = i * 20; });
    s.bonds = [{ a: npc(s).character.id, b: npc(s, 1).character.id, closeness: 95, rivalry: 0, lovers: true, since: 1 }];
    const random = core.createSeededRandom(seed);
    for (let step = 0, acts = 0; step < 900 && weeks < 1e9; step++) {
      if (s.city.society!.crisis.stage === 'fallen') break;
      const base = { expectedRevision: s.city.revision }; let raw: unknown; const roll = random(), who = s.npcs.length ? s.npcs[Math.floor(random() * s.npcs.length)].character.id : 'none';
      if (s.city.phase === 'report') raw = { type: 'NEXT_WEEK', ...base };
      else if (s.city.society!.pendingCard || s.player.purse.robbery) raw = null;
      else if (acts > 14) raw = s.player.actions.pending && random() < 0.9 ? { type: 'ANSWER_REFUSAL', ...base, choice: 'accept' } : { type: 'END_WEEK', ...base, expectedWeek: s.city.world.week };
      else if (s.player.scene?.answer === null && roll < 0.5) raw = { type: 'ANSWER_SCENE', ...base, answer: ['ask', 'silent', 'follow'][Math.floor(random() * 3)] };
      else if (roll < 0.15) raw = { type: 'BUY_DRUG', ...base, tileId: 'slum-1', defId: core.LIPSTICK_COLOURS[Math.floor(random() * 6)] + '-lipstick' };
      else if (roll < 0.35) raw = { type: 'APPLY_LIPSTICK', ...base, npcId: who, itemId: s.city.society!.items.consumables.find(i => i.defId.endsWith('lipstick'))?.id ?? 0 };
      else if (roll < 0.6) raw = { type: 'NPC_ACTION', ...base, npcId: who, action: random() < 0.6 ? 'date' : 'talk' };
      else if (roll < 0.65) raw = { type: 'BATHE', ...base };
      while (!raw || ['RELEASE_NPC', 'SELL_NPC', 'BUY_NPC', 'BID_NPC'].includes((raw as { type?: string }).type ?? '')) raw = drawCommand(s, random) ?? { type: 'NONE' };
      acts++;
      const before = JSON.stringify(s), scene = s.player.scene, r = executeCharacterLifeCommand(s, raw), type = (raw as { type?: string } | null)?.type ?? 'MALFORMED';
      const bad = checkStep(s, before, r, false); if (bad) { const id = (raw as {npcId:string}).npcId, clean = structuredClone(s); clean.player.scene = null; clean.player.prints = []; for (const n of clean.npcs) { n.condition.lipstick = null; n.condition.prints = []; n.condition.smearWeek = null; n.ntr.doorstep = null; n.ntr.lastSceneWeek = null; n.interaction.noticed = null; } const rr = executeCharacterLifeCommand(clean, { ...(raw as object), expectedRevision: clean.city.revision }); out('BAD', bad.message, 'week', s.city.world.week, 'npcs', s.npcs.map(n => n.character.id), 'inputSaves', serializeCharacterLifeSave(s).success, 'scene', s.player.scene, 'prints', s.player.prints.length, 'clean release ok', rr.success, 'clean saves', rr.success && serializeCharacterLifeSave(rr.next).success, id, 'acq', JSON.stringify(s.city.society!.acquisition).slice(0, 900)); } expect(bad, JSON.stringify([seed, step, raw])).toBeNull();
      const c = count[type] ??= [0, 0]; c[0]++; if (r.success) c[1]++; else { codes[type + ' ' + r.error.code] = (codes[type + ' ' + r.error.code] ?? 0) + 1; }
      if (r.success) { s = r.next; if (type === 'NEXT_WEEK' || type === 'ANSWER_SCENE' || type === 'APPLY_LIPSTICK') reload(s); const now = s.player.scene; if (now && !scene) { const k = now.kind + ' ' + now.lips; sc[k] = (sc[k] ?? 0) + 1; } if (now?.answer && !scene?.answer) sc[now.answer] = (sc[now.answer] ?? 0) + 1; if (type === 'END_WEEK') { weeks++; acts = 0; expect(s.player.scene).toBeNull(); s.player.purse.moneyMilli += 20_000; } }
    }
  }
  out('P3 weeks', weeks, JSON.stringify(sc)); for (const t of ['APPLY_LIPSTICK', 'BATHE', 'ANSWER_SCENE', 'BUY_DRUG', 'NPC_ACTION', 'END_WEEK']) out(t, count[t]);
  out(Object.entries(codes).filter(([k]) => /EXECUTION_ERROR|INVALID_STATE/.test(k)));
}, 900_000);
