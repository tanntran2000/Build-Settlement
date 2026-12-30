import {
  buildingWorkerCap, hornyBand, intentScores, NPC_BONDS, NPC_INTERACTION, npcLifeRandom,
  type CharacterLifeSessionState, type InteractionReport, type NpcBond, type NpcWorldSessionState, type WorldNpc,
  leavePrint, NPC_CONDITION, NPC_LIPSTICK, wornLipstick,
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
  const candidates: { npc: WorldNpc; rank: number; score: number }[] = [];
  for (const npc of [...session.npcs].sort(byId)) {
    const scores = intentScores(session, npc);
    // Read before her own week changes it. The horny rule stops at the Mansion door.
    const band = npc.household.home === 'estate-1' ? null : hornyBand(npc), rank = band === 'loyal' ? 2 : band === 'asks' ? 1 : 0;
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
    }
    // No row means that she cannot ask at all: locked this week, or let go.
    const seek = scores.find(row => row.id === 'seekPlayer');
    if (seek && (rank > 0 || chosen === seek) && npc.household.notice === null) candidates.push({ npc, rank, score: seek.score });
  }
  candidates.sort((a, b) => b.rank - a.rank || b.score - a.score || byId(a.npc, b.npc));
  const requests = candidates.slice(0, NPC_INTERACTION.requests.perWeek).map(({ npc }) => {
    npc.household.notice = 'request';
    return npc.character.id;
  });
  return { requests, unasked: candidates.slice(NPC_INTERACTION.requests.perWeek).map(({ npc }) => npc.character.id) };
}

export function dropNpcBonds(session: NpcWorldSessionState, id: string): void {
  session.bonds = session.bonds.filter(bond => bond.a !== id && bond.b !== id);
}

function met(a: WorldNpc, b: WorldNpc, week: number, workedAt?: ReadonlyMap<string,string>): boolean {
  return a.household.home === b.household.home || (workedAt?.has(a.character.id) && workedAt.get(a.character.id)===workedAt.get(b.character.id)) || (a.intent?.week === week && b.intent?.week === week &&
    a.intent.id === 'hobby' && b.intent.id === 'hobby' && a.intent.hobby !== null && a.intent.hobby === b.intent.hobby);
}

const pairOrder = (a: NpcBond, b: NpcBond) => a.a < b.a ? -1 : a.a > b.a ? 1 : a.b < b.b ? -1 : a.b > b.b ? 1 : 0;
const pairKey = (a: string, b: string) => JSON.stringify([a, b]);

