import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(process.argv[2]);
const profile = resolve(root, 'run-first');
const alloc = resolve(root, 'allocation-first');
const read = (dir,name) => JSON.parse(readFileSync(resolve(dir,name), 'utf8'));
const quantile = (a,p) => [...a].sort((x,y)=>x-y)[Math.ceil(a.length*p)-1];
const sum = a => a.reduce((x,y)=>x+y,0);
const mean = a => a.length ? sum(a)/a.length : null;
const sides = ['base','head','aa1','aa2'];
const cpu = read(profile, 'dispatch-samples.json');
const gc = read(profile, 'gc-events.json');
const heap = read(alloc, 'dispatch-samples.json');
assert.deepEqual([cpu.mode, heap.mode, cpu.blockCount, cpu.dispatchesPerCohort, heap.blockCount, heap.dispatchesPerCohort],
  ['cpu','allocation',16,24,16,24]);
assert.equal(cpu.rows.length, 128);
assert.equal(heap.rows.length, 64);
const windows = Object.fromEntries(sides.map(side => [side, cpu.rows.filter(row => row.difficulty === 'normal' && row.side === side)
  .flatMap(row => row.times.map((sample, i) => {
    const hits = gc.filter(gc => gc.startTime < sample.endMs && gc.startTime + gc.duration > sample.startMs);
    const gcOverlapMs = sum(hits.map(gc => Math.min(gc.startTime + gc.duration, sample.endMs) - Math.max(gc.startTime, sample.startMs)));
    return { ...sample, block:row.block, index:i+1, wallMs:sample.wallNs/1e6, threadCpuMs:sample.threadCpuUs/1000,
      heapNetBytes:sample.heapAfter-sample.heapBefore, gcOverlapMs, gcHits:hits };
  }))]));
