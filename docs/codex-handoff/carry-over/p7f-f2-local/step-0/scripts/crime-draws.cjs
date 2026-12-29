const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const a=require('./f1-engine.cjs'),b=require('./f2-engine.cjs'),{workingTown}=require('./towns.cjs');
const lines=['week,draws,F1_kind,F2_kind,F1_dead,F2_dead'];
let draws=0,raids=0;
for(let week=1;week<=52;week++){
 const s=workingTown(30,true);s.city.world.week=week;s.city.society.order.crime=60;
 for(const id of ['service-1','service-2','service-3'])s.city.society.garrison[id]={soldiers:4,recruits:[1,1,1,1]};
 const results=[a,b].map(engine=>{const used=[],rng=engine.core.crimeRandom(s.city.world.worldMetadata.worldSeed,week-1);const report=engine.crime(structuredClone(s.city),new Set(),()=>{const n=rng();used.push(n);return n;});return {used,report};});
 assert.deepEqual(results[1].used,results[0].used);assert.equal(results[1].report.event?.kind,results[0].report.event?.kind);
 draws+=results[0].used.length;if(results[0].report.event?.kind==='raid')raids++;
 lines.push([week,results[0].used.length,...results.map(r=>r.report.event?.kind??'none'),...results.map(r=>r.report.event?.soldiersKilled??0)].join(','));
}
lines.push(`52 controlled crime weeks; draws=${draws}; raids=${raids}; identical draws and event selection; exit=0`);
fs.writeFileSync(path.join(__dirname,'crime-draws.txt'),lines.join('\n')+'\n');console.log(lines.join('\n'));
