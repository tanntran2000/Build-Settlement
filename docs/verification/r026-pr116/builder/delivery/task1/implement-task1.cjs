module.exports = c => {
  const {fs,path,root,check}=c;
  const base=path.join(root,'packages/simulation/src');
  const read=f=>fs.readFileSync(path.join(base,f),'utf8').replaceAll('\r\n','\n');
  const write=(f,s)=>fs.writeFileSync(path.join(base,f),s,'utf8');
  const replace=(s,a,b)=>{check(s.split(a).length===2,'Unique transform: '+a.slice(0,85));return s.replace(a,b);};
  const tile=read('tile-trial.ts');
  let applyTile=replace(tile,
    'export function executeTileTrialCommand(state: unknown, raw: unknown, ctx?: ItemWeekContext, occupiedHomeTileIds?: ReadonlySet<string>, levyPenalty = 0, mansion?: MansionWeekCharge): TileTrialResult {',
    '// Internal execution on a session validated by its caller.\nexport function applyTileTrialCommand(state: TileTrialState, raw: unknown, ctx: ItemWeekContext | undefined, occupiedHomeTileIds: ReadonlySet<string> | undefined, levyPenalty: number, mansion: MansionWeekCharge | undefined, checkResult: boolean): TileTrialResult {');
  applyTile=replace(applyTile,'!isTileTrialState(state) || !state.society || !state.goodsStock','!state.society || !state.goodsStock');
  applyTile=replace(applyTile,'if (!isTileTrialState(next))','if (checkResult && !isTileTrialState(next))');
  write('tile-trial-apply.ts',applyTile);
  write('tile-trial.ts',`import { isTileTrialState, type ItemWeekContext, type TileTrialResult } from '@haven/core';
import { applyTileTrialCommand } from './tile-trial-apply.js';
import type { MansionWeekCharge } from './mansion-week.js';

export function executeTileTrialCommand(state: unknown, raw: unknown, ctx?: ItemWeekContext, occupiedHomeTileIds?: ReadonlySet<string>, levyPenalty = 0, mansion?: MansionWeekCharge): TileTrialResult {
  const fail = (code: string, message: string): TileTrialResult => ({ success: false, state, error: { code, message } });
  try {
    if (!isTileTrialState(state) || !state.society || !state.goodsStock) return fail("INVALID_STATE", "Trial state is invalid; nothing was changed.");
    return applyTileTrialCommand(state, raw, ctx, occupiedHomeTileIds, levyPenalty, mansion, true);
  } catch { return fail("EXECUTION_ERROR", "The action failed validation or safe arithmetic; the original state was preserved."); }
}
`);
  const world=read('world-npc.ts');
  const assignmentStart=world.indexOf('// Assignment');
  const cityStart=world.indexOf('// City commands');
  const types=world.slice(world.indexOf('export type WorldNpcErrorCode'),assignmentStart);
  const assignment=world.slice(assignmentStart,cityStart);
  const city=world.slice(cityStart);
  const initial='    if (!hasWeeklyKeys(session, ["city", "outside", "npcs"]) || !isTileTrialState(session.city)) return fail("INVALID_STATE", "World session is invalid; nothing was changed.");\n';
  const full='    if (!isNpcWorldSessionState(session)) return fail("INVALID_STATE", "World session is invalid; nothing was changed.");\n';
  let applyAssignment=replace(assignment,'executeWorldNpcCommand(session: unknown','applyWorldNpcCommand(session: NpcWorldSessionState');
  applyAssignment=replace(applyAssignment,initial,'');
  applyAssignment=replace(applyAssignment,full,'');
  const cityValidation=city.slice(city.indexOf('    if (!hasWeeklyKeys'),city.indexOf('    const type'));
  let applyCity=replace(city,'executeWorldNpcCityCommand(session: unknown, raw: unknown,ctx?:ItemWeekContext,levyPenalty=0,mansion?:MansionWeekCharge)','applyWorldNpcCityCommand(session: NpcWorldSessionState, raw: unknown, ctx: ItemWeekContext | undefined, levyPenalty: number, mansion: MansionWeekCharge | undefined, checkResult: boolean)');
  applyCity=replace(applyCity,cityValidation,'');
  applyCity=replace(applyCity,'executeTileTrialCommand(session.city, raw,ctx,occupiedHomes,levyPenalty,mansion)','applyTileTrialCommand(session.city, raw,ctx,occupiedHomes,levyPenalty,mansion,checkResult)');
  write('world-npc-apply.ts',`import { hasWeeklyKeys, homeBeds, homeResidents, managerSlotTileIds, MANSION_TILE_ID, type NpcWorldSessionState, type TileTrialState, type ItemWeekContext } from '@haven/core';
import { trialSafe } from './tile-trial-week.js';
import { moveNpcToMansionRoom } from './mansion-command.js';
import { applyTileTrialCommand } from './tile-trial-apply.js';
import type { MansionWeekCharge } from './mansion-week.js';
import type { WorldNpcErrorCode, WorldNpcResult, WorldNpcCityResult } from './world-npc.js';

// Internal functions require a fully validated session; all command-level checks remain.
`+applyAssignment+applyCity);
  const assignmentPrefix=assignment.slice(0,assignment.indexOf(full)+full.length)
    .replace('    const c = { ...raw } as { type: string; npcId: string; tileId?: string; homeTileId?: string; roomId?: string };\n','');
  const cityPrefix=city.slice(0,city.indexOf(cityValidation)+cityValidation.length);
  write('world-npc.ts',`import { createSocietyState, hasWeeklyKeys, isNpcWorldSessionState, isTileTrialState, isWorldNpcList, isWorldSessionState, MANSION_TILE_ID, type NpcWorldSessionState, type TileTrialReport, type ItemWeekContext } from '@haven/core';
import type { RoomMoveErrorCode } from './mansion-command.js';
import type { MansionWeekCharge } from './mansion-week.js';
import { applyWorldNpcCommand, applyWorldNpcCityCommand } from './world-npc-apply.js';

`+types+assignmentPrefix+`    // Keep command/revision/phase errors ahead of the full NPC-session check, as before.
    return applyWorldNpcCommand(session, raw);
  } catch { return fail("INVALID_STATE", "The NPC action failed validation; the original session was preserved."); }
}

`+cityPrefix+`    return applyWorldNpcCityCommand(session as NpcWorldSessionState, raw, ctx, levyPenalty, mansion, true);
  } catch { return fail("EXECUTION_ERROR", "The action failed validation; the original session was preserved."); }
}
`);
  let command=read('character-life-command.ts');
  command=replace(command,"import { executeWorldNpcCityCommand, executeWorldNpcCommand } from './world-npc.js';","import { applyWorldNpcCityCommand, applyWorldNpcCommand } from './world-npc-apply.js';");
  command=command.replaceAll('isLiveCharacterLifeSessionState(session)','live');
  command=replace(command,'export function executeCharacterLifeCommand(session: unknown, raw: unknown): CharacterLifeCommandResult {','export function executeCharacterLifeCommand(session: unknown, raw: unknown): CharacterLifeCommandResult {\n  const live = isLiveCharacterLifeSessionState(session);');
  command=replace(command,'executeWorldNpcCommand(world, raw)','applyWorldNpcCommand(world, raw)');
  command=replace(command,'executeWorldNpcCityCommand(world, raw, buildItemWeekContext(opening),','applyWorldNpcCityCommand(world, raw, buildItemWeekContext(opening),');
  command=replace(command,'opening.city.society!.difficulty)), mansion)','opening.city.society!.difficulty)), mansion, false)');
  command=replace(command,'executeWorldNpcCityCommand(world, raw)','applyWorldNpcCityCommand(world, raw, undefined, 0, undefined, true)');
  write('character-life-command.ts',command);
  let tests=read('__tests__/character-life-command.test.ts');
  tests=replace(tests,"import * as delegates from '../world-npc.js';","import * as delegates from '../world-npc.js';\nimport * as applies from '../world-npc-apply.js';");
  tests=replace(tests,"vi.spyOn(delegates, action.type === 'ASSIGN_NPC' ? 'executeWorldNpcCommand' : 'executeWorldNpcCityCommand')","vi.spyOn(applies, action.type === 'ASSIGN_NPC' ? 'applyWorldNpcCommand' : 'applyWorldNpcCityCommand')");
  tests=replace(tests,'    expect(spy).toHaveBeenCalledExactlyOnceWith({ city: s.city, outside: s.outside, npcs: s.npcs }, raw);',`    if (action.type === 'ASSIGN_NPC') expect(spy).toHaveBeenCalledExactlyOnceWith({ city: s.city, outside: s.outside, npcs: s.npcs }, raw);
    else expect(spy).toHaveBeenCalledExactlyOnceWith({ city: s.city, outside: s.outside, npcs: s.npcs }, raw, undefined, 0, undefined, true);`);
  tests=replace(tests,"it.each(['executeWorldNpcCommand', 'executeWorldNpcCityCommand'] as const)","it.each(['applyWorldNpcCommand', 'applyWorldNpcCityCommand'] as const)");
  tests=replace(tests,'vi.spyOn(delegates, handler)','vi.spyOn(applies, handler)');
  tests=replace(tests,"const raw = handler === 'executeWorldNpcCommand'","const raw = handler === 'applyWorldNpcCommand'");
  write('__tests__/character-life-command.test.ts',tests);
};
