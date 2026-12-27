const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const root=fs.realpathSync(process.argv[2]),out=__dirname,info=JSON.parse(fs.readFileSync(path.join(out,'inventory.json'),'utf8')),index=path.join(out,'.restore-check-index');
function git(args,temp=false){const r=spawnSync('git',args,{cwd:root,shell:false,encoding:'utf8',maxBuffer:32*1024*1024,env:{...process.env,...(temp?{GIT_INDEX_FILE:index}:{})}});assert.equal(r.status,0,r.stderr);return r.stdout.trim();}
assert.equal(git(['rev-parse','HEAD']),info.base);assert.equal(git(['diff','--cached','--name-only']),'');
assert.deepEqual(git(['ls-files','--others','--exclude-standard']).split('\n').filter(Boolean).sort(),[...info.added].sort());
try{git(['read-tree',info.base],true);git(['add','--',...info.tracked,...info.added],true);assert.equal(git(['write-tree'],true),info.tree);}finally{if(fs.existsSync(index))fs.unlinkSync(index);}
const patchProof=JSON.parse(fs.readFileSync(path.join(out,'patch-verification.json'),'utf8'));assert.equal(patchProof.tree,info.tree);assert(patchProof.reproducesTree);
git(['restore','--source=HEAD','--staged','--worktree','--',...info.tracked]);
for(const relative of info.added){const target=path.resolve(root,relative);assert(target.startsWith(root+path.sep));assert(fs.lstatSync(target).isFile());fs.unlinkSync(target);}
const head=git(['rev-parse','HEAD']),tree=git(['rev-parse','HEAD^{tree}']),branch=git(['branch','--show-current']),status=git(['status','--porcelain']);
assert.equal(head,info.base);assert.equal(tree,'95d9a2a3856bd8a6e1a9aee50a099aa5fc2082c9');assert.equal(branch,'');assert.equal(status,'');
fs.writeFileSync(path.join(out,'restoration.json'),JSON.stringify({utc:new Date().toISOString(),head,tree,detached:branch==='',porcelain:status,trackedRestored:info.tracked.length,newFilesRemovedByName:info.added.length,auxiliaryWorktreeRetained:true,commitsCreated:0,branchesCreated:0,pushes:0,prs:0},null,2)+'\n');
console.log(JSON.stringify({head,tree,detached:true,porcelain:status,trackedRestored:info.tracked.length,newFilesRemovedByName:info.added.length}));
