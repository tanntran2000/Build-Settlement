import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const out=path.dirname(fileURLToPath(import.meta.url));
const head=JSON.parse(fs.readFileSync(path.join(out,'f1-engine.txt'),'utf8')).head;
const firsts=[0,63,126,189,252,314,376,438];
function read(name){try{return JSON.parse(fs.readFileSync(path.join(out,name),'utf8'));}catch{return null;}}
const shards=firsts.map(first=>{const row=read('guard-'+first+'.progress.txt');return row?.head===head?row:{first,completed:0,target:first<252?126:124};});
const browser=read('browser-progress.txt');
const checks=fs.readdirSync(out).filter(name=>name.startsWith('fix1-r2-final-')&&name.endsWith('.txt')).map(name=>{
 const log=fs.readFileSync(path.join(out,name),'utf8');
 return {name,exit:/\nEXIT ([^\n]+)/.exec(log)?.[1]??'missing'};
});
const result={head,guard:{completed:shards.reduce((sum,row)=>sum+row.completed,0),target:1000,
 completedShards:shards.filter(row=>row.completed===row.target).length,
 slowest:Math.min(...shards.map(row=>row.completed)),fastest:Math.max(...shards.map(row=>row.completed))},
 browser:browser?.head===head?{completed:browser.completed,total:browser.total,passed:browser.passed,failed:browser.failed,status:browser.status??'running',last:browser.last,failures:browser.failures}:null,
 checks:{completed:checks.length,failed:checks.filter(row=>row.exit!=='0')}};
console.log(JSON.stringify(result));
if(result.browser?.failed||checks.some(row=>row.exit!=='0'))process.exitCode=2;
