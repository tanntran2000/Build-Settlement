import { expect, it } from 'vitest';
import { createCharacterLifeSession, DEFAULT_PLAYER_DRAFT, NPC_POSTS, type CharacterLifeSessionState } from '@haven/core';
import { NPC_TEST_KEYS, withNpcs } from '@haven/core/testing/npcs';
import { postChoices, postTeamView } from '../posts-view.js';
import { postSummary } from '../society-view.js';
function town(): CharacterLifeSessionState {
  const r=createCharacterLifeSession(42,{...DEFAULT_PLAYER_DRAFT,currentName:'Keeper'});
  if(!r.success)throw Error(r.error.message);
  const s=withNpcs(r.value,NPC_TEST_KEYS);
  s.city.tiles.find(t=>t.id==='field-1')!.building={typeId:'mine',level:2,workers:0,enabled:true};
  for(const [i,n] of s.npcs.entries()) {
    n.postTileId='field-1';n.postLead=i===0;
    for(const skill of Object.keys(n.character.skills) as (keyof typeof n.character.skills)[])n.character.skills[skill]=[100,80,60][i];
  }
  return s;
}
const expected:Record<string,number>={farm:14,processor:14,'sheep-pasture':14,'herb-garden':14,logging:14,mine:14,quarry:14,workshop:14,weaver:14,smithy:3,'town-market':14,'town-hall':7,'watch-house':7,'military-barracks':7,hospital:3,'drug-store':3};
it('names the actual lead and every helper, including zero, in both map summaries',()=>{
  const s=town();s.npcs[0].postLead=false;s.npcs[2].postLead=true;
  expect(postSummary(s.npcs,'field-1')).toBe(`${s.npcs[2].character.name} · 2 helping`);
  expect(postSummary([s.npcs[2]],'field-1')).toBe(`${s.npcs[2].character.name} · 0 helping`);
  expect(postSummary(s.npcs,'forest-1')).toBe('');
});
it.each(Object.keys(NPC_POSTS.skills))('shows the shared weekly sum for %s',typeId=>{
  const s=town();s.city.tiles.find(t=>t.id==='field-1')!.building!.typeId=typeId;
  const view=postTeamView(s,'field-1');expect(view.total).toBe(expected[typeId]);
  expect(view.members.map(m=>m.part)).toEqual(typeId==='smithy'||typeId==='hospital'||typeId==='drug-store'?[2,1,0.5]:['watch-house','military-barracks','town-hall'].includes(typeId)?[5,1.5,0.5]:[10,3,1]);
});
it('shows free places, role and marginal output; puts full buildings last with their reason',()=>{
  const s=town();s.npcs[2].postTileId=null;s.npcs[2].postLead=false;
  s.city.tiles.find(t=>t.id==='service-1')!.building={typeId:'watch-house',level:1,workers:0,enabled:true};
  s.npcs[1].postTileId='service-1';s.npcs[1].postLead=true;
  const rows=postChoices(s,s.npcs[2].character.id),mine=rows.find(r=>r.tileId==='field-1')!;
  expect(mine).toMatchObject({free:2,places:3,role:'helps',addition:1,reason:''});
  expect(mine.label).toContain('Mine · 2 of 3 places free · helps · output +1 %');
  expect(rows.at(-1)).toMatchObject({tileId:'service-1',free:0,reason:'Every place there is taken.'});
});
it('names the absent lead, keeps helpers at half and names the working restriction',()=>{
  const s=town();s.npcs[0].interaction.orderedRest=true;
  const view=postTeamView(s,'field-1');
  expect(view.total).toBe(4);expect(view.members[0]).toMatchObject({working:false,part:0,reason:'Resting by order.'});
  expect(view.leadWarning).toBe(`${s.npcs[0].character.name} leads but does not work this week. Her helpers stay at half.`);
});
it('names friends and the excluded rival with a zero part',()=>{
  const s=town(),[a,b]=s.npcs.map(n=>n.character.id);
  s.bonds.push({a,b,closeness:60,rivalry:60,lovers:false,since:1});
  const view=postTeamView(s,'field-1');
  expect(view.total).toBe(11);expect(view.members[1].part).toBe(0);
  expect(view.relations).toContain(`${s.npcs[0].character.name} and ${s.npcs[1].character.name} are rivals. ${s.npcs[1].character.name} adds nothing while they share this post.`);
  expect(view.relations).toContain(`${s.npcs[0].character.name} and ${s.npcs[1].character.name} are close friends. The work wears them down half as fast.`);
});
it('previews posting without mutating the session and blocks Make lead before a refusal is answered',()=>{
  const s=town(),before=JSON.stringify(s);postChoices(s,s.npcs[2].character.id);expect(JSON.stringify(s)).toBe(before);
  s.city.phase='report';expect(postTeamView(s,'field-1').members[1].makeLeadReason).toBe('Plan next week to change the lead.');
});
it('names the excluded higher-id helper when two rivals both have zero natural parts',()=>{
  const s=town();s.npcs[1].character.skills.technical=50;s.npcs[2].character.skills.technical=49;
  s.bonds.push({a:s.npcs[1].character.id,b:s.npcs[2].character.id,closeness:0,rivalry:60,lovers:false,since:1});
  expect(postTeamView(s,'field-1').relations).toContain(`${s.npcs[1].character.name} and ${s.npcs[2].character.name} are rivals. ${s.npcs[2].character.name} adds nothing while they share this post.`);
});
it('keeps a paused post assignable with a free place, warns before assignment and forecasts zero current-week output',()=>{
  const s=town();s.npcs[2].postTileId=null;s.npcs[2].postLead=false;s.city.tiles.find(t=>t.id==='field-1')!.building!.enabled=false;
  const choice=postChoices(s,s.npcs[2].character.id).find(r=>r.tileId==='field-1')!;
  expect(choice.reason).toBe('');expect(choice.addition).toBe(0);expect(choice.label).toContain('This building is paused.');
});
