import { expect,it } from 'vitest';
import { createCharacterLifeSession,DEFAULT_PLAYER_DRAFT,societyPopulation } from '@haven/core';
import { withNpcs,NPC_TEST_KEYS } from '@haven/core/testing/npcs';
import { executeCharacterLifeCommand } from '@haven/simulation';
import { barracksView } from '../posts-view.js';
import { crimeChanceRow,crimeReportLine,planningOrderCity } from '../society-view.js';
import { postReportRows } from '../report-letters.js';
const town=()=>{
  const r=createCharacterLifeSession(42,{...DEFAULT_PLAYER_DRAFT,currentName:'Keeper'});if(!r.success)throw Error(r.error.message);
  const s=withNpcs(r.value,NPC_TEST_KEYS.slice(0,1));
  s.city.society!.classes.free=200;s.city.world.settlements[s.city.world.activeSettlementId!].cohorts[0].count=societyPopulation(s.city.society!);
  s.city.tiles.find(t=>t.id==='service-1')!.building={typeId:'military-barracks',level:1,workers:4,enabled:true};
  s.npcs[0].postTileId='service-1';s.npcs[0].postLead=true;s.npcs[0].character.skills.combat=70;
  s.city.society!.garrison['service-1']={soldiers:2,recruits:[1,0,0,0]};
  s.city.world.settlements[s.city.world.activeSettlementId!].inventory.gold=10000000;return s;
};
it('shows guards, groups by weeks left, soldiers and the exact next-week volunteer count without mutation',()=>{
  const s=town(),before=JSON.stringify(s),view=barracksView(s,'service-1');
  expect(view).toMatchObject({guards:1,soldiers:2,recruits:[{count:1,weeksLeft:3}]});
  const r=executeCharacterLifeCommand(s,{type:'END_WEEK',expectedRevision:s.city.revision,expectedWeek:s.city.world.week});expect(r.success).toBe(true);
  if(!r.success)throw Error(r.error.message);
  expect(view.nextVolunteers).toBe(r.report!.garrison![0].volunteers);expect(JSON.stringify(s)).toBe(before);
});
it('previews guards then recruits leaving when eight workers become three',()=>{
  const s=town();s.city.society!.wallRing=2;s.city.tiles.find(t=>t.id==='service-1')!.building!.level=2;s.city.tiles.find(t=>t.id==='service-1')!.building!.workers=8;
  s.city.society!.garrison['service-1']={soldiers:3,recruits:[1,1,1,0]};
  expect(barracksView(s,'service-1',3).losses).toEqual({guards:2,recruits:3,soldiers:0});
});
it('names a missing working lead before End Week',()=>{
  const s=town();s.npcs[0].interaction.orderedRest=true;
  expect(barracksView(s,'service-1').reason).toBe('The recruits wait in the yard. Nobody is there to drill them.');
  expect(barracksView(s,'service-1').nextVolunteers).toBe(0);
});
it('uses the NPC guard and the resolved upkeep in the crime preview',()=>{
  const s=town();s.city.society!.garrison={};s.city.tiles.find(t=>t.id==='service-1')!.building={typeId:'watch-house',level:1,workers:0,enabled:true};
  const r=executeCharacterLifeCommand(s,{type:'END_WEEK',expectedRevision:s.city.revision,expectedWeek:s.city.world.week});if(!r.success)throw Error(r.error.message);
  expect(crimeChanceRow(planningOrderCity(s))).toBe(`Crime events: ${r.report!.crimeEvent!.chancePercent}% a week`);
});
it.each([[2,1,'A gang attacked the garrison. 2 died; trained soldiers saved 1.'],[0,3,'A gang attacked the garrison and ran into trained soldiers. Nobody died.']] as const)('names %i dead and %i saved', (dead,saved,line)=>{
  const s=town(),r=executeCharacterLifeCommand(s,{type:'END_WEEK',expectedRevision:s.city.revision,expectedWeek:s.city.world.week});if(!r.success)throw Error(r.error.message);
  const report=structuredClone(r.report!);report.crimeEvent!.event={kind:'raid',severity:'severe',soldiersKilled:dead,soldiersSaved:saved};
  expect(crimeReportLine(report)).toBe(line);
});
it('letters name volunteers, graduates, paused recruits and the newly promoted lead',()=>{
  const rows=postReportRows({garrison:[{tileId:'service-1',volunteers:2,guardsSigned:1,soldiers:1,paused:false},{tileId:'service-2',volunteers:0,guardsSigned:0,soldiers:0,paused:true}],newLeads:[{tileId:'ore-1',npcId:'mira'}]},[{character:{id:'mira',name:'Mira'},postBuildingName:'Mine'}]);
  expect(rows.map(r=>r.label)).toEqual(['2 volunteered at the Barracks.','1 finished training and took the oath.','The recruits wait in the yard. Nobody is there to drill them.','Mira leads the Mine now.']);
});
