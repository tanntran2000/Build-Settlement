import raidCopy from './raid-text.json' with { type: 'json' };
import { applyDifficulty, difficultyProfile, NPC_BONDS, NPC_HOBBIES, wanderNpc, type Acquaintance, type CharacterLifeSessionState, type DifficultyId, type PurseWeekReport, type NpcIntent, type NpcSecret, type NpcStatus } from '@haven/core';
import type { CrisisStage, LawWeekReport, TileTrialReport } from '@haven/core';
import { formatFulfillment, formatMilli } from './milli-format.js';
import { homeRobberyReportText, INTERACTION_LABELS, INTERACTION_OUTCOMES, signedMilli } from './report-labels.js';
import { CLASS_LABELS, END_SCREEN_COPY, crisisReportLines, lawReportLines, orderReportLines, type ClassId } from './society-view.js';
import { POSTS_TEXT,postText } from './posts-view.js';

export type LetterId = 'steward' | 'quartermaster' | 'census' | 'captain' | 'council' | 'streets';
export type Seal = 'Bad' | 'Watch' | 'News';
export interface LetterRow { label: string; value: string; tone: 'gain' | 'loss' | 'muted' }
export interface ReportLetterView { id: LetterId; sender: string; seal: Seal; headline: string; rows: LetterRow[] }

type Headline = [headline: string, seal: Seal];

const stages: readonly CrisisStage[] = ['none', 'warning', 'demand', 'protest', 'rebellion', 'fallen'];
const stageNames: Record<CrisisStage, string> = {
  none: 'Calm', warning: 'Warning', demand: 'Demand', protest: 'Protest', rebellion: 'Rebellion', fallen: 'Fallen',
};

function stewardHeadline(report: Readonly<TileTrialReport>): Headline {
  if (report.unpaidUpkeepMilli > 0) return ['Upkeep went unpaid', 'Bad'];
  if (report.after.gold < report.before.gold) return ['The treasury shrank', 'Bad'];
  if (report.after.gold > report.before.gold) return ['The treasury grew', 'News'];
  return ['The treasury held', 'News'];
}

function quartermasterHeadline(report: Readonly<TileTrialReport>): Headline {
  if (report.foodConsumedMilli < report.foodDemandMilli) return ['Food ran short', 'Bad'];
  if (report.goods.servedMilli < report.goods.demandMilli) return ['Goods ran short', 'Watch'];
  if (Object.values(report.outside?.spoiledMilli ?? {}).some(amount => amount > 0)) return ['Some stores spoiled', 'Watch'];
  return ['The stores are full', 'News'];
}

function censusHeadline(report: Readonly<TileTrialReport>): Headline {
  const immigration = report.immigration;
  if (immigration && immigration.populationAfter < immigration.populationBefore) return ['People left the city', 'Bad'];
  if (immigration && immigration.arrivals > 0) {
    return [immigration.arrivals === 1 ? 'One newcomer stayed' : `${immigration.arrivals} newcomers stayed`, 'News'];
  }
  const order = report.order;
  if (order && order.arrivalsBudgetBefore > 0 && order.arrivalsBudgetAfter < order.arrivalsBudgetBefore) {
    return ['Newcomers were turned away', 'Watch'];
  }
  return ['The census is unchanged', 'News'];
}

function captainHeadline(report: Readonly<TileTrialReport>): Headline {
  const event = report.crimeEvent?.event;
  const order = report.order;
  if (report.crimeEvent?.wifeSaved) return ['The Wife saved the Lord', 'Bad'];
  if (event?.kind === 'assassination' && event.outcome === 'wounded') return ['An assassin struck the Lord', 'Bad'];
  if (event?.kind === 'raid') return ['The garrison was attacked', 'Bad'];
  if (order && order.after.crime >= 67) return ['Crime rules the streets', 'Bad'];
  if (event?.kind === 'robbery' && (event.lossMilli ?? 0) > 0) return ['Thieves struck', 'Watch'];
  if (event?.kind === 'smear') return ['Rumours spread', 'Watch'];
  if (order && order.after.crime > order.before.crime) return ['Crime is creeping up', 'Watch'];
  if (Object.values(order?.theftMilli ?? {}).some(amount => amount > 0)) return ['Thieves took from the stores', 'Watch'];
  if (event?.kind === 'assassination' && event.outcome === 'foiled') return ['Guards stopped an assassin', 'News'];
  return ['The streets are quiet', 'News'];
}

