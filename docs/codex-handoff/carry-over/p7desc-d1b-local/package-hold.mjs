// HOLD packet only: read Git/files; write local evidence, never repository files.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const out=path.dirname(fileURLToPath(import.meta.url)),W='C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b';
const base='118ab4ff6ac91b7fc6c10ddea3069debed41632e',branch='feat/p7desc-d1b-condition-state';
const sha=b=>createHash('sha256').update(b).digest('hex');
const git=(args,expected=0)=>{const r=spawnSync('git',args,{cwd:W,maxBuffer:30_000_000});if(r.status!==expected)throw Error(r.stderr.toString());return r.stdout;};
const put=(name,text)=>fs.writeFileSync(path.join(out,name),text.trimEnd(),'utf8');
const head=git(['rev-parse','HEAD']).toString().trim(),tree=git(['rev-parse','HEAD^{tree}']).toString().trim();
const remote=git(['ls-remote','--heads','origin',branch]).toString().trim();
const status=git(['status','--porcelain=v1','-z','--untracked-files=all']).toString().split('\0').filter(Boolean);
const allow=JSON.parse(fs.readFileSync(path.join(out,'allowlist.json'),'utf8'));
const paths=status.map(s=>s.slice(3));if(paths.some(p=>!allow.includes(p)))throw Error('Out-of-allowlist path');
const untracked=status.filter(s=>s.startsWith('??')).map(s=>s.slice(3));
const patch=[git(['diff','--binary','--full-index','HEAD'])];
for(const file of untracked)patch.push(git(['diff','--no-index','--binary','--full-index','--','NUL',file],1));
fs.writeFileSync(path.join(out,'FINAL.patch'),Buffer.concat(patch));
fs.copyFileSync(path.resolve(out,'../p7desc-d1b-run.json'),path.join(out,'p7desc-d1b-run.json'));
fs.copyFileSync(path.join(out,'runner/HOLD.txt'),path.join(out,'HOLD.txt'));
const snapshotPath='packages/core/src/condition/__tests__/fixtures/generator-v18.json';
const manifestPath='packages/core/src/condition/__tests__/fixtures/generator-v18.manifest.json';
const snapshot=fs.readFileSync(path.join(W,snapshotPath)),manifest=JSON.parse(fs.readFileSync(path.join(W,manifestPath),'utf8'));
if(sha(snapshot)!=='452bc0dd1a811f2d061ff299ede6000c62e4faaf8f41ee6c8ec30553e121b5ab'||manifest.capture.exitCode!==0)throw Error('Capture changed');
fs.mkdirSync(path.join(out,'base-witness'),{recursive:true});
fs.writeFileSync(path.join(out,'base-witness/generator-v18.json'),snapshot);
fs.copyFileSync(path.join(W,manifestPath),path.join(out,'base-witness/generator-v18.manifest.json'));
const sourceFiles=paths.map(file=>{const b=fs.readFileSync(path.join(W,file));return{path:file,bytes:b.length,sha256:sha(b),lfSha256:sha(b.toString('utf8').replace(/\r\n/g,'\n')),lineEndings:b.includes(Buffer.from('\r\n'))?'CRLF':'LF',bom:b.subarray(0,3).equals(Buffer.from([239,187,191]))};});
const stats=git(['diff','--numstat','HEAD']).toString().trim().split('\n').filter(Boolean).map(line=>{const[a,d,p]=line.split('\t');return{path:p,added:+a,removed:+d};});
for(const p of untracked)stats.push({path:p,added:fs.readFileSync(path.join(W,p),'utf8').trimEnd().split('\n').length,removed:0});
const nonFixture=stats.filter(row=>!(/\/fixtures\/.*\.(json|txt)$/.test(row.path))).reduce((sum,row)=>sum+row.added+row.removed,0);
const metadata={status:'HOLD',reason:'Required exact UI helper shape pins absent from BEFORE-AFTER.md',head,tree,base,branch,
  requestedRemoteRef:'refs/heads/'+branch,remoteRefExists:remote.length>0,remoteReadback:remote,model:'gpt-6.1-sol',effort:'xhigh',
  sourceFiles,changedPaths:paths.length,nonFixtureChangedLines:nonFixture,capture:{rows:700,samplePins:4,bytes:snapshot.length,sha256:sha(snapshot),occupiedSha256:manifest.occupiedSha256,exitCode:0},
  red:{state:{failed:66,passed:0},upgradeAndUi:{failed:18,passed:0},pins:{filesFailed:45,failed:234,passed:885,total:1119}},
  green:null,gates:null,smoke:null,firstDownloadBytes:null,d306Bytes:null,fixtureRefreshRun:false,commitRun:false,pushRun:false,utc:new Date().toISOString()};
