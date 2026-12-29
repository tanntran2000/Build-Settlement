import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const out=path.dirname(fileURLToPath(import.meta.url));
const cases=[{
 name:'A',file:'packages/simulation/src/character-life-command.ts',
 from:'neighbours: context?.neighbours',
 to:'neighbours: new Map(next.npcs.map(npc => [npc.character.id, { friend: false, rival: false }]))',
 test:'passes same-post neighbour flags through End Week',failed:3,
},{
 name:'B',file:'packages/simulation/src/tile-trial-week.ts',
 from:'const materialPosts=s.tiles.flatMap(tile=>tile.building&&ctx?.posts[tile.id]?[{tileId:tile.id,typeId:tile.building.typeId}]:[]);',
 to:'const materialPosts=s.tiles.flatMap(tile=>tile.building&&ctx?.posts[tile.id]?ctx.posts[tile.id].members.map(()=>({tileId:tile.id,typeId:tile.building!.typeId})):[]);',
 test:'rolls Mine materials once per building',failed:1,
}];
const proof=[];
for(const row of cases){
 const clean=spawnSync('git',['diff','--exit-code','--',row.file],{shell:false,encoding:'utf8'});
 assert.equal(clean.status,0,'Temporary mutation needs unchanged source');
 const file=path.resolve(row.file),before=fs.readFileSync(file),source=before.toString('utf8');
 assert.equal(source.split(row.from).length,2,'Unique mutation anchor');
 fs.writeFileSync(path.join(out,'mutation-'+row.name+'.source.bin'),before);
 try{
  fs.writeFileSync(file,source.replace(row.from,row.to));
  const run=spawnSync(process.execPath,[path.join(out,'run.mjs'),'fix1-mutation-'+row.name,
   'npm','test','--','packages/simulation/src/__tests__/post-teams.test.ts','-t',row.test],
   {shell:false,encoding:'utf8',maxBuffer:8*1024*1024});
  process.stdout.write(run.stdout??'');process.stderr.write(run.stderr??'');
  assert.equal(run.status,1,'Mutant must fail its targeted test');
  const log=fs.readFileSync(path.join(out,'fix1-mutation-'+row.name+'.txt'),'utf8');
  assert(log.includes('AssertionError'));
  assert(new RegExp('Tests\\s+'+row.failed+' failed').test(log),'Expected targeted failure count');
 }finally{
  fs.writeFileSync(file,before);
  assert(fs.readFileSync(file).equals(before),'Restore exact source bytes');
 }
 proof.push({point:row.name,file:row.file,expectedFailures:row.failed,restored:true,
  sha256:createHash('sha256').update(before).digest('hex')});
}
fs.writeFileSync(path.join(out,'mutation-proof.txt'),JSON.stringify(proof,null,2)+'\n');
console.log(JSON.stringify({mutations:proof}));