function councilHeadline(laws: Readonly<LawWeekReport>): Headline {
  if (laws.promise?.outcome === 'broken') return ['A promise was broken', 'Bad'];
  if (laws.unfunded.length > 0) return ['A law went unfunded', 'Watch'];
  if (laws.promise?.outcome === 'kept') return ['A promise was kept', 'News'];
  return [laws.inForce.length === 1 ? 'One law in force' : `${laws.inForce.length} laws in force`, 'News'];
}

function streetsHeadline(report: Readonly<TileTrialReport>): Headline {
  const crisis = report.crisis;
  if (crisis) {
    const change = stages.indexOf(crisis.stageAfter) - stages.indexOf(crisis.stageBefore);
    if (change > 0) return [`Unrest rose to ${stageNames[crisis.stageAfter]}`, 'Bad'];
    if (change < 0) return [`Unrest eased to ${stageNames[crisis.stageAfter]}`, 'News'];
  }
  const tensionAfter = report.society?.tensionAfter ?? crisis?.tensionAfter;
  if (tensionAfter !== undefined && tensionAfter >= 50) return ['Anger is growing', 'Watch'];
  return ['The streets are calm', 'News'];
}

function letter(id: LetterId, sender: string, [headline, seal]: Headline): ReportLetterView {
  return { id, sender, headline, seal, rows: [] };
}

function direction(before: number, after: number, lowerIsBetter = false): LetterRow['tone'] {
  return before === after ? 'muted' : (after > before) !== lowerIsBetter ? 'gain' : 'loss';
}

const materialOrder = ['wood', 'iron', 'stone', 'wool', 'herbs', 'cloth'] as const;

