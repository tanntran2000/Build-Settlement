import { describe, expect, it } from 'vitest';
import type { ErrorEntry } from '../error-log.js';
import { actionPointsLeft, describeShort, homeBeds, meetPercent, NPC_INTERACTION, wanderNpc, type CharacterLifeSessionState } from '@haven/core';
import { goOutAvailability, husbandAvailability, persuadeAvailability, visitAvailability } from '../../../simulation/src/npc-wander-command.js';
import { town } from '../../../simulation/src/__tests__/acquisition-fixture.js';
import { woman } from '../../../simulation/src/__tests__/wander-fixture.js';

describe('outing screens', () => {
  it('fix-1 catches one shared text-load failure, records it once and retries successfully', async () => {
    const { lazyText } = await import('../lazy-panel.js');
    const { errorLog } = await import('../error-log.js');
    let entries: readonly ErrorEntry[] = [];
    const stop = errorLog.subscribe(state => { entries = state.entries; });
    const before = entries.reduce((sum, entry) => sum + entry.occurrences, 0);
    let attempts = 0;
    const copy = { report: 'From the city' };
    try {
      const load = lazyText(async () => {
        if (++attempts === 1) throw Error('network unavailable');
        return copy;
      });
      const first = load(), shared = load();
      expect(shared).toBe(first);
      await expect(first).resolves.toBeUndefined();
      await expect(shared).resolves.toBeUndefined();
      expect(entries.at(-1)?.code).toBe('PANEL_LOAD_FAILED');
      expect(entries.reduce((sum, entry) => sum + entry.occurrences, 0)).toBe(before + 1);
      await expect(load()).resolves.toEqual({ report: 'From the city' });
      await expect(load()).resolves.toBe(copy);
      expect(attempts).toBe(2);
      expect(entries.reduce((sum, entry) => sum + entry.occurrences, 0)).toBe(before + 1);
    } finally { stop(); }
  });

  it('shows the same chances and reasons as GO_OUT at all three places', async () => {
    const { outingPlaces } = await import('../outing-view.js');
    const s = town(); s.player.wander.bonus = 15;
    for (const row of outingPlaces(s)) {
      expect(row.percent).toBe(meetPercent(s, row.place));
      expect(row.reason).toBe(goOutAvailability(s, row.place)?.message ?? null);
      expect(row.cost).toBe(1);
    }
    expect(outingPlaces(s).map(row => row.percent)).toEqual([65, 60, 45]);
  });

  it('blocks a stale action log with the command message before a press', async () => {
    const { outingPlaces } = await import('../outing-view.js');
    const s = town(); s.player.actions.week = 2;
    expect(outingPlaces(s).map(row => row.reason)).toEqual(Array(3).fill('The plan changed. Refresh the action before retrying.'));
  });

  it('regenerates the meeting name, adult age and short looks', async () => {
    const { meetingView } = await import('../outing-view.js');
    const s = town(); s.player.wander.meeting = woman();
    const view = meetingView(s)!;
    expect(view.name).toBe(wanderNpc(s.city.world.worldMetadata.worldSeed, woman()).npc.character.name);
    expect(view.age).toBeGreaterThanOrEqual(30); expect(view.age).toBeLessThanOrEqual(49);
    expect(view.looks.length).toBeGreaterThan(0);
    expect(view.opening).toBe('Her basket tips over at your feet. She laughs before you do.');
    expect(view.husband).toBe('Aldric');
  });

  it('keeps the exact empty outing copy and the reason for zero chance', async () => {
    const { outingCopy } = await import('../outing-view.js');
    expect(outingCopy.empty.streets).toBe('You walk until your head is clear.');
    expect(outingCopy.full).toBe('You already know three women in the city. Going out is only a rest.');
  });
});

