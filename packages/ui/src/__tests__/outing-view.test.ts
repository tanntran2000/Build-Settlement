import { describe, expect, it } from 'vitest';
import { meetPercent, wanderNpc } from '@haven/core';
import { goOutAvailability } from '../../../simulation/src/npc-wander-command.js';
import { town } from '../../../simulation/src/__tests__/acquisition-fixture.js';
import { woman } from '../../../simulation/src/__tests__/wander-fixture.js';

describe('outing screens', () => {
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