function letterRows(report: Readonly<TileTrialReport>, id: LetterId): LetterRow[] {
  const rows: LetterRow[] = [];
  const value = (label: string, text: string, tone: LetterRow['tone']) => rows.push({ label, value: text, tone });
  const sentence = (text: string, tone: LetterRow['tone']) => value(text, '', tone);
  const pair = (label: string, before: number, after: number, lowerIsBetter = false) =>
    value(label, `${before} → ${after}`, direction(before, after, lowerIsBetter));
  switch (id) {
    case 'steward': {
      rows.push(...itemReportRows(report.items,'steward'));
      value('Gold', `${formatMilli(report.before.gold)} → ${formatMilli(report.after.gold)}`, direction(report.before.gold, report.after.gold));
      value('Tax', signedMilli(report.taxMilli), report.taxMilli > 0 ? 'gain' : 'muted');
      value('Upkeep paid', signedMilli(-report.upkeepPaidMilli), report.upkeepPaidMilli > 0 ? 'loss' : 'muted');
      if (report.unpaidUpkeepMilli > 0) value('Unpaid upkeep', formatMilli(report.unpaidUpkeepMilli), 'loss');
      if (report.householdUpkeep) {
        const { paidMilli, unpaidMilli } = report.householdUpkeep;
        const unpaid = unpaidMilli > 0 ? ` · ${formatMilli(unpaidMilli)} Gold unpaid` : '';
        value('Household upkeep', `${formatMilli(paidMilli)} Gold paid${unpaid}`, paidMilli || unpaidMilli ? 'loss' : 'muted');
      }
      if (report.mansion) {
        const { comfortSupply, comfortNeed, upkeepMilli, upkeepPaid, authority, stress, arousal, lust, lustPoints, lustRequirement, graceActive } = report.mansion;
        const upkeep = formatMilli(upkeepMilli) + ' Gold ' + (upkeepPaid ? 'paid' : 'unpaid');
        value('Mansion', `Comfort ${comfortSupply} / ${comfortNeed} · Upkeep ${upkeep} · Authority +${authority}`,
          !upkeepPaid || comfortSupply < comfortNeed ? 'loss' : authority ? 'gain' : 'muted');
        value('Needs', `Stress ${stress.before} → ${stress.after} · Arousal ${arousal.before} → ${arousal.after} · Lust ${lust} · Points ${lustPoints} / ${lustRequirement} · Grace ${graceActive ? 'active' : 'ended'}`,
          direction(stress.before, stress.after, true));
      }
      const stolen = report.order?.theftMilli.gold;
      if (stolen !== undefined && stolen > 0) value('Gold stolen', signedMilli(-stolen), 'loss');
      break;
    }
    case 'quartermaster': {
      rows.push(...itemReportRows(report.items,'quartermaster'));
      value('Food eaten', `${formatMilli(report.foodConsumedMilli)} of ${formatMilli(report.foodDemandMilli)}`, report.foodConsumedMilli < report.foodDemandMilli ? 'loss' : 'muted');
      value('Goods served', `${formatMilli(report.goods.servedMilli)} of ${formatMilli(report.goods.demandMilli)}`, report.goods.servedMilli < report.goods.demandMilli ? 'loss' : 'muted');
      if (report.outside) {
        const produced = materialOrder.filter(key => report.outside!.producedMilli[key] > 0)
          .map(key => `${key[0].toUpperCase() + key.slice(1)} ${signedMilli(report.outside!.producedMilli[key])}`);
        if (produced.length) value('Materials produced', produced.join(' · '), 'gain');
        const spoiled = Object.entries(report.outside.spoiledMilli).filter(([, amount]) => amount > 0)
          .map(([key, amount]) => `${key[0].toUpperCase() + key.slice(1)} ${signedMilli(-amount)}`);
        if (spoiled.length) value('Spoiled', spoiled.join(' · '), 'loss');
      }
      break;
    }
    case 'census': {
      const immigration = report.immigration;
      if (immigration) value('Population', `${immigration.populationBefore} → ${immigration.populationAfter} · ${immigration.arrivals} arrivals · Available next week.`, direction(immigration.populationBefore, immigration.populationAfter));
      if (report.society) for (const key of Object.keys(CLASS_LABELS) as ClassId[]) {
        const group = report.society.classes[key];
        pair(CLASS_LABELS[key], group.satisfactionBefore, group.satisfactionAfter);
      }
      break;
    }
    case 'captain': {
      const order = report.order;
      if (order) {
        pair('Security', order.before.security, order.after.security);
        pair('Crime', order.before.crime, order.after.crime, true);
        pair('Authority', order.before.authority, order.after.authority);
        sentence(garrisonReportLine(report), 'muted');
      }
      if (report.crimeEvent) {
        const event = report.crimeEvent.event;
        const tone = event?.kind === 'assassination' ? event.outcome === 'foiled' ? 'gain' : 'loss'
          : event?.kind === 'raid' || event?.kind === 'smear' || (event?.kind === 'robbery' && (event.lossMilli ?? 0) > 0) ? 'loss' : 'muted';
        sentence(crimeReportLine(report), tone);
      }
      if (order && order.taxModifierBps !== 0) {
        // Fixed helper order: three metrics, optional theft, tension and satisfaction, then tax.
        const taxIndex = 3 + Number(Object.values(order.theftMilli).some(amount => amount > 0))
          + Number(order.tensionAdded > 0) + Number(order.satisfactionLost > 0);
        sentence(orderReportLines(report)[taxIndex], order.taxModifierBps > 0 ? 'gain' : 'loss');
      }
      break;
    }
    case 'council': {
      const laws = report.laws;
      if (!laws) break;
      // Match the helper's fixed data-driven order; never infer tone from its copy.
      const tones: LetterRow['tone'][] = ['muted', ...laws.costs.map(() => 'loss' as const), ...laws.unfunded.map(() => 'loss' as const)];
      if (laws.incomeMilli) tones.push('gain');
      if (laws.promise) tones.push(laws.promise.outcome === 'kept' ? 'gain' : 'loss');
      lawReportLines(report).forEach((line, index) => sentence(line, tones[index]));
      break;
    }
    case 'streets': {
      const snapshot = report.society ?? report.crisis;
      if (snapshot) pair('Tension', snapshot.tensionBefore, snapshot.tensionAfter, true);
      if (report.society) pair('Desperation', report.society.desperationBefore, report.society.desperationAfter, true);
      const crisis = report.crisis;
      if (crisis) {
        const lines = crisisReportLines(report);
        const changed = crisis.stageBefore !== crisis.stageAfter;
        if (changed) sentence(lines[0], stages.indexOf(crisis.stageAfter) > stages.indexOf(crisis.stageBefore) ? 'loss' : 'gain');
        if (crisis.hungerStreak > 0) sentence(lines[Number(changed)], 'loss');
      }
      break;
    }
  }
  return rows;
}

