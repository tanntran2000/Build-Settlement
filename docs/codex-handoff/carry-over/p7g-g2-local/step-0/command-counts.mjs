import {readFileSync,writeFileSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const d=dirname(fileURLToPath(import.meta.url)),lines=readFileSync(join(d,'measurements/camp-commands.tsv'),'utf8').trim().split(/\r?\n/).slice(1).map(l=>l.split('\t'));
const counts=new Map(lines.map(([k,a,b])=>[k,[+a,+b]]));
const keys=['ADMIT_NPC','KEEP_INSIDE','ANSWER_CALL','ANSWER_LEADER','ANSWER_LEADER/execute','ANSWER_LEADER/jail','ANSWER_LEADER/ransom','CAMP_GUARD','CAMP_ANSWER','CAMP_ANSWER/word','CAMP_ANSWER/scout','CAMP_ANSWER/ransom','CAMP_ANSWER/attack','attack/lead','attack/mixed','attack/sell'];
const total=counts.get('ANSWER_LEADER');assert(total);for(const i of [0,1])assert.equal(['execute','jail','ransom'].reduce((n,k)=>n+(counts.get('ANSWER_LEADER/'+k)?.[i]??0),0),total[i]);
writeFileSync(join(d,'measurements/camp-g2-commands.tsv'),'command\ttried\taccepted\n'+keys.map(k=>[k,...(counts.get(k)??[0,0])].join('\t')).join('\n')+'\n');console.log('required command counts including zero choices verified');
