// Builds the Correction 6 fix in the worktree: main's executeWorldNpcCommand back in world-npc.ts,
// applyWorldNpcCommand removed from world-npc-apply.ts, the Proxy test appended to end-week-checks.test.ts.
const fs = require('fs'), cp = require('child_process'), assert = require('assert');
const wt = process.argv[2], src = wt + '/packages/simulation/src/';
const show = p => cp.execFileSync('git', ['-C', wt, 'show', 'e2f4b78:packages/simulation/src/' + p], { encoding: 'utf8' });
const rd = p => fs.readFileSync(src + p, 'utf8'), eol = s => s.includes('\r\n') ? '\r\n' : '\n';
const lf = s => s.replace(/\r\n/g, '\n');
const wr = (p, s, e) => fs.writeFileSync(src + p, e === '\r\n' ? s.replace(/\n/g, '\r\n') : s);
const block = (s, start, end) => { const a = s.indexOf(start), b = s.indexOf(end, a); assert(a >= 0 && b > a, start); return [a, b]; };
// 1. world-npc.ts
let w = rd('world-npc.ts'); const we = eol(w); w = lf(w);
const base = show('world-npc.ts');
const START = '// Assignment uses the NPC', END = '// City commands for an NPC session';
const [ba, bb] = block(base, START, END), [ha, hb] = block(w, START, END);
w = w.slice(0, ha) + base.slice(ba, bb) + w.slice(hb);
const oldImports = w.split('\n').slice(0, 5).join('\n');
assert(oldImports.includes("import { applyWorldNpcCommand, applyWorldNpcCityCommand } from './world-npc-apply.js';"));
w = w.replace("import { createSocietyState, hasWeeklyKeys, isNpcWorldSessionState, isTileTrialState, isWorldNpcList, isWorldSessionState, MANSION_TILE_ID, type NpcWorldSessionState, type TileTrialReport, type ItemWeekContext } from '@haven/core';",
  "import { createSocietyState, hasWeeklyKeys, homeBeds, homeResidents, isNpcWorldSessionState, isTileTrialState, isWorldNpcList, isWorldSessionState, managerSlotTileIds, MANSION_TILE_ID, type NpcWorldSessionState, type TileTrialReport, type ItemWeekContext } from '@haven/core';\nimport { trialSafe } from './tile-trial-week.js';")
 .replace("import type { RoomMoveErrorCode } from './mansion-command.js';", "import { moveNpcToMansionRoom, type RoomMoveErrorCode } from './mansion-command.js';")
 .replace("import { applyWorldNpcCommand, applyWorldNpcCityCommand } from './world-npc-apply.js';", "import { applyWorldNpcCityCommand } from './world-npc-apply.js';");
assert(w.includes('homeBeds, homeResidents') && w.includes('moveNpcToMansionRoom, type') && !w.includes('applyWorldNpcCommand'));
wr('world-npc.ts', w, we);
// 2. world-npc-apply.ts
let a = rd('world-npc-apply.ts'); const ae = eol(a); a = lf(a);
const [aa, ab] = block(a, '// Internal functions require', END);
a = a.slice(0, aa) + '// Internal function: requires a fully validated session; all command-level checks remain.\n' + a.slice(ab);
a = a.replace("import { hasWeeklyKeys, homeBeds, homeResidents, managerSlotTileIds, MANSION_TILE_ID, type NpcWorldSessionState, type TileTrialState, type ItemWeekContext } from '@haven/core';\nimport { trialSafe } from './tile-trial-week.js';\nimport { moveNpcToMansionRoom } from './mansion-command.js';\n",
  "import { managerSlotTileIds, type NpcWorldSessionState, type TileTrialState, type ItemWeekContext } from '@haven/core';\n")
 .replace("import type { WorldNpcErrorCode, WorldNpcResult, WorldNpcCityResult } from './world-npc.js';", "import type { WorldNpcCityResult } from './world-npc.js';");
assert(!a.includes('applyWorldNpcCommand') && !a.includes('trialSafe') && a.includes("import type { WorldNpcCityResult }"));
wr('world-npc-apply.ts', a, ae);
// 3. end-week-checks.test.ts
let t = rd('__tests__/end-week-checks.test.ts'); const te = eol(t); t = lf(t);
t = t.replace("import { executeWorldNpcCityCommand } from '../world-npc.js';", "import { executeWorldNpcCityCommand, executeWorldNpcCommand } from '../world-npc.js';");
assert(t.includes('executeWorldNpcCityCommand, executeWorldNpcCommand'));
const red = fs.readFileSync(process.argv[3], 'utf8').replace(/\r\n/g, '\n');
t = t.replace(/\n*$/, '\n\n') + red.slice(red.indexOf('// A command whose revision'));
wr('__tests__/end-week-checks.test.ts', t, te);
console.log('c6 fix written');