assert(Object.values(windows).every(w => w.length === 384));
const baseP95 = quantile(windows.base.map(row=>row.wallMs),0.95);
const subset = rows => ({
  n: rows.length,
  gcHits: rows.filter(s=>s.gcHits.length).length,
  events: rows.reduce((acc,sample) => {
    for(const gc of sample.gcHits) acc[gc.kind]=(acc[gc.kind]??0)+1;
    return acc;
  },{}),
  meanWallMs: mean(rows.map(s=>s.wallMs)),
  meanThreadCpuMs: mean(rows.map(s=>s.threadCpuMs)),
  meanGcOverlapMs: mean(rows.map(s=>s.gcOverlapMs)),
  meanHeapNetBytes: mean(rows.map(s=>s.heapNetBytes)),
});
const tail = Object.fromEntries(Object.entries(windows).map(([side, samples]) => {
  const p95 = quantile(samples.map(row=>row.wallMs),0.95);
  const tailSamples = samples.filter(row => row.wallMs >= p95).sort((a,b)=>b.wallMs-a.wallMs);
  return [side, { p95, all: subset(samples), ownP95Tail: subset(tailSamples),
    baseP95Tail: subset(samples.filter(row=>row.wallMs >= baseP95)), other: subset(samples.filter(row=>row.wallMs < p95)), tailSamples }];
}));
assert(Object.values(tail).every(row => row.ownP95Tail.n >= 20));
assert(gc.every(event => event.startTime >= 0 && event.duration >= 0 && Number.isInteger(event.kind)));
const heapTotals = {};
const normalizeUrl = url => url.replace(/^file:\/\/\/.*?\/(?=packages\/)/, '');
for (const side of sides) {
  const nodes = new Map(), cohorts = [];
  const rows = heap.rows.filter(row=>row.side===side);
  assert.equal(rows.length, 16);
  for (const row of rows) {
    assert.equal(row.times.length, 24);
    const hp = read(alloc,row.file);
    const byId = new Map();
    function visit(node,inCommand) {
      const { functionName, url } = node.callFrame;
      const inDispatch = inCommand || functionName === 'executeCharacterLifeCommand';
      byId.set(node.id,{ inDispatch, at: (functionName || '(anonymous)') + ' @ ' + normalizeUrl(url) });
      for (const child of node.children) visit(child,inDispatch);
    }
    visit(hp.head,false);
    let bytes = 0, totalBytes = 0, count = 0, unmatchedSamples = 0, unmatchedBytes = 0;
    for (const sample of hp.samples) {
      const node = byId.get(sample.nodeId);
      totalBytes += sample.size;
      if (!node) {
        unmatchedSamples++;
        unmatchedBytes += sample.size;
        continue;
      }
      if (!node.inDispatch) continue;
      count++;
      bytes += sample.size;
      nodes.set(node.at, (nodes.get(node.at) ?? 0) + sample.size);
    }
    assert(count > 0);
    cohorts.push({block:row.block, samples:count, bytes, totalBytes, unmatchedSamples, unmatchedBytes});
  }
  heapTotals[side] = { sampledBytesPerDispatch: sum(cohorts.map(c=>c.bytes))/384,
    unmatchedSamples: sum(cohorts.map(c=>c.unmatchedSamples)),
    unmatchedBytes: sum(cohorts.map(c=>c.unmatchedBytes)),
    topSites: [...nodes].sort((a,b)=>b[1]-a[1]).slice(0,20).map(([fn,bytes])=>({fn,bytesPerDispatch:bytes/384})), cohorts };
}
const work = {};
for (const d of ['normal','easy']) {
  const trace = read(profile,d+'-work.json');
  const calls = Object.fromEntries(['base','head'].map(side => [side,read(profile,d+'-'+side+'-coverage.json').flatMap(s=>s.functions)]));
  function hit(side,name) {
    const found = calls[side].filter(f=>f.name===name);
    assert(found.length<=1,name);
    return found[0]?.ranges[0].count??0;
  }
  function branch(side,name,needle) {
    const fn = calls[side].find(f=>f.name===name);
    const found = fn.ranges.slice(1).filter(row=>row.text.trimStart().startsWith(needle));
    assert.equal(found.length,1,name+' / '+needle);
    return found[0].count;
  }
  assert.deepEqual(trace.base.cloneSequence, trace.head.cloneSequence);
  assert.deepEqual(trace.base.cloneCounts, trace.head.cloneCounts);
  assert.equal(trace.base.cloneSequence.length, 116);
  assert.equal(trace.differences.length,28);
  const count = Object.fromEntries(['base','head'].map(side => [side,{
    liveValidation:hit(side,'isLiveCharacterLifeSessionState'),
    npcRows:branch(side,'validNpcList','{\n            if (!hasWeeklyKeys(npc'),
    profileRows:hit(side,'isCharacterProfile')-hit(side,'isPlayerCharacter'),
    playerRows:hit(side,'isPlayerCharacter'),
    mansionState:hit(side,'isMansionState'),
    mansionStructure:hit(side,'isMansionStructure'),
    mansionRooms:hit(side,'isRoom'),
    roleSeatRows:branch(side,'isMansionState','const room = household.room'),
    activeRoleReads:hit(side,'mansionResidentRole'),
    paidHomes:branch(side,'runTileTrialWeek','stocks.gold -= due;'),
    closingTermsRebuild:branch(side,'executeCharacterLifeCommand','? mansionTerms(next)'),
    rosterOverlapComparisons:calls[side].find(fn => fn.ranges[0].text.startsWith('(npc, index) => npc.household.role !== opening.npcs')).ranges[0].count,
    mansionOpeningRooms:branch(side,'mansionTerms','{\n        const effects = roomLevels.get'),
    termsRosterRows:branch(side,'mansionTerms','{\n        if (household.home !== MANSION_TILE_ID)'),
    evaluatedRoleFits:branch(side,'mansionTerms','const fitRoom = MANSION_CATALOG.roles'),
    manorRoleLust:side==='head'?branch(side,'runMansionWeek','lustPoints +='):0,
    needsUpdates:hit(side,'needsWeek'),
    stressPenaltyCalls:hit(side,'stressPenalty'),
    npcLifeRows:branch(side,'runNpcLifeWeek','{\n        const life = npc.life'),
    householdRows:branch(side,'runHouseholdWeek','{\n        const { household, character, life }'),
    advancedContracts:trace[side].advancedServantContracts,
    crimePrepare:hit(side,'prepareCrimeWeek'),
    crimeResolve:hit(side,'resolveCrimeWeek'),
    crimeEventBranch:branch(side,'resolveCrimeWeek','const { kind, severity }'),
    robberyDraw:branch(side,'runHomeRobberyCheck','const chanceBps ='),
    birthdays: trace[side].npcLife.birthdays.length,
  }]));
  const compareEqual = ['tiles','developedTiles','housing','roster','rooms','activePosts','servants','advancedServantContracts',
    'activities','immigration','acquisition','cityCrime','crisis','household','npcLife','purse','homeUpkeep'];
  for(const field of compareEqual) assert.deepEqual(trace.base[field],trace.head[field],d+' '+field);
  assert.deepEqual(Object.values(count).map(r=>[r.npcRows,r.profileRows,r.playerRows,r.closingTermsRebuild,
    r.paidHomes,r.crimeEventBranch,r.robberyDraw,r.birthdays]),[[400,300,3,0,3,0,0,2],[400,300,3,0,3,0,0,2]]);
  work[d] = { ...count, fixtureSha256:trace.fixtureSha256,
    cloneCalls:trace.base.cloneSequence.length, cloneJsonBytes:sum(trace.base.cloneSequence.map(r=>r.jsonBytes)),
    cloneSequenceSha256:createHash('sha256').update(JSON.stringify(trace.base.cloneSequence)).digest('hex'),
    outputPaths:trace.differences.length, eventReportsCompared:compareEqual };
}
const save = (name,value) => writeFileSync(resolve(root,name),JSON.stringify(value,null,2)+'\n','utf8');
save('normal-tail-summary.json',{ baseP95, tail, heapSamplingInterval:heap.allocationSamplingIntervalBytes, heapTotals });
save('work-summary.json',work);
console.log(JSON.stringify({work, tail:Object.fromEntries(Object.entries(tail).map(([side,{tailSamples,...row}])=>[side,row])),
  heap:Object.fromEntries(Object.entries(heapTotals).map(([side,{cohorts,topSites,...row}])=>[side,{...row,topSites:topSites.slice(0,4)}]))},null,2));
