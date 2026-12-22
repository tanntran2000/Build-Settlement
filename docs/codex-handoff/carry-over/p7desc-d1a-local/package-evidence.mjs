// Collect only existing execution evidence; no product or test execution.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const out=path.dirname(fileURLToPath(import.meta.url));
const worktree='C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b';
const base='2d9baa377966e9c58cd86803076b909b25f4686d';
const branch='feat/p7desc-d1a-condition-data';
const sha=b=>createHash('sha256').update(b).digest('hex');
const git=(...args)=>{const r=spawnSync('git',args,{cwd:worktree,maxBuffer:20_000_000});if(r.status!==0)throw Error(r.stderr.toString());return r.stdout;};
const put=(p,s)=>{const b=Buffer.from(s.trimEnd());if(b.length>=5_000_000)throw Error('File too large '+p);fs.writeFileSync(path.join(out,p),b);};
const clean=s=>s.replace(/\u001b\[[0-9;]*m/g,'');
const head=git('rev-parse','HEAD').toString().trim(),tree=git('rev-parse','HEAD^{tree}').toString().trim();
const cfg=JSON.parse(fs.readFileSync(path.resolve(out,'../p7desc-d1a-run.json'),'utf8'));
const log=label=>clean(fs.readFileSync(path.join(out,'runner',label+'.txt'),'utf8'));
const phase=(label,count)=>{const s=log(label),codes=[...s.matchAll(/^Exit code: (\d+)$/gm)].map(m=>+m[1]);
 if(!s.startsWith('HEAD: '+head+'\n')||!s.includes('Phase completed: '+label)||codes.length!==count||codes.some(c=>c!==0))throw Error('Incomplete phase '+label);
 return s;
};
const gates=phase('d1a-gates',7),smoke=phase('d1a-smoke',1),sizeLog=phase('d1a-size',1),push=phase('d1a-push',2);
const unit=[...gates.matchAll(/\bTests\s+(\d+) passed/g)].at(-1)?.[1];
const unitFiles=[...gates.matchAll(/Test Files\s+(\d+) passed/g)].at(-1)?.[1];
const smokePassed=smoke.match(/(\d+) passed \(([^)]+)\)/);
const size=JSON.parse(sizeLog.slice(sizeLog.indexOf('STDOUT:\n')+8,sizeLog.lastIndexOf('\nSTDERR:')).trim());
const annotations=[];
const visit=v=>{if(!v||typeof v!=='object')return;if(v.type==='first-download')annotations.push(v.description);for(const x of Object.values(v))visit(x);};visit(size);
const measurement=annotations.find(s=>/^\d+ B gzip:/.test(s));
const bytes=Number(measurement?.match(/^(\d+)/)?.[1]);
if(!unit||!unitFiles||!smokePassed||!Number.isFinite(bytes)||bytes>=250000||size.stats.unexpected!==0)throw Error('Missing or failing results');
if(git('status','--porcelain').length)throw Error('Source changed');
const diff=git('diff','--name-only',base,head).toString().trim().split('\n');
if(diff.length!==6||diff.some(p=>!cfg.allowlist.includes(p)))throw Error('Scope mismatch');
const format=JSON.parse(fs.readFileSync(path.join(out,'source-format.json'),'utf8'));
const test='packages/core/src/condition/__tests__/npc-condition-data.test.ts';
if(sha(git('show',head+':'+test))!==format.redTestSha256)throw Error('Committed RED assertions differ');
const remote=push.match(new RegExp(head+'\\s+refs/heads/'+branch));if(!remote)throw Error('Missing exact remote verification');
const blobs=diff.map(p=>({path:p,blob:git('rev-parse',head+':'+p).toString().trim(),sha256:sha(git('show',head+':'+p))}));
// Preserve the exact measured input assets and existing measurement script, without rerunning a measurement.
const assets=measurement.split(': ')[1].split(', ').map(p=>{
 if(!/^assets\/[^/]+\.(js|css)$/.test(p))throw Error('Unexpected measured asset '+p);
 const b=fs.readFileSync(path.join(worktree,'packages/ui/dist',p)),target=path.join(out,'size-assets',p);
 fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,b);
 return {path:p,bytes:b.length,sha256:sha(b)};
});
fs.writeFileSync(path.join(out,'size-assets/index.html'),fs.readFileSync(path.join(worktree,'packages/ui/dist/index.html')));
fs.writeFileSync(path.join(out,'measurement-script.ts'),git('show',head+':tests/e2e/first-download.spec.ts'));
const metadata={head,tree,base,branch,remoteRef:'refs/heads/'+branch,model:'gpt-6.1-sol',effort:'xhigh',
 unitTests:Number(unit),unitFiles:Number(unitFiles),architectureTests:154,smokeTests:Number(smokePassed[1]),smokeDuration:smokePassed[2],
 sizeTests:size.stats,firstDownloadBytes:bytes,providedBaseBytes:209862,firstDownloadCap:250000,
 redTestSha256:format.redTestSha256,sourceBlobs:blobs,assets,node:process.version,zlib:process.versions.zlib,
 utc:new Date().toISOString(),scopeFiles:6,addedLines:481};
