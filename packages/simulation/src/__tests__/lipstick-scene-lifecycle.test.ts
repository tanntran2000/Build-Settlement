import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import * as core from '@haven/core';
import { deserializeCharacterLifeSave } from '@haven/persistence';
import { stock } from './acquisition-fixture.js';
import { ok } from './lipstick-fixture.js';

it.each([[false, null], [false, 'silent'], [true, null], [true, 'silent']] as const)(
  'L2.3 End Week clears scene before fatal roll (Wife %s, answer %s)', (wife, answer) => {
    const source = readFileSync(new URL('../../../persistence/src/__tests__/fixtures/society-v15/life-crime-death.json', import.meta.url), 'utf8');
    const decoded = deserializeCharacterLifeSave(source); expect(decoded.success).toBe(true); if (!decoded.success) throw Error(decoded.error.message);
    const s = decoded.state, { npc, profile } = core.acquisitionNpc(s.city.world.worldMetadata.worldSeed, 1, 'guild', 0, 0);
    npc.character.id = profile.id = 'scene-retainer'; s.npcs.push(npc); s.profiles.push(profile); stock(s).gold = 1_000_000;
    if (wife) Object.assign(npc.household, { home: 'estate-1', room: 'room-1', role: 'wife' });
    s.player.scene = { npcId: npc.character.id, kind: 'away', laneId: 'strangers', week: s.city.world.week, mood: 'middle', colour: null, lips: null, act: 'kissing', answer, view: null };
    expect(core.isLiveCharacterLifeSessionState(s), 'valid imported lifecycle case').toBe(true);
    const result = ok(s, 'END_WEEK', { expectedWeek: s.city.world.week });
    expect(result.report?.crimeEvent?.event?.outcome).toBe(wife ? 'saved' : 'killed'); expect(result.next.player.scene).toBeNull();
    expect(result.next.npcs.length).toBe(wife ? 0 : 1); expect(core.isLiveCharacterLifeSessionState(result.next)).toBe(true);
  });
