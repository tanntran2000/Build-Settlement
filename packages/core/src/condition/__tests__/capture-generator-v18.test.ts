import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import * as core from '../../index.js';

const BASE = '118ab4ff6ac91b7fc6c10ddea3069debed41632e';
const TREE = '20de3b763215721c27fd126a8cc599f8f7492331';
const root = new URL('../../../../../', import.meta.url);
const fixture = new URL('./fixtures/generator-v18.json', import.meta.url);
const manifest = new URL('./fixtures/generator-v18.manifest.json', import.meta.url);
const sha = (data: string | Buffer) => createHash('sha256').update(data).digest('hex');
const git = (...args: string[]) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trimEnd();
// One git call for all source blobs: a call per blob is too slow on Windows.
const baseBlobs = () => git('ls-tree', '-r', BASE, '--', 'packages/core/src').split('\n').filter(line => !line.includes('/__tests__/'))
  .map(line => { const [meta, file] = line.split('\t'); return { path: file, blob: meta.split(' ')[2] }; });
const sampleKeys = [[0, 1, 'guild', 0], [42, 3, 'auction-house', 2],
  [2026, 4, 'slave-market', 'lot'], [2026, 1, 'auction-house', 'lot']] as const;
type Key = { seed: number; week: number; source: core.AcquisitionSource; slot: number | 'lot'; nameSalt: number };
function row(key: Key) {
  const result = core.generateNpc(key.seed, key.week, key.source, key.slot, key.nameSalt);
  const value = core.npcValueMilli(result.npc, key.source, key.slot === 'lot');
  return { ...key, result, value, auction: key.slot === 'lot' && key.source !== 'guild'
    ? { opening: core.auctionOpeningMilli(value), rivals: core.auctionRivals(key.seed, key.week, key.source, value) } : null };
}
function owned(seed: number): core.CharacterLifeSessionState {
  const made = core.createCharacterLifeSession(seed, { ...core.DEFAULT_PLAYER_DRAFT, currentName: 'Snapshot Keeper' });
  if (!made.success) throw Error(made.error.message);
  const state = made.value;
  state.city.world.week = 7; state.player.actions.week = 7; state.player.purse.moneyMilli = 1000000;
  state.city.world.settlements[state.city.world.activeSettlementId!].inventory.gold = 1000000;
  const names = new Set<string>();
  for (const slot of [0, 1]) {
    let salt = 0, madeNpc = core.generateNpc(state.outside.seed, 1, 'guild', slot, salt);
    while (names.has(madeNpc.npc.character.name)) madeNpc = core.generateNpc(state.outside.seed, 1, 'guild', slot, ++salt);
    names.add(madeNpc.npc.character.name);
    Object.assign(madeNpc.npc.character.relationshipToPlayer, { affection: 60, attraction: 60 });
    state.npcs.push(madeNpc.npc); state.profiles.push(madeNpc.profile);
  }
  state.npcs[0].body = core.bodyFromCounters(Object.fromEntries(
    ['hand', 'mouth', 'breast', 'vagina', 'ass'].map(part => ['sex.' + part + '.outsider', 5])));
  state.npcs[0].ntr.lanes[0] = { id: 'strangers', live: 30, core: 15 };
  state.npcs[0].ntr.lastTier = 'curious';
  const ids = state.npcs.map(n => n.character.id).sort();
  state.bonds = [{ a: ids[0], b: ids[1], closeness: 37, rivalry: 12, lovers: false, since: 1 }];
  state.player.road = { light: 1, dark: 0, trait: { road: 'light', tier: 1 } };
  expect(core.isCharacterLifeSessionState(state), 'D302 occupied v18 base precondition').toBe(true);
  return state;
}
function midweek(): core.CharacterLifeSessionState {
  for (let seed = 0; seed < 50; seed++) {
    const state = owned(seed), week = state.city.world.week, worldSeed = state.city.world.worldMetadata.worldSeed;
    const names = new Set(state.npcs.map(n => n.character.name));
    const choose = (slot: number | 'lot') => {
      let salt = 0, name = core.marketNpcName(worldSeed, week, 'auction-house', slot, salt).name;
      while (names.has(name)) name = core.marketNpcName(worldSeed, week, 'auction-house', slot, ++salt).name;
      names.add(name); return salt;
    };
    const stock = [0, 1, 2, 3].map(slot => ({ source: 'auction-house' as const, slot, nameSalt: choose(slot), status: 'open' as const }));
    const nameSalt = choose('lot'), value = core.npcValueMilli(core.generateNpc(worldSeed, week, 'auction-house', 'lot').npc, 'auction-house', true);
    const rivals = core.auctionRivals(worldSeed, week, 'auction-house', value);
    const round = core.auctionRound(core.auctionOpeningMilli(value), 5000, rivals.map(() => false), rivals);
    if (round.leader === 'player') continue;
    state.city.tiles.find(t => t.id === 'spec-2')!.building = { typeId: 'auction-house', level: 1, workers: 0, enabled: true };
    state.city.society!.acquisition = { week, stock, lots: [{ source: 'auction-house', nameSalt,
      priceMilli: round.priceMilli, leader: round.leader, out: round.out, status: 'open', raises: [5000] }], departures: [] };
    const first = state.npcs[0], second = state.npcs[1];
    state.player.actions.entries = [{ seq: 0, action: 'date', npcId: first.character.id, outcome: 'refused' }];
    state.player.actions.pending = { seq: 0, npcId: first.character.id, action: 'date', part: null };
    first.interaction.lastActionWeek.date = week; first.interaction.lastRefusedWeek = week;
    second.ntr.planned = { week, kind: 'encounter', laneId: 'strangers', venue: 'slum', part: 'hand', absent: true };
    second.ntr.choice = 'peek';
    expect(core.isPlayerActionLog(state.player.actions), 'D305 pending refusal precondition').toBe(true);
    expect(core.isNpcNtr(second.ntr, week), 'D305 planned encounter precondition').toBe(true);
    expect(core.isAcquisitionReplay(state.city), 'D305 seeded raised open lot precondition').toBe(true);
    expect(core.isCharacterLifeSessionState(state), 'D305 complete occupied v18 precondition').toBe(true);
    return state;
  }
  throw Error('No open seeded auction fixture');
}
it('captures the immutable base generator and occupied v18 witnesses, then verifies provenance', () => {
  if (process.env.P7DESC_CAPTURE_BASE === '1') {
    expect(git('rev-parse', 'HEAD')).toBe(BASE); expect(git('rev-parse', 'HEAD^{tree}')).toBe(TREE);
    expect(git('diff', '--name-only', BASE, '--', 'packages/core/src', 'packages/persistence/src', 'packages/simulation/src', 'packages/ui/src')).toBe('');
    const allowed = ['packages/core/src/condition/__tests__/capture-generator-v18.test.ts'];
    const changed = execFileSync('git', ['status', '--porcelain=v1', '-z', '--untracked-files=all'], { cwd: root, encoding: 'utf8' }).split('\0').filter(Boolean);
    expect(changed.map(line => line.slice(3))).toStrictEqual(allowed);
    const keys: Key[] = [];
    for (let seed = 0; seed < 50; seed++) {
      for (const source of ['guild', 'auction-house', 'slave-market'] as const)
        for (const slot of [0, 1, 2, 3]) keys.push({ seed, week: 7, source, slot, nameSalt: 0 });
      for (const source of ['auction-house', 'slave-market'] as const) keys.push({ seed, week: 7, source, slot: 'lot', nameSalt: 0 });
    }
    const rows = keys.map(row), samplePins = sampleKeys.map(([seed, week, source, slot]) => row({ seed, week, source, slot, nameSalt: 0 }));
    expect(rows).toHaveLength(700); expect(samplePins).toHaveLength(4);
    const occupiedV18 = { owned: owned(42), midweek: midweek() };
    const text = JSON.stringify({ rows, samplePins, occupiedV18 });
    expect(Buffer.byteLength(text)).toBeLessThan(5000000);
    const blobs = baseBlobs();
    const proof = { sourceCommit: BASE, sourceTree: TREE, sourceBlobs: blobs, rowCount: 700, samplePinCount: 4,
      rowOrder: 'seed 0..49; week7; guild/auction-house/slave-market slots0..3; auction-house/slave-market lot; nameSalt0',
      bytes: Buffer.byteLength(text), sha256: sha(text), occupiedSha256: sha(JSON.stringify(occupiedV18)), utc: new Date().toISOString(),
      capture: { command: 'P7DESC_CAPTURE_BASE=1 R run:d1b-base-capture -- npx vitest run packages/core/src/condition/__tests__/capture-generator-v18.test.ts', exitCode: null } };
    mkdirSync(new URL('./fixtures/', import.meta.url), { recursive: true });
    writeFileSync(fixture, text, { encoding: 'utf8', flag: 'wx' });
    writeFileSync(manifest, JSON.stringify(proof, null, 2), { encoding: 'utf8', flag: 'wx' });
    console.info('D1B_BASE_CAPTURE_BYTES=' + proof.bytes + '; SHA256=' + proof.sha256);
  } else {
    const text = readFileSync(fixture), proof = JSON.parse(readFileSync(manifest, 'utf8'));
    expect(proof.sourceCommit).toBe(BASE); expect(proof.sourceTree).toBe(TREE);
    expect(proof.capture.exitCode).toBe(0); expect(proof.bytes).toBe(text.length); expect(proof.sha256).toBe(sha(text));
    const data = JSON.parse(text.toString('utf8'));
    expect(data.rows).toHaveLength(700); expect(data.samplePins).toHaveLength(4);
    expect(proof.occupiedSha256).toBe(sha(JSON.stringify(data.occupiedV18)));
    expect(baseBlobs()).toStrictEqual(proof.sourceBlobs);
  }
});