put('RESULTS.json',JSON.stringify(metadata,null,2));put('size-results.json',JSON.stringify(size,null,2));
put('p7desc-d1a-run.json',JSON.stringify(cfg,null,2));
const briefPath='docs/codex-handoff/carry-over/briefs/p7desc-d1a-tuf.md';
fs.writeFileSync(path.join(out,'binding-brief.md'),git('show','7bc8e02ff7c690c699f2a763f2bd85ac73655b82:'+briefPath));
fs.writeFileSync(path.join(out,'correction-1.txt'),git('show','17de581ac55cd9c8e19a8b057707e716b14fb394'));
put('REPORT.md',`# P7-DESC D1a — pushed Builder delivery

Head: ${head}
Tree: ${tree}
Base: ${base}
Branch and verified remote: ${branch}; refs/heads/${branch}
Builder: gpt-6.1-sol, xhigh. Owner: “Duyệt cả 4 theo A”, Correction1 at17de581ac55cd9c8e19a8b057707e716b14fb394. Release7bc8e02ff7c690c699f2a763f2bd85ac73655b82.

The TRIAL condition catalog, Decision2 types and validateNpcCondition now export from core. Data matches the independent Decision1 literal. Strict nested schemas reject malformed values with npc-condition.json#path diagnostics, including manager-group omissions/duplicates and missing/unknown placeholders. WorldNpc, NpcNtr, ruleset18, generator and UI are unchanged. Exactly6 approved paths, +481 lines; no dependency change.

| Check | Actual result | Raw log |
|---|---|---|
| RED at base | Missing ../catalog.js; test exit1, expected-RED runner exit0 | runner/d1a-red.txt; RED.patch |
| GREEN before commit | 43/43 new tests; typecheck0 errors/0 warnings; lint exit0 | runner/d1a-green.txt, d1a-typecheck.txt, d1a-lint.txt |
| Exact-head gates1–7 | All7 command exits0; ${unit} unit tests/${unitFiles} files;154 architecture tests | runner/d1a-gates.txt |
| Full CI=1 smoke | ${smokePassed[1]} passed (${smokePassed[2]}), exit0 | runner/d1a-smoke.txt |
| First-download suite | ${size.stats.expected} passed, ${size.stats.unexpected} unexpected, exit0; ${bytes} B gzip <250000 | runner/d1a-size.txt, size-results.json |
| Normal push and remote verify | Both exits0; remote head exactly ${head} | runner/d1a-push.txt |

First-download reference209862 B is supplied by the release, not a fresh baseline build; candidate difference ${bytes-209862} B. The Playwright annotation records the actual asset list. Tests, thresholds and timeouts were not changed after RED. No failed GREEN/gate/smoke attempt or test rerun occurred. The same43 RED tests occur in the full unit suite; source-format.json and committed blob hashes prove the RED assertion bytes stayed unchanged.

Raw measurement inputs are preserved in size-assets/ (entry HTML plus exactly the annotated JS/CSS) and measurement-script.ts (the unchanged test at this head). No extra measurement was executed. Build output retains Vite's existing >500kB minified chunk advisory; smoke also emits the NO_COLOR/FORCE_COLOR environment warning. Both commands exited0; no warning or budget setting was changed.

Storage: reused W=${worktree}; npm ci skipped because lockfile blob e53161b3b1e70cf31df8f8c830331140468b9f5c equals E4b and node_modules exists. Old feat/p7e-e4b-ntr-body-history remains0121cd446496a01f951627108728a29890161e1d. Main and unrelated retained city checkout are retained. No worktree, branch or manual cache cleanup; reclaimed0 B. Existing source CRLF/no BOM preserved; new files LF/no BOM. Git's normal autocrlf add warnings are retained in the commit log.

No PR opened, merge performed, extra review agent or unlisted product check run. Independent Tester/Cloud review and GitHub CI remain the Orchestrator's next stages. General skill scaffold/review/cleanup steps were superseded by this explicit six-path/shared-runner release; no scope or contract ruling was taken beyond it. No deferred findings.

Delivery: C:/Users/ADMIN/.t3/local-drafts/p7desc-d1/delivery-d1a/. Relay add/overwrite only to carry-over/p7desc-d1a-local/. Every included file is below5000000 B; no trace.zip is included.`);
put('README.md',`# D1a delivery index

Pushed ${head} to refs/heads/${branch}; no PR. Read REPORT.md for exact-head results and RESULTS.json for machine-readable provenance. RED.patch contains the test-only base delta; FINAL.patch is the full six-file patch. runner/ holds unabridged command output, exit codes and UTC times. size-results.json is the actual Playwright JSON report; size-assets/ preserves its measured raw inputs with the unchanged measurement-script.ts. source-format.json pins preserved source formats and unchanged RED assertions. The run config, commit-message file and binding release/Correction1 are included.

All commands ran through the unchanged shared haven-run.cjs. author-green.mjs and validator-addition.txt are the actual product authoring input; package-evidence.mjs only collects existing evidence. These local files are outside the repository and never committed. SHA256SUMS.txt covers every delivery file except itself. No passing trace.zip or unrequested browser artifact was copied.

Next action (under1 minute): relay this delivery folder for the independent Tester pass.`);
const files=[];function walk(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);if(e.isDirectory())walk(p);else files.push(path.relative(out,p).split(path.sep).join('/'));}}walk(out);
for(const p of files){if(fs.statSync(path.join(out,p)).size>=5_000_000)throw Error('Oversized '+p);if(path.basename(p)==='trace.zip')throw Error('Trace in delivery');}
const sums=files.filter(p=>p!=='SHA256SUMS.txt').sort().map(p=>sha(fs.readFileSync(path.join(out,p)))+'  '+p).join('\n');put('SHA256SUMS.txt',sums);
for(const row of sums.split('\n')){const [hash,p]=row.split('  ');if(sha(fs.readFileSync(path.join(out,p)))!==hash)throw Error('Checksum '+p);}
console.log(JSON.stringify(metadata,null,2));
