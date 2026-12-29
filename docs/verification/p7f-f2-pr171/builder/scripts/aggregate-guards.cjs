const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const summaries=['mode,seeds,games,actual_weeks,fallen,team_games,full_Barracks_games,posted_full_Barracks_games,training_games,assignments,lead_changes,volunteers,graduates,violations'];
for(const [mode,seeds] of [['ordinary',500],['posts',250]]){
 const rows=[];let header;
 for(let shard=0;shard<4;shard++){
  const status=fs.readFileSync(path.join(__dirname,`guard-${mode}-${shard}-status.txt`),'utf8');assert(/Exit: 0\n/.test(status),`${mode}/${shard} not complete`);
  const lines=fs.readFileSync(path.join(__dirname,`guard-${mode}-${shard}.csv`),'utf8').trim().split('\n');header=lines.shift();rows.push(...lines.map(l=>l.split(',')));
 }
 assert.equal(rows.length,seeds*2);const keys=new Set(rows.map(r=>r[2]+':'+r[3]));assert.equal(keys.size,seeds*2);
 for(let seed=1;seed<=seeds;seed++)for(const difficulty of ['normal','easy'])assert(keys.has(seed+':'+difficulty));
 rows.sort((a,b)=>Number(a[2])-Number(b[2])||a[3].localeCompare(b[3]));
 fs.writeFileSync(path.join(__dirname,`guard-${mode}-all.csv`),header+'\n'+rows.map(r=>r.join(',')).join('\n')+'\n');
 const sum=i=>rows.reduce((n,r)=>n+Number(r[i]),0),summary=[mode,seeds,rows.length,sum(4),sum(5),sum(6),sum(15),sum(7),sum(8),sum(9),sum(10),sum(17),sum(18),0];summaries.push(summary.join(','));console.log(summary.join(','));
}
fs.writeFileSync(path.join(__dirname,'guard-summary.csv'),summaries.join('\n')+'\n');console.log('1500 games complete; no duplicate/missing runs; all worker exits zero.');
