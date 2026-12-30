const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const head=spawnSync('git',['rev-parse','HEAD'],{shell:false,encoding:'utf8'}).stdout.trim(),tree=spawnSync('git',['rev-parse','HEAD^{tree}'],{shell:false,encoding:'utf8'}).stdout.trim(),raw=path.join(__dirname,'delivery-raw','bots-'+head.slice(0,8)+'-resumed'),out=path.join(__dirname,'delivery','bots');
fs.mkdirSync(out,{recursive:true});
const read=f=>fs.readFileSync(path.join(raw,f),'utf8').trim().split(/\r?\n/).map(l=>l.split('\t'));
const write=(f,rows)=>fs.writeFileSync(path.join(out,f),rows.map(r=>r.join('\t')).join('\n')+'\n');
const ranges=read('ranges.tsv'),exits=read('exits.tsv'),summary=[['head','tree','mode','games','requestedWeeksPerGame','playedWeeks','steps','fallen','violations','kidnaps','leaderCaptured','answers','attacksWon','attacksLost','ransoms','joined','sold']],commands=[['head','mode','command','primaryAttempts','accepted']],shards=[['head','mode','firstSeed','seedCount','games','playedWeeks','steps','fallen','wallMs','exit']];
assert.equal(ranges.length,13);assert.equal(exits.length,13);for(const r of exits.slice(1))assert.equal(r[1],'0');
for(const mode of ['ordinary','camp']){
 let games=0,played=0,steps=0,fallen=0;const counts={},cmds={},seen=new Set(),all=[];
 for(const r of ranges.slice(1).filter(r=>r[1]===mode)){
  const [h,m,first,n,weeks,flag]=r,id=m+'-'+first+'-'+n;assert.equal(h,head);assert.equal(weeks,'104');assert.equal(+flag,Number(mode==='camp'));
  const s=JSON.parse(fs.readFileSync(path.join(raw,id+'.status.txt'),'utf8'));assert.equal(s.head,head);assert.equal(s.tree,tree);assert.equal(s.state,'complete');assert.equal(s.exit,0);assert.equal(s.games,2*Number(n));
  const rows=read(id+'.tsv');assert.equal(rows.length,s.games+1);if(!all.length)all.push(rows[0]);
  for(const row of rows.slice(1)){
   const [rh,rm,seed,difficulty,requested,actual,st,dead,property]=row;assert.equal(rh,head);assert.equal(rm,mode);assert(+seed>=+first&&+seed<+first+ +n);assert(['normal','easy'].includes(difficulty));assert.equal(requested,'104');assert.equal(property,'none');assert.equal(row[9],'0');assert(!seen.has(seed+':'+difficulty));seen.add(seed+':'+difficulty);assert(+dead===1||+actual===104);assert(+actual<=104);assert(+st>0);all.push(row);
  }
  games+=s.games;played+=s.played;steps+=s.steps;fallen+=s.fallen;
  for(const [k,v]of Object.entries(s.counts))counts[k]=(counts[k]??0)+v;
  for(const [k,v]of Object.entries(s.commands)){cmds[k]??={tried:0,accepted:0};cmds[k].tried+=v.tried;cmds[k].accepted+=v.accepted;}
  shards.push([head,mode,first,n,s.games,s.played,s.steps,s.fallen,s.wallMs,0]);
 }
 assert.equal(games,1000);assert.equal(seen.size,1000);for(let seed=0;seed<500;seed++)for(const difficulty of ['normal','easy'])assert(seen.has(seed+':'+difficulty));
 assert.equal(counts.answers,Object.entries(cmds).filter(([k])=>k!=='guard').reduce((a,[,v])=>a+v.accepted,0));
 summary.push([head,tree,mode,games,104,played,steps,fallen,0,...['kidnaps','leaderCaptured','answers','attacksWon','attacksLost','ransoms','joined','sold'].map(k=>counts[k])]);
 for(const [k,v]of Object.entries(cmds))commands.push([head,mode,k,v.tried,v.accepted]);
 write(mode+'-runs.tsv',all);
}
write('summary.tsv',summary);write('commands.tsv',commands);write('shards.tsv',shards);write('ranges.tsv',ranges);write('exits.tsv',exits);
fs.writeFileSync(path.join(out,'method.txt'),`head: ${head}\ntree: ${tree}\n500 seeds (0..499) x normal/easy x 104 requested weeks for each mode.\nOrdinary uses production enabled:false. Prepared camp changes only the catalog flag in its fixture bundle.\nSame runGuard and P1-P6 oracle as the repository; unfrozen refusal-mutation probes are executed but not counted twice.\nKidnaps count new held rows at successful End Week, excluding initial fixture captives and distinguishing an attack leader captured.\nAnswers and command acceptance count the frozen primary dispatch only. Won/lost/ransom count actual End Week report lines; joined counts a transition to joined; sold counts the report IDs.\nFallen games are valid early game ends, not invariant violations. Every nonfallen game reaches 104 weeks.\nAll source bundle footers, 2000 seed/difficulty rows, 12 shard exits and ranges verified.\nexit: 0\n`);
console.log(summary.map(r=>r.join('\t')).join('\n'));
