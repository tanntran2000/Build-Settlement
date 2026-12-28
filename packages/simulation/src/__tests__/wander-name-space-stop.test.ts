import { expect, it } from 'vitest';
import { createPlayerActionLog, generateNpc, isCharacterLifeSessionState, NPC_WANDER } from '@haven/core';
import { populate, town } from './acquisition-fixture.js';

it('resolves STOP-001 with the specified suffix after 40 distinct families', () => {
  const session = town(42);
  populate(session, Array<string>(40).fill('estate-2'));
  const week = session.city.world.week, seed = session.city.world.worldMetadata.worldSeed;
  session.player.actions = createPlayerActionLog(week);
  const next = generateNpc(seed, week, 'city', 0);
  const given = next.npc.character.name.split(' ')[0];
  session.npcs.forEach((npc, i) => {
    // Custom identities and unique display names are accepted by main's portable reader.
    npc.character.id = session.profiles[i].id = 'saturated-' + i;
    npc.character.name = given + ' ' + NPC_WANDER.families[i];
  });
  expect(isCharacterLifeSessionState(session)).toBe(true);
  const occupied = new Set(session.npcs.map(npc => npc.character.name));
  const drawn = new Set<string>();
  for (let salt = 0; salt <= 228; salt++) {
    const name = generateNpc(seed, week, 'city', 0, salt).npc.character.name;
    expect(name.startsWith(given + ' ')).toBe(true);
    expect(occupied.has(name)).toBe(salt < 40);
    if (salt >= 40) expect(name.endsWith('-' + salt.toString(36))).toBe(true);
    drawn.add(name);
  }
  expect(drawn.size).toBe(229);
  expect(session.player.wander.known).toHaveLength(0);
});