export function runBondStep(session: CharacterLifeSessionState, input: { week: number; seed: number; workedAt?: ReadonlyMap<string,string> }): NonNullable<InteractionReport['bonds']> {
  const rules = NPC_BONDS.bonds, ordered = [...session.npcs].sort(byId);
  const npcs = new Map(ordered.map(npc => [npc.character.id, npc]));
  const minds = new Map(ordered.map(npc => [npc.character.id, npc.life.mind]));
  const before = new Map(session.bonds.map(bond => [pairKey(bond.a, bond.b), { ...bond }]));
  const degree = new Map(ordered.map(npc => [npc.character.id, 0]));
  for (const bond of session.bonds) {
    degree.set(bond.a, degree.get(bond.a)! + 1);
    degree.set(bond.b, degree.get(bond.b)! + 1);
  }
  // Carried bonds stay frozen, but reserve their live endpoint's degree and lover.
  // Otherwise a new bond made during captivity can make her return invalid.
  const present = new Set([...npcs.keys(), ...session.camp.held.map(row => row.npc.character.id)]);
  const carried = [...new Map(session.camp.held.flatMap(row => row.bonds)
    .filter(bond => present.has(bond.a) && present.has(bond.b) && !before.has(pairKey(bond.a, bond.b)))
    .map(bond => [pairKey(bond.a, bond.b), bond])).values()];
  for (const bond of carried) for (const id of [bond.a, bond.b]) {
    if (degree.has(id)) degree.set(id, degree.get(id)! + 1);
  }
  const pairs: [string, string][] = [];
  for (let i = 0; i < ordered.length; i++) for (let j = i + 1; j < ordered.length; j++) {
    const a = ordered[i], b = ordered[j];
    if (!before.has(pairKey(a.character.id, b.character.id)) && met(a, b, input.week, input.workedAt)) pairs.push([a.character.id, b.character.id]);
  }
  const random = npcLifeRandom(input.seed, `bond-meet:${input.week}`);
  for (let i = pairs.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
  }
  const added = new Map<string, number>();
  for (const [a, b] of pairs) {
    if (degree.get(a)! >= rules.maxPerNpc || degree.get(b)! >= rules.maxPerNpc ||
      (added.get(a) ?? 0) >= rules.newPerWeek || (added.get(b) ?? 0) >= rules.newPerWeek) continue;
    session.bonds.push({ a, b, closeness: rules.startCloseness, rivalry: 0, lovers: false, since: input.week });
    degree.set(a, degree.get(a)! + 1); degree.set(b, degree.get(b)! + 1);
    added.set(a, (added.get(a) ?? 0) + 1); added.set(b, (added.get(b) ?? 0) + 1);
  }
  for (const bond of session.bonds) {
    const a = npcs.get(bond.a)!, b = npcs.get(bond.b)!;
    const lychee = [a, b].some(npc => wornLipstick(session, npc, input.week - 1) === 'lychee') ? NPC_LIPSTICK.colours.lychee.closeness : 0;
    if (!before.has(pairKey(bond.a, bond.b))) {
      if (lychee) bond.closeness = clamp(bond.closeness + lychee);
      continue; // First meetings do not drift again this week.
    }
    const shared = a.life.hobbies.some(hobby => b.life.hobbies.includes(hobby));
    bond.closeness = clamp(bond.closeness + lychee + (met(a, b, input.week, input.workedAt) ? rules.met + (shared ? rules.sharedHobby : 0) : rules.notMet));
    const jealous = [a, b].every(npc => !npc.ntr.letGo && npc.character.emotions.jealousy >= rules.rivalJealousy.jealousyMin &&
      npc.character.relationshipToPlayer.affection >= rules.rivalJealousy.affectionMin);
    const gap = Math.abs(minds.get(bond.a)! - minds.get(bond.b)!) >= rules.rivalMind.gap;
    const rise = (jealous ? rules.rivalJealousy.add : 0) + (gap ? rules.rivalMind.add : 0);
    bond.rivalry = clamp(bond.rivalry + (rise > 0 ? rise : rules.rivalDecay));
    if (bond.lovers && bond.closeness < rules.lovers.endBelow) bond.lovers = false;
  }
  const paired = new Set([...session.bonds, ...carried].filter(bond => bond.lovers).flatMap(bond => [bond.a, bond.b]));
  const canonical = [...session.bonds].sort(pairOrder);
  for (const bond of canonical) {
    if (bond.lovers || bond.closeness < rules.lovers.closenessMin || paired.has(bond.a) || paired.has(bond.b) ||
      npcs.get(bond.a)!.interaction.weeksNeglected < rules.lovers.neglectMin || npcs.get(bond.b)!.interaction.weeksNeglected < rules.lovers.neglectMin) continue;
    if (npcLifeRandom(input.seed, `lovers:${input.week}:${bond.a}:${bond.b}`)() < rules.lovers.chancePercent / 100) {
      bond.lovers = true;
      paired.add(bond.a); paired.add(bond.b);
    }
  }
  const events: NonNullable<InteractionReport['bonds']> = [];
  for (const bond of canonical) {
    const old = before.get(pairKey(bond.a, bond.b));
    const add = (kind: typeof events[number]['kind']) => events.push({ a: bond.a, b: bond.b, kind });
    if ((old?.closeness ?? 0) < rules.bands.friend && bond.closeness >= rules.bands.friend) add('friend');
    if ((old?.closeness ?? 0) < rules.bands.closeFriend && bond.closeness >= rules.bands.closeFriend) add('closeFriend');
    if ((old?.rivalry ?? 0) < rules.bands.rival && bond.rivalry >= rules.bands.rival) add('rival');
    if (!old?.lovers && bond.lovers) add('lovers');
    else if (old?.lovers && !bond.lovers) add('loversEnded');
  }
  session.bonds = session.bonds.filter(bond => bond.closeness !== 0 || bond.rivalry !== 0);
  for (const bond of canonical) if (bond.lovers) {
    const a = npcs.get(bond.a)!, b = npcs.get(bond.b)!;
    for (const [from, to] of [[a, b], [b, a]]) {
      const colour = wornLipstick(session, from, input.week - 1);
      if (colour === null) continue;
      const regions = NPC_CONDITION.marks.regions, draw = npcLifeRandom(input.seed, `print-npc:${input.week - 1}:${from.character.id}:${to.character.id}`)();
      to.condition.prints = leavePrint(to.condition.prints, { from: from.character.id, name: from.character.name, colour,
        region: regions[Math.floor(draw * regions.length)], untilWeek: input.week + (colour === 'peach' ? NPC_LIPSTICK.colours.peach.printWeeks : NPC_LIPSTICK.printWeeks) - 1 });
    }
  }
  const pull = new Map<string, number>();
  for (const bond of session.bonds) {
    if (bond.closeness < rules.mindPull.closenessMin) continue;
    const delta = Math.sign(minds.get(bond.b)! - minds.get(bond.a)!) * rules.mindPull.step;
    pull.set(bond.a, (pull.get(bond.a) ?? 0) + delta);
    pull.set(bond.b, (pull.get(bond.b) ?? 0) - delta);
  }
  for (const npc of ordered) {
    const delta = pull.get(npc.character.id);
    if (delta !== undefined) npc.life.mind = clamp(minds.get(npc.character.id)! + delta);
  }
  return events;
}
