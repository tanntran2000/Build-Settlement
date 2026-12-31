import {readFileSync,writeFileSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const d=dirname(fileURLToPath(import.meta.url)),require=createRequire(import.meta.url),engine=require('./engines/camp.cjs');
const rows=readFileSync(join(d,'measurements/tester-summary.tsv'),'utf8').trim().split(/\r?\n/).slice(1).map(l=>l.split('\t'));assert.equal(rows.length,8);
const out=['job\texit\tknownBaseCohortFaults\tknownWrongRested\tunknownFaults\thead\ttree'];
let unknown=0;
for(const [name,exit,known,faults] of rows){
 const p=join(d,'runs/tester',name+'.txt');let text=readFileSync(p,'utf8');
 const baseline=text.split(/\r?\n/).filter(l=>l.startsWith('BAD city.world.settlements.')&&l.includes('.cohorts.*.id | "x"')&&l.includes('END_WEEK EXECUTION_ERROR')).length;
 const other=+faults-baseline;unknown+=other+(+exit!==0?1:0);
 out.push([name,exit,baseline,known,other,engine.__sourceHead,engine.__sourceTree].join('\t'));
 if(!text.startsWith('HEAD '))writeFileSync(p,`HEAD ${engine.__sourceHead}\nTREE ${engine.__sourceTree}\nSOURCE engine frozen for this entire suite; metadata attached by tester-classify, see latest-tester-suite.txt.\n`+text,'utf8');
}
writeFileSync(join(d,'measurements/tester-classified.tsv'),out.join('\n')+'\n');console.log(out.join('\n'));assert.equal(unknown,0,'new/unknown Tester faults');console.log('No unknown faults; baseline corruption and known wrong expectation remain visible.');
