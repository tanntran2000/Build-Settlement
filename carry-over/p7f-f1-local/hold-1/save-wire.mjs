import fs from 'node:fs';
const edit=(f,fn)=>fs.writeFileSync(f,fn(fs.readFileSync(f,'utf8')),'utf8');
edit('packages/persistence/src/index.ts',s=>s+"\nexport * from './upgrade-v22.js';\n");
edit('packages/persistence/src/upgrade-v21.ts',s=>{
 s="import { V22_RULESET, upgradeV22City, upgradeV22WorldSession, upgradeV22NpcWorldSession, upgradeV22Session } from './upgrade-v22.js';\n"+s;
 s=s.replace('cityKey, emptyWander, hasWeeklyKeys, isCharacterLifeSessionState, isNpcWorldSessionState, isPlayerCharacter, isTileTrialState, isWorldSessionState, SOCIETY_RULESET,','cityKey, emptyWander, hasWeeklyKeys, isPlayerCharacter,');
 s=s.replace('raw.society.rulesetId = SOCIETY_RULESET','raw.society.rulesetId = V22_RULESET');
 s=s.replace('valid: (raw: unknown) => raw is T','finish: (raw: unknown) => T | null').replace('change(copy) && valid(copy) ? copy : null','change(copy) ? finish(copy) : null');
 s=s.replace('cityToV22, isTileTrialState','cityToV22, upgradeV22City').replace('cityToV22(copy.city), isWorldSessionState','cityToV22(copy.city), upgradeV22WorldSession').replace('cityToV22(copy.city), isNpcWorldSessionState','cityToV22(copy.city), upgradeV22NpcWorldSession').replace('}, isCharacterLifeSessionState);','}, copy => upgradeV22Session(copy, week));');return s;
});
for(const [f,kind] of [['character-life-save.ts','Session'],['world-session-save.ts','WorldSession']])edit('packages/persistence/src/'+f,s=>{
 s=`import { upgradeV22${kind}, V22_RULESET } from './upgrade-v22.js';\n`+s;
 s=s.replaceAll('version === V21_RULESET','version === V21_RULESET || version === V22_RULESET').replaceAll('value.cityRulesetId === V21_RULESET','value.cityRulesetId === V21_RULESET || value.cityRulesetId === V22_RULESET').replaceAll('value.cityRulesetId !== V21_RULESET','value.cityRulesetId !== V21_RULESET && value.cityRulesetId !== V22_RULESET');
 s=s.replace(/: upgradeV21Session\(state, savedSessionWeek\(state\)\)/g,': version === V21_RULESET ? upgradeV21Session(state, savedSessionWeek(state)) : upgradeV22Session(state, savedSessionWeek(state))');
 s=s.replace(': upgradeV21WorldSession(state)',': value.cityRulesetId === V21_RULESET ? upgradeV21WorldSession(state) : upgradeV22WorldSession(state)');return s;
});
for(const [f,kind] of [['character-life-session.ts','Session'],['world-npc-session.ts','NpcWorldSession'],['world-session.ts','WorldSession']])edit('packages/ui/src/'+f,s=>{
 s=`import { upgradeV22${kind}, V22_RULESET } from '@haven/persistence';\n`+s;
 if(kind==='Session'){s=s.replace('V19_RULESET, V20_RULESET, V21_RULESET];','V19_RULESET, V20_RULESET, V21_RULESET, V22_RULESET];');s=s.replace(': snapshot;',': version === V22_RULESET ? upgradeV22Session(snapshot, savedSessionWeek(snapshot)) : snapshot;');}
 else s=s.replace(': captureSaveData(snapshot)',`: version === V22_RULESET ? upgradeV22${kind}(snapshot) : captureSaveData(snapshot)`);
 return s;
});
edit('packages/persistence/src/session-records.ts',s=>{
 s="import { V22_RULESET, upgradeV22City, upgradeV22NpcWorldSession, upgradeV22Session } from './upgrade-v22.js';\nimport { isWorldNpcRecord } from '@haven/core';\n"+s;
 s=s.replace('if (ruleset === V21_RULESET) return upgradeV21City(raw) !== null;','if (ruleset === V21_RULESET) return upgradeV21City(raw) !== null;\n    if (ruleset === V22_RULESET) return upgradeV22City(raw) !== null;');
 s=s.replaceAll('ruleset === V21_RULESET','ruleset === V21_RULESET || ruleset === V22_RULESET');
 // Restore distinct historical dispatch, then include v22 in detached item/bond paths.
 s=s.replace('if (ruleset === V21_RULESET || ruleset === V22_RULESET) return upgradeV21City(raw) !== null;','if (ruleset === V21_RULESET) return upgradeV21City(raw) !== null;');
 s=s.replaceAll('session.city.society?.rulesetId === V21_RULESET','session.city.society?.rulesetId === V21_RULESET || session.city.society?.rulesetId === V22_RULESET');
 s=s.replaceAll('meta.rulesetId === V21_RULESET, itemKeys','meta.rulesetId === V21_RULESET || meta.rulesetId === V22_RULESET, itemKeys');
 s=s.replace('const v21 = meta.rulesetId === V21_RULESET;','const v21 = meta.rulesetId === V21_RULESET;\n  const v22 = meta.rulesetId === V22_RULESET;');
 s=s.replace('current ? isPlayerCharacter','current || v22 ? isPlayerCharacter').replaceAll('current || v21','current || v22 || v21');
 s=s.replace('isWorldNpcList(raw, city))','raw.every(npc => isWorldNpcRecord(npc, city)))');
 s=s.replace(': v21 ? upgradeV21NpcWorldSession',': v22 ? upgradeV22NpcWorldSession({ city, outside, npcs: candidate, bonds: [] }) !== null\n        : v21 ? upgradeV21NpcWorldSession');
 s=s.replace('const roster = npcs.sort((a,b) => a.order-b.order).map(v => v.npc);','const roster = npcs.sort((a,b) => a.order-b.order).map(v => v.npc);\n  if (current && !isWorldNpcList(roster, city)) throw new StoreRecordError(\'characters:\' + (roster[0]?.character.id ?? \'npc\'));');
 s=s.replace('if (v14 || v15 || v16 || v17 || v18 || v19 || v20 || v21)','if (v14 || v15 || v16 || v17 || v18 || v19 || v20 || v21 || v22)');
 s=s.replace(': upgradeV21Session(state, city.world.week);',': v21 ? upgradeV21Session(state, city.world.week) : upgradeV22Session(state, city.world.week);');return s;
});
console.log('Save and load chains wired to v22 upgrade.');
