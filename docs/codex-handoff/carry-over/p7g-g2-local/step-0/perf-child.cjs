const fs=require('node:fs'),path=require('node:path'),{performance}=require('node:perf_hooks'),assert=require('node:assert/strict');
const mode=process.argv[2],run=+process.argv[3],e=require('./engines/'+mode+'.cjs');
const text=fs.readFileSync(path.join(__dirname,'measurements/perf-fixture.save.txt'),'utf8');const loaded=e.deserializeCharacterLifeSave(text);assert(loaded.success,'input load in '+mode);const s=loaded.state;
const times=[],snapshot=JSON.stringify(s);let report;
for(let i=0;i<80;i++){
 const start=performance.now(),r=e.executeCharacterLifeCommand(s,{type:'END_WEEK',expectedRevision:s.city.revision,expectedWeek:s.city.world.week});const ms=performance.now()-start;
 assert(r.success,'END_WEEK '+mode+': '+(r.success?'':r.error.code));if(i>=20)times.push(ms);report=r.report;
}
assert.equal(JSON.stringify(s),snapshot,'timed command preserves input');const ordered=[...times].sort((a,b)=>a-b);const row={mode,run,samples:times.length,median:ordered[30],p95:ordered[57],max:ordered.at(-1),mean:times.reduce((a,b)=>a+b,0)/times.length,head:e.__sourceHead,tree:e.__sourceTree};
fs.writeFileSync(path.join(__dirname,'measurements',`perf-${mode}-${run}.tsv`),'sample\tms\n'+times.map((n,i)=>i+'\t'+n).join('\n')+'\n');console.log(JSON.stringify(row));
