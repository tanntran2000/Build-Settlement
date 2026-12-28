import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const out=path.dirname(fileURLToPath(import.meta.url));
assert(out.replaceAll('\\','/').endsWith('/p7f-f1/delivery'));
function git(args){
 const r=spawnSync('git',args,{shell:false,encoding:'utf8',maxBuffer:16*1024*1024});
 assert.equal(r.status,0,r.stderr);
 return r.stdout.trimEnd();
}
const head=git(['rev-parse','HEAD']);
const tree=git(['rev-parse','HEAD^{tree}']);
assert.equal(head,'13a67868032c64044831278e32d38447cbaca52d');
assert.equal(git(['rev-parse','origin/feat/work-slots-rules']),head);
const status=git(['status','--porcelain']);
assert.equal(status.split('\n').length,3);
fs.writeFileSync(path.join(out,'pending-tests.patch'),git(['diff','--binary'])+'\n');
fs.writeFileSync(path.join(out,'report.md'),`# P7-F F1: HOLD 3 (browser fixture)

Last pushed head: **${head}**. Tree: **${tree}**. Branch: feat/work-slots-rules. Base: 73ec00aa3d04655fdc469fd3f9075d0fc82344fc.

1. **HOLD, no new commit or push.** Two rounds failed on the new withOnePlaceLeft starting state. AGENTS section 4 requires a stop after two rounds on one subject. The doubtful assumption was that a synthetic Guild resident could be generated with a slot outside the stock's four keys. Product files were not changed.
2. First focused CI=1 run: **13 passed, 1 failed, 76 not run, exit 1**. The new helper's validation returned false. Its generated slot-3 name duplicated the remaining open Guild offer. The one starting-state correction gave the resident a separate synthetic name; Guild offers stayed untouched.
3. Second focused CI=1 run: **21 passed, 1 failed, 68 not run, exit 1**. NPC Work uses the displayed post failed with **RangeError: Invalid NPC generator key.** at packages/core/src/world/npc-generator.ts:120, called from tests/e2e/character-life-navigation.helpers.ts:36 and character-life-navigation.spec.ts:523. Preparing two buildings calls generateNpc with index + 3: the second call is Guild slot 4, while valid slots are 0-3. No third correction was attempted. Each run also reports one runner-level error after max-failures stops the suite; complete output is retained in the two focused logs.
4. Pending diff: three files, 35 added / 11 removed lines, preserved in pending-tests.patch. Along with the committed mansion-rooms.spec.ts change at 13a67868, the diff from 55186cde contains exactly the four approved browser files. No other assertion, timeout or product file was changed. The fresh commit, gates 1-7, full smoke, push, guard bot and End Week measurements have **not** been completed for this pending diff. Old 55186cde runs were killed on connection loss; run 15 at 13a67868 was interrupted by the Orchestrator. Neither contributes final measurement results. No thread-owned job remained alive before this work or after the second focused run.
5. Recommended next correction, requiring owner release: use a valid generator key for each synthetic resident, then assign separate custom NPC/profile ids and names. Validate the one-building and two-building states before repeating the 90 browser cases. This is a fixture change only. Keep the current uncommitted diff for that correction.

Tooling notes: the first text-replacement command used the wrong PowerShell Split overload; it stopped before writing and was corrected using exact regex match counting. The existing BOM was preserved. One local evidence patch was rejected for targeting the same file twice; the corrected patch applied once. These made no product changes.

Delivery hygiene: replaced the previous interim report, hashes and stale measurement outputs with this HOLD packet; retained the reproduction scripts and original RED/slice evidence for resuming. All retained files, including logs and scripts, are scanned. Absolute machine paths and the local username are replaced by <local-path> / <local-user>; email addresses by <redacted-email>. Full guard JSON test reports are reduced to counts. No trace archive, secret or file over 5 MB is included. SHA256SUMS.txt covers all other packet files. Step-0 folder is untouched. Retain the assigned worktree for the owner; storage reclaimed is not measured.

Next action (1 minute): ask the owner whether one more helper-fixture correction is released under AGENTS section 4.
`);
const keep=new Set(['report.md','pending-tests.patch','fix3-focused.txt','fix3-focused-corrected.txt',
 'write-hold.mjs','run.mjs','gates.mjs','browser.mjs','progress-reporter.cjs','read-progress.mjs',
 'engine-build.mjs','measure.cjs','schema-proof.mjs','scan-diff.mjs','download.mjs','finalize-final2.mjs','REPRODUCE.md',
 'red-new.txt','red-suite.txt','red-corrected.txt','core-slice-typecheck.txt','teams-slice-typecheck-final.txt',
 'bot-slice-typecheck.txt','core-commit.txt','teams-commit.txt','bot-commit.txt','browser-fixture-commit.txt']);
let replacements=0;
function sanitize(text){
 const replace=(pattern,value)=>{text=text.replace(pattern,()=>{replacements++;return value;});};
 replace(/(?<![A-Za-z0-9])[A-Z]:[\\/][^\s"'<>)]*/gi,'<local-path>');
 if(process.env.USERNAME){
  const escaped=process.env.USERNAME.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  replace(new RegExp('\\b'+escaped+'\\b','gi'),'<local-user>');
 }
 replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,'<redacted-email>');
 return text;
}
for(const entry of fs.readdirSync(out,{withFileTypes:true})){
 assert(entry.isFile(),'Unexpected directory in delivery');
 const file=path.resolve(out,entry.name);
 assert(file.startsWith(path.resolve(out)+path.sep));
 if(!keep.has(entry.name)){fs.unlinkSync(file);continue;}
 let content=fs.readFileSync(file,'utf8');
 content=content.replace(/^(GUARD_(?:FIXED|DEEP)_SUMMARY) (\{[^\n]*\})$/gm,(_all,label,json)=>{
  const v=JSON.parse(json);
  return label+' '+JSON.stringify({mode:v.mode,baselineRuns:v.baselineRuns,milliseconds:v.milliseconds,
   failures:(v.records??[]).filter(row=>row.failure).length,detail:'Full JSON test report omitted.'});
 });
 content=sanitize(content);
 assert(!/(?<![A-Za-z0-9])[A-Z]:[\\/][^\s"'<>)]*/i.test(content),entry.name+' machine path');
 assert(!/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(content),entry.name+' email');
 assert(!/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|\bgh[pousr]_[A-Za-z0-9]{20,}|\bAKIA[0-9A-Z]{16}\b/.test(content),entry.name+' secret pattern');
 assert(Buffer.byteLength(content)<=5_000_000,entry.name+' size');
 fs.writeFileSync(file,content);
}
fs.writeFileSync(path.join(out,'hygiene.txt'),`All retained files scanned, logs included. Replacements: ${replacements}. Machine paths, local username and emails were redacted; full guard JSON test reports reduced to counts. Secret-pattern scan: 0. Files over 5 MB: 0. Trace archives: 0.\n`);
const names=fs.readdirSync(out).sort();
const sums=names.map(name=>createHash('sha256').update(fs.readFileSync(path.join(out,name))).digest('hex')+'  '+name);
fs.writeFileSync(path.join(out,'SHA256SUMS.txt'),sums.join('\n')+'\n');
console.log(JSON.stringify({hold:3,head,tree,files:names.length,replacements,status,packet:'delivery/report.md'}));
