import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const out=path.dirname(fileURLToPath(import.meta.url));
assert(out.replaceAll('\\','/').endsWith('/p7f-f1/hold-5'));
const delivery=path.resolve(out,'../delivery');
const base='9661b2f926af03709de13b7f0c6d66394d07bd20';
function git(args){
 const r=spawnSync('git',args,{shell:false,encoding:'utf8',maxBuffer:16*1024*1024});
 assert.equal(r.status,0,r.stderr);return r.stdout.trimEnd();
}
const head=git(['rev-parse','HEAD']),tree=git(['rev-parse','HEAD^{tree}']);
assert.equal(head,'1c77e81125e96dde1c320b33d1382bd7e9a162cc');
assert.equal(git(['rev-parse','origin/feat/work-slots-rules']),base);
assert.equal(git(['status','--porcelain']),'');
fs.writeFileSync(path.join(out,'fix1.patch'),git(['diff','--binary',base+'..HEAD'])+'\n');
const logs=['fix1-red-final.txt','fix1-release-teams.txt','fix1-green-targeted-1.txt',
 'fix1-mutation-A.txt','fix1-mutation-B.txt','mutation-proof.txt','fix1-red-commit.txt','fix1-green-commit.txt'];
for(let n=1;n<=6;n++)logs.push('fix1-final-gate-'+n+'.txt');
for(const name of logs)fs.copyFileSync(path.join(delivery,name),path.join(out,name));
fs.writeFileSync(path.join(out,'report.md'),`# P7-F F1 fix-1: HOLD 5

Local head **${head}**, tree **${tree}**. Origin remains **${base}** on feat/work-slots-rules. Worktree clean. Two commits are local and unpushed. PR 170. Briefs 98ed0a5a and 4d5c0091; owner release at 5c55b3a9.

1. **Gate 6 failed; stopped immediately.** The brief requires HOLD on any other failing test. This is an existing-test regression outside the two approved PR-added test files, so no attempted correction or expected-value change followed. Gates 1-5 exit 0; gate 6 exits 1; gate 7 was not run. No push or new-head long measurement was started.
2. **Cause in the new product code:** packages/persistence/src/session-records.ts:305 reads player.actions.pending before the v22 condition. Normalized older rows, including v1-v13, can lack actions. The read throws TypeError: Cannot read properties of undefined (reading 'pending'). A UI wrapper catches it and changes the previous old-checkpoint refusal message to its damaged-file message. The read was placed outside the v22 guard in this fix; the product edit caused the regression.
3. Full unit result: **115 failed / 6517 passed, 6632 total**; **7 failed / 260 passed files, 267 total**, exit 1. Failures: session-records.test.ts 92; society-v8-fixture.test.ts 9; society-v9-fixture.test.ts 9; p7b-checkpoint.test.ts 2; item-records.test.ts 1; money-save.test.ts 1; character-life-session.test.ts 1. Complete output is in fix1-final-gate-6.txt. None of those test files was edited.
4. Before that failure: intended RED **12 failed / 47 passed**, exit 1; released simulation suite **35/35**; targeted GREEN **59/59**. Mutation A caused exactly three Stress test failures; mutation B caused exactly one Mine test failure at the pinned next draw. Both temporary product files were restored byte-for-byte; proof hashes are included. Workspace typecheck and lint passed; architecture **154/154**. Two local commits:

\`\`\`text
${git(['log','--reverse','--format=%H %s',base+'..HEAD'])}
\`\`\`

5. Scope remains exactly five approved files: core/world/npc.ts; persistence/upgrade-v22.ts; persistence/session-records.ts; and the two PR-added tests upgrade-v22.test.ts and post-teams.test.ts. No rule, gameplay number, text or existing test assertion changed. The detached recovery, bad-row lookup and shared index changes remain committed for review; the combined patch is fix1.patch. No amend/reset/stash/clean/force-push/merge, install or new worktree.

Proposed correction, not applied: evaluate the pending-condom read only inside the v22 branch, leaving historical normalized rows on their previous path. Then rerun the complete unit suite and gates. No game rule or expected value needs to change. Owner release is needed because the brief explicitly stops work on any other failing test, even for an in-scope product correction.

Earlier-head measurements are retained at delivery/earlier-head-9661b2f9, marked STOPPED (guard 864/1000, browser 196/767) and excluded. No thread-owned job remains alive. No new-head bot, smoke, sameness, balance, download or timing result is claimed.

Packet hygiene: every file, logs included, is scanned for machine paths, local username, emails and known secret patterns; substitutions are <local-path>, <local-user> and <redacted-email>. Full guard JSON test reports are reduced to counts. No trace archive or file over 5 MB. SHA256SUMS.txt covers all other packet files. Retain the worktree and local commits for the owner; storage reclaimed is not measured.

Next action (1 minute): owner decides whether the v22-only guard correction is released, without changing tests or rules.
`);
let replacements=0;
for(const name of fs.readdirSync(out)){
 if(name==='SHA256SUMS.txt')continue;
 const file=path.join(out,name);assert(fs.statSync(file).isFile());
 let text=fs.readFileSync(file,'utf8');
 text=text.replace(/^(GUARD_(?:FIXED|DEEP)_SUMMARY) (\{[^\n]*\})$/gm,(_all,label,json)=>{
  const v=JSON.parse(json);return label+' '+JSON.stringify({mode:v.mode,baselineRuns:v.baselineRuns,
   milliseconds:v.milliseconds,failures:(v.records??[]).filter(row=>row.failure).length,detail:'Full JSON test report omitted.'});
 });
 const replace=(pattern,value)=>{text=text.replace(pattern,()=>{replacements++;return value;});};
 replace(/(?<![A-Za-z0-9])[A-Z]:[\\/][^\s"'<>)]*/gi,'<local-path>');
 if(process.env.USERNAME){
  const escaped=process.env.USERNAME.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  replace(new RegExp('\\b'+escaped+'\\b','gi'),'<local-user>');
 }
 replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,'<redacted-email>');
 assert(!/(?<![A-Za-z0-9])[A-Z]:[\\/][^\s"'<>)]*/i.test(text));
 assert(!/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(text));
 assert(!/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|\bgh[pousr]_[A-Za-z0-9]{20,}|\bAKIA[0-9A-Z]{16}\b/.test(text));
 assert(Buffer.byteLength(text)<=5_000_000);fs.writeFileSync(file,text);
}
fs.writeFileSync(path.join(out,'hygiene.txt'),`All packet files scanned, logs included. Redactions: ${replacements}. Full guard JSON reports reduced to counts. Known secret matches: 0. Files over 5 MB: 0. Trace archives: 0.\n`);
const files=fs.readdirSync(out).filter(name=>name!=='SHA256SUMS.txt').sort();
fs.writeFileSync(path.join(out,'SHA256SUMS.txt'),files.map(name=>
 createHash('sha256').update(fs.readFileSync(path.join(out,name))).digest('hex')+'  '+name).join('\n')+'\n');
console.log(JSON.stringify({hold:5,head,tree,origin:base,files:files.length,replacements,pushed:false}));
