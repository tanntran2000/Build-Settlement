const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process'),{createHash}=require('node:crypto');
const root=process.argv[2],out=__dirname,sha=bytes=>createHash('sha256').update(bytes).digest('hex'),head=JSON.parse(fs.readFileSync(path.join(out,'head.json'),'utf8'));
const drop=['red.raw.json','red-corrected.raw.json','unit.raw.json','main-engine.cjs','trial-engine.cjs','timing-main-input.json','command-full.txt','week-full.txt','running-jobs.json',
 'apply-core.cjs','apply-visits.cjs','apply-husband.cjs','apply-join.cjs','apply-bot.cjs','commit.cjs','commit-red.cjs','git-do.cjs','prepare-red.cjs','step.cjs','push.cjs'];
let removed=0,reclaimed=0;for(const name of drop){const target=path.resolve(out,name);assert(target.startsWith(out+path.sep));if(fs.existsSync(target)){assert(fs.lstatSync(target).isFile());reclaimed+=fs.statSync(target).size;fs.unlinkSync(target);removed++;}}
const first=path.join(out,'unit-first-summary.json');if(fs.existsSync(first)){
 const data=JSON.parse(fs.readFileSync(first,'utf8'));if(Array.isArray(data.files)){const oldSize=fs.statSync(first).size;
  fs.writeFileSync(first,JSON.stringify({total:data.total,passed:data.passed,failed:data.failed,pending:data.pending,files:data.files.length,failures:data.files.filter(f=>f.failed||f.status!=='passed')},null,2)+'\n');reclaimed+=oldSize-fs.statSync(first).size;}
}
const oldPackets=[];for(const name of ['step-0','step-0-r2']){
 const previous=path.join(out,'..',name),lines=fs.readFileSync(path.join(previous,'SHA256SUMS.txt'),'utf8').trim().split(/\r?\n/);
 for(const line of lines){const match=/^([a-f0-9]{64})  (.+)$/.exec(line);assert(match);assert.equal(sha(fs.readFileSync(path.join(previous,match[2]))),match[1],name+'/'+match[2]);}
 oldPackets.push({packet:name,filesVerified:lines.length,unchanged:true});
}
function git(args){const r=spawnSync('git',args,{cwd:root,shell:false,encoding:'utf8',maxBuffer:16*1024*1024});assert.equal(r.status,0,r.stderr);return r.stdout.trim();}
assert.equal(git(['rev-parse','HEAD']),head.head);assert.equal(git(['rev-parse','HEAD^{tree}']),head.tree);assert.equal(git(['branch','--show-current']),'feat/wander-rules');assert.equal(git(['status','--porcelain']),'');
const entries=fs.readdirSync(out,{withFileTypes:true}).filter(e=>!['SHA256SUMS.txt','packet-validation.json'].includes(e.name));
for(const entry of entries){assert(entry.isFile(),'Unexpected directory: '+entry.name);const bytes=fs.readFileSync(path.join(out,entry.name));assert(bytes.length<=5000000,entry.name);
 const text=bytes.toString('utf8');assert(!/\b[A-Za-z]:[\\/]|\/(?:Users|home)\//.test(text),'Machine path: '+entry.name);
 assert(!/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/.test(text),'Email: '+entry.name);
 assert(!/\b(?:sk-[A-Za-z0-9]{20,}|gh[pousr]_[A-Za-z0-9]{20,})|-----BEGIN [A-Z ]*PRIVATE KEY-----/.test(text),'Secret: '+entry.name);
 assert(!/trace\.zip|\.raw\.json$/.test(entry.name));
}
const prior=fs.existsSync(path.join(out,'packet-validation.json'))?JSON.parse(fs.readFileSync(path.join(out,'packet-validation.json'),'utf8')):null;
const validation={utc:new Date().toISOString(),head:head.head,tree:head.tree,worktreeClean:true,branch:'feat/wander-rules',oldPackets,
 payloadFiles:entries.length+1,noMachinePaths:true,noEmailOrSecretMarkers:true,noFileOverFiveMB:true,noBuildFolders:true,noFullJsonTestReports:true,noRawMarketDumps:true,
 temporaryFilesRemoved:removed+(prior?.temporaryFilesRemoved??0),temporaryBytesRemoved:reclaimed+(prior?.temporaryBytesRemoved??0)};
fs.writeFileSync(path.join(out,'packet-validation.json'),JSON.stringify(validation,null,2)+'\n');
const names=fs.readdirSync(out).filter(name=>name!=='SHA256SUMS.txt').sort();fs.writeFileSync(path.join(out,'SHA256SUMS.txt'),names.map(name=>sha(fs.readFileSync(path.join(out,name)))+'  '+name).join('\n')+'\n');
console.log(JSON.stringify({...validation,checksumFiles:names.length}));
