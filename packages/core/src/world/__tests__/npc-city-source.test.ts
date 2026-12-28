import { describe, expect, it } from 'vitest';
import * as core from '../../index.js';

describe('P7-H city generator', () => {
  it('regenerates 1,000 adult servants over 50 seeds with valid profiles', () => {
    for (let seed = 0; seed < 50; seed++) for (let week = 1; week <= 20; week++) {
      const generated = Reflect.apply(core.generateNpc, null, [seed, week, 'city', 0]);
      const { npc, profile } = generated;
      expect(npc.character.age).toBeGreaterThanOrEqual(30);
      expect(npc.character.age).toBeLessThanOrEqual(49);
      expect(npc.household.source).toBe('city');
      expect(npc.household.status).toBe('servant');
      expect(core.isNpcHousehold(npc.household)).toBe(true);
      expect(core.isCharacterProfile(profile, npc.character)).toBe(true);
      expect(Reflect.apply(core.generateNpc, null, [seed, week, 'city', 0])).toStrictEqual(generated);
    }
  });
  it('values a city servant using the Guild base', () => {
    const { npc } = Reflect.apply(core.generateNpc, null, [42, 1, 'city', 0]);
    expect(Number.isFinite(Reflect.apply(core.npcValueMilli, null, [npc, 'city', false]))).toBe(true);
    expect(Reflect.apply(core.npcValueMilli, null, [npc, 'city', false])).toBe(core.npcValueMilli(npc, 'guild', false));
    expect(Number.isFinite(core.npcSellMilli(npc))).toBe(true);
  });
});