export function reportLetters(report: Readonly<TileTrialReport>): ReportLetterView[] { return lettersFor(report,[]); }
export function reportLettersWithPosts(report:Readonly<TileTrialReport>,npcs:readonly WeekReportNpcContext[]):ReportLetterView[] { return lettersFor(report,npcs); }
function lettersFor(report: Readonly<TileTrialReport>,npcs:readonly WeekReportNpcContext[]): ReportLetterView[] {
  const letters = [
    letter('steward', 'Your steward', stewardHeadline(report)),
    letter('quartermaster', 'Quartermaster', quartermasterHeadline(report)),
    // Happiness is required report data and belongs to Census Details.
    letter('census', 'Census clerk', censusHeadline(report)),
  ];
  if (report.order || report.crimeEvent || report.garrison?.length || report.newLeads?.length) letters.push(letter('captain', 'Captain of the watch', captainHeadline(report)));
  const laws = report.laws;
  if (laws && (laws.inForce.length > 0 || laws.unfunded.length > 0 || laws.promise)) {
    letters.push(letter('council', 'Clerk of the Council', councilHeadline(laws)));
  }
  if (report.society || report.crisis) letters.push(letter('streets', 'Word from the streets', streetsHeadline(report)));
  return letters.map(item => {
    const candidates = letterRows(report, item.id);
    // Spec §6.1 four-row amendment: reserve actual crime events, then prioritise city-relative tone.
    const selected = new Set<number>();
    if (item.id === 'captain' && report.crimeEvent?.event) selected.add(report.order ? 4 : 0);
    if(item.id==='captain'){
      const offset=candidates.length,news=postReportRows(report,npcs);candidates.push(...news);
      if(report.order&&news.length)selected.add(0);
      for(let i=0;i<news.length&&selected.size<4;i++)selected.add(offset+i);
    }
    if (item.id === 'steward') {
      candidates.forEach((row, index) => {
        if (row.label === 'Household upkeep' || row.label === 'Mansion' || row.label === 'Needs') selected.add(index);
      });
    }
    for (const tone of ['loss', 'gain', 'muted'] as const) {
      candidates.forEach((row, index) => {
        if (selected.size < 4 && row.tone === tone) selected.add(index);
      });
    }
    return { ...item, rows: candidates.filter((_, index) => selected.has(index)) };
  });
}

