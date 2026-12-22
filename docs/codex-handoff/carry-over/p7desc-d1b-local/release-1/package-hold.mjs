// Collect existing HOLD evidence only; no repository mutation or test/build execution.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const out=path.dirname(fileURLToPath(import.meta.url)),parent=path.dirname(out),W='C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b';
const base='118ab4ff6ac91b7fc6c10ddea3069debed41632e',branch='feat/p7desc-d1b-condition-state';
const sha=b=>createHash('sha256').update(b).digest('hex');
const git=(args,status=0)=>{const r=spawnSync('git',args,{cwd:W,maxBuffer:30_000_000});if(r.status!==status)throw Error(r.stderr.toString());return r.stdout;};
const put=(file,s)=>fs.writeFileSync(path.join(out,file),s.trimEnd(),'utf8');
const head=git(['rev-parse','HEAD']).toString().trim(),tree=git(['rev-parse','HEAD^{tree}']).toString().trim();
const remote=git(['ls-remote','--heads','origin',branch]).toString().trim();
const cfg=JSON.parse(fs.readFileSync(path.resolve(parent,'../p7desc-d1b-r1-run.json'),'utf8'));
const status=git(['status','--porcelain=v1','-z','--untracked-files=all']).toString().split('\0').filter(Boolean),paths=status.map(s=>s.slice(3));
if(paths.some(p=>!cfg.allowlist.includes(p)))throw Error('Outside allowlist');
const patch=[git(['diff','--binary','--full-index','HEAD'])];
for(const row of status.filter(s=>s.startsWith('??')))patch.push(git(['diff','--no-index','--binary','--full-index','--','NUL',row.slice(3)],1));
fs.writeFileSync(path.join(out,'FINAL.patch'),Buffer.concat(patch));
fs.copyFileSync(path.join(parent,'RED.patch'),path.join(out,'RED.patch'));
fs.copyFileSync(path.join(parent,'binding-brief.md'),path.join(out,'binding-d1b-brief.md'));
fs.copyFileSync(path.resolve(parent,'../p7desc-d1b-r1-run.json'),path.join(out,'p7desc-d1b-r1-run.json'));
fs.copyFileSync(path.join(out,'runner/HOLD.txt'),path.join(out,'HOLD.txt'));
const preflight=JSON.parse(fs.readFileSync(path.join(out,'preflight.json'),'utf8'));
if(sha(fs.readFileSync(path.join(parent,'runner/HOLD.txt')))!==preflight.oldHoldSha256)throw Error('Old HOLD changed');
const snapshotPath='packages/core/src/condition/__tests__/fixtures/generator-v18.json',snapshot=fs.readFileSync(path.join(W,snapshotPath));
if(sha(snapshot)!==preflight.snapshotSha256)throw Error('Snapshot changed');
fs.mkdirSync(path.join(out,'base-witness'),{recursive:true});fs.writeFileSync(path.join(out,'base-witness/generator-v18.json'),snapshot);
fs.copyFileSync(path.join(W,'packages/core/src/condition/__tests__/fixtures/generator-v18.manifest.json'),path.join(out,'base-witness/generator-v18.manifest.json'));
const fixtureRows=fs.readFileSync(path.join(out,'expected-fixture-sha256.txt'),'utf8').trim().split('\n').map(line=>{
  const [,expected,file]=/^([a-f0-9]{64})\s+(.+)$/.exec(line);const text=fs.readFileSync(path.join(W,file),'utf8').replace(/\r\n/g,'\n');
  return{path:file,expected,actual:sha(text),matches:sha(text)===expected,bytes:Buffer.byteLength(text)};
});
put('fixture-hashes.json',JSON.stringify({method:'Read existing generated files for HOLD-packet inventory; no regeneration or failed-command rerun.',files:fixtureRows},null,2));
const sources=paths.map(file=>{const b=fs.readFileSync(path.join(W,file));return{path:file,sha256:sha(b),lfSha256:sha(b.toString('utf8').replace(/\r\n/g,'\n')),bytes:b.length,lineEndings:b.includes(Buffer.from('\r\n'))?'CRLF':'LF'};});
const prior=JSON.parse(fs.readFileSync(path.join(parent,'RESULTS.json'),'utf8'));
const product=prior.sourceFiles.filter(f=>!f.path.includes('/__tests__/')&&!f.path.startsWith('tests/'));
if(product.some(f=>sha(fs.readFileSync(path.join(W,f.path)))!==f.sha256))throw Error('Product changed since cloud-reviewed HOLD draft');
const numstat=git(['diff','--numstat','HEAD']).toString().trim().split('\n').filter(Boolean).map(line=>{const[a,d,p]=line.split('\t');return{path:p,added:+a,removed:+d};});
for(const row of status.filter(s=>s.startsWith('??'))){const file=row.slice(3);numstat.push({path:file,added:fs.readFileSync(path.join(W,file),'utf8').trimEnd().split('\n').length,removed:0});}
const nonFixture=numstat.filter(r=>!(/\/fixtures\/.*\.(json|txt)$/.test(r.path))).reduce((n,r)=>n+r.added+r.removed,0);
const oraclePath='packages/simulation/src/__tests__/fixtures/p7e-e2-main-baseline.json',oracleBytes=fs.statSync(path.join(W,oraclePath)).size;
const metadata={status:'HOLD',phase:'d1b-r1-path-diff',cause:'ENOBUFS in newly authored execFileSync git wrapper: default buffer too small for existing E2 oracle',
  head,tree,base,branch,requestedRemoteRef:'refs/heads/'+branch,remoteRefExists:remote.length>0,remoteReadback:remote,model:'gpt-6.1-sol',effort:'xhigh',
  changedPaths:paths.length,nonFixtureChangedLines:nonFixture,sourceFiles:sources,productFilesPreserved:product.length,
  fixtureHashesMatched:fixtureRows.filter(r=>r.matches).length,fixtureHashesTotal:fixtureRows.length,oracleBytes,
  snapshotBytes:snapshot.length,snapshotSha256:sha(snapshot),oldHoldPreserved:true,cloudPatchApplied:true,goldenTests:4,
  focused:null,typecheck:null,lint:null,gates:null,smoke:null,firstDownloadBytes:null,d306Bytes:null,commitRun:false,pushRun:false,utc:new Date().toISOString()};
