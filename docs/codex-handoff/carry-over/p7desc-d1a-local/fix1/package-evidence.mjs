// Collect existing Fix1 evidence only; never execute product, tests, builds or push.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const out=path.dirname(fileURLToPath(import.meta.url));
const root=path.resolve(out,'../..');
const worktree='C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b';
const base='59f64f5109c278fb449e4daa5fbff26fa94323e9';
const prBase='2d9baa377966e9c58cd86803076b909b25f4686d';
const branch='feat/p7desc-d1a-condition-data';
const expectedScript='ed276f6e99458b68b18df6f3b4be50792244dbbc044b6e3446ae17ec01abfb88';
const test='packages/core/src/condition/__tests__/npc-condition-data.test.ts';
const validator='packages/core/src/data/validate.ts';
const expectedSources={
  [test]:'56299d6cbfcb4c2d5daaacefe961bcba2eb83dfd3dbf11778d2b0a7e793ea8f8',
  [validator]:'d81092ee3dbce964790856db1fb03e933b934daf2f6a03e032235412eb9373e3',
};
const sha=b=>createHash('sha256').update(b).digest('hex');
const git=(...args)=>{const r=spawnSync('git',args,{cwd:worktree,maxBuffer:20_000_000});if(r.status!==0)throw Error(r.stderr.toString());return r.stdout;};
const put=(p,s)=>{const b=Buffer.from(s.trimEnd());if(b.length>=5_000_000)throw Error('File too large '+p);fs.writeFileSync(path.join(out,p),b);};
const clean=s=>s.replace(/\u001b\[[0-9;]*m/g,'');
const head=git('rev-parse','HEAD').toString().trim(),tree=git('rev-parse','HEAD^{tree}').toString().trim();
if(git('rev-parse','HEAD^').toString().trim()!==base)throw Error('Wrong parent');
const cfg=JSON.parse(fs.readFileSync(path.join(root,'p7desc-d1a-fix1-run.json'),'utf8'));
const log=label=>clean(fs.readFileSync(path.join(out,'runner',label+'.txt'),'utf8'));
const phase=(label,count,phaseHead=head,expectedExit=0)=>{const s=log(label),codes=[...s.matchAll(/^Exit code: (\d+)$/gm)].map(m=>+m[1]);
  if(!s.startsWith('HEAD: '+phaseHead+'\n')||!s.includes('Phase completed: '+label)||codes.length!==count||codes.some(c=>c!==expectedExit))throw Error('Incomplete phase '+label);
  return s;
};
const red=phase('d1a-fix1-red',1,base,1);
if(!red.includes('5 failed | 43 passed (48)')||[...red.matchAll(/^\s*× D110/gm)].length!==3||[...red.matchAll(/^\s*× D111/gm)].length!==2)throw Error('Unexpected RED');
phase('d1a-fix1-tests',1,base);phase('d1a-fix1-product',1,base);
const green=phase('d1a-fix1-green',1,base);
if(!green.includes('48 passed (48)'))throw Error('Focused GREEN missing');
phase('d1a-fix1-typecheck',1,base);phase('d1a-fix1-lint',1,base);phase('d1a-fix1-commit',2,base);
const gates=phase('d1a-fix1-gates',7),smoke=phase('d1a-fix1-smoke',1),sizeLog=phase('d1a-fix1-size',1),push=phase('d1a-fix1-push',2);
const unit=Number([...gates.matchAll(/\bTests\s+(\d+) passed/g)].at(-1)?.[1]);
const unitFiles=Number([...gates.matchAll(/Test Files\s+(\d+) passed/g)].at(-1)?.[1]);
const architecture=Number(gates.match(/ℹ tests (\d+)/)?.[1]);
const smokePassed=smoke.match(/(\d+) passed \(([^)]+)\)/);
const size=JSON.parse(sizeLog.slice(sizeLog.indexOf('STDOUT:\n')+8,sizeLog.lastIndexOf('\nSTDERR:')).trim());
const annotations=[];
const visit=v=>{if(!v||typeof v!=='object')return;if(v.type==='first-download')annotations.push(v.description);for(const x of Object.values(v))visit(x);};visit(size);
const measurement=annotations.find(s=>/^\d+ B gzip:/.test(s));
const bytes=Number(measurement?.match(/^(\d+)/)?.[1]);
if(!unit||!unitFiles||!architecture||!smokePassed||!Number.isFinite(bytes)||bytes>=250000||size.stats.unexpected!==0||size.stats.flaky!==0||size.stats.skipped!==0)throw Error('Missing or failing results');
if(git('status','--porcelain').length)throw Error('Source changed');
const diff=git('diff','--name-only',base,head).toString().trim().split('\n');
if(diff.length!==2||diff.some(p=>!cfg.allowlist.includes(p)))throw Error('Scope mismatch');
const blobs=diff.map(p=>{
  const committed=git('show',head+':'+p),working=fs.readFileSync(path.join(worktree,p));
  if(sha(committed)!==expectedSources[p]||sha(working.toString('utf8').replace(/\r\n/g,'\n'))!==expectedSources[p])throw Error('Source differs from approved post-hash '+p);
  return {path:p,blob:git('rev-parse',head+':'+p).toString().trim(),sha256:sha(committed),workingSha256:sha(working),lineEndings:working.includes(Buffer.from('\r\n'))?'CRLF':'LF',bom:working.subarray(0,3).equals(Buffer.from([239,187,191]))};
});
if(!push.includes(head+'\trefs/heads/'+branch))throw Error('Missing exact remote verification');
const fixScript=fs.readFileSync(path.join(root,'d1a-fix1.cjs'));
if(sha(fixScript)!==expectedScript)throw Error('Script changed');
fs.writeFileSync(path.join(out,'d1a-fix1.cjs'),fixScript);
const message=fs.readFileSync(path.join(out,'commit-message.txt'));
if(message.includes(13)||message.subarray(0,3).equals(Buffer.from([239,187,191]))||message.toString('utf8').trim()!=='fix(core): own-field and placeholder checks in npc condition validator')throw Error('Message encoding');
const runnerPath=path.resolve(root,'../_shared/haven-run.cjs');
const runner=fs.readFileSync(runnerPath);fs.writeFileSync(path.join(out,'haven-run.cjs'),runner);
const assets=measurement.split(': ')[1].split(', ').map(p=>{
  if(!/^assets\/[^/]+\.(js|css)$/.test(p))throw Error('Unexpected measured asset '+p);
  const b=fs.readFileSync(path.join(worktree,'packages/ui/dist',p)),target=path.join(out,'size-assets',p);
  fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,b);
  return {path:p,bytes:b.length,sha256:sha(b)};
});
fs.writeFileSync(path.join(out,'size-assets/index.html'),fs.readFileSync(path.join(worktree,'packages/ui/dist/index.html')));
fs.writeFileSync(path.join(out,'measurement-script.ts'),git('show',head+':tests/e2e/first-download.spec.ts'));
fs.writeFileSync(path.join(out,'binding-fix1-brief.md'),git('show','9b35d1a7b8109bf259c0eda87fb9e220367a8f04:docs/codex-handoff/carry-over/briefs/p7desc-d1a-fix1-tuf.md'));
fs.writeFileSync(path.join(out,'binding-d1a-brief.md'),git('show','7bc8e02ff7c690c699f2a763f2bd85ac73655b82:docs/codex-handoff/carry-over/briefs/p7desc-d1a-tuf.md'));
put('p7desc-d1a-fix1-run.json',JSON.stringify(cfg,null,2));put('size-results.json',JSON.stringify(size,null,2));
const metadata={head,tree,base,prBase,branch,remoteRef:'refs/heads/'+branch,model:'gpt-6.1-sol',effort:'xhigh',
  focusedTests:48,expectedRedFailures:{D110:3,D111:2},unitTests:unit,unitFiles,architectureTests:architecture,
  smokeTests:Number(smokePassed[1]),smokeDuration:smokePassed[2],sizeTests:size.stats,firstDownloadBytes:bytes,firstDownloadCap:250000,
  previousD1aBytes:211868,providedMainBaseBytes:209862,scriptSha256:expectedScript,runnerSha256:sha(runner),sourceBlobs:blobs,assets,
  node:process.version,zlib:process.versions.zlib,utc:new Date().toISOString(),scopeFiles:2,addedLines:24,removedLines:7};
