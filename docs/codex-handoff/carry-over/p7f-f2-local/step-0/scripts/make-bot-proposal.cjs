const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process');
const index=path.join(__dirname,'bot-proposal.index'),env={...process.env,GIT_INDEX_FILE:index};
function git(args,input){const r=spawnSync('git',args,{shell:false,encoding:'utf8',env,input});if(r.status!==0)throw Error(`git ${args[0]} exit ${r.status}`);return r.stdout.trim();}
git(['read-tree','HEAD']);
for(const name of ['commands','run']){
 const source=fs.readFileSync(path.join(__dirname,`bot-focused-${name}.ts`),'utf8').replace(/\r\n/g,'\n');
 const blob=git(['hash-object','-w','--stdin'],source);
 git(['update-index','--cacheinfo',`100644,${blob},packages/simulation/src/__tests__/guard-bot/${name}.ts`]);
}
fs.writeFileSync(path.join(__dirname,'bot-proposal.patch'),git(['diff','--cached','--binary','HEAD','--','packages/simulation/src/__tests__/guard-bot'])+'\n');
fs.unlinkSync(index);console.log('Proposal only: bot-proposal.patch; no tracked file or real index changed.');
