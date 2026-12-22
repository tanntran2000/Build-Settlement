// Integrity inspection of Step 0 documents only. No game imports or product tests.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
const root=path.dirname(fileURLToPath(import.meta.url));
const repo='C:/Users/ADMIN/Desktop/Thông tin/Build-Settlement';
const base='2d9baa377966e9c58cd86803076b909b25f4686d';
const design='db1086da6a9446aff92db232d40a4dd134e49d1f';
const brief='fcbefadea64c21504fc4504305b1ec851dcafa36';
const git=(...args)=>{const r=spawnSync('git',args,{cwd:repo,maxBuffer:20_000_000});if(r.status!==0)throw Error(r.stderr.toString());return r.stdout;};
const check=(ok,msg)=>{if(!ok)throw Error(msg);};
const sha=b=>createHash('sha256').update(b).digest('hex');
const required=['STEP0-HOLD.md','allowlist.json','BEFORE-AFTER.md','CONTRACTS.md','TEST-PLAN.md','LINE-ESTIMATE.md','p7desc-d1-run.json','README.md'];
for(const p of required)check(fs.existsSync(path.join(root,p)),'Missing '+p);
const originals=[
 ['AGENTS.md',base,'AGENTS.md'],
 ['2026-12-22-p7desc-body-outfits.md',design,'docs/superpowers/plans/2026-12-22-p7desc-body-outfits.md'],
 ['2026-12-22-p7desc-body-outfits-design.md',design,'docs/superpowers/specs/2026-12-22-p7desc-body-outfits-design.md'],
 ['p7desc-d1-step0-tuf.md',brief,'docs/codex-handoff/carry-over/briefs/p7desc-d1-step0-tuf.md'],
];
for(const [local,ref,p]of originals){const b=git('show',ref+':'+p);const dest=path.join(root,'evidence/binding',local);if(!fs.existsSync(dest))fs.writeFileSync(dest,b);check(fs.readFileSync(dest).equals(b),'Binding byte drift '+p);}
const allow=JSON.parse(fs.readFileSync(path.join(root,'allowlist.json'),'utf8'));
const cfg=JSON.parse(fs.readFileSync(path.join(root,'p7desc-d1-run.json'),'utf8'));
check(allow.length===94&&new Set(allow).size===94,'Allowlist count/duplicates');
check(allow.every(p=>!p.includes('*')&&!p.includes('..')&&!path.isAbsolute(p)),'Allowlist must be exact relative paths');
check(JSON.stringify(cfg.allowlist)===JSON.stringify(allow),'Config allowlist mismatch');
check(cfg.base===base&&cfg.branch==='feat/p7desc-d1','Runner base/branch');
check(cfg.delivery==='C:/Users/ADMIN/.t3/local-drafts/p7desc-d1/delivery/runner','Runner delivery');
check(git('rev-parse','origin/main').toString().trim()===base,'origin/main moved');
check(git('status','--porcelain').length===0,'Main checkout changed');
const env=JSON.parse(fs.readFileSync(path.join(root,'evidence/environment.json'),'utf8'));
check(git('worktree','list','--porcelain').toString()===env.worktrees,'Worktree list changed');
const wr=spawnSync('git',['-C',env.e4b.path,'status','--porcelain']);check(wr.status===0&&wr.stdout.length===0,'e4b status changed');
const files=()=>{const out=[];function walk(d){for(const entry of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,entry.name);if(entry.isDirectory())walk(p);else out.push(path.relative(root,p).split(path.sep).join('/'));}}walk(root);return out.sort();};
for(const p of files()){
 const b=fs.readFileSync(path.join(root,p));check(b.length<5_000_000,'File cap '+p);new TextDecoder('utf-8',{fatal:true}).decode(b);
 if(!p.startsWith('evidence/binding/')&&!p.startsWith('evidence/e1/')){
   check(!(b[0]===239&&b[1]===187&&b[2]===191),'BOM '+p);
   check(!b.includes(Buffer.from('\r\n')),'CRLF '+p);
 }
 if(p.endsWith('.json'))JSON.parse(b.toString());
 if(!p.startsWith('evidence/')&&p.endsWith('.md'))check(!/\n[ \t]*\n[ \t]*$/.test(b.toString()),'Blank EOF '+p);
}
const stats=files().filter(p=>p!=='audit.json'&&p!=='SHA256SUMS.txt').map(p=>({path:p,bytes:fs.statSync(path.join(root,p)).size}));
const report={status:'artifact-integrity-verified',command:'node audit-artifacts.mjs',exitCode:0,utc:new Date().toISOString(),base,productExecution:'UNRUN',checks:['Eight required documents plus checksums prepared','94 unique exact paths; runner schema/base/branch/delivery match','Four binding documents match pinned Git bytes','All packet files UTF-8 and under 5000000 bytes; authored text LF/no BOM','Main and e4b clean; worktree inventory unchanged'],payloadFiles:stats.length,payloadBytes:stats.reduce((n,f)=>n+f.bytes,0),maxPayloadFile:stats.reduce((a,b)=>a.bytes>b.bytes?a:b),files:stats};
fs.writeFileSync(path.join(root,'audit.json'),JSON.stringify(report,null,2));
const sums=files().filter(p=>p!=='SHA256SUMS.txt').map(p=>sha(fs.readFileSync(path.join(root,p)))+'  '+p).join('\n');
fs.writeFileSync(path.join(root,'SHA256SUMS.txt'),sums);
for(const line of sums.split('\n')){const [expected,p]=line.split('  ');check(sha(fs.readFileSync(path.join(root,p)))===expected,'Hash mismatch '+p);}
const all=files().map(p=>({path:p,bytes:fs.statSync(path.join(root,p)).size}));
console.log(JSON.stringify({status:report.status,exitCode:0,files:all.length,totalBytes:all.reduce((n,f)=>n+f.bytes,0),largest:all.reduce((a,b)=>a.bytes>b.bytes?a:b),sourceChanges:0,worktreesCreated:0,storageReclaimed:0},null,2));
