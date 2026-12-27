const fs=require('node:fs'),path=require('node:path'),{performance}=require('node:perf_hooks');
const [startText,countText]=process.argv.slice(2),start=+startText,count=+countText,out=__dirname;
const meta=JSON.parse(fs.readFileSync(path.join(out,'head.json'),'utf8')),engine=require('./trial-engine.cjs');
const file='guard-'+start,begin=performance.now(),rows=[],coverage={};
const log=line=>{fs.appendFileSync(path.join(out,file+'.txt'),line+'\n');console.log(line);};
fs.writeFileSync(path.join(out,file+'.txt'),`UTC: ${new Date().toISOString()}\nHEAD: ${meta.head}\nTree: ${meta.tree}\nSeeds: ${start}..${start+count-1}, normal, target 104 weeks\n`);
let failure=null;
for(let seed=start;seed<start+count;seed++){
 const result=engine.runGuard({seed,difficulty:'normal',weeks:104},{execute:engine.execute});
 rows.push({seed,weeks:result.weeksPlayed,fallen:result.fallen,steps:result.commands.length});
 for(const [type,value]of Object.entries(result.coverage)){coverage[type]??={tried:0,accepted:0};coverage[type].tried+=value.tried;coverage[type].accepted+=value.accepted;}
 if(result.failure){failure={seed,...result.failure};break;}
 if((seed-start+1)%10===0)log(`Completed ${seed-start+1}/${count} seeds.`);
}
const data={head:meta.head,tree:meta.tree,start,count,games:rows.length,targetWeeks:104,completedWeeks:rows.reduce((a,r)=>a+r.weeks,0),fallen:rows.filter(r=>r.fallen).length,
 violations:failure?1:0,failure,elapsedMs:performance.now()-begin,rows,coverage};
fs.writeFileSync(path.join(out,file+'.json'),JSON.stringify(data,null,2)+'\n');
log(JSON.stringify({games:data.games,weeks:data.completedWeeks,fallen:data.fallen,violations:data.violations,failure,exit:failure?1:0,utc:new Date().toISOString()}));
process.exitCode=failure?1:0;
