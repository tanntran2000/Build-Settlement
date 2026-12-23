// Tester probe, not part of the PR: random play that starts from a city with operating Hospitals.
import { writeFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { createPlayerActionLog, createSeededRandom, deepFreeze, isLiveCharacterLifeSessionState, type CharacterLifeSessionState } from '@haven/core';
import { executeCharacterLifeCommand } from '../character-life-command.js';
import { populate, stock, town } from './acquisition-fixture.js';
import * as commands from './guard-bot/commands.js';
import { checkStep, checkHeadcount, saveHash } from './guard-bot/properties.js';

type S = CharacterLifeSessionState;
const PARTS = ['hand', 'mouth', 'breast', 'vagina', 'ass'] as const;
const SEEDS = 100, WEEKS = 25;
const counts: Record<string, { tried: number; accepted: number; codes: Record<string, number> }> = {};
function start(seed: number): S {
  const s = town(seed); populate(s, ['estate-2', 'estate-2', 'house-5']); s.player.actions = createPlayerActionLog(s.city.world.week, false);
  const { classes } = s.city.society!; classes.free -= 40 - classes.luminaries.common; classes.luminaries.common = 40;
  for (const id of ['service-1', 'service-2']) s.city.tiles.find(t => t.id === id)!.building = { typeId: 'hospital', level: 1, workers: 2, enabled: true };
  top(s); if (!isLiveCharacterLifeSessionState(s)) throw Error('invalid start ' + seed); return s;
}
function top(s: S) { Object.assign(stock(s), { gold: 5_000_000, food: 1_000_000, wheat: 1_000_000 }); s.city.society!.stocksMilli.herbs = 500_000; if (s.player.purse.moneyMilli < 60_000 && !s.player.purse.robbery) s.player.purse.moneyMilli = 60_000; }
function forced(s: S): Record<string, unknown> {
  const base = { expectedRevision: s.city.revision };
  if (s.city.phase === 'report') return { type: 'NEXT_WEEK', ...base };
  if (s.player.purse.robbery) return { type: 'ANSWER_ROBBERY', ...base, option: 'let-go' };
  if (s.player.actions.pending) return { type: 'ANSWER_REFUSAL', ...base, choice: 'accept' };
  return { type: 'END_WEEK', ...base, expectedWeek: s.city.world.week };
}
it('surgery and care survive random play from a city with two operating Hospitals', () => {
  let steps = 0, runs = 0; const failures: string[] = [];
  for (let seed = 5000; seed < 5000 + SEEDS; seed++) {
    const random = createSeededRandom(seed); let s = start(seed), actions = 0, weeks = 0; runs++;
    const operated = new Map<string, number>();
    for (let guard = 0; guard < WEEKS * 20 && weeks < WEEKS; guard++) {
      if (s.city.society!.pendingCard || s.city.society!.crisis.stage === 'fallen') break;
      let raw: unknown;
      if (s.city.phase === 'report' || actions >= 14) raw = forced(s);
      else {
        const roll = random(), npc = s.npcs[Math.floor(random() * s.npcs.length)], hospitals = s.city.tiles.filter(t => t.building?.typeId === 'hospital');
        raw = roll < 0.3 && npc && hospitals.length ? { type: 'SURGERY', expectedRevision: s.city.revision, tileId: hospitals[Math.floor(random() * hospitals.length)].id, npcId: npc.character.id, part: PARTS[Math.floor(random() * 5)] }
          : commands.drawCommand(s, random);
      }
      const before = deepFreeze(structuredClone(s)), text = JSON.stringify(before), type = String((raw as { type?: unknown } | null)?.type);
      let outcome: ReturnType<typeof executeCharacterLifeCommand> | { thrown: unknown };
      try { outcome = executeCharacterLifeCommand(before, raw as never); } catch (error) { outcome = { thrown: error }; }
      steps++; let bad = checkStep(before, text, outcome, true);
      const row = counts[type] ??= { tried: 0, accepted: 0, codes: {} }; row.tried++;
      if (!('thrown' in outcome) && outcome.success) {
        row.accepted++; bad ??= checkHeadcount(before, raw, outcome); const next = outcome.next;
        if (type === 'SURGERY') {
          const { npcId, part } = raw as { npcId: string; part: typeof PARTS[number] }, week = before.city.world.week, was = before.npcs.find(n => n.character.id === npcId)!, now = next.npcs.find(n => n.character.id === npcId)!;
          if (was.condition.surgeryWeek === week || now.condition.parts[part].wear !== 0 || now.condition.parts[part].permanent || next.player.purse.moneyMilli !== before.player.purse.moneyMilli - 20_000)
            failures.push(`${seed}:${steps} wrong surgery result`);
          operated.set(String(week), (operated.get(String(week)) ?? 0) + 1);
        }
        if (next.city.phase === 'planning' && next.npcs.filter(n => n.condition.surgeryWeek === next.city.world.week).length > Math.max(2, next.city.tiles.filter(t => t.building?.typeId === 'hospital').length)) failures.push(`${seed}:${steps} more patients than Hospitals`);
        if (type === 'END_WEEK') { weeks++; actions = 0; }
        s = structuredClone(next);
        if (type === 'NEXT_WEEK') { top(s); const n = s.npcs[Math.floor(random() * s.npcs.length)]; if (n) { const p = PARTS[Math.floor(random() * 5)]; n.condition.parts[p] = { ...n.condition.parts[p], wear: Math.floor(random() * 101) }; if (n.condition.parts[p].wear < 75) { n.condition.parts[p].permanent = false; n.condition.parts[p].worn = 0; } } }
      } else if (!('thrown' in outcome) && !outcome.success) { row.codes[outcome.error.code] = (row.codes[outcome.error.code] ?? 0) + 1; if (saveHash(before) !== saveHash(s)) failures.push(`${seed}:${steps} refusal changed state`); }
      if (bad) { failures.push(`${seed}:${steps} ${type} ${bad.property} ${bad.message}`); break; }
      if (s.city.phase === 'planning' && type !== 'NEXT_WEEK') actions++;
    }
  }
  const out = { runs, steps, failures, SURGERY: counts.SURGERY, APPLY_CARE: counts.APPLY_CARE, BUY_CARE: counts.BUY_CARE, weeks: counts.END_WEEK };
  writeFileSync(process.env.PROBE_OUT!, JSON.stringify(out, null, 1) + '\n'); expect(failures).toEqual([]);
}, 1_800_000);
