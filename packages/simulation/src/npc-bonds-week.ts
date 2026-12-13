import {
  buildingWorkerCap, intentScores, NPC_BONDS, NPC_INTERACTION, npcLifeRandom,
  type CharacterLifeSessionState, type WorldNpc,
} from '@haven/core';

const clamp = (value: number) => Math.min(100, Math.max(0, Math.trunc(value)));
const byId = (a: WorldNpc, b: WorldNpc) => a.character.id < b.character.id ? -1 : a.character.id > b.character.id ? 1 : 0;

// The caller owns the detached closing session. Drives precede all intent scores.
export function runNpcDrives(session: CharacterLifeSessionState): void {
  for (const npc of [...session.npcs].sort(byId)) {
    npc.character.needs.intimacy = clamp(npc.character.needs.intimacy - NPC_BONDS.drives.needDecay);
    npc.character.needs.recognition = clamp(npc.character.needs.recognition - NPC_BONDS.drives.needDecay);
    npc.character.emotions.joy = clamp(npc.character.emotions.joy - NPC_BONDS.drives.emotionEase);
    npc.character.emotions.sadness = clamp(npc.character.emotions.sadness - NPC_BONDS.drives.emotionEase);
  }
}

export function runIntentStep(session: CharacterLifeSessionState, input: { week: number; seed: number }): { requests: string[]; unasked: string[] } {
  const candidates: { npc: WorldNpc; score: number }[] = [];
  for (const npc of [...session.npcs].sort(byId)) {
    const scores = intentScores(session, npc);
    const highest = Math.max(...scores.map(row => row.score));
    const tied = scores.filter(row => row.score === highest);
    const chosen = !npc.life.working ? scores.find(row => row.id === 'rest')! : tied.length === 1 ? tied[0]
      : tied[Math.floor(npcLifeRandom(input.seed, `intent:${input.week}:${npc.character.id}`)() * tied.length)];
    const venueHobby = npc.life.hobbies.find(hobby => session.city.tiles.some(({ building }) => building !== null &&
      building.enabled && NPC_BONDS.venues[building.typeId] === hobby && building.workers === buildingWorkerCap(building.typeId, building.level)));
    const hobby = chosen.id === 'hobby' ? venueHobby ?? npc.life.hobbies[input.week % npc.life.hobbies.length] : null;
    npc.intent = { id: chosen.id, week: input.week, hobby, factors: chosen.top };
    const outcomes = NPC_BONDS.outcomes;
    switch (chosen.id) {
      case 'rest': npc.life.stress = clamp(npc.life.stress + outcomes.restStress); break;
      case 'hobby':
        npc.life.stress = clamp(npc.life.stress + outcomes.hobbyStress);
        npc.character.emotions.joy = clamp(npc.character.emotions.joy + outcomes.hobbyJoy);
        break;
      case 'socialise': npc.character.needs.recognition = clamp(npc.character.needs.recognition + outcomes.socialiseRecognition); break;
      case 'seekNpcPartner':
        npc.life.arousal = clamp(npc.life.arousal / outcomes.partnerArousalDivisor);
        npc.character.needs.intimacy = clamp(npc.character.needs.intimacy + outcomes.partnerIntimacy);
        break;
      case 'seekPlayer':
        if (npc.household.notice === null) candidates.push({ npc, score: chosen.score });
        break;
    }
  }
  candidates.sort((a, b) => b.score - a.score || byId(a.npc, b.npc));
  const requests = candidates.slice(0, NPC_INTERACTION.requests.perWeek).map(({ npc }) => {
    npc.household.notice = 'request';
    return npc.character.id;
  });
  return { requests, unasked: candidates.slice(NPC_INTERACTION.requests.perWeek).map(({ npc }) => npc.character.id) };
}
