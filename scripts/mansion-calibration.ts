import { writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import type { CharacterLifeSessionState, MansionWeekReport, TileTrialReport } from '@haven/core';
import { runCalibration, type CalibrationPlanContext, type CalibrationRow } from './money-calibration.ts';

const { acquisitionNpc, canSpendMoney, compileFurniture, difficultyProfile, furniturePlacementRefusal, furnitureSlotsUsed, isIntimateMansionRole, mansionRecruitment, mansionResidentRole, mansionRoomUpkeepMilli, mansionTerms, MANSION_CATALOG, MANSION_ROOM_TYPES, MANSION_TILE_ID, npcTrainingSkill, npcValueMilli, stressPenalty } = await import('@haven/core');
const seeds = [2026, 2027, 2028];
const difficulties = ['normal', 'easy'] as const;
const styles = ['good', 'average', 'bad'] as const;

type MansionRow = CalibrationRow & {
  mansion: {
    roomTypes: string[];
    residents: number;
    report: Readonly<MansionWeekReport>;
    roles: { fucktoy: number; concubine: number; wife: number };
    penalty: number;
    order: Pick<NonNullable<TileTrialReport['order']>, 'before' | 'after'>;
    details: { planning: ReturnType<typeof weekDetails>; closing: ReturnType<typeof weekDetails> };
  };
};
type Cell = Pick<CalibrationRow, 'seed' | 'difficulty' | 'style'>;
const key = ({ seed, difficulty, style }: Cell) => [seed, difficulty, style].join('/');
const gold = (s: Readonly<CharacterLifeSessionState>) => s.city.world.settlements[s.city.world.activeSettlementId!].inventory.gold;
const furnitureCatalog = () => Object.entries(MANSION_CATALOG.furniture).map(([id, piece]) => ({ id, ...piece }));

function weekDetails(state: Readonly<CharacterLifeSessionState>) {
  const terms = mansionTerms(state)!;
  return {
    moneyMilli: state.player.purse.moneyMilli, heldMoneyMilli: state.player.purse.robbery?.excessMilli ?? 0,
    upkeep: { buildingMilli: terms.buildingUpkeepMilli, roomsMilli: terms.roomUpkeepMilli,
      difficultyBps: difficultyProfile(state.city.society!.difficulty).upkeepBps, factors: terms.upkeepFactors, dueMilli: terms.upkeepMilli },
    rooms: state.city.society!.mansion.rooms.map(room => ({ id: room.id, typeId: room.typeId, level: room.level,
      upkeepMilli: mansionRoomUpkeepMilli(room), slotsUsed: furnitureSlotsUsed(room),
      slotLimit: MANSION_CATALOG.roomTypes[room.typeId].furnitureSlots[room.level - 1], pieces: [...room.furniture] })),
    furnitureBps: compileFurniture(state.city.society!.mansion.rooms).map(row => ({ roomId: row.room.id,
      amounts: Object.fromEntries(Object.entries(row.amounts).map(([kind, amount]) => [kind, String(amount)])), hobbies: [...row.hobbies] })),
    trainees: [...state.npcs.flatMap(npc => { const skill = npcTrainingSkill(npc); return skill ? [{ id: npc.character.id, skill, value: npc.character.skills[skill] }] : []; }),
      ...(state.player.needs.trainingSkill ? [{ id: 'player', skill: state.player.needs.trainingSkill, value: state.player.character.skills[state.player.needs.trainingSkill] }] : [])],
    playerSkills: { ...state.player.character.skills },
  };
}

function recruit({ read, act }: CalibrationPlanContext, count: number) {
  act('BUILD', { tileId: 'slum-1', typeId: 'slave-market' });
  const { city, outside } = read(), market = city.society!.acquisition;
  const offers = market.stock.filter(offer => offer.source === 'slave-market' && offer.status === 'open').map(offer => ({
    slot: offer.slot,
    price: npcValueMilli(acquisitionNpc(outside.seed, market.week, offer.source, offer.slot, offer.nameSalt).npc, offer.source, false),
  })).sort((a, b) => a.price - b.price || a.slot - b.slot);
  if (offers.length < count) throw Error('Mansion route needs ' + count + ' open slave-market offers.');
  for (const { slot } of offers.slice(0, count)) act('BUY_NPC', { source: 'slave-market', slot, homeTileId: MANSION_TILE_ID });
  act('SET_ENABLED', { tileId: 'slum-1', enabled: false });
}

function planWeek(context: CalibrationPlanContext) {
  const { week, style, read, act } = context;
  if (style === 'bad') return;
  const milestone = style === 'good' ? week : week / 2;
  const buildRoom = (typeId: string) => act('BUILD_ROOM', { typeId });
  if (milestone === 8) {
    buildRoom('maids-quarters');
    if (style === 'good') {
      recruit(context, 3);
    } else {
      const npc = read().npcs[0];
      const quarters = read().city.society!.mansion.rooms.find(room => room.typeId === 'maids-quarters')!;
      act('MOVE_NPC_HOME', { npcId: npc.character.id, homeTileId: MANSION_TILE_ID, roomId: quarters.id });
      recruit(context, 1);
    }
    const npcId = read().npcs.at(-1)!.character.id;
    const suite = read().city.society!.mansion.rooms.find(room => room.typeId === 'master-suite')!;
    act('SET_ROLE', { npcId, role: 'fucktoy' });
    act('MOVE_TO_ROOM', { npcId, roomId: suite.id });
    if (style === 'average') act('SET_ROLE', { npcId, role: 'concubine' });
  }
  if (style === 'good' && week === 20) {
    const npcId = read().npcs.find(npc => mansionResidentRole(npc.household) === 'fucktoy')!.character.id;
    act('SET_ROLE', { npcId, role: 'concubine' });
  }
  if (milestone === 14) buildRoom('vault');
  if (milestone === 18) buildRoom('bedroom');
  if (milestone === 30) {
    act('UPGRADE', { tileId: MANSION_TILE_ID });
    buildRoom('guard-quarters');
    buildRoom('training-yard');
    act('UPGRADE', { tileId: MANSION_TILE_ID });
    buildRoom('dungeon');
    const accountant = read().npcs.filter(npc => npc.household.home === MANSION_TILE_ID)[1];
    act('SET_ROLE', { npcId: accountant.character.id, role: 'accountant' });
  }
  const maid = read().npcs.find(npc => npc.household.home === MANSION_TILE_ID);
  // The shared Money route answers renewal first; reacquire the role only after renewal.
  if (maid && maid.household.role !== 'maid' && maid.household.contract?.weeksLeft !== 0)
    act('SET_ROLE', { npcId: maid.character.id, role: 'maid' });
}

export function scoreMansionCalibration(rows: readonly MansionRow[]) {
  const summary = seeds.flatMap(seed => difficulties.flatMap(difficulty => styles.map(style => {
    const id = { seed, difficulty, style };
    const run = rows.filter(row => key(row) === key(id));
    const window = run.filter(row => row.week >= 20 && row.week <= 40);
    const mean = (field: 'netPer100' | 'grossPer100') => window.length === 21 && window.every(row => row[field] !== null)
      ? window.reduce((sum, row) => sum + row[field]!, 0) / window.length / 1000 : null;
    const netGold = mean('netPer100'), grossGold = mean('grossPer100');
    const firstUnpaid = run.find(row => row.scheduledUpkeepUnfunded > 0 || row.homeUpkeepUnfunded > 0)?.week ?? null;
    const firstZero = run.find(row => row.end === 0)?.week ?? null;
    const quarters = run.find(row => row.mansion.roomTypes.includes('maids-quarters'))?.week ?? null;
    const everyRoom = run.find(row => MANSION_ROOM_TYPES.every(type => row.mansion.roomTypes.includes(type)))?.week ?? null;
    const comfortWindow = style === 'good' ? run.filter(row => row.week > 12) : window;
    const comfortShort = comfortWindow.filter(row => row.mansion.report.comfortSupply < row.mansion.report.comfortNeed).map(row => row.week);
    const firstFucktoy = run.find(row => row.mansion.roles.fucktoy > 0)?.week ?? null;
    const firstConcubine = run.find(row => row.mansion.roles.concubine > 0)?.week ?? null;
    const threshold = MANSION_CATALOG.stressPenaltyFrom;
    const stressWeeks = run.filter(row => row.mansion.report.stress.after >= threshold).map(row => row.week);
    const firstStress40 = stressWeeks[0] ?? null;
    const maxStress9to40 = run.length === 40 ? Math.max(...run.filter(row => row.week >= 9).map(row => row.mansion.report.stress.after)) : null;
    const within = (value: number | null, lo: number, hi: number) => value !== null && value >= lo && value <= hi;
    const misses: string[] = [];
    if (run.length !== 40 || run.some((row, index) => row.week !== index + 1 || row.failure !== null || row.fallen)) misses.push('complete-route');
    if (style === 'good') {
      if (netGold === null || netGold < (difficulty === 'normal' ? 2 : 6)) misses.push('net-gold');
      if (difficulty === 'normal' && !within(grossGold, 20, 30)) misses.push('gross-gold');
      if (!within(quarters, 1, 10) || !within(everyRoom, 1, 30)) misses.push('room-deadlines');
      if (comfortShort.length || !comfortWindow.every(row => row.mansion.residents > 0)) misses.push('good-comfort');
      if (!within(firstFucktoy, 1, 8)) misses.push('fucktoy-deadline');
      if (!within(firstConcubine, 1, 20)) misses.push('concubine-deadline');
      if (stressWeeks.some(week => week >= 9)) misses.push('good-stress');
    } else if (style === 'average') {
      if (!within(netGold, difficulty === 'normal' ? -1 : 2, difficulty === 'normal' ? 1 : 4)) misses.push('net-gold');
      if (!within(quarters, 1, 20)) misses.push('room-deadlines');
      if (comfortShort.length > 5 || !comfortWindow.every(row => row.mansion.residents > 0)) misses.push('average-comfort');
    } else {
      if (!within(firstUnpaid, difficulty === 'normal' ? 8 : 18, difficulty === 'normal' ? 12 : 22)) misses.push('first-unpaid');
      if (run.some(row => row.mansion.roomTypes.length !== 2)) misses.push('built-bad-rooms');
      if (run.some(row => Object.values(row.mansion.roles).some(count => count > 0))) misses.push('bad-intimate-roles');
      if (!within(firstStress40, 12, 20)) misses.push('bad-stress');
    }
    return {
      ...id, closedWeeks: run.length, netGold, grossGold, firstUnpaid, firstZero, quarters, everyRoom, comfortShort,
      firstFucktoy, firstConcubine, firstStress40, maxStress9to40, stressWeeks,
      firstFailure: run.find(row => row.failure !== null)?.failure ?? null, misses,
    };
  })));
  return { summary, misses: summary.flatMap(cell => cell.misses.map(miss => key(cell) + ': ' + miss)) };
}

export function runMansionCalibration() {
  const rows: MansionRow[] = [];
  const planning = new Map<string, ReturnType<typeof weekDetails>>();
  const commands: (Cell & { week: number; type: string; fields: Record<string, unknown>; beforeGold: number; afterGold: number; error: string | null })[] = [];
  runCalibration({ seeds, difficulties: [...difficulties], weeks: 40, levies: [0], driver: {
    plan(context) {
      const { seed, difficulty, style, week, read, act } = context;
      planWeek({ ...context, act(type, fields = {}) {
        const beforeGold = gold(read());
        let error: string | null = null;
        try { return act(type, fields); }
        catch (failure) { error = String(failure); throw failure; }
        finally { commands.push({ seed, difficulty, style, week, type, fields, beforeGold, afterGold: gold(read()), error }); }
      } });
      planning.set(key(context) + '/' + week, weekDetails(read()));
    },
    observe(row, state, report) {
      const mansion = report.mansion;
      if (!mansion) throw Error('Missing Mansion report for ' + key(row) + '/W' + row.week + '.');
      const residents = state.npcs.filter(npc => npc.household.home === MANSION_TILE_ID);
      const roles = { fucktoy: 0, concubine: 0, wife: 0 };
      for (const { household } of residents) {
        const role = mansionResidentRole(household);
        if (isIntimateMansionRole(role)) roles[role]++;
      }
      const { before, after } = report.order!;
      rows.push({ ...row, mansion: {
        roomTypes: state.city.society!.mansion.rooms.map(room => room.typeId),
        residents: residents.length,
        report: mansion,
        roles,
        penalty: stressPenalty(state.player.needs, mansion.stress.before, row.week),
        order: { before, after },
        details: { planning: planning.get(key(row) + '/' + row.week)!, closing: weekDetails(state) },
      } });
    },
  } });
  return { schemaVersion: 3, furnitureCatalog: furnitureCatalog(), rows, commands, ...scoreMansionCalibration(rows) };
}

export function runMansionAffordability() {
  const rows: (CalibrationRow & { route: string; planningMoneyMilli: number; heldMoneyMilli: number;
    purchase: { roomId: string; furnitureId: string; priceMoneyMilli: number; placementIndex: number; furnitureSlot: number | null } | null;
    skips: { roomId: string; furnitureId: string; reason: string }[]; details: ReturnType<typeof weekDetails> })[] = [];
  const first = new Map<string, { twoMoney: number | null; tenMoney: number | null }>();
  for (const route of ['no-spend', 'purchase']) {
    const pending = new Map<string, Pick<typeof rows[number], 'planningMoneyMilli' | 'heldMoneyMilli' | 'purchase' | 'skips'>>();
    runCalibration({ seeds, difficulties: ['normal'], weeks: 40, levies: [5], driver: {
      plan(context) {
        if (context.style !== 'good') return;
        planWeek(context);
        const state = context.read(), id = context.seed + '/' + route;
        const affordable = first.get(id) ?? { twoMoney: null, tenMoney: null };
        if (canSpendMoney(state.player.purse, 2000)) affordable.twoMoney ??= context.week;
        if (canSpendMoney(state.player.purse, 10000)) affordable.tenMoney ??= context.week;
        first.set(id, affordable);
        const record: Pick<typeof rows[number], 'planningMoneyMilli' | 'heldMoneyMilli' | 'purchase' | 'skips'> = {
          planningMoneyMilli: state.player.purse.moneyMilli, heldMoneyMilli: state.player.purse.robbery?.excessMilli ?? 0, purchase: null, skips: [],
        };
        if (route === 'purchase') search: for (const room of state.city.society!.mansion.rooms) {
          for (const [furnitureId, piece] of Object.entries(MANSION_CATALOG.furniture)) {
            let reason = room.furniture.includes(furnitureId) ? 'already-placed-unique-piece' : furniturePlacementRefusal(room, furnitureId);
            if (!reason && !canSpendMoney(state.player.purse, piece.priceMoneyMilli)) reason = 'not-enough-spendable-money';
            if (!reason && piece.addsBed) {
              const draft = structuredClone(state.city);
              draft.society!.mansion.rooms.find(row => row.id === room.id)!.furniture.push(furnitureId);
              if (mansionRecruitment(draft, state.npcs).free <= mansionRecruitment(state.city, state.npcs).free) reason = 'no-added-usable-capacity';
            }
            if (reason) { record.skips.push({ roomId: room.id, furnitureId, reason }); continue; }
            context.act('BUY_FURNITURE', { roomId: room.id, furnitureId });
            record.purchase = { roomId: room.id, furnitureId, priceMoneyMilli: piece.priceMoneyMilli,
              placementIndex: room.furniture.length, furnitureSlot: piece.addsBed ? null : furnitureSlotsUsed(room) + 1 };
            break search;
          }
        }
        pending.set(context.seed + '/' + context.week, record);
      },
      observe(row, state) {
        if (row.style === 'good') rows.push({ ...row, route, ...pending.get(row.seed + '/' + row.week)!, details: weekDetails(state) });
      },
    } });
  }
  const summary = seeds.flatMap(seed => ['no-spend', 'purchase'].map(route => {
    const run = rows.filter(row => row.seed === seed && row.route === route), purchases = run.flatMap(row => row.purchase ? [{ week: row.week, ...row.purchase }] : []);
    return { seed, difficulty: 'normal', style: 'good', route, levyPercent: 5, closedWeeks: run.length,
      firstAffordablePlanningWeek: first.get(seed + '/' + route), piecesByWeek40: purchases.length,
      moneySpentMilli: purchases.reduce((sum, purchase) => sum + purchase.priceMoneyMilli, 0), purchases,
      firstFailure: run.find(row => row.failure !== null)?.failure ?? null };
  }));
  return { schemaVersion: 1, reportOnly: true, affordabilityObservation: 'Planning after the unchanged Mansion script and before any furniture purchase',
    furnitureCatalog: furnitureCatalog(), rows, summary, misses: [] };
}

export function runMansionMoneyPace() {
  const levyPercent = 5;
  const rows = runCalibration({ seeds, difficulties: [...difficulties], weeks: 40, levies: [levyPercent], driver: {
    plan(context) {
      if (context.style === 'good') planWeek(context);
    },
  } }).filter(row => row.style === 'good');
  const summary = seeds.flatMap(seed => difficulties.map(difficulty => {
    const run = rows.filter(row => row.seed === seed && row.difficulty === difficulty);
    const first15Money = run.find(row => row.moneyAfterMilli >= 15_000)?.week ?? null;
    const target = difficulty === 'normal' ? [10, 15] : [5, 8];
    const complete = run.length === 40 && run.every((row, index) => row.week === index + 1 && row.failure === null && !row.fallen);
    const met = complete && first15Money !== null && first15Money >= target[0] && first15Money <= target[1];
    return { seed, difficulty, first15Money, target, closedWeeks: run.length, met };
  }));
  return { schemaVersion: 1, levyPercent, rows, summary, misses: summary.filter(cell => !cell.met) };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const path = process.argv[2];
  const mode = process.argv[3];
  if (!path || (mode !== undefined && mode !== '--money-pace' && mode !== '--affordability'))
    throw Error('Usage: node scripts/mansion-calibration.ts <output.json> [--money-pace|--affordability]');
  const result = mode === '--money-pace' ? runMansionMoneyPace() : mode === '--affordability' ? runMansionAffordability() : runMansionCalibration();
  writeFileSync(path, JSON.stringify(result, null, 2) + '\n', 'utf8');
  for (const row of result.summary) console.log(JSON.stringify(row));
  if (result.misses.length) process.exitCode = 1;
}
