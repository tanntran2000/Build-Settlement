import { edit, git, note, out } from './common.mjs';
import { readFileSync } from 'node:fs';
const red=JSON.parse(readFileSync(out+'red.json','utf8'));
console.log(JSON.stringify({red:{total:red.numTotalTests,passed:red.numPassedTests,failed:red.numFailedTests}},null,2));
if(red.numFailedTests!==19)throw Error('Unexpected RED findings');
note('RED at 9f367b16: '+red.numTotalTests+' total, '+red.numPassedTests+' passed, '+red.numFailedTests+' failed; all 18 too-long effect routes and the stale action-clock detached-row case fail as expected. Typecheck RED exits 2 on the exact Omit type assertion (old guard promised prints and scene).');
edit('packages/core/src/lipstick/invariants.ts', text=>text.replace('count(print.untilWeek) && print.untilWeek >= week);', "count(print.untilWeek) && print.untilWeek >= week &&\n      print.untilWeek - week < (print.colour === 'peach' ? NPC_LIPSTICK.colours.peach.printWeeks : NPC_LIPSTICK.printWeeks));"));
edit('packages/core/src/condition/invariants.ts', text=>text
 .replace("import { isLipPrints, isLipstickColour }", "import { NPC_LIPSTICK } from '../lipstick/catalog.js';\nimport { isLipPrints, isLipstickColour }")
 .replace('integer(raw.lipstick.untilWeek, week)))', "integer(raw.lipstick.untilWeek, week) && raw.lipstick.untilWeek - week <\n          (raw.lipstick.colour === 'strawberry' ? NPC_LIPSTICK.colours.strawberry.weeks : NPC_LIPSTICK.weeks)))"));
edit('packages/persistence/src/session-records.ts', text=>text
 .replace("import { isClueScene } from '@haven/core';", "import { isClueScene, isLipPrints, NPC_LIPSTICK } from '@haven/core';")
 .replace("if (current && !isClueScene(player.scene, { city, npcs: roster }))", "if (current && (!isClueScene(player.scene, { city, npcs: roster }) ||\n      !isLipPrints(player.prints, city.world.week, [...new Set([...NPC_LIPSTICK.regions.date, ...NPC_LIPSTICK.regions.intimacy])])))"));
edit('packages/persistence/src/upgrade-v20.ts', text=>text.replace('raw is PlayerCharacter {', "raw is Omit<PlayerCharacter, 'prints' | 'scene'> {"));
edit('packages/simulation/src/__tests__/guard-bot/properties.ts', text=>text
 .replace('integer(raw.lipstick.untilWeek, week)))', "integer(raw.lipstick.untilWeek, week, week + (raw.lipstick.colour === 'strawberry' ? 2 : 4) - 1)))")
 .replace('!integer(print.untilWeek, week))', "!integer(print.untilWeek, week, week + (print.colour === 'peach' ? 2 : 1) - 1))"));
console.log(git(['checkout','49a29409','--','packages/simulation/src/__tests__/catalog-golden.test.ts']));
note('GREEN: upper bounds use catalog durations, with Peach print and Strawberry wear overrides; current detached rows repeat player prints against city week; historical guard now narrows to Omit; condition oracle independently uses the approved 1/2 and 4/2 durations. Golden test restored from main 49a29409; golden JSON untouched. No old assertions, invalid starting states or extra file edits required.');