export function householdReportRows(report: Readonly<Pick<TileTrialReport, 'household'>>) {
  const household = report.household;
  if (!household) return [];
  return [
    ...household.bought.map(value => ({ kind: 'bought', label: 'Recruited', value })),
    ...household.sold.map(value => ({ kind: 'sold', label: 'Sold', value })),
    ...household.released.map(value => ({ kind: 'released', label: 'Released', value })),
    ...household.lotsToRivals.map(({ source, priceMilli }) => ({
      kind: 'lotsToRivals', label: 'Lot sold to a rival',
      value: `${source === 'auction-house' ? 'Auction House' : 'Slave Market'} · ${formatMilli(priceMilli)} Gold`,
    })),
    ...(household.wagesPaidMilli ? [{ kind: 'wagesPaidMilli', label: 'Wages paid', value: formatMilli(household.wagesPaidMilli) + ' Gold' }] : []),
    ...household.unpaid.map(value => ({ kind: 'unpaid', label: 'Wage unpaid', value })),
    ...household.notices.map(value => ({ kind: 'notices', label: 'Contract notice', value })),
    ...household.left.map(value => ({ kind: 'left', label: 'Left', value })),
  ];
}

export function npcLifeReportRows(
  report: Readonly<TileTrialReport>,
  npcs: readonly WeekReportNpcContext[],
) {
  const life = report.npcLife;
  if (!life) return [];
  const names = new Map(npcs.map(({ character }) => [character.id, character.name]));
  const kinds = [['exhausted', 'Exhausted'], ['recovered', 'Recovered'], ['birthdays', 'Birthday']] as const;
  return kinds.flatMap(([kind, label]) =>
    life[kind].map(npcId => ({ kind, label, npcId, name: names.get(npcId) ?? 'Unknown NPC' })));
}

export function reportStamps(report: Readonly<TileTrialReport>): { label: 'Food' | 'Goods' | 'Happiness'; value: string }[] {
  const happinessDelta = report.happinessAfter - report.happinessBefore;
  return [
    { label: 'Food', value: formatFulfillment(report.foodConsumedMilli, report.foodDemandMilli) },
    { label: 'Goods', value: formatFulfillment(report.goods.servedMilli, report.goods.demandMilli) },
    { label: 'Happiness', value: `${happinessDelta > 0 ? '+' : happinessDelta < 0 ? '−' : ''}${Math.abs(happinessDelta)}` },
  ];
}
import { itemReportRows } from './items-view.js';
export function purseReportRows(purse: Readonly<PurseWeekReport>, difficulty: DifficultyId) {
  const { levyPercent, levyDueMilli, levyPaidMilli, donationsMilli, donationGoldMilli, moneyAfterMilli } = purse;
  const credited = applyDifficulty(levyPaidMilli, difficultyProfile(difficulty).levyMoneyBps);
  const shortfall = levyDueMilli - levyPaidMilli;
  return [
    { label: 'Levy', value: signedMilli(credited) + ' Money · ' + levyPercent + '% · ' +
      formatMilli(levyPaidMilli) + ' of ' + formatMilli(levyDueMilli) + ' Gold paid' +
      (shortfall ? ' · ' + formatMilli(shortfall) + ' Gold shortfall' : '') },
    { label: 'Donation', value: `${signedMilli(-donationsMilli)} Money · ${signedMilli(donationGoldMilli)} Gold` },
    { label: 'Money after', value: formatMilli(moneyAfterMilli) + ' Money' },
    ...(purse.robbery ? [{ label: 'Robbery', value: homeRobberyReportText(purse.robbery) }] : []),
  ];
}

