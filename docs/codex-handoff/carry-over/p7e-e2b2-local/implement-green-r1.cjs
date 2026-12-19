'use strict';
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const worktree = process.argv[2];
const pending = [];
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
function replace(text, before, after) {
  assert.equal(text.split(before).length, 2, 'unique anchor: ' + before.slice(0, 90));
  return text.replace(before, after);
}
function edit(file, transform) {
  const absolute = path.join(worktree, file), bytes = fs.readFileSync(absolute);
  const raw = bytes.toString('utf8'), crlf = raw.includes('\r\n'), lf = raw.replace(/\r\n/g, '\n');
  assert(!lf.includes('\r'), file + ': lone CR');
  const next = transform(lf);
  assert(next !== lf, file + ': changed');
  assert(!next.endsWith('\n\n'), file + ': no blank final line');
  const output = Buffer.from(crlf ? next.replace(/\n/g, '\r\n') : next, 'utf8');
  pending.push({ file, absolute, bytes, output, eol: crlf ? 'crlf' : 'lf', blob: cp.execFileSync('git', ['rev-parse', 'HEAD:' + file], { cwd: worktree, encoding: 'utf8' }).trim() });
}
edit('packages/core/src/data/npc-ntr.json', text => replace(text, '    "stranger": "a stranger",\n', '    "stranger": "a stranger",\n    "unidentifiedMan": "a man",\n    "confrontation": "{name} has an unanswered confrontation.",\n'));
edit('packages/core/src/ntr/catalog.ts', text => replace(text, '    stranger: string; letGo: string;', '    stranger: string; unidentifiedMan: string; confrontation: string; letGo: string;'));
edit('packages/core/src/data/validate.ts', text => replace(text, "                stranger: text, letGo: template('{name}'),", "                stranger: text, unidentifiedMan: text, confrontation: template('{name}'), letGo: template('{name}'),"));
edit('packages/core/src/ntr/rules.ts', text => {
  text = replace(text, "import type { WorldNpc } from '../world/npc.js';", "import type { WorldNpc } from '../world/npc.js';\nimport type { Skills } from '../trial/items.js';\nimport type { TileTrialState } from '../trial/types.js';");
  text = replace(text, 'export function onRoute(session: CharacterLifeSessionState,', "export function onRoute(session: Pick<CharacterLifeSessionState, 'city'>,");
  text = replace(text, 'export function ntrPostAbsent(session: CharacterLifeSessionState,', "export function ntrPostAbsent(session: Pick<CharacterLifeSessionState, 'city'>,");
  return text + `
export function styleScore(npc: WorldNpc): number {
  const rules = NPC_NTR.style;
  const preferences: Readonly<Partial<Record<string, number>>> = rules.preference;
  const flaws: Readonly<Partial<Record<string, number>>> = rules.flaw;
  return npc.life.mind + (preferences[npc.household.will.preference.id] ?? 0) + (flaws[npc.household.will.flaw.id] ?? 0) +
    (npc.life.mind >= rules.publicMin ? NPC_NTR.peek.stylePerCatch * npc.ntr.caught : 0);
}
export function isPublic(npc: WorldNpc): boolean { return styleScore(npc) >= NPC_NTR.style.publicMin; }

// Both post readers pass opening city/week/seed and already-equipped skills.
// Prepared ItemWeekContext maps pass through their consumer unchanged.
export function ntrPostSkills(city: TileTrialState, npc: WorldNpc, skills: Skills): Skills | undefined {
  if (ntrPostAbsent({ city }, npc, city.world.week, city.world.worldMetadata.worldSeed)) return undefined;
  if (!npc.ntr.letGo || !onRoute({ city }, npc)) return skills;
  return Object.fromEntries(Object.entries(skills).map(([key, value]) =>
    [key, Math.floor(value * NPC_NTR.letGo.distractedBonusPercent / 100)])) as Skills;
}
`;
});
edit('packages/core/src/trial/items.ts', text => {
  text = replace(text, "import { npcCityPostActive } from '../mansion/rules.js';", "import { npcCityPostActive } from '../mansion/rules.js';\nimport { ntrPostSkills } from '../ntr/rules.js';");
  return replace(text, '    postSkills[npc.postTileId]=effectiveSkills(npc.character.skills,worn,socialClass);postTraits[npc.postTileId]=traits(worn,socialClass);', '    const skills=ntrPostSkills(session.city,npc,effectiveSkills(npc.character.skills,worn,socialClass));\n    if(skills){postSkills[npc.postTileId]=skills;postTraits[npc.postTileId]=traits(worn,socialClass);}');
});
edit('packages/simulation/src/workshop-operation.ts', text => {
  text = replace(text, 'import { npcCityPostActive, LAW_CATALOG,', 'import { npcCityPostActive, ntrPostSkills, LAW_CATALOG,');
  return replace(text, '    postSkills[npc.postTileId]=effectiveSkills(npc.character.skills,worn,npc.character.socialClass);', '    const skills=ntrPostSkills(state,npc,effectiveSkills(npc.character.skills,worn,npc.character.socialClass));\n    if(!skills)continue;\n    postSkills[npc.postTileId]=skills;');
});
edit('packages/simulation/src/npc-interaction-week.ts', text => {
  text = replace(text, 'import { createPlayerActionLog, interactionDelta,', 'import { createPlayerActionLog, npcLevel, onRoute, NPC_NTR, interactionDelta,');
  text = replace(text, '    npc.character.emotions.jealousy = others > 0 && darkTier > 0', '    const current = npc.character.emotions.jealousy;\n    const next = others > 0 && darkTier > 0');
  return replace(text, '      : Math.min(100, Math.max(0, Math.trunc(npc.character.emotions.jealousy + delta)));', `      : Math.min(100, Math.max(0, Math.trunc(current + delta)));
    npc.character.emotions.jealousy = next > current && !npc.ntr.letGo && onRoute(session, npc) && npcLevel(npc.ntr).tier === 'willing'
      ? current + Math.trunc((next - current) * NPC_NTR.tierBehaviour.willing.jealousyPercent / 100) : next;`);
});
edit('packages/simulation/src/npc-ntr-week.ts', text => {
  text = replace(text, 'addBody, chooseNtrRegular, isNtrEventPart,', 'addBody, chooseNtrRegular, isNtrEventPart, isPublic,');
  text = replace(text, '): { laneId: LaneId; cityGain: number } {', '): { laneId: LaneId; cityGain: number; approved: boolean } {');
  text = replace(text, '  return { laneId, cityGain };', '  return { laneId, cityGain, approved };');
  const helpers = `type Lines = NonNullable<InteractionReport['ntr']>;
const tiers: NtrTier[] = ['pure', 'curious', 'willing', 'corrupted'];
function reportEvent(session: Session, npc: WorldNpc, event: NtrPlanned, laneId: LaneId,
  approved: boolean, seed: number, hasFriend: boolean, lines: Lines): void {
  const ntr = npc.ntr, publicEvent = isPublic(npc), peek = ntr.choice === 'peek';
  const row = (line: Lines[number]['line'], text: string) => lines.push({ npcId: npc.character.id, line, text });
  const fill = (text: string, identified: boolean) => text.replaceAll('{name}', npc.character.name)
    .replaceAll('{venue}', venueName(session, npc, event.venue)).replaceAll('{spot}', NPC_NTR.peek.spots[event.venue])
    .replaceAll('{man}', identified ? ntr.regulars.find(man => man.id === laneId)?.name ?? NPC_NTR.text.stranger : NPC_NTR.text.unidentifiedMan);
  let discovered = approved || ntr.letGo || publicEvent, identified = discovered, covered = false, caught = false;
  ntr.lastView = null;
  if (peek) {
    if (!approved && !ntr.letGo && !publicEvent) {
      const percent = NPC_NTR.style.coverPercent + (npc.life.mind < NPC_NTR.style.publicMin ? ntr.caught * NPC_NTR.peek.coverPerCatchPercent : 0);
      covered = npcLifeRandom(seed, "ntr-cover:" + event.week + ":" + npc.character.id)() < percent / 100;
      caught = npcLifeRandom(seed, "ntr-caught:" + event.week + ":" + npc.character.id)() < NPC_NTR.peek.caughtPercent / 100;
      if (caught) ntr.caught = Math.min(NPC_NTR.peek.caughtMax, ntr.caught + 1);
    }
    if (!covered) {
      const draw = npcLifeRandom(seed, "ntr-view:" + event.week + ":" + npc.character.id), clearDraw = draw(), partDraw = draw();
      const clear = Object.keys(NPC_NTR.peek.views).filter(id => NPC_NTR.peek.views[id].clear);
      ntr.lastView = publicEvent || clearDraw < NPC_NTR.peek.clearPercent / 100
        ? clear[Math.floor(partDraw * clear.length)] : NPC_NTR.peek.spotCover[event.venue];
      const view = NPC_NTR.peek.views[ntr.lastView];
      discovered = true; identified = view.identifies;
      session.player.needs.arousal = clamp(session.player.needs.arousal + view.playerArousal);
      if (publicEvent) {
        npc.character.emotions.joy = clamp(npc.character.emotions.joy + NPC_NTR.style.showOff.joy);
        npc.life.stress = clamp(npc.life.stress + NPC_NTR.style.showOff.stress);
      }
    }
  }
  if (!discovered && !approved && !ntr.letGo && hasFriend &&
      npcLifeRandom(seed, "ntr-gossip:" + event.week + ":" + npc.character.id)() < NPC_NTR.gossip.percent / 100) {
    discovered = true; identified = true;
  }
  if (ntr.lastView !== null) {
    row('peeked', fill(NPC_NTR.text.peeked, identified));
    row('event', fill(NPC_NTR.text.view[ntr.lastView], identified));
  } else if (discovered) row('event', fill(NPC_NTR.text.event[event.kind], true));
  else {
    const draw = npcLifeRandom(seed, "ntr-excuse:" + event.week + ":" + npc.character.id)();
    row('excuse', fill(NPC_NTR.text.excuse[Math.floor(draw * NPC_NTR.text.excuse.length)], false));
  }
  if (caught) row('caught', fill(NPC_NTR.text.caught, identified));
  if (!discovered || approved || ntr.letGo) return;
  if (identified && !ntr.discovered.includes(laneId)) ntr.discovered = [...ntr.discovered, laneId];
  const id = 'ntr-' + event.week;
  if (ntr.confrontations.some(card => card.id === id)) return;
  const cards = [...ntr.confrontations, { id, laneId, kind: event.kind, week: event.week }];
  if (cards.length > NPC_NTR.confrontationsMax) {
    const oldest = cards.reduce((index, card, i) => card.week < cards[index].week ? i : index, 0);
    cards.splice(oldest, 1);
  }
  ntr.confrontations = cards;
  row('confrontation', fill(NPC_NTR.text.confrontation, identified));
}
function tierBehaviour(npc: WorldNpc): void {
  const tier = npcLevel(npc.ntr).tier;
  if (tier === 'pure' || npc.ntr.letGo) return;
  const rules = NPC_NTR.tierBehaviour[tier], bond = npc.character.relationshipToPlayer;
  const floor = Math.max(0, Math.ceil(2 * NPC_NTR.gate.bondMin - bond.attraction));
  bond.affection = Math.max(floor, clamp(bond.affection + rules.affectionPerWeek));
  bond.respect = clamp(bond.respect + rules.respectPerWeek);
}

`;
  text = replace(text, '// Like the other interaction steps,', helpers + '// Like the other interaction steps,');
  text = replace(text, '  let cityGain = 0;', `  const residents = new Set(session.npcs.map(npc => npc.character.id)), friends = new Set<string>();
  for (const bond of session.bonds) if (bond.closeness >= NPC_NTR.gossip.closenessMin && residents.has(bond.a) && residents.has(bond.b)) {
    friends.add(bond.a); friends.add(bond.b);
  }
  let cityGain = 0;`);
  text = replace(text, '      else { const resolved = outcome(session, npc, event, input.seed, cityGain); eventLane = resolved.laneId; cityGain = resolved.cityGain; }', `      else {
        const resolved = outcome(session, npc, event, input.seed, cityGain); eventLane = resolved.laneId; cityGain = resolved.cityGain;
        reportEvent(session, npc, event, eventLane, resolved.approved, input.seed, friends.has(npc.character.id), lines);
      }`);
  return replace(text, '    for (const lane of ntr.lanes) if (lane.id !== eventLane) lane.live = Math.max(lane.core, lane.live - NPC_NTR.settlePerWeek);', `    if (eligible) tierBehaviour(npc);
    for (const lane of ntr.lanes) if (lane.id !== eventLane) lane.live = Math.max(lane.core, lane.live - NPC_NTR.settlePerWeek);
    if (eligible) {
      const tier = npcLevel(ntr).tier;
      if (tier !== 'pure' && tiers.indexOf(tier) > tiers.indexOf(ntr.lastTier))
        lines.push({ npcId: npc.character.id, line: 'tierUp', text: NPC_NTR.text.tierUp[tier].replaceAll('{name}', npc.character.name) });
      ntr.lastTier = tier;
    }`);
});
edit('packages/simulation/src/__tests__/guard-bot/properties.ts', text => {
  text = replace(text, 'import { isLiveCharacterLifeSessionState,', 'import { NPC_NTR, isLiveCharacterLifeSessionState,');
  text = replace(text, "      return failure('P1', 'Successful command returned an invalid live session.');", "      return failure('P1', 'Successful command returned an invalid live session.');\n    const ntrFailure = checkNtrInvariants(result.next);\n    if (ntrFailure) return ntrFailure;");
  return text + `
// Independent oracle: no call to the production NTR/body validators or tier helper.
export function checkNtrInvariants(state: CharacterLifeSessionState): GuardFailure | null {
  const count = (value: unknown): value is number => Number.isSafeInteger(value) && (value as number) >= 0;
  const stat = (value: unknown): value is number => count(value) && value <= 100;
  const meter = (value: { live: number; core: number }) => stat(value.live) && stat(value.core) && value.live >= value.core;
  const invalid = () => failure('P1', 'NTR invariant failed.');
  try {
    for (const npc of state.npcs) {
      const ntr = npc.ntr, week = state.city.world.week;
      const regularIds = ntr.regulars.map(man => man.id), laneIds = ntr.lanes.map(lane => lane.id);
      const expected = ['strangers', 'r1', 'r2', 'r3'].filter(id => id === 'strangers' || regularIds.includes(id as typeof regularIds[number]));
      if (ntr.regulars.length > NPC_NTR.regulars.max || new Set(regularIds).size !== regularIds.length ||
          new Set(ntr.regulars.map(man => man.name)).size !== ntr.regulars.length ||
          ntr.regulars.some(man => !['r1', 'r2', 'r3'].includes(man.id) || !man.name.trim() || man.name.length > 64 ||
            !['free', 'makers', 'luminaries', 'merchants', 'bound'].includes(man.socialClass)) ||
          laneIds.join(',') !== expected.join(',') || ntr.lanes.some(lane => !meter(lane)) || !meter(ntr.sharing) ||
          !count(ntr.pleas) || !count(ntr.caught) || ntr.caught > NPC_NTR.peek.caughtMax ||
          ntr.lastView !== null && !Object.hasOwn(NPC_NTR.peek.views, ntr.lastView) ||
          !['pure', 'curious', 'willing', 'corrupted'].includes(ntr.lastTier) || typeof ntr.letGo !== 'boolean') return invalid();
      const planned = ntr.planned;
      if (planned) {
        const home = state.city.tiles.find(tile => tile.id === npc.household.home)?.building?.typeId;
        const relation = npc.character.relationshipToPlayer;
        const parts = planned.kind === 'harassment' ? NPC_NTR.body.harassmentParts : NPC_NTR.body.intimacyAct;
        if (home !== 'retainers-hall' || Math.floor((relation.affection + relation.attraction) / 2) < NPC_NTR.gate.bondMin ||
            planned.week !== week && planned.week !== week + 1 || !['harassment', 'encounter'].includes(planned.kind) ||
            !laneIds.includes(planned.laneId) || !['post', ...NPC_NTR.venues].includes(planned.venue) ||
            !Object.hasOwn(parts, planned.part) || typeof planned.absent !== 'boolean') return invalid();
      }
      if (ntr.choice !== null && (!planned || !['intervene', 'peek'].includes(ntr.choice)) ||
          new Set(ntr.discovered).size !== ntr.discovered.length || ntr.discovered.some(id => !laneIds.includes(id)) ||
          ntr.confrontations.length > NPC_NTR.confrontationsMax || ntr.letGo && (ntr.choice !== null || ntr.confrontations.length > 0) ||
          new Set(ntr.confrontations.map(card => card.id)).size !== ntr.confrontations.length ||
          ntr.confrontations.some(card => !card.id.trim() || card.id.length > 64 || !laneIds.includes(card.laneId) ||
            !['harassment', 'encounter'].includes(card.kind) || !count(card.week) || card.week < 1 || card.week > week) ||
          Object.entries(ntr.boundaries).some(([id, value]) => !laneIds.includes(id as typeof laneIds[number]) ||
            !value || typeof value.harassment !== 'boolean' || typeof value.encounter !== 'boolean')) return invalid();
      for (const [part, record] of Object.entries(npc.body)) {
        const bodyFailure = () => failure('P1', 'NTR body invariant failed.');
        if (!Object.hasOwn(NPC_NTR.body.parts, part) || !record || !record.acts || !record.how ||
            !['together', 'cheating', 'shared'].every(key => count(record.how[key as keyof typeof record.how]))) return bodyFailure();
        let sum = 0n;
        for (const [act, partners] of Object.entries(record.acts)) {
          if (act !== 'earlier' && !NPC_NTR.body.parts[part].includes(act) || !partners || !Object.keys(partners).length) return bodyFailure();
          for (const [partner, value] of Object.entries(partners)) {
            if (!count(value) || value === 0) return bodyFailure();
            if (partner !== 'player' && !laneIds.includes(partner as typeof laneIds[number])) return failure('P1', 'NTR body partner has no lane.');
            sum += BigInt(value);
          }
        }
        if (sum === 0n || sum !== BigInt(record.how.together) + BigInt(record.how.cheating) + BigInt(record.how.shared)) return bodyFailure();
      }
    }
    return null;
  } catch { return invalid(); }
}
`;
});
edit('packages/simulation/src/__tests__/guard-bot/types.ts', text => {
  text = replace(text, 'export interface GuardResult {', `export interface NtrTierDiagnostic {
  targetWeek: number; observedThroughWeek: number; reached: { curious: number; willing: number; corrupted: number };
}
export interface GuardResult {`);
  return replace(text, '  reloadAt?: number;\n}', '  reloadAt?: number;\n  ntrTiers?: NtrTierDiagnostic;\n}');
});
edit('packages/simulation/src/__tests__/guard-bot/run.ts', text => {
  text = replace(text, '  crisisOptions, societyPopulation, RECIPES, type CharacterLifeSessionState', '  crisisOptions, societyPopulation, RECIPES, NPC_NTR, type WorldNpc, type CharacterLifeSessionState');
  text = replace(text, 'import type { Execute, GuardFailure, GuardResult, GuardRun, ReplayFile }', 'import type { Execute, GuardFailure, GuardResult, GuardRun, NtrTierDiagnostic, ReplayFile }');
  text = replace(text, 'export function runGuard(run: GuardRun,', `export function createNtrTierTracker() {
  const reached = { curious: new Set<string>(), willing: new Set<string>(), corrupted: new Set<string>() };
  let observedThroughWeek = 0;
  return {
    observe(npcs: readonly WorldNpc[], workWeek: number): void {
      if (!Number.isSafeInteger(workWeek) || workWeek < 0 || workWeek > 40) return;
      observedThroughWeek = Math.max(observedThroughWeek, workWeek);
      for (const npc of npcs) {
        const live = Math.max(...npc.ntr.lanes.map(lane => lane.live));
        for (const tier of ['curious', 'willing', 'corrupted'] as const)
          if (live >= NPC_NTR.tiers[tier]) reached[tier].add(npc.character.id);
      }
    },
    snapshot(): NtrTierDiagnostic {
      return { targetWeek: 40, observedThroughWeek,
        reached: { curious: reached.curious.size, willing: reached.willing.size, corrupted: reached.corrupted.size } };
    },
  };
}

export function runGuard(run: GuardRun,`);
  text = replace(text, '  const stalledAttempts = new Map<string, number>();', '  const stalledAttempts = new Map<string, number>();\n  const ntrTiers = run.weeks >= 40 ? createNtrTierTracker() : undefined;');
  text = replace(text, '      result.weeksPlayed++;', '      result.weeksPlayed++;\n      ntrTiers?.observe(state.npcs, before.city.world.week);');
  return replace(text, '  if (result.failure && !opts.commands && !opts.execute)', '  if (ntrTiers) {\n    result.ntrTiers = ntrTiers.snapshot();\n    if (!opts.commands && !opts.execute) console.log(\'GUARD_NTR_TIERS \' + JSON.stringify({ run, ...result.ntrTiers }));\n  }\n  if (result.failure && !opts.commands && !opts.execute)');
});
// All anchors and committed blobs have been checked before the first checkout write.
for (const entry of pending) {
  fs.writeFileSync(entry.absolute, entry.output);
  console.log(JSON.stringify({ file: entry.file, baseBlob: entry.blob, eol: entry.eol, beforeSha256: sha(entry.bytes), afterSha256: sha(entry.output), bytes: entry.output.length }));
}
