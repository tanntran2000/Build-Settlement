import { fromTrial, edit, git, note } from './edit.mjs';
note('L1.1 GREEN: data-green.txt/.json, 128/128, exit 0. Commit ' + git(['rev-parse','HEAD']).trim() + '.');
for (const file of ['packages/core/src/condition/types.ts','packages/core/src/condition/rules.ts','packages/core/src/condition/invariants.ts',
  'packages/core/src/interaction/types.ts','packages/core/src/interaction/rules.ts','packages/core/src/interaction/invariants.ts',
  'packages/core/src/ntr/types.ts','packages/core/src/ntr/body.ts','packages/core/src/ntr/invariants.ts',
  'packages/core/src/character/types.ts','packages/core/src/character/session.ts','packages/core/src/character/validate.ts',
  'packages/core/src/world/npc-generator.ts','packages/core/src/lipstick/invariants.ts']) fromTrial(file);
edit('packages/core/src/index.ts', text => "export * from './lipstick/invariants.js';\n" + text);
edit('packages/ui/src/report-labels.ts', text => text.replace("ntrChoose: 'Outside choice'", "ntrChoose: 'Outside choice', bathe: 'Bathe', sceneFollow: 'Follow'"));