put('RESULTS.json',JSON.stringify(metadata,null,2));
put('REPORT.md',`# P7-DESC D1b Release1 — HOLD in path-diff evidence helper

Head/base: ${head}
Committed tree: ${tree}
Local branch: ${branch}
Requested remote ref: refs/heads/${branch}; ${remote?'exists: '+remote:'not created (ls-remote returned no matching ref)'}.
Builder: gpt-6.1-sol, xhigh.
Release: e7941b65c441a88a338b275926cb85394432fcb4, extending d482f518066f279a0cf979f3cfee65a8a74d21de.
Delivery: C:/Users/ADMIN/.t3/local-drafts/p7desc-d1/delivery-d1b/release-1/.

## Cause and concrete next release

R run:d1b-r1-path-diff exited1. The newly authored packages/simulation/src/__tests__/fixtures/p7desc-d1-path-diff.ts:16 uses execFileSync('git',...) with its default output buffer. At line73 it reads the existing E2 oracle (${oracleBytes} bytes); Node reports spawnSync git ENOBUFS. This is an evidence-helper buffer error, not a fixture hash mismatch. The runner created release-1/runner/HOLD.txt. Release1 allows another same-kind current shape/version pin without HOLD; this infrastructure error is outside that exception, so no retry or code edit followed.

1. proposed-buffer-fix.patch is the exact un-applied one-line change: add maxBuffer:5000000 to that execFileSync call. It changes only the Git-read buffer, no assertion, timeout, measurement cap or source fixture. A next release can apply it and resume verification in a new runner directory, preserving both existing HOLD.txt files. Do not regenerate society-v19, golden or the snapshot; all are already generated once. The failed verifier writes the proof/manifest only at its end, so neither output exists yet.

The helper mistake is mine. The production draft remains byte-identical to the draft the Orchestrator reviewed in the cloud (${product.length} product files checked against the preceding HOLD packet). It was not changed during Release1.

## What actually ran

| Stage | Actual result | Evidence |
|---|---|---|
| Retained draft preflight | All77 prior working files matched; snapshot2285088 B unchanged; original HOLD preserved; proper91-entry runner allowlist | preflight.json; prepare-d1b-r1.cjs |
| Released cloud patch | Five test-only files applied, exit0; original BOM/line endings retained | cloud-fix.patch; runner/d1b-r1-cloud-fix.txt |
| society-v19 generator | Ten files created once; ten released hashes matched during generation, exit0 | runner/d1b-r1-fixtures.txt |
| Golden preservation | Old golden moved intact into base-catalog-golden.json; no data deleted | runner/d1b-r1-preserve-golden.txt |
| Repository production golden generator/test | New golden produced once by make-catalog-golden.ts;4/4 tests, exit0 | runner/d1b-r1-golden.txt |
| Path-diff verify | exit1, ENOBUFS reading the existing E2 oracle; no proof/manifest written | runner/d1b-r1-path-diff.txt; runner/HOLD.txt |
| Existing generated-file hashes | ${metadata.fixtureHashesMatched}/${fixtureRows.length} expected LF-normalized hashes match, recorded by packet inventory only | fixture-hashes.json |
| Focused GREEN, typecheck, lint, gates, full smoke, first-download and D306 bytes | NOT RUN after HOLD | No PASS claim |
| Commit / push / PR | NOT RUN | Head remains base; new remote branch absent |

The previous ordinary HOLD is unchanged at delivery-d1b/runner/HOLD.txt (SHA256 ${preflight.oldHoldSha256}); the new HOLD is retained in this folder's runner/. The captured snapshot was not rerun or rewritten: ${sha(snapshot)}. Its full raw witness and manifest are included for relay. Generation followed the repository's version-only generator pattern from p7e-e1-path-diff.ts for society fixtures; the repository's own runCatalogScenario generator produced the refreshed golden. Old v1..v18 input fixtures and prior generator/E2 oracles were not edited.

## Post-RED edits explicitly released by Release1

1. packages/ui/src/__tests__/v16-load.test.ts:12,62: old13-key E1_NTR -> append strayed:false; expected NPC with ntr/body -> append the independently allocated fresh condition literal. The analogous drafted v17-load.test.ts:12,34 additions are now released. Historical inputs stay historical.
2. packages/simulation/src/__tests__/npc-interaction-imports.test.ts:160: envelope(candidate,18) -> envelope(candidate,19) for malformed CURRENT player action logs; exact INVALID assertion retained.
3. packages/core/src/world/__tests__/npc-generator.test.ts:217: retain old ad57befafbe267dd2d858310d530ac670c5eef8c4d90432be2f750803b37ca14 hash by restoring only old appearance lists; add new ffd3d216d249816c552bf9418caa1a1d310f88a5afc9f48859a00d60c4cbc361 hash. No old hash was removed.
4. Type-only changes: fixtures/p7e-e2-path-diff.ts:119 const input -> const input:string; v18-load.test.ts:31 result.next.npcs -> result.next.npcs as core.WorldNpc[]. No assertion changed. No RED rerun occurred, as instructed.

These pin changes occurred after RED under the exact release above. No additional same-kind pin was changed during Release1. cloud-fix.patch provides byte-exact before/after context. The malformed previous runner config had a PowerShell-wrapped allowlist; the newly required config uses the same91 paths as a proper array, without touching the original config/HOLD.

FINAL.patch is the entire current incomplete working delta from base, including untracked allowed files. RED.patch is the preserved pre-product evidence from the original attempt. Current non-fixture changed lines: ${nonFixture} (added+removed, excluding fixture JSON/text). No result beyond the actual runs above is asserted. No install, new branch/worktree, cleanup, force push or merge occurred; old branches/environments retained, reclaimed0 B. Every delivery file is below5000000 B; no trace.zip is included. SHA256SUMS.txt covers this packet.`);
put('README.md',`# D1b Release1 HOLD packet

Read REPORT.md for the buffer failure and the single release decision. proposed-buffer-fix.patch is concrete and un-applied. No code or runner retry after HOLD. Head ${head}; requested refs/heads/${branch} is absent.

Raw runner logs, both binding briefs, exact cloud patch, expected and observed fixture hashes, immutable capture, preserved old golden, RED.patch, current FINAL.patch, config and source provenance are included. The old HOLD remains in the parent packet; the new HOLD is also copied here. No GREEN/commit/push claim.

Next action (under1 minute): relay this folder to carry-over/p7desc-d1b-local/release-1/ and release the one-line buffer fix with a fresh runner directory.`);
const files=[];function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())walk(p);else files.push(path.relative(out,p).split(path.sep).join('/'));}}walk(out);
for(const file of files){if(fs.statSync(path.join(out,file)).size>=5_000_000)throw Error('Oversized '+file);if(path.basename(file)==='trace.zip')throw Error('Trace in packet');}
const sums=files.filter(f=>f!=='SHA256SUMS.txt').sort().map(f=>sha(fs.readFileSync(path.join(out,f)))+'  '+f).join('\n');put('SHA256SUMS.txt',sums);
for(const line of sums.split('\n')){const[hash,file]=line.split('  ');if(sha(fs.readFileSync(path.join(out,file)))!==hash)throw Error('Checksum '+file);}
console.log(JSON.stringify({status:metadata.status,head,remoteRefExists:metadata.remoteRefExists,fixtureHashesMatched:metadata.fixtureHashesMatched,fixtureHashesTotal:fixtureRows.length,oracleBytes,changedPaths:paths.length,nonFixtureChangedLines:nonFixture,files:files.filter(f=>f!=='SHA256SUMS.txt').length+1,largestBytes:Math.max(...files.map(f=>fs.statSync(path.join(out,f)).size))},null,2));
