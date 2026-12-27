const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process'),{createHash}=require('node:crypto');
const root=process.argv[2],out=__dirname,info=JSON.parse(fs.readFileSync(path.join(out,'inventory.json'),'utf8')),index=path.join(out,'.verify-index');
function git(args,temp=true){const r=spawnSync('git',args,{cwd:root,shell:false,encoding:'utf8',maxBuffer:32*1024*1024,env:{...process.env,...(temp?{GIT_INDEX_FILE:index}:{})}});assert.equal(r.status,0,r.stderr);return r.stdout.trim();}
try{
 git(['read-tree',info.base]);git(['apply','--cached','--check',path.join(out,'trial.patch')]);git(['apply','--cached',path.join(out,'trial.patch')]);
 const tree=git(['write-tree']);assert.equal(tree,info.tree);
 const sinceFrozen=git(['diff-tree','--no-commit-id','--name-only','-r','51749a8295e637b88c6676538fc6f83f46b58ac7',tree],false).split('\n').filter(Boolean);
 assert.deepEqual(sinceFrozen,['packages/simulation/src/__tests__/wander-join.test.ts']);
 const result={base:info.base,tree,patchSha256:createHash('sha256').update(fs.readFileSync(path.join(out,'trial.patch'))).digest('hex'),appliesToBase:true,reproducesTree:true,
  frozenProductTree:'51749a8295e637b88c6676538fc6f83f46b58ac7',changedSinceFrozen:sinceFrozen,productAndGuardSourceUnchanged:true};
 fs.writeFileSync(path.join(out,'patch-verification.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
}finally{if(fs.existsSync(index))fs.unlinkSync(index);}
