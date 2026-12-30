import type { NpcBond } from '../bonds/types.js';
import type { WorldNpc } from '../world/npc.js';
import type { TileTrialState } from '../trial/types.js';
import { ITEM_CATALOG, effectiveSkills, npcSkills, isWearable, isOpenItemSlot, type Skills } from '../trial/items.js';
import { npcCityPostActive } from '../mansion/rules.js';
import { ntrPostSkills } from '../ntr/rules.js';
import { NPC_POSTS, postPlaces } from './catalog.js';
import { ITEM_TRIAL } from '../trial/items.js';
import { CRAFT_TRIAL } from '../trial/recipes.js';
export interface PostTeam {
  members: {
    id: string;
    lead: boolean;
    skills: Skills;
  }[];
  rivals: [
    string,
    string
  ][];
  leadTraits: string[];
}
export type PostNeighbours = ReadonlyMap<string, {
  friend: boolean;
  rival: boolean;
}>;
export function freePostPlaces(session: {
  city: TileTrialState;
  npcs: readonly WorldNpc[];
}, tileId: string): number {
  const b = session.city.tiles.find(t => t.id === tileId)?.building;
  return b ? Math.max(0, postPlaces(b.typeId, b.level) - session.npcs.reduce((n, npc) => n + Number(npc.postTileId === tileId), 0)) : 0;
}
export function settlePostLeads(npcs: WorldNpc[], city: TileTrialState): string[] {
  const buildings = new Map(city.tiles.map(t => [t.id, t.building])), groups = new Map<string, WorldNpc[]>(), promoted: string[] = [];
  for (const npc of npcs) {
    if (npc.postTileId === null) {
      npc.postLead = false;
      continue;
    }
    const team = groups.get(npc.postTileId) ?? [];
    team.push(npc);
    groups.set(npc.postTileId, team);
  }
  for (const [tileId, team] of groups) {
    if (team.some(n => n.postLead))
      continue;
    const type = buildings.get(tileId)?.typeId, skill = type && NPC_POSTS.skills[type];
    if (!skill)
      continue;
    const lead = team.reduce((a, b) => b.character.skills[skill] > a.character.skills[skill] || b.character.skills[skill] === a.character.skills[skill] && b.character.id < a.character.id ? b : a);
    lead.postLead = true;
    promoted.push(lead.character.id);
  }
  return promoted;
}
export function teamContributions(team: PostTeam | undefined, part: (skills: Skills) => number): {id:string;numerator:number;counted:boolean}[] {
  if (!team)
    return [];
  const values = new Map(team.members.map(m => [m.id, Math.max(0, part(m.skills))])), lead = team.members.find(m => m.lead), helpers = new Set(team.members.filter(m => !m.lead).map(m => m.id));
  if (lead)
    for (const [a, b] of team.rivals) {
      if (a === lead.id)
        helpers.delete(b);
      if (b === lead.id)
        helpers.delete(a);
    }
  for (const [a, b] of [...team.rivals].sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] < b[1] ? -1 : 1))
    if (helpers.has(a) && helpers.has(b))
      helpers.delete(values.get(a)! < values.get(b)! ? a : values.get(a)! > values.get(b)! ? b : a > b ? a : b);
  return team.members.map(m => ({id:m.id,numerator:m.lead ? values.get(m.id)!*NPC_POSTS.helperDivisor : helpers.has(m.id) ? values.get(m.id)! : 0,counted:m.lead||helpers.has(m.id)}));
}
export function teamBonus(team: PostTeam | undefined, part: (skills: Skills) => number): number {
  return Math.floor(teamContributions(team,part).reduce((n,m)=>n+m.numerator,0)/NPC_POSTS.helperDivisor);
}
export function outputPart(skills: Skills, skill: keyof Skills): number {
  const e=ITEM_TRIAL.effects;
  return Math.min(e.outputCapPercent,Math.floor(Math.max(0,skills[skill]-e.threshold)/e.outputStep)*e.outputPercent);
}
export function postPart(typeId:string, skills:Skills):number {
  const e=ITEM_TRIAL.effects,skill=NPC_POSTS.skills[typeId];
  if(!skill)return 0;
  if(typeId==='town-market')return Math.min(e.marketCapPercent,Math.floor(Math.max(0,skills.negotiation-e.threshold)/e.marketStep));
  if(typeId==='town-hall')return Math.floor(Math.max(0,skills.negotiation-e.threshold)/e.authorityStep);
  if(typeId==='watch-house'||typeId==='military-barracks')return Math.min(e.securityCap,Math.floor(Math.max(0,skills.combat-e.threshold)/e.securityStep));
  if(['smithy','hospital','drug-store'].includes(typeId))return CRAFT_TRIAL.skillSteps.filter(step=>skills[skill]>=step).length;
  return outputPart(skills,skill);
}
export function buildPostWork(city: TileTrialState, npcs: readonly WorldNpc[], bonds: readonly NpcBond[] = []) {
  const tiles = new Map(city.tiles.map(tile => [tile.id, tile])), people = new Map<string, WorldNpc>(), posts: Record<string, PostTeam> = {}, workedAt = new Map<string, string>(), neighbours = new Map<string, {
    friend: boolean;
    rival: boolean;
  }>();
  const equipped = city.society!.items.equipped;
  for (const npc of npcs) {
    const id = npc.character.id;
    people.set(id, npc);
    neighbours.set(id, { friend: false, rival: false });
    if (!npc.postTileId || !npcCityPostActive(npc) || !npc.life.working)
      continue;
    const b = tiles.get(npc.postTileId)?.building;
    const worn = Object.values(Object.hasOwn(equipped, id) ? equipped[id] : {}).map(i => ITEM_CATALOG[i.defId]);
    // Attendance reads only her home and the opening clock. Reuse the existing
    // rule with that indexed home instead of searching every tile per member.
    const home = tiles.get(npc.household.home);
    const attendanceCity = { ...city, tiles: home ? [home] : [] };
    const skills = ntrPostSkills(attendanceCity, npc, effectiveSkills(npcSkills(npc), worn, npc.character.socialClass, b?.typeId));
    if (!skills)
      continue;
    const team = posts[npc.postTileId] ??= { members: [], rivals: [], leadTraits: [] };
    team.members.push({ id, lead: npc.postLead, skills });
    if (npc.postLead)
      team.leadTraits = worn.filter(d => isWearable(d) && isOpenItemSlot(d.slot) && (!d.exclusiveClass || d.exclusiveClass === npc.character.socialClass) && d.trait).map(d => d.trait!);
    if (b?.enabled)
      workedAt.set(id, npc.postTileId);
  }
  for (const bond of bonds) {
    const a = people.get(bond.a), b = people.get(bond.b);
    if (!a || !b)
      continue;
    const samePost = workedAt.has(bond.a) && workedAt.get(bond.a) === workedAt.get(bond.b);
    if (samePost || a.household.home === b.household.home)
      for (const id of [bond.a, bond.b]) {
        const row = neighbours.get(id)!;
        row.friend ||= bond.closeness >= NPC_POSTS.friendMin;
        row.rival ||= bond.rivalry >= NPC_POSTS.rivalMin;
      }
    if (bond.rivalry >= NPC_POSTS.rivalMin && a.postTileId !== null && a.postTileId === b.postTileId) {
      const team = posts[a.postTileId];
      if (team?.members.some(m => m.id === bond.a) && team.members.some(m => m.id === bond.b))
        team.rivals.push([bond.a, bond.b]);
    }
  }
  for (const team of Object.values(posts))
    team.members.sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
  return { posts, workedAt, neighbours };
}
export function buildPostTeams(city: TileTrialState, npcs: readonly WorldNpc[], bonds: readonly NpcBond[] = []): Record<string, PostTeam> {
  return buildPostWork(city, npcs, bonds).posts;
}
export function garrisonTrainingTerms(team: PostTeam | undefined) {
  const lead = team?.members.find(member => member.lead);
  const data = NPC_POSTS.training, good = !!lead && lead.skills.combat >= data.goodCombat;
  return { hasLead: !!lead, weeks: good ? data.goodWeeks : data.weeks, volunteers: good ? data.goodVolunteers : data.volunteers };
}
export function barracksCounts(city:TileTrialState,tileId:string) {
  const b=city.tiles.find(t=>t.id===tileId)?.building,g=city.society?.garrison[tileId];
  const soldiers=g?.soldiers??0,recruits=g?.recruits??Array<number>(NPC_POSTS.training.weeks).fill(0);
  return {soldiers,recruits,guards:(b?.workers??0)-soldiers-recruits.reduce((a,n)=>a+n,0)};
}
export function trainingWeeksLeft(learned:number,terms:ReturnType<typeof garrisonTrainingTerms>):number {
  return Math.max(1,terms.weeks-learned);
}