describe('acquaintance screens', () => {
  const game = () => { const s = town(); s.city.world.week = 2; s.player.actions.week = 2; s.player.wander.known = [woman(2)]; return s; };
  for (const mode of ['ready', 'no points', 'refusal', 'husband', 'away', 'used visits', 'stale'] as const) {
    it('uses the command reasons for every visit when ' + mode, async () => {
      const { acquaintanceView } = await import('../outing-view.js');
      const s = game(), row = s.player.wander.known[0];
      if (mode === 'no points') s.player.actions.entries = Array.from({ length: NPC_INTERACTION.actionPointsPerWeek }, (_, seq) => ({ seq, npcId: null, action: 'training' as const, outcome: 'done' as const }));
      if (mode === 'refusal') s.player.actions.pending = { npcId: 'another', seq: 0 } as never;
      if (mode === 'husband') row.card = true;
      if (mode === 'away') row.awayUntil = 5;
      if (mode === 'used visits') s.player.actions.entries = [0, 1].map(seq => ({ seq, npcId: row.id, action: 'visit' as const, outcome: 'done' as const }));
      if (mode === 'stale') s.player.actions.week = 1;
      const view = acquaintanceView(s, row, {});
      if (mode === 'no points') expect(actionPointsLeft(s)).toBe(0);
      if (mode === 'no points') expect(view.actions.map(action => action.reason)).toEqual(Array(4).fill('No action points remain this week.'));
      for (const action of view.actions) expect(action.reason).toBe(visitAvailability(s, row.id, action.action, undefined, 'hand')?.message ?? null);
      expect(view.persuade.reason).toBe(persuadeAvailability(s, row.id, '')?.message ?? null);
    });
  }

  it('shows numbered meters, visits, chance terms and suspicion costs', async () => {
    const { acquaintanceView } = await import('../outing-view.js');
    const s = game(), row = s.player.wander.known[0], view = acquaintanceView(s, row, {});
    expect(view.meters.map(m => m.value)).toEqual([55, 10, 0]);
    expect(view.visits).toBe(2); expect(view.weeksSince).toBe(0);
    expect(view.actions.map(a => a.suspicion)).toEqual([2, 5, 8, 10]);
    expect(view.actions.filter(a => a.action === 'talk' || a.action === 'gift').map(a => a.percent)).toEqual([null, null]);
    expect(view.actions.find(a => a.action === 'date')!.terms.length).toBeGreaterThan(0);
    expect(view.persuade.percent).toBe(30);
  });

  it('gives the exact growing husband price and Purse reason', async () => {
    const { husbandView } = await import('../outing-view.js');
    const s = game(), row = s.player.wander.known[0]; row.card = true; row.suspicion = 100;
    expect(husbandView(s, row).price).toBe(15_000);
    row.payments = 1; s.player.purse.moneyMilli = 22_000;
    const view = husbandView(s, row);
    expect(view.price).toBe(23_000);
    for (const choice of view.buttons) expect(choice.reason).toBe(husbandAvailability(s, row.id, choice.choice)?.message ?? null);
    expect(view.buttons[0].reason).toBe('There is not enough Money in your Purse.');
  });

  it('uses recruitment space and the same pre-roll refusal for a taken bed and the resident cap', async () => {
    const { acquaintanceView } = await import('../outing-view.js');
    const s = game(), row = s.player.wander.known[0]; row.affection = 85;
    for (const home of ['', 'estate-1', 'estate-2']) {
      const view = acquaintanceView(s, row, { home });
      expect(view.persuade.reason).toBe(persuadeAvailability(s, row.id, view.home)?.message ?? null);
    }
    s.npcs = Array.from({ length: 100 }, () => ({ household: { home: 'elsewhere' } })) as never;
    s.city.tiles.find(t => t.id === 'estate-2')!.building = { typeId: 'retainers-hall', level: 1, workers: 0, enabled: true };
    expect(acquaintanceView(s, row, { home: 'estate-2' }).persuade.reason).toBe('The NPC roster is full.');
  });

  it('shows each wander report event and log action once, outside the household', async () => {
    const { wanderReportLines } = await import('../report-letters.js');
    const s = game(), row = s.player.wander.known[0];
    const events = ['warned', 'husband', 'backedOff', 'left', 'returned'].map(line => ({ line, text: line + ' line' }));
    const report = { interactions: { wander: events } } as never;
    const context = { seed: s.city.world.worldMetadata.worldSeed, rows: [row], entries: [
      { action: 'goOut', npcId: null, outcome: 'done' }, { action: 'visit', npcId: row.id, outcome: 'done' }, { action: 'persuade', npcId: row.id, outcome: 'refused' },
    ] } as never;
    const { outingCopy } = await import('../outing-view.js');
    const lines = wanderReportLines(report, context, [], outingCopy.ui.times);
    expect(lines).toHaveLength(8);
    for (const event of events) expect(lines.filter(line => line === event.text)).toHaveLength(1);
    expect(lines.filter(line => line.startsWith('Go out'))).toHaveLength(1);
    expect(lines.filter(line => line.startsWith('Visit'))).toHaveLength(1);
    expect(lines.filter(line => line.startsWith('Persuade'))).toHaveLength(1);
    expect(lines.join(' ')).not.toContain('Unknown NPC');
  });
});

