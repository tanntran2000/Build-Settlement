import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import * as core from '@haven/core';
import { deserializeCharacterLifeSave, recordsToSession, serializeCharacterLifeSave, sessionToRecords } from '@haven/persistence';
import { populate, town } from './acquisition-fixture.js';

it('STOP-001 main proof: all 40 reserved names survive portable and detached-row round trips', () => {
  const folder = process.env.P7H_PACKET;
  if (!folder) throw Error('Set P7H_PACKET to the evidence folder.');
  const { families } = JSON.parse(readFileSync(join(folder, 'data', 'npc-wander.json'), 'utf8')) as { families: string[] };
  const s = town(42); populate(s, Array<string>(40).fill('estate-2'));
  const { week, worldMetadata: { worldSeed: seed } } = s.city.world;
  s.player.actions = core.createPlayerActionLog(week);
  // Exactly the <id> origin/given draws mandated for city by Decisions 2 and 8.
  const random = core.npcLifeRandom(seed, `npc_w${week}_city_0`), origins = Object.keys(core.NPC_ORIGINS);
  const origin = origins[Math.floor(random() * origins.length)];
  const culture = core.NPC_GENERATOR_CATALOG.cultures[core.NPC_GENERATOR_CATALOG.originCulture[origin]];
  const given = culture.given[Math.floor(random() * culture.given.length)];
  s.npcs.forEach((npc, index) => {
    npc.character.id = s.profiles[index].id = 'saturated-' + index;
    npc.character.name = given + ' ' + families[index];
  });
  expect(core.isCharacterLifeSessionState(s)).toBe(true);
  const saved = serializeCharacterLifeSave(s);
  expect(saved.success).toBe(true);
  if (!saved.success) throw Error(saved.error.message);
  expect(deserializeCharacterLifeSave(saved.text)).toStrictEqual({ success: true, state: s });
  expect(recordsToSession(sessionToRecords('stop-proof', s))).toStrictEqual(s);
  const proof = { base: 'b8a2b5a38ed1a0c9625798bfe205a02992ff04a3', npcs: 40, seed, week, slot: 0, given,
    families: families.length, occupiedNames: s.npcs.map(n => n.character.name),
    validOnMain: true, portableRoundTrip: true, detachedRowsRoundTrip: true };
  writeFileSync(join(folder, 'main-name-space-proof.json'), JSON.stringify(proof, null, 2) + '\n');
});