put('RESULTS.json',JSON.stringify(metadata,null,2));
const evidence=[];for(const file of ['packages/ui/src/__tests__/v16-load.test.ts','packages/ui/src/__tests__/v17-load.test.ts']){
  const old=git(['show',base+':'+file]).toString().split('\n'),current=fs.readFileSync(path.join(W,file),'utf8').replace(/\r\n/g,'\n').split('\n');
  evidence.push(file+' at base '+base);for(let i=0;i<old.length;i++)if(old[i].includes("lastTier: 'pure'")||old[i].includes('Object.assign(npc, { ntr:'))evidence.push((i+1)+': '+old[i]);
  evidence.push('Current draft additions');for(let i=0;i<current.length;i++)if(current[i].includes('strayed: false')||current[i].includes('condition: {'))evidence.push((i+1)+': '+current[i]);
}put('unlisted-pins.txt',evidence.join('\n'));
put('REPORT.md',`# P7-DESC D1b — HOLD before GREEN

Head and base: ${head}
Committed tree: ${tree}
Local branch: ${branch}
Requested remote ref: refs/heads/${branch}; ${remote?'exists: '+remote:'not created (git ls-remote returned no matching ref)'}.
Builder: gpt-6.1-sol, xhigh.
Delivery: C:/Users/ADMIN/.t3/local-drafts/p7desc-d1/delivery-d1b/.

## Blocking pin inventory gap

The binding release d482f518066f279a0cf979f3cfee65a8a74d21de says: “a pin not in your BEFORE-AFTER.md is a HOLD”. The existing exact expected helper in packages/ui/src/__tests__/v16-load.test.ts still pins the old 13-key E1_NTR at lines10–12 and a final NPC with only ntr/body at line62. The expected v19 result must append strayed:false and a fresh condition. BEFORE-AFTER.md lines63–66 list only that file's four ruleset literals; its path inventory line275 also describes only ruleset/envelope assertions. It does not release these two shape pins. No GREEN was attempted against the incomplete expectation.

The analogous v17-load.test.ts ZERO tail and expected() additions are already present in the uncommitted draft (lines12 and34). I applied them while adapting current expected shapes; the exact inventory gap was identified during source review. Those draft changes are preserved for review, not committed or pushed. Its BEFORE-AFTER entries at67–71 likewise cover only version literals. unlisted-pins.txt records exact base source and current draft evidence.

## One release decision needed

1. Extend BEFORE-AFTER.md and release the exact final expected-shape additions in both UI tests: v16-load E1_NTR gains strayed:false and expected() appends independently allocated fresh condition after body; v17-load ZERO/expected() receives the same additions already drafted. Historical input constructors continue to strip condition, and frozen old fixture bytes remain untouched. Resume using the existing branch/worktree and immutable capture, with a new runner label/directory explicitly released for the HOLD. Do not recapture the snapshot or delete the HOLD automatically.

## Actual execution evidence

| Stage | Observed result | Evidence |
|---|---|---|
| Base generator and occupied v18 capture | exit0 at exact base/tree; 700 acquisition rows +4 sample keys; ${snapshot.length} B | runner/d1b-base-capture.txt; base-witness/ |
| Occupied base preconditions | Two adult owned NPCs, nonzero body/NTR; valid pending refusal, planned encounter and seeded raised open auction all passed base guards | capture-generator-v18.test.ts in RED.patch; immutable occupiedV18 section |
| State RED | 66/66 fail for absent exports, fields and wider looks; expected-RED runner exit0 | runner/d1b-state-red.txt |
| Upgrade/UI RED | 18/18 fail for missing upgradeV18Session/V18_RULESET; expected-RED runner exit0 | runner/d1b-upgrade-red.txt |
| Released pin RED | 45 files fail; 234 failed /885 passed of1119; expected-RED runner exit0; includes missing new v19 fixtures | runner/d1b-pins-red.txt |
| GREEN, typecheck, lint, build, gates and smoke | NOT RUN after the pin inventory gap was found | No PASS claim |
| First-download / D306 size | NOT RUN | null in RESULTS.json |
| Commit / push / PR | NOT RUN | HEAD remains the merged D1a base; new remote ref absent |

Snapshot SHA-256: ${sha(snapshot)}. Occupied witnesses SHA-256: ${manifest.occupiedSha256}. The capture manifest was finalized with exit0 and the runner-log hash only after the capture command completed. The snapshot bytes were never modified. The occupied fixtures share the snapshot's occupiedV18 section to stay within the exact allowlist. All production files equalled the base during capture.

RED.patch preserves tests/pins/support before product edits. FINAL.patch preserves the current incomplete, untested working delta including three untracked product files; it is not a final implementation or ready to merge. RESULTS.json records all ${paths.length} paths and file hashes, formats and byte sizes. The current non-fixture change count is ${nonFixture} lines (added+removed, excluding fixture JSON/text). New condition/rules/invariants, wider appearance data, strict v18 upgrade, frozen v17 bridge and load routes have been drafted. The missing v16 expected pins are unchanged. society-v19 generation, the golden refresh/path-diff script/report and final validation remain undone. No claim that the draft compiles or passes is made.

No install, new worktree, cleanup, test timeout or cap change. Old branches and all retained environments remain for recovery; reclaimed0 B. No passing trace.zip was copied. Each delivery file is below5000000 B and SHA256SUMS.txt covers the packet. The HOLD is stored in runner/HOLD.txt and at the delivery root; no further runner attempt is authorized until release.`);
put('README.md',`# D1b HOLD packet

Read REPORT.md for the single pin-inventory release decision. HEAD ${head}; requested refs/heads/${branch} is absent. No commit/push or GREEN validation.

RED.patch is the pre-product proof; FINAL.patch is the incomplete working delta including new files. base-witness/ contains the immutable 700+4 generator rows and occupied v18 witnesses. runner/ contains raw commands, stdout/stderr, exit codes and UTC times. RESULTS.json pins source formats/hashes and unrun stages. Authoring helpers are actual local inputs, not extra test wrappers. HOLD.txt prevents another runner attempt.

Next action (under1 minute): relay this folder to carry-over/p7desc-d1b-local/ and issue the explicit pin addendum before resuming.`);
const files=[];function walk(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,entry.name);if(entry.isDirectory())walk(p);else files.push(path.relative(out,p).split(path.sep).join('/'));}}walk(out);
for(const file of files){if(fs.statSync(path.join(out,file)).size>=5_000_000)throw Error('Oversized '+file);if(path.basename(file)==='trace.zip')throw Error('Trace in packet');}
const sums=files.filter(file=>file!=='SHA256SUMS.txt').sort().map(file=>sha(fs.readFileSync(path.join(out,file)))+'  '+file).join('\n');put('SHA256SUMS.txt',sums);
for(const line of sums.split('\n')){const [hash,file]=line.split('  ');if(sha(fs.readFileSync(path.join(out,file)))!==hash)throw Error('Checksum '+file);}
console.log(JSON.stringify({status:metadata.status,head,tree,remoteRefExists:metadata.remoteRefExists,changedPaths:paths.length,nonFixtureChangedLines:nonFixture,files:files.length+1,totalBytes:files.reduce((sum,f)=>sum+fs.statSync(path.join(out,f)).size,0)+fs.statSync(path.join(out,'SHA256SUMS.txt')).size,largestBytes:Math.max(...files.map(f=>fs.statSync(path.join(out,f)).size))},null,2));
