module.exports=c=>{
 const {fs,path,crypto,check,delivery,root}=c;
 check(crypto.createHash('sha256').update(fs.readFileSync(path.join(delivery,'../r026-wp.md'))).digest('hex')==='9e82a5285476e055a75ab62e5555071268deaca072598cec0b26de68b9e34f7e','Unchanged binding WP hash');
 const files=['packages/simulation/src/character-life-command.ts','packages/simulation/src/tile-trial.ts','packages/simulation/src/world-npc.ts','packages/simulation/src/tile-trial-apply.ts','packages/simulation/src/world-npc-apply.ts','packages/simulation/src/__tests__/end-week-checks.test.ts','packages/simulation/src/__tests__/character-life-command.test.ts'];
 const hashes=files.map(file=>{
  const actual=fs.readFileSync(path.join(root,file)),snapshot=fs.readFileSync(path.join(delivery,'task1/hold5-snapshot',file));
  const sha=crypto.createHash('sha256').update(actual).digest('hex');
  check(actual.equals(snapshot),'Byte-identical HOLD 5 snapshot: '+file+' SHA-256 '+sha);
  return {file,sha256:sha,bytes:actual.length};
 });
 c.write('task1/commit-rerun-hashes.json',JSON.stringify({utc:c.utc(),head:c.head,tree:c.tree,hashes},null,2)+'\n');
 require('./commit-task.cjs')(c);
};
