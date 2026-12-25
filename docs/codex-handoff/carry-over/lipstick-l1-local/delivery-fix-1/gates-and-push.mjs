import { spawnSync } from 'node:child_process';
import { writeFileSync, readFileSync } from 'node:fs';
import { cwd, out, base, git } from './common.mjs';
const head=git(['rev-parse','HEAD']).trim(), tree=git(['rev-parse','HEAD^{tree}']).trim();
if(git(['status','--porcelain']).trim())throw Error('Dirty worktree');
const patch=git(['diff',base,head]);
const patterns=[['email',/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i],['private-key',/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/],['github-token',/\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})\b/],['credential-assignment',/\b(?:api[_-]?key|secret|token|password)\s*[:=]\s*['"][A-Za-z0-9_+\/=.-]{16,}['"]/i]];
const findings=patterns.filter(([,pattern])=>pattern.test(patch)).map(([name])=>name);
writeFileSync(out+'pre-push-scan.json',JSON.stringify({head,tree,scope:'complete diff from approved base',patterns:patterns.map(([name])=>name),findings},null,2)+'\n');
if(findings.length)throw Error('Diff scan found a prohibited artifact: '+findings.join(','));
const commands=[['git','diff','--check','origin/main...HEAD'],['npm','run','lint'],['npm','run','typecheck'],['npm','run','check:architecture'],['npm','run','test:architecture'],['npm','test','--','--reporter=default','--reporter=json','--outputFile='+out+'gate-6.json'],['npm','run','build']];
const results=[];
for(let index=0;index<commands.length;index++) {
  if(git(['rev-parse','HEAD']).trim()!==head||git(['status','--porcelain']).trim())throw Error('Head/worktree changed');
  console.log('Starting gate '+(index+1)+' at '+head);
  const result=spawnSync(process.execPath,[out+'run.mjs','gate-'+(index+1),...commands[index]],{cwd,shell:false,encoding:'utf8',maxBuffer:64*1024*1024,env:{...process.env,LIPSTICK_MEASURE_DIR:out.replace(/\/$/,'')}});
  console.log(result.stdout); if(result.stderr)console.error(result.stderr);
  const metadata=JSON.parse(readFileSync(out+'gate-'+(index+1)+'-result.json','utf8'));
  results.push({gate:index+1,...metadata});
  writeFileSync(out+'gates-results.json',JSON.stringify({base,head,tree,results},null,2)+'\n');
  if(result.status!==0)process.exit(result.status??1);
}
// Authorized release: push immediately after gate 7, no PR.
const pushed=spawnSync(process.execPath,[out+'run.mjs','push','git','push','--set-upstream','origin','feat/lipstick-state'],{cwd,shell:false,encoding:'utf8',maxBuffer:8*1024*1024});
console.log(pushed.stdout);if(pushed.stderr)console.error(pushed.stderr);
if(pushed.status!==0)process.exit(pushed.status??1);
const remote=git(['ls-remote','--heads','origin','feat/lipstick-state']).trim();
if(remote.split(/\s+/)[0]!==head)throw Error('Remote head mismatch');
writeFileSync(out+'push-verification.json',JSON.stringify({head,tree,remoteHead:remote.split(/\s+/)[0],branch:'feat/lipstick-state',utc:new Date().toISOString(),worktreeClean:git(['status','--porcelain']).trim()===''},null,2)+'\n');
console.log('Verified pushed head '+head);
