import { expect, it, vi } from 'vitest';
import { createHash } from 'node:crypto'; import { readFileSync, writeFileSync } from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const packet=path.dirname(fileURLToPath(import.meta.url)), root=process.cwd();
const data=JSON.parse(readFileSync(path.join(root,'packages/core/src/data/npc-lipstick.json'),'utf8'));
async function play(enabled:boolean) {
  vi.resetModules(); vi.doMock('@trial/lipstick-data',()=>({default:{...data,scene:{...data.scene,enabled}}}));
  const core=await import('@trial/core'), {executeCharacterLifeCommand:execute}=await import('@trial/command'), {town,populate,stock}=await import('@trial/fixture');
  expect(core.NPC_LIPSTICK.scene.enabled).toBe(enabled); const runs:string[][]=[];
  for(let seed=0;seed<40;seed++) {
    let s=town(seed); populate(s,Array(6).fill('estate-1')); s.player.actions=core.createPlayerActionLog(s.city.world.week);
    for(const n of s.npcs){n.character.relationshipToPlayer.affection=0;n.character.relationshipToPlayer.attraction=0;n.ntr=core.emptyNtr();n.condition=core.freshCondition();}
    Object.assign(stock(s),{food:1000000000,gold:1000000000,wheat:1000000000,wood:1000000000,iron:1000000000});
    const hashes:string[]=[];
    for(let week=0;week<30;week++) {
      expect(s.npcs.every(n=>!core.onRoute(s,n)&&n.condition.lipstick===null)).toBe(true);
      for(const type of ['END_WEEK','NEXT_WEEK']) {
        const r=execute(s,{type,expectedRevision:s.city.revision,...(type==='END_WEEK'?{expectedWeek:s.city.world.week}:{})});
        expect(r.success,type+' seed '+seed+' week '+week+(r.success?'':': '+r.error.code)).toBe(true); if(!r.success)throw Error(r.error.message);s=r.next;
        hashes.push(createHash('sha256').update(JSON.stringify(s)).digest('hex'));
      }
    } runs.push(hashes);
  } return runs;
}
it('40 seeds by 30 weeks are byte-identical off-route with the shipped scene switch off and on',async()=>{
 const base=await play(false),trial=await play(true);writeFileSync(path.join(packet,'sameness-base.json'),JSON.stringify(base));writeFileSync(path.join(packet,'sameness-trial.json'),JSON.stringify(trial));expect(trial).toStrictEqual(base);console.log('L3_SAMENESS',JSON.stringify({seeds:40,weeks:30,npcs:6,comparedStates:2400,equal:true}));
});
