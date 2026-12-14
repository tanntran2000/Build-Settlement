import { NPC_BONDS, type LordRoad } from '@haven/core';

export function lordTraitView(road: LordRoad) {
  const counts = 'Road completions: Light ' + road.light + ' · Dark ' + road.dark + '.';
  if (!road.trait) return { name: 'None', tier: null, benefit: null, downside: null, counts };
  const { tier } = road.trait;
  if (road.trait.road === 'light') {
    const rule = NPC_BONDS.lordTraits.light;
    return {
      name: rule.name, tier, counts,
      benefit: 'New NPCs: Trust +' + rule.newNpcTrust * tier + ' · Affection +' + rule.newNpcAffection * tier + '.' + (tier >= rule.slowNeglectAtTier ? ' Neglect rises on even weeks only.' : ''),
      downside: 'Discipline and successful Force: other NPCs with Affection ≥ ' + rule.harshAffectionMin + ' gain Resentment +' + rule.harshResentment * tier + '.',
    };
  }
  const rule = NPC_BONDS.lordTraits.dark;
  return {
    name: rule.name, tier, counts,
    benefit: 'Slaves: Consent +' + rule.slaveConsent * tier + ' · Obedience +' + rule.slaveObedience * tier + '/week.',
    downside: 'Jealousy gain +' + rule.jealousyPerTierPercent * tier + '%. Praise Respect and Gift Affection −' + Math.abs(rule.kindPerTierPercent * tier) + '%.',
  };
}
