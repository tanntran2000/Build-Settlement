module.exports=c=>{
 const {fs,path,run,delivery,root,check,npx}=c;
 c.append('Functional clone count only; no performance timing, profiling or measured perf run.\n');
 run(process.execPath,[path.join(delivery,'../count-post-task1.mjs'),path.join(delivery,'task2/post-task1-clones.json')]);
 const baseline=JSON.parse(fs.readFileSync(path.join(delivery,'task2/post-task1-clones.json'),'utf8'));
 const file=path.join(root,'packages/simulation/src/__tests__/end-week-checks.test.ts');
 const source=fs.readFileSync(file,'utf8');
 const marker='const POST_TASK1_END_WEEK_CLONES = 0;';
 check(source.split(marker).length===2,'Single baseline literal placeholder');
 fs.writeFileSync(file,source.replace(marker,'const POST_TASK1_END_WEEK_CLONES = '+baseline.postTask1CloneCount+';'),'utf8');
 fs.copyFileSync(file,path.join(delivery,'task2/red-test.ts.txt'));
 c.append(`Post-Task-1 clones: ${baseline.postTask1CloneCount}; NPCs: ${baseline.npcCount}; expected after Task 2: ${baseline.expectedTask2CloneCount}\n`);
 const result=npx(['vitest','run','packages/simulation/src/__tests__/end-week-checks.test.ts'],{expectedExit:1});
 check(/1 failed\s*\|\s*9 passed/.test(require('node:util').stripVTControlCharacters(result.stdout)),'Exactly the one clone-count test fails; nine safety/count tests pass');
};
