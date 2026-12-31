import {isWornOut} from '@haven/core';
import { addRecent, NPC_BONDS, NPC_INTERACTION, npcCityPostActive, P7A_TRIAL, type PostNeighbours, type NpcBond, type NpcLife, type TileTrialReport, type WorldNpc } from '@haven/core';

export type NpcLifeWeekReport = NonNullable<TileTrialReport['npcLife']>;
type EventKind = 'post-assigned' | 'post-cleared' | 'exhausted' | 'recovered' | 'birthday';

// Callers own this life object: the weekly step clones input, and command results
// already detach NPC records before recording a successful post transition.
// Only a post changes while the week is planned; the other events, and a post that End Week clears, belong to the closing week before.
export function recordNpcLifeEvent(life: NpcLife, week: number, kind: EventKind, closing = kind !== 'post-assigned' && kind !== 'post-cleared'): void {
  const previous = Object.hasOwn(life.history.counters, kind) ? life.history.counters[kind] : 0;
  const count = previous + 1;
  if (!Number.isSafeInteger(count)) throw Error('NPC history counter overflow.');
  life.history.counters = { ...life.history.counters, [kind]: count };
  addRecent(life, week, kind, closing ? week - 1 : week);
}

export function runNpcLifeWeek(npcs: WorldNpc[], input: { week: number; authority: number; leaderId?: string | null; bonds?: readonly NpcBond[]; workedAt?: ReadonlyMap<string,string>; neighbours?: PostNeighbours }): { npcs: WorldNpc[]; report: NpcLifeWeekReport } {
  const next = npcs.map(npc => ({ ...npc, life: structuredClone(npc.life) }));
  const report: NpcLifeWeekReport = { exhausted: [], recovered: [], birthdays: [] };
  const residents = new Map(npcs.map(npc => [npc.character.id, npc]));
  const neighbours = input.neighbours ?? new Map(npcs.map(npc => [npc.character.id, {friend:false,rival:false}]));
  if (!input.neighbours) for (const bond of input.bonds ?? []) {
    const a=residents.get(bond.a), b=residents.get(bond.b);
    if (!a || !b || !(a.household.home===b.household.home || input.workedAt?.has(bond.a) && input.workedAt.get(bond.a)===input.workedAt.get(bond.b))) continue;
    for (const id of [bond.a,bond.b]) { const flags=neighbours.get(id)!; flags.friend ||= bond.closeness>=NPC_BONDS.bonds.home.friendMin; flags.rival ||= bond.rivalry>=NPC_BONDS.bonds.home.rivalMin; }
  }
  for (const npc of next) {
    const life = npc.life, wasWorking = life.working;
    const halved = input.authority >= P7A_TRIAL.stressHalveAuthority &&
      npc.character.relationshipToPlayer.affection >= P7A_TRIAL.stressHalveAffection;
    const work = halved ? P7A_TRIAL.stressWork / 2 : P7A_TRIAL.stressWork;
    let delta = -P7A_TRIAL.stressRest;
    if (npcCityPostActive(npc) || npc.character.id === input.leaderId) {
      let numerator = work, denominator = 1;
      for (const trait of [npc.household.will.preference, npc.household.will.flaw]) if (trait.id === 'lazy') {
        numerator *= 10000 + (NPC_INTERACTION.traits.lazy.workStressMultiplier * 100 - 100) * trait.strength;
        denominator *= 10000;
      }
      const home = NPC_BONDS.bonds.home;
      const flags = neighbours.get(npc.character.id);
      if (flags?.friend) denominator *= home.friendDivisor;
      if (flags?.rival) numerator += home.rivalAdd * denominator;
      delta = numerator / denominator;
    }
    life.stress = Math.max(0, Math.min(100, Math.trunc(life.stress + delta)));
    if (life.stress === 100) life.working = false;
    else if (!life.working && life.stress <= P7A_TRIAL.stressResume && !isWornOut(npc,input.week)) life.working = true;
    life.arousal = Math.max(0, Math.min(100, life.arousal + Math.floor(life.lust / P7A_TRIAL.arousalDivisor)));
    if (wasWorking && !life.working) {
      report.exhausted.push(npc.character.id);
      recordNpcLifeEvent(life, input.week, 'exhausted');
    } else if (!wasWorking && life.working) {
      report.recovered.push(npc.character.id);
      recordNpcLifeEvent(life, input.week, 'recovered');
    }
    if ((input.week - life.birthWeek) % P7A_TRIAL.weeksPerYear === 0) {
      report.birthdays.push(npc.character.id);
      recordNpcLifeEvent(life, input.week, 'birthday');
    }
  }
  report.exhausted.sort();
  report.recovered.sort();
  return { npcs: next, report };
}
