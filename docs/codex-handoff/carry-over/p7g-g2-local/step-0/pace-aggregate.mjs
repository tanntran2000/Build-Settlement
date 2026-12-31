import {readFileSync,writeFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const d=dirname(fileURLToPath(import.meta.url)),head=spawnSync('git',['rev-parse','HEAD'],{shell:false,encoding:'utf8'}).stdout.trim();
const header='mode\tstartingCrime\tseeds\trecovered\tcensored\tminWeeks\tmedianWeeks\tmaxWeeks\tmeanWeeks\traidRecovered\traidRecoveredPercent\traidAll\traidAllPercent\tanyBetrayal\tmeanCallsAll\tmeanCallsRecovered\tcrimeMin\tcrimeMax';
const output=[header],sub=[header],completed200=[header];
function summarize(rows,mode,crime){
 const recovered=rows.filter(r=>r.recovered==='true'),w=recovered.map(r=>+r.weeks).sort((a,b)=>a-b),raids=recovered.filter(r=>r.raidBetrayal==='true').length,all=rows.filter(r=>r.raidBetrayal==='true').length;
 return [mode,crime,rows.length,recovered.length,rows.length-recovered.length,w[0],w[Math.floor(w.length/2)],w.at(-1),w.reduce((a,b)=>a+b,0)/w.length,raids,raids/recovered.length*100,all,all/rows.length*100,rows.filter(r=>r.allBetrayal==='true').length,rows.reduce((n,r)=>n+(+r.calls),0)/rows.length,recovered.reduce((n,r)=>n+(+r.calls),0)/recovered.length,Math.min(...rows.map(r=>+r.minCrime)),Math.max(...rows.map(r=>+r.maxCrime))].join('\t');
}
for(const mode of ['own','hospital50','hospital80','hospital100','both50','both80']){
 const meta=readFileSync(join(d,`measurements/pace-${mode}-meta.txt`),'utf8');assert(meta.includes('HEAD '+head),'pace source head '+mode);
 const text=readFileSync(join(d,`measurements/pace-${mode}-raw.tsv`),'utf8').split(/\r?\n/).filter(l=>l.length>0),keys=text.shift().split('\t'),rows=text.map(l=>{const values=l.split('\t');assert.equal(values.length,keys.length,'complete TSV row');return Object.fromEntries(values.map((v,i)=>[keys[i],v]));});
 for(const crime of [20,60]){
  const a=rows.filter(r=>r.mode===mode&&+r.crime===crime);assert.equal(a.length,500,mode+' '+crime+' rows');assert.equal(new Set(a.map(r=>r.seed)).size,500);assert(a.every(r=>r.failure===''),'pace failure '+mode);
  output.push(summarize(a,mode,crime));if(mode==='own'||mode==='hospital50'){
   sub.push(summarize(a.filter(r=>+r.seed<200),mode,crime));
   const cutoff=a.filter(r=>r.recovered==='true').sort((x,y)=>+x.seed-(+y.seed))[199];assert(cutoff,'200 completed recoveries');
   completed200.push(summarize(a.filter(r=>+r.seed<=+cutoff.seed),mode,crime));
  }
 }
}
writeFileSync(join(d,'measurements/pace-aggregate.tsv'),output.join('\n')+'\n');writeFileSync(join(d,'measurements/pace-first200.tsv'),sub.join('\n')+'\n');writeFileSync(join(d,'measurements/pace-recovery200.tsv'),completed200.join('\n')+'\n');console.log(output.join('\n'));console.log('all6000 completed without engine failures; censored distinct from recovered');
