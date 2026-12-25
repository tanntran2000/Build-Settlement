import { readFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { out, git } from './edit.mjs';
const lines=readFileSync(out+'SHA256SUMS.txt','utf8').trim().split('\n');
const hashes=new Map(lines.map(line=>[line.slice(66),line.slice(0,64)]));
const files=readdirSync(out).filter(name=>statSync(out+name).isFile()&&name!=='SHA256SUMS.txt');
if(files.length!==hashes.size)throw Error('Manifest coverage mismatch');
const problems=[];
for(const name of files) {
 const bytes=readFileSync(out+name), text=bytes.toString('utf8');
 if(createHash('sha256').update(bytes).digest('hex')!==hashes.get(name))problems.push(name+': hash');
 if(bytes.length>5*1024*1024||name==='trace.zip')problems.push(name+': artifact');
 if(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(text)||/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/.test(text)||/\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})\b/.test(text)||/\b(?:api[_-]?key|secret|token|password)\s*[:=]\s*['"][A-Za-z0-9_+\/=.-]{16,}['"]/.test(text))problems.push(name+': restricted content');
}
if(problems.length)throw Error('Delivery verification failed: '+problems.join(', '));
const push=JSON.parse(readFileSync(out+'push-verification.json','utf8'));
const refs={head:git(['rev-parse','HEAD']).trim(),trial:git(['rev-parse','feat/lipstick-l1']).trim(),endWeek:git(['rev-parse','feat/end-week-speed']).trim()};
if(refs.head!==push.head||refs.trial!=='565df14f7002d2c62e9a393f1ce2d3e39f232f63'||refs.endWeek!=='d92716669556efa19f679caec40ef5899620df2c'||git(['status','--porcelain']).trim())throw Error('Final worktree/ref mismatch');
const measured=JSON.parse(readFileSync(out+'save-size.json','utf8'));
if(readFileSync(out+'save-100-npcs.json').length!==measured.bytes)throw Error('Save measurement mismatch');
console.log(JSON.stringify({manifestFiles:hashes.size,hashesValid:true,restrictedArtifacts:0,worktreeClean:true,refs,saveBytes:measured.bytes},null,2));