export interface WeekReportNpcContext {
  postBuildingName?: string;
  character: { id: string; name: string };
  household?: { status: NpcStatus };
  secret?: Pick<NpcSecret, 'id'> | null;
  intent?: Pick<NpcIntent, 'id' | 'week' | 'hobby' | 'factors'> | null;
}
export function postReportRows(report:Readonly<Pick<TileTrialReport,'garrison'|'newLeads'>>,npcs:readonly WeekReportNpcContext[]=[]):LetterRow[] {
  const rows:LetterRow[]=[];
  const add=(label:string,tone:LetterRow['tone'])=>rows.push({label,value:'',tone});
  let volunteers=0,soldiers=0,paused=false;
  for(const row of report.garrison??[]){volunteers+=row.volunteers;soldiers+=row.soldiers;paused ||= row.paused;}
  if(volunteers)add(postText(POSTS_TEXT.volunteers,{count:volunteers}),'gain');
  if(soldiers)add(postText(POSTS_TEXT.newSoldiers,{count:soldiers}),'gain');
  if(paused)add(POSTS_TEXT.paused,'loss');
  for(const row of report.newLeads??[]){const npc=npcs.find(n=>n.character.id===row.npcId);add(postText(POSTS_TEXT.newLead,{name:npc?.character.name??row.npcId,building:npc?.postBuildingName??row.tileId}),'gain');}
  return rows;
}

export interface WanderReportContext {
  seed: number;
  rows: readonly Acquaintance[];
  entries: CharacterLifeSessionState['player']['actions']['entries'];
}
export function wanderReportLines(report: Readonly<Pick<TileTrialReport, 'interactions'>>, context: WanderReportContext | null, npcs: readonly WeekReportNpcContext[], repeated: string): string[] {
  const names = new Map(npcs.map(npc => [npc.character.id, npc.character.name]));
  if (context) for (const row of context.rows) names.set(row.id, wanderNpc(context.seed, row).npc.character.name);
  const actions = (context?.entries ?? []).filter(row => row.action === 'goOut' || row.action === 'visit' || row.action === 'persuade')
    .map(row => INTERACTION_LABELS[row.action] + (row.npcId ? ' · ' + (names.get(row.npcId) ?? row.npcId) : '') + (row.action === 'goOut' ? '' : ' · ' + INTERACTION_OUTCOMES[row.outcome]));
  const counts = new Map<string, number>();
  for (const line of actions) counts.set(line, (counts.get(line) ?? 0) + 1);
  return [...counts].map(([line, count]) => count > 1 ? repeated.replace('{line}', line).replace('{count}', String(count)) : line)
    .concat((report.interactions?.wander ?? []).map(row => row.text));
}

