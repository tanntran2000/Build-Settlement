import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const out=path.dirname(fileURLToPath(import.meta.url));
assert(out.replaceAll('\\','/').endsWith('/p7f-f1/hold-4'));
const delivery=path.resolve(out,'../delivery');
function git(args){
 const r=spawnSync('git',args,{shell:false,encoding:'utf8',maxBuffer:16*1024*1024});
 assert.equal(r.status,0,r.stderr);
 return r.stdout.trimEnd();
}
const head=git(['rev-parse','HEAD']),tree=git(['rev-parse','HEAD^{tree}']);
assert.equal(head,'9661b2f926af03709de13b7f0c6d66394d07bd20');
assert.equal(git(['rev-parse','origin/feat/work-slots-rules']),head);
assert.equal(git(['diff','--name-only']),[
 'packages/persistence/src/__tests__/upgrade-v22.test.ts',
 'packages/simulation/src/__tests__/post-teams.test.ts',
].join('\n'));
fs.writeFileSync(path.join(out,'pending-tests.patch'),git(['diff','--binary'])+'\n');
for(const name of ['fix1-red.txt','fix1-red-corrected.txt'])
 fs.copyFileSync(path.join(delivery,name),path.join(out,name));
fs.copyFileSync(path.join(delivery,'earlier-head-9661b2f9/STOPPED.md'),path.join(out,'earlier-head-stopped.md'));
fs.writeFileSync(path.join(out,'report.md'),`# P7-F F1 fix-1: HOLD 4

Head and origin: **${head}**. Tree: **${tree}**. Branch: feat/work-slots-rules. Base of this fix: the same head. TASK-67 at 301ef68b; brief at 98ed0a5a.

1. **Stopped under AGENTS section 4 and the fix-1 brief.** No product edit, RED commit, GREEN commit or new push. Two approved, PR-added test files have pending edits, preserved in pending-tests.patch. No other tracked file changed. The doubtful assumption was that the Stress values from runNpcLifeWeek alone were also the final values after the complete End Week pipeline.
2. First targeted RED: **16 failed / 43 passed, exit 1**. Recovery, wrong-row errors and missing shared index were reproduced. The new integration starting state was invalid: its inherited fixture used a level-2 Farm, although Farm maxLevel is 1; the 100-NPC fixture also placed a Hall beyond the closed ring. A detached diagnostic separated city, NPC, bond and full-session guards. One starting-state correction kept the Farm at level 1 with two posted NPCs, unposted the third, and opened ring 3 for the Hall fixtures. Assertions were unchanged.
3. Second targeted RED: **15 failed / 44 passed, exit 1**. The intended persistence RED failures remain. Three newly written End Week integration cases now enter the command successfully but have wrong final Stress expectations at packages/simulation/src/__tests__/post-teams.test.ts:175-176. Closeness/rivalry 60/0: expected 2, actual 0; 0/60: expected 5, actual 1; 60/60: expected 3, actual 0. This is the second failed attempt on point 3. No third correction or expected-value change was made.
4. Point 3 material coverage now passes on the unchanged product: seed 1, week 1, level-2 ore-1 Mine, three posted NPCs and the one-NPC control both produce exactly [{tileId:ore-1, materialId:iron, lost:false}]. The next draw of the material stream is pinned at 0.7006645577494055 for both. Required temporary mutation proofs have **not** run. No other gates or new-head measurements have started. No thread-owned job is alive.
5. Earlier-head measurements were stopped by the Orchestrator's interruption and are excluded. All 74 existing draft files were moved under delivery/earlier-head-9661b2f9, with a STOPPED marker: last durable guard 864/1000, browser 196/767. No pass is inferred for interrupted shards. The stop summary is copied here. Existing earlier logs and checkpoints remain there for preservation, not acceptance of this fix.

Recommendation for owner release: use a nonzero starting Stress and an otherwise identical End Week control without the same-post bond, so later recovery and clamping cannot hide the friend/rival effect. Establish that baseline before pinning the final values, then perform the two required mutation proofs and restore the temporary source bytes. No game rule needs to change. This recommendation is not implemented.

Packet hygiene: both complete targeted logs, the pending patch and this report are scanned. Absolute machine paths, the local username and emails are redacted with <local-path>, <local-user> and <redacted-email> if present. No token, private key, trace archive or file above 5 MB is included. SHA256SUMS.txt covers all other packet files. The worktree and pending tests are retained for the owner. Storage reclaimed is not measured.

Next action (1 minute): owner decides whether one further correction of the new End Week test fixture is released under AGENTS section 4.
`);
let replacements=0;
for(const name of fs.readdirSync(out)){
 if(name==='SHA256SUMS.txt')continue;
 const file=path.join(out,name);
 assert(fs.statSync(file).isFile());
 let text=fs.readFileSync(file,'utf8');
 const replace=(pattern,value)=>{text=text.replace(pattern,()=>{replacements++;return value;});};
 replace(/(?<![A-Za-z0-9])[A-Z]:[\\/][^\s"'<>)]*/gi,'<local-path>');
 if(process.env.USERNAME){
  const escaped=process.env.USERNAME.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  replace(new RegExp('\\b'+escaped+'\\b','gi'),'<local-user>');
 }
 replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,'<redacted-email>');
 assert(!/(?<![A-Za-z0-9])[A-Z]:[\\/][^\s"'<>)]*/i.test(text),name+' path');
 assert(!/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(text),name+' email');
 assert(!/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|\bgh[pousr]_[A-Za-z0-9]{20,}|\bAKIA[0-9A-Z]{16}\b/.test(text),name+' secret');
 assert(Buffer.byteLength(text)<=5_000_000,name+' size');
 fs.writeFileSync(file,text);
}
fs.writeFileSync(path.join(out,'hygiene.txt'),`All packet files scanned, logs included. Redactions: ${replacements}. Known secret matches: 0. Files over 5 MB: 0. Trace archives: 0.\n`);
const files=fs.readdirSync(out).filter(name=>name!=='SHA256SUMS.txt').sort();
fs.writeFileSync(path.join(out,'SHA256SUMS.txt'),files.map(name=>
 createHash('sha256').update(fs.readFileSync(path.join(out,name))).digest('hex')+'  '+name).join('\n')+'\n');
console.log(JSON.stringify({hold:4,head,tree,files:files.length,replacements,productEdits:0}));
