const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),out=__dirname;
const starts=[0,63,126,189,252,314,376,438],chunks=starts.map(n=>JSON.parse(fs.readFileSync(path.join(out,'guard-'+n+'.json'),'utf8')));
const head=JSON.parse(fs.readFileSync(path.join(out,'head.json'),'utf8')),rows=chunks.flatMap(c=>c.rows),coverage={};
for(const chunk of chunks){assert.equal(chunk.head,head.head);assert.equal(chunk.tree,head.tree);for(const[type,value]of Object.entries(chunk.coverage)){
 coverage[type]??={tried:0,accepted:0};coverage[type].tried+=value.tried;coverage[type].accepted+=value.accepted;}}
assert.equal(rows.length,500);assert.deepEqual(rows.map(r=>r.seed).sort((a,b)=>a-b),Array.from({length:500},(_,i)=>i));
const data={head:head.head,tree:head.tree,games:500,processes:8,targetWeeks:104,difficulty:'normal',completedWeeks:rows.reduce((a,r)=>a+r.weeks,0),fallen:rows.filter(r=>r.fallen).length,
 violations:chunks.reduce((a,c)=>a+c.violations,0),failures:chunks.map(c=>c.failure).filter(Boolean),coverage};
fs.writeFileSync(path.join(out,'guard.json'),JSON.stringify(data,null,2)+'\n');console.log(JSON.stringify({...data,coverage:undefined}));assert.equal(data.violations,0);