describe('approved H2 corrections 28–33', () => {
  const game = () => { const s = town(); s.city.world.week = 2; s.player.actions.week = 2; s.player.wander.known = [woman(2)]; s.player.wander.known[0].affection = 91; return s; };
  const homes = () => {
    const s = game();
    s.city.society!.mansion.rooms = s.city.society!.mansion.rooms.filter(room => room.typeId === 'master-suite' || room.typeId === 'throne-room');
    s.city.tiles.find(tile => tile.id === 'estate-2')!.building = { typeId: 'retainers-hall', level: 1, workers: 0, enabled: true };
    return s;
  };
  it('P28 keeps name and age in the heading and starts meeting looks with her trade', async () => {
    const { meetingView } = await import('../outing-view.js');
    const s = game(); s.player.wander.meeting = s.player.wander.known.pop()!;
    const row = s.player.wander.meeting, generated = wanderNpc(s.city.world.worldMetadata.worldSeed, row);
    const full = describeShort({ character: generated.npc.character, profile: generated.profile, role: 'npc', postBuildingName: null });
    const view = meetingView(s)!;
    expect(full.startsWith(view.name + ' · ' + view.age + ' · ')).toBe(true);
    expect(view.looks).toBe(full.split(' · ').slice(2).join(' · '));
    expect(view.looks).not.toContain(view.name);
  });
  it('P29 chooses a free home after a full home and uses its own reason', async () => {
    const { acquaintanceView } = await import('../outing-view.js');
    const s = homes(), row = s.player.wander.known[0], view = acquaintanceView(s, row, {});
    expect(view.homes[0]).toMatchObject({ id: 'estate-1', free: 0 });
    expect(view.homes.find(home => home.id === 'estate-2')!.free).toBeGreaterThan(0);
    expect(view.home).toBe('estate-2');
    expect(view.persuade.reason).toBeNull();
  });
  it('P29 chooses the first home when every home is full', async () => {
    const { acquaintanceView } = await import('../outing-view.js');
    const s = homes(), row = s.player.wander.known[0];
    s.npcs = Array.from({ length: homeBeds(s.city, 'estate-2') }, () => ({ household: { home: 'estate-2', room: null } })) as CharacterLifeSessionState['npcs'];
    const view = acquaintanceView(s, row, {});
    expect(view.homes.every(home => home.free === 0)).toBe(true);
    expect(view.home).toBe(view.homes[0].id);
    expect(view.persuade.reason).toBe('That home has no free bed.');
  });
  it('P29 preserves an explicit full-home choice and names that home’s refusal', async () => {
    const { acquaintanceView } = await import('../outing-view.js');
    const s = homes(), row = s.player.wander.known[0], view = acquaintanceView(s, row, { home: 'estate-1' });
    expect(view.home).toBe('estate-1');
    expect(view.persuade.reason).toBe(persuadeAvailability(s, row.id, view.home)!.message);
  });
  it('P30 says that Suspicion falls to the answer’s value', async () => {
    const { husbandView } = await import('../outing-view.js');
    const s = game(), row = s.player.wander.known[0]; row.card = true; row.suspicion = 100;
    const view = husbandView(s, row);
    expect(view.buttons[0].label).toContain('Suspicion falls to 50');
    expect(view.buttons[1].label).toContain('Suspicion falls to 20');
  });
  for (const [socialClass, label] of [['free', 'Free resident'], ['makers', 'Maker'], ['merchants', 'Merchant'], ['luminaries', 'Luminary'], ['bound', 'Bound']] as const) {
    it('P31 names the husband’s class as ' + label, async () => {
      const { womanView } = await import('../outing-view.js');
      const s = game(), row = s.player.wander.known[0]; row.husband.socialClass = socialClass;
      expect(womanView(s, row).socialClass).toBe(label);
    });
  }
  it('P31 capitalizes the worn lipstick colour', async () => {
    const { acquaintanceView } = await import('../outing-view.js');
    const s = game(), row = s.player.wander.known[0]; row.lipstick = { colour: 'cherry', untilWeek: 4 };
    expect(acquaintanceView(s, row, {}).lipstick).toBe('Cherry lipstick · Through week 4');
  });
  for (const mode of ['four outings', 'equal visits', 'different visits'] as const) {
    it('P33 counts ' + mode + ' without conflating outcomes', async () => {
      const { wanderReportLines } = await import('../report-letters.js');
      const { outingCopy } = await import('../outing-view.js');
      const s = game(), row = s.player.wander.known[0], name = wanderNpc(s.city.world.worldMetadata.worldSeed, row).npc.character.name;
      const entries = mode === 'four outings'
        ? Array.from({ length: 4 }, (_, seq) => ({ seq, action: 'goOut' as const, npcId: null, outcome: 'done' as const }))
        : [0, 1].map(seq => ({ seq, action: 'visit' as const, npcId: row.id, outcome: (mode === 'different visits' && seq === 1 ? 'refused' : 'done') as 'done' | 'refused' }));
      const lines = wanderReportLines({ interactions: undefined }, { seed: s.city.world.worldMetadata.worldSeed, rows: [row], entries }, [], outingCopy.ui.times);
      expect(lines).toEqual(mode === 'four outings' ? ['Go out · 4 times'] : mode === 'equal visits'
        ? ['Visit · ' + name + ' · Done · 2 times'] : ['Visit · ' + name + ' · Done', 'Visit · ' + name + ' · Refused']);
    });
  }
});