put('RESULTS.json',JSON.stringify(metadata,null,2));
put('REPORT.md',`# P7-DESC D1a Fix1 — pushed Builder delivery

Head: ${head}
Tree: ${tree}
Fix base / parent: ${base}
PR base: ${prBase}
Verified remote ref: refs/heads/${branch}
Builder: gpt-6.1-sol, xhigh. Existing PR: https://github.com/tanntran2000/Build-Settlement/pull/152
Release: 9b35d1a7b8109bf259c0eda87fb9e220367a8f04, extending 7bc8e02ff7c690c699f2a763f2bd85ac73655b82.
Standing owner approval: “Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy”.

The two TASK-21 P2 findings are fixed. Shared object() passes undefined for absent own fields without reading Object.prototype; optional-field behaviour is retained. Condition templates check required tokens in the original text and replace known tokens with spaces before checking leftover braces, so removal cannot synthesize a placeholder. D110 adds three joined-fragment regressions; D111 adds getter/value prototype regressions. No prior assertion changed. Exactly two approved paths changed, +24/−7 lines.

| Check | Actual result | Raw evidence |
|---|---|---|
| Expected RED | Exactly 5 failures: D110 ×3, D111 ×2; 43 pass; child exit1, expected-RED runner exit0 | runner/d1a-fix1-red.txt; RED.patch |
| Focused GREEN | 48/48, exit0 | runner/d1a-fix1-green.txt |
| Precommit typecheck / lint | Both exit0; Svelte 0 errors and 0 warnings | runner/d1a-fix1-typecheck.txt; d1a-fix1-lint.txt |
| Exact-head gates1–7 | Seven exit0; ${unit}/${unit} unit tests across ${unitFiles} files; ${architecture}/${architecture} architecture tests; build exit0 | runner/d1a-fix1-gates.txt |
| Full CI=1 smoke | ${smokePassed[1]} passed (${smokePassed[2]}), exit0 | runner/d1a-fix1-smoke.txt |
| First-download suite | ${size.stats.expected} pass; 0 unexpected/flaky/skipped; exit0; ${bytes} B gzip <250000 | runner/d1a-fix1-size.txt; size-results.json |
| Fast-forward push and remote readback | Both exit0; remote exactly ${head} | runner/d1a-fix1-push.txt |

The approved d1a-fix1.cjs was copied through cmd git show and independently checked with Get-FileHash: ${expectedScript.toUpperCase()}. Its pre/post checks passed for both edits. Committed post-hashes match the release: test ${expectedSources[test]}, validator ${expectedSources[validator]}. RESULTS.json pins each blob and working-file format. Test LF and validator CRLF are preserved, without BOM. Commit message is UTF-8 LF without BOM and was passed as a file to R commit:d1a-fix1-commit.

Every listed gate, full smoke, size and push log starts at this exact committed head/tree. No failed GREEN, gate or smoke rerun occurred. The sole expected RED is not a HOLD. All execution used the unchanged shared runner; its byte-exact copy and SHA-256 are included. Source remained clean after commit and verification. FINAL.patch is the fix delta on top of the original D1a commit; RED.patch is the test-only delta.

First download differs by ${bytes-211868} B from the previous measured D1a result (211868 B), and by ${bytes-209862} B from the release-supplied main baseline (209862 B). Those baselines were not remeasured. The existing first-download script, raw Playwright JSON and exact annotated JS/CSS plus entry HTML are included. No extra measurement ran. Build retains Vite's existing >500kB minified-chunk advisory; smoke retains the NO_COLOR/FORCE_COLOR environment warning. Both exit0; no thresholds, timeouts or warning settings changed.

Retained W=${worktree} for the existing feature branch. Old feat/p7e-e4b-ntr-body-history, main checkout and unrelated retained checkout are untouched. No install, new branch/worktree or cleanup; reclaimed0 B. No new PR opened or merge performed. PR152 was linked to this thread. The Orchestrator owns the subsequent independent Tester/Cloud review and refresh of evidence in git before G5; this local delivery is ready for relay.

Delivery: C:/Users/ADMIN/.t3/local-drafts/p7desc-d1/delivery-d1a/fix1/. Relay add/overwrite only to carry-over/p7desc-d1a-local/fix1/. Every file is under5000000 B. No trace.zip is included.`);
put('README.md',`# D1a Fix1 delivery index

Pushed ${head} to refs/heads/${branch}; existing PR152. Read REPORT.md and RESULTS.json. RED.patch shows the five regression cases before the fix; FINAL.patch shows the two-file delta from ${base}. runner/ contains full commands, stdout/stderr, exits and UTC times. size-results.json and size-assets/ preserve the raw measurement and annotated inputs; measurement-script.ts is unchanged at the tested head.

The approved script, runner config, unchanged shared runner, UTF-8 LF commit message and binding releases are included. package-evidence.mjs only collects existing results; it runs no tests/builds. SHA256SUMS.txt covers every delivery file except itself. Passing trace.zip files were not copied.

Next action (under1 minute): relay this fix1 folder for independent verification.`);
put('progress.md',`# Fix1 execution ledger

Completed RED → GREEN → commit → gates → full smoke → size → fast-forward push at ${head}.
Exactly D110 ×3 and D111 ×2 failed before the fix; all48 focused cases pass afterwards.
The approved patch was applied once. No unapproved product edit or RED-assertion change.
All command evidence is in runner/. No HOLD occurred. Delivery is ready for relay.`);
const files=[];function walk(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);if(e.isDirectory())walk(p);else files.push(path.relative(out,p).split(path.sep).join('/'));}}walk(out);
for(const p of files){if(fs.statSync(path.join(out,p)).size>=5_000_000)throw Error('Oversized '+p);if(path.basename(p)==='trace.zip')throw Error('Trace in delivery');}
const sums=files.filter(p=>p!=='SHA256SUMS.txt').sort().map(p=>sha(fs.readFileSync(path.join(out,p)))+'  '+p).join('\n');put('SHA256SUMS.txt',sums);
for(const row of sums.split('\n')){const [hash,p]=row.split('  ');if(sha(fs.readFileSync(path.join(out,p)))!==hash)throw Error('Checksum '+p);}
console.log(JSON.stringify(metadata,null,2));