export function interactionReportGroups(report: Readonly<Pick<TileTrialReport, 'interactions'> & { week?: number }>, npcs: readonly WeekReportNpcContext[]) {
  const names = new Map(npcs.map(({ character }) => [character.id, character.name]));
  const contexts = new Map(npcs.map(npc => [npc.character.id, npc]));
  const groups = new Map<string, { npcId: string | null; name: string; lines: string[] }>();
  // A row about the whole household has no NPC; its empty key sorts it first.
  const add = (npcId: string | null, line: string) => {
    const key = npcId ?? '';
    let group = groups.get(key);
    if (!group) { group = { npcId, name: npcId === null ? 'Household' : names.get(npcId) ?? 'Unknown NPC', lines: [] }; groups.set(key, group); }
    group.lines.push(line);
  };
  for (const row of report.interactions?.actions ?? []) if (row.action !== 'training') add(row.npcId, INTERACTION_LABELS[row.action] + ' · ' + INTERACTION_OUTCOMES[row.outcome]);
  for (const id of report.interactions?.requests ?? []) add(id, 'Request made');
  for (const id of report.interactions?.expired ?? []) add(id, 'Request expired');
  for (const id of report.interactions?.unasked ?? []) add(id, 'Wanted you; did not ask.');
  const bondLines = { friend: 'now Friend.', closeFriend: 'now Close friend.', rival: 'now Rival.', lovers: 'now Lover.', loversEnded: 'no longer Lover.' };
  for (const row of report.interactions?.bonds ?? []) {
    add(row.a, (names.get(row.b) ?? 'Unknown NPC') + ' — ' + bondLines[row.kind]);
    add(row.b, (names.get(row.a) ?? 'Unknown NPC') + ' — ' + bondLines[row.kind]);
  }
  for (const row of report.interactions?.arcs ?? []) {
    const status = contexts.get(row.npcId)?.household?.status;
    if (!status) { add(row.npcId, 'Bond arc — now stage ' + row.stage + '.'); continue; }
    const template = NPC_BONDS.arcs.templates[status];
    const stage = row.stage === 0 ? 'Not started' : template.stages[row.stage - 1];
    add(row.npcId, template.name + ' — now ' + (stage.includes('|') ? stage.split('|')[row.road === 'dark' ? 1 : 0] : stage) + '.');
  }
  for (const id of report.interactions?.secrets ?? []) {
    const secret = contexts.get(id)?.secret;
    add(id, secret ? NPC_BONDS.secrets.reveal[secret.id] : 'Secret revealed.');
  }
  for (const row of report.interactions?.ntr ?? []) add(row.npcId, row.text);
  for (const row of report.interactions?.body ?? []) add(row.npcId, row.text);
  const intentLines = { rest: 'Rested', hobby: 'Pursued a hobby', seekPlayer: 'Wanted you', socialise: 'Socialised', seekNpcPartner: 'Sought her NPC partner', seekMan: 'Sought a man in the city' };
  for (const npc of npcs) {
    const intent = npc.intent;
    if (!intent || report.week === undefined || intent.week !== report.week + 1) continue;
    const hobby = intent.id === 'hobby' && intent.hobby ? ' — ' + NPC_HOBBIES[intent.hobby].name : '';
    add(npc.character.id, intentLines[intent.id] + hobby + ': ' + intent.factors.join(', ') + '.');
  }
  return [...groups.keys()].sort().map(id => groups.get(id)!);
}

export function interactionTraitLine(report: Readonly<Pick<TileTrialReport, 'interactions'>>): string | null {
  const trait = report.interactions?.trait;
  return trait ? 'Lord trait: ' + NPC_BONDS.lordTraits[trait.road].name + ' — Tier ' + trait.tier + '.' : null;
}

function garrisonText(pattern:string,n:number,g=0):string {return pattern.replace('{n}',String(n)).replace('{g}',String(g));}
export function crimeReportLine(report:Readonly<TileTrialReport>):string {
 const c=report.crimeEvent,e=c?.event;
 if(!e)return 'A quiet week on the streets.';
 if(c?.wifeSaved)return `The Wife saved the Lord. ${c.wifeSaved.name} died.`;
 switch(e.kind){
 case 'robbery':
  if(e.lossMilli===0)return `A gang tried to rob the ${e.target==='gold'?'treasury':'stores'} but took nothing.`;
  return `A gang robbed the ${e.target==='gold'?'treasury':'stores'}: −${formatMilli(e.lossMilli!)} ${e.target![0].toUpperCase()+e.target!.slice(1)}.`;
 case 'smear':return `Rumours spread about the Lord: Standing −${e.standingLoss}.`;
 case 'raid':return e.soldiersKilled===0?raidCopy.none:e.soldiersSaved?raidCopy.saved.replace('{dead}',String(e.soldiersKilled)).replace('{saved}',String(e.soldiersSaved)):garrisonText(raidCopy.deaths,e.soldiersKilled??0);
 case 'assassination':return e.outcome==='foiled'?'Guards stopped an assassin.':e.outcome==='wounded'?`An assassin wounded you: health −${c!.lordHealthLoss}, Standing −${e.standingLoss}, Authority −${e.authorityLoss}.`:END_SCREEN_COPY.assassination.text;
 }
}


export function garrisonReportLine(report:Readonly<TileTrialReport>):string {
 const o=report.order;return o?garrisonText(raidCopy.onDuty,o.soldiers,o.garrisonSecurity):'';
}
