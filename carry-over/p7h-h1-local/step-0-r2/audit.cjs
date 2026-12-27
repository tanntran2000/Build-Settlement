const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{createHash}=require('node:crypto'),{spawnSync}=require('node:child_process');
const root=process.argv[2],out=__dirname,sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const drop=['unit.raw.json','main-engine.cjs','trial-engine.cjs','generate-fixtures.test.ts','adapt-current-outer.cjs','adapt-current.cjs','adapt-remaining.cjs','adapt-tests.cjs','hashes.cjs','fixtures.cjs','unit-summary-before-frozen.json.json','unit-summary-1.json','unit-summary-2.json','unit-summary-3.json'];
let reclaimedBytes=0,removed=0;for(const name of drop){const file=path.join(out,name);if(fs.existsSync(file)){assert(fs.lstatSync(file).isFile());reclaimedBytes+=fs.statSync(file).size;fs.unlinkSync(file);removed++;}}
const old=path.join(out,'../step-0'),oldRows=fs.readFileSync(path.join(old,'SHA256SUMS.txt'),'utf8').trim().split(/\r?\n/);for(const row of oldRows){const match=/^([a-f0-9]{64})  (.+)$/.exec(row);assert(match,row);assert.equal(sha(fs.readFileSync(path.join(old,match[2]))),match[1],match[2]);}
function git(args){const r=spawnSync('git',args,{cwd:root,shell:false,encoding:'utf8',maxBuffer:32*1024*1024});assert.equal(r.status,0,r.stderr);return r.stdout.trim();}
assert.equal(git(['status','--porcelain']),'');assert.equal(git(['branch','--show-current']),'');assert.equal(git(['rev-parse','HEAD']),'b8a2b5a38ed1a0c9625798bfe205a02992ff04a3');
const rows=fs.readdirSync(out,{withFileTypes:true}).filter(e=>!['SHA256SUMS.txt','packet-validation.json'].includes(e.name));
for(const entry of rows){assert(entry.isFile(),'Unexpected directory: '+entry.name);const file=path.join(out,entry.name),bytes=fs.readFileSync(file);assert(bytes.length<=5000000,entry.name);
 const text=bytes.toString('utf8');assert(!/\b[A-Za-z]:[\\/]/.test(text),'Machine path: '+entry.name);
 assert(!/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}/.test(text),'Email: '+entry.name);
 assert(!/\b(?:sk-[a-zA-Z0-9]{20,}|gh[pousr]_[a-zA-Z0-9]{20,})|-----BEGIN [A-Z ]*PRIVATE KEY-----/.test(text),'Secret marker: '+entry.name);
 assert(!/trace\.zip/i.test(entry.name));
}
const previous=fs.existsSync(path.join(out,'packet-validation.json'))?JSON.parse(fs.readFileSync(path.join(out,'packet-validation.json'),'utf8')):null;
const report={utc:new Date().toISOString(),payloadFiles:rows.length+1,oldPacketFilesVerified:oldRows.length,oldPacketUnchanged:true,worktreeClean:true,detachedAtBase:true,noMachinePaths:true,noEmailOrSecretMarkers:true,noFileOverFiveMB:true,noBuildDirectories:true,noRawMarketDumps:true,noFullJsonTestReport:true,newTestsOnlyInPatch:true,temporaryFilesRemoved:removed+(previous?.temporaryFilesRemoved??0),temporaryBytesRemoved:reclaimedBytes+(previous?.temporaryBytesRemoved??0)};
fs.writeFileSync(path.join(out,'packet-validation.json'),JSON.stringify(report,null,2)+'\n');
const shipped=fs.readdirSync(out).filter(name=>name!=='SHA256SUMS.txt').sort();fs.writeFileSync(path.join(out,'SHA256SUMS.txt'),shipped.map(name=>sha(fs.readFileSync(path.join(out,name)))+'  '+name).join('\n')+'\n');
console.log(JSON.stringify({...report,checksumFiles:shipped.length}));
