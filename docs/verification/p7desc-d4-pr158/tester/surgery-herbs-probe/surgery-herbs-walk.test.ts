// Tester probe, not part of the PR: random play from a city with Hospitals of level 1 or 2 and a changing stock of Herbs.
// The expected supply list is worked out here, without the product code, and End Week must agree with it.
import { writeFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { buildingWorkerCap, createPlayerActionLog, createSeededRandom, deepFreeze, isLiveCharacterLifeSessionState, type CharacterLifeSessionState } from '@haven/core';
import { executeCharacterLifeCommand } from '../character-life-command.js';
import { populate, stock, town } from './acquisition-fixture.js';
import * as commands from './guard-bot/commands.js';
import { checkStep, checkHeadcount, saveHash } from './guard-bot/properties.js';

type S = CharacterLifeSessionState;
const PARTS = ['hand', 'mouth', 'breast', 'vagina', 'ass'] as const;
const FIRST = Number(process.env.PROBE_FIRST), SEEDS = 40, WEEKS = 25, HERBS = [0, 999, 1000, 1500, 1999, 2000, 2999, 3000, 5000];
const seen = { weeksCompared: 0, shortWeeks: 0, refusedForHerbs: 0, wrong: 0 };
const counts: Record<string, { tried: number; accepted: number; codes: Record<string, number> }> = {};
function start(seed: number): S {
  const s = town(seed); populate(s, ['estate-2', 'estate-2', 'house-5']); s.player.actions = createPlayerActionLog(s.city.world.week, false);
  const { classes } = s.city.society!; classes.free -= 40 - classes.luminaries.common; classes.luminaries.common = 40;
  for (const id of ['service-1', 'service-2']) s.city.tiles.find(t => t.id === id)!.building = { typeId: 'hospital', level: 1, workers: 2, enabled: true };
  if (seed % 2) { for (const id of ['field-1', 'plain-1']) Object.assign(s.city.tiles.find(t => t.id === id)!.building!, { enabled: false, workers: 0 }); classes.free -= 20; classes.luminaries.common += 20; Object.assign(s.city.tiles.find(t => t.id === 'service-1')!.building!, { level: 2, workers: 4 }); }
  top(s, HERBS[seed % HERBS.length]); if (!isLiveCharacterLifeSessionState(s)) throw Error('invalid start ' + seed); return s;
}
function supplied(s: S): string[] {
  let left = s.city.society!.stocksMilli.herbs; const out: string[] = [];
  for (const { id, building: b } of s.city.tiles) if (b?.typeId === 'hospital' && b.enabled && b.workers === buildingWorkerCap('hospital', b.level)) { const need = 1000 * b.level; if (left >= need) { left -= need; out.push(id); } }
  return out;
}
function top(s: S, herbs = 500_000) { Object.assign(stock(s), { gold: 5_000_000, food: 1_000_000, wheat: 1_000_000 }); s.city.society!.stocksMilli.herbs = herbs; if (s.player.purse.moneyMilli < 60_000 && !s.player.purse.robbery) s.player.purse.moneyMilli = 60_000; }
function forced(s: S): Record<string, unknown> {
  const base = { expectedRevision: s.city.revision };
  if (s.city.phase === 'report') return { type: 'NEXT_WEEK', ...base };
  if (s.player.purse.robbery) return { type: 'ANSWER_ROBBERY', ...base, option: 'let-go' };
  if (s.player.actions.pending) return { type: 'ANSWER_REFUSAL', ...base, choice: 'accept' };
  return { type: 'END_WEEK', ...base, expectedWeek: s.city.world.week };
}
it('surgery and care survive random play from a city with two operating Hospitals', () => {
  let steps = 0, runs = 0; const failures: string[] = [];
  for (let seed = FIRST; seed < FIRST + SEEDS; seed++) {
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
      if (type === 'SURGERY' && !('thrown' in outcome)) {
        const { tileId } = raw as { tileId: string }, open = supplied(before), code = outcome.success ? 'ok' : outcome.error.code;
        if (code === 'NO_HERBS') { seen.refusedForHerbs++; if (open.includes(tileId)) { seen.wrong++; failures.push(`${seed} refused a supplied Hospital`); } }
        if (code === 'ok' && (!open.includes(tileId) || before.npcs.filter(n => n.condition.surgeryWeek === before.city.world.week).length >= open.length)) { seen.wrong++; failures.push(`${seed} operated without Herbs`); }
      }
      if (type === 'END_WEEK' && !('thrown' in outcome) && outcome.success && outcome.report?.outside && outcome.report.outside.producedMilli.herbs === 0) {
        const open = supplied(before), staffed = before.city.tiles.filter(t => t.building?.typeId === 'hospital' && t.building.enabled && t.building.workers === buildingWorkerCap('hospital', t.building.level)).map(t => t.id);
        const idle = staffed.filter(id => !open.includes(id)); seen.weeksCompared++; if (idle.length) seen.shortWeeks++;
        if (JSON.stringify(outcome.report.outside.hospitalsIdle) !== JSON.stringify(idle)) failures.push(`${seed} week report names ${outcome.report.outside.hospitalsIdle} instead of ${idle}`);
      }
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
        if (type === 'NEXT_WEEK') { top(s, HERBS[Math.floor(random() * HERBS.length)]); const n = s.npcs[Math.floor(random() * s.npcs.length)]; if (n) { const p = PARTS[Math.floor(random() * 5)]; n.condition.parts[p] = { ...n.condition.parts[p], wear: Math.floor(random() * 101) }; if (n.condition.parts[p].wear < 75) { n.condition.parts[p].permanent = false; n.condition.parts[p].worn = 0; } } }
      } else if (!('thrown' in outcome) && !outcome.success) { row.codes[outcome.error.code] = (row.codes[outcome.error.code] ?? 0) + 1; if (saveHash(before) !== saveHash(s)) failures.push(`${seed}:${steps} refusal changed state`); }
      if (bad) { failures.push(`${seed}:${steps} ${type} ${bad.property} ${bad.message}`); break; }
      if (s.city.phase === 'planning' && type !== 'NEXT_WEEK') actions++;
    }
  }
  const out = { firstSeed: FIRST, runs, steps, failures, seen, SURGERY: counts.SURGERY, APPLY_CARE: counts.APPLY_CARE, BUY_CARE: counts.BUY_CARE, weeks: counts.END_WEEK };
  writeFileSync(process.env.PROBE_OUT!, JSON.stringify(out, null, 1) + '\n'); expect(failures).toEqual([]);
}, 1_800_000);
