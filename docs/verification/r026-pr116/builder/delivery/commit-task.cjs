module.exports=c=>{
 const {fs,path,git,check,write,delivery,root,phase}=c;
 const task=phase.split('/')[0];
 const task1=['packages/simulation/src/character-life-command.ts','packages/simulation/src/tile-trial.ts','packages/simulation/src/world-npc.ts','packages/simulation/src/tile-trial-apply.ts','packages/simulation/src/world-npc-apply.ts','packages/simulation/src/__tests__/end-week-checks.test.ts','packages/simulation/src/__tests__/character-life-command.test.ts'];
 const files=task==='task1'?task1:['packages/simulation/src/character-life-command.ts','packages/simulation/src/npc-life-week.ts','packages/simulation/src/__tests__/end-week-checks.test.ts'];
 const status=c.run('git',['status','--porcelain=v1']).stdout.replace(/\r?\n$/, '');
 check(status.split('\n').every(row=>files.includes(row.slice(3))),'Only task allowlisted changes');
 c.run('git',['diff','--no-ext-diff','--no-color']);
 git('add','--',...files);
 const stagedTree=git('write-tree');
 const message=task==='task1'?'perf(simulation): validate each Character Life command once on input':'perf(simulation): reuse the End Week copy for NPC life';
 write(task+'/commit-message.txt',message+'\n');
 git('commit','-F',path.join(delivery,task+'/commit-message.txt'));
 check(git('rev-parse','HEAD^{tree}')===stagedTree,'Committed tree equals staged verified implementation');
 for(const file of files){const blob=c.run('git',['show','HEAD:'+file]).stdout;check(!Buffer.from(blob,'utf8').includes(13),'Committed blob CR bytes=0: '+file);}
 check(git('status','--porcelain=v1')==='','Clean committed worktree');
 const head=git('rev-parse','HEAD'),tree=git('rev-parse','HEAD^{tree}');
 write(task+'/committed-head.json',JSON.stringify({head,tree,parent:c.head,files},null,2)+'\n');
 fs.appendFileSync(path.join(delivery,'progress.md'),`\n${task==='task1'?'Task 1':'Task 2'}: complete (commits ${c.head}..${head}; GREEN npx vitest run packages/simulation, see ${task}/green.txt; tree ${tree}).\n`);
};
