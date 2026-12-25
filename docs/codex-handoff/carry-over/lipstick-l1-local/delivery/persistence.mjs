import { fromTrial, edit, git, note } from './edit.mjs';
note('L1.2 core GREEN: state-green.txt/.json, 15/15, exit 0. Commit ' + git(['rev-parse','HEAD']).trim() + '.');
for (const file of ['packages/core/src/data/tuning.json','packages/core/src/trial/society.ts',
  'packages/persistence/src/upgrade-v15.ts','packages/persistence/src/upgrade-v16.ts','packages/persistence/src/upgrade-v17.ts',
  'packages/persistence/src/upgrade-v19.ts','packages/persistence/src/upgrade-v20.ts','packages/persistence/src/index.ts',
  'packages/persistence/src/session-records.ts','packages/persistence/src/character-life-save.ts','packages/persistence/src/world-session-save.ts',
  'packages/ui/src/character-life-session.ts','packages/ui/src/world-npc-session.ts','packages/ui/src/world-session.ts']) fromTrial(file);
edit('packages/core/src/data/validate.ts', text => text.replaceAll('tile-society-20', 'tile-society-21'));
