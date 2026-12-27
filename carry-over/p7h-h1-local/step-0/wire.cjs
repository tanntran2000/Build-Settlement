const fs = require('node:fs');
const path = require('node:path');
const root = process.argv[2];
function edit(name, apply) {
  const file = path.join(root, name), before = fs.readFileSync(file, 'utf8');
  const next = apply(before);
  if (next === before) throw Error('No wiring changes: ' + name);
  fs.writeFileSync(file, next, 'utf8');
}
edit('packages/persistence/src/character-life-save.ts', s => s
  .replace("import { upgradeV20Session, V20_RULESET } from './upgrade-v20.js';", "import { upgradeV20Session, V20_RULESET } from './upgrade-v20.js';\nimport { upgradeV21Session, V21_RULESET } from './upgrade-v21.js';")
  .replaceAll('version === V20_RULESET', 'version === V20_RULESET || version === V21_RULESET')
  .replace(': upgradeV20Session(state, savedSessionWeek(state))', ': version === V20_RULESET ? upgradeV20Session(state, savedSessionWeek(state)) : upgradeV21Session(state, savedSessionWeek(state))'));
edit('packages/persistence/src/world-session-save.ts', s => s
  .replace("import { upgradeV20WorldSession, V20_RULESET } from './upgrade-v20.js';", "import { upgradeV20WorldSession, V20_RULESET } from './upgrade-v20.js';\nimport { upgradeV21WorldSession, V21_RULESET } from './upgrade-v21.js';")
  .replaceAll('value.cityRulesetId !== V20_RULESET', 'value.cityRulesetId !== V20_RULESET && value.cityRulesetId !== V21_RULESET')
  .replaceAll('value.cityRulesetId === V20_RULESET', 'value.cityRulesetId === V20_RULESET || value.cityRulesetId === V21_RULESET')
  .replace(': upgradeV20WorldSession(state)', ': value.cityRulesetId === V20_RULESET ? upgradeV20WorldSession(state) : upgradeV21WorldSession(state)'));
edit('packages/persistence/src/session-records.ts', s => s
  .replace("import { isV20PlayerCharacter, upgradeV20City, upgradeV20NpcWorldSession, upgradeV20Session, V20_RULESET } from './upgrade-v20.js';", "import { isV20PlayerCharacter, upgradeV20City, upgradeV20NpcWorldSession, upgradeV20Session, V20_RULESET } from './upgrade-v20.js';\nimport { isV21PlayerCharacter, upgradeV21City, upgradeV21NpcWorldSession, upgradeV21Session, V21_RULESET } from './upgrade-v21.js';")
  .replace('if (ruleset === V20_RULESET) return upgradeV20City(raw) !== null;', 'if (ruleset === V20_RULESET) return upgradeV20City(raw) !== null;\n    if (ruleset === V21_RULESET) return upgradeV21City(raw) !== null;')
  .replace('ruleset === V20_RULESET;', 'ruleset === V20_RULESET || ruleset === V21_RULESET;')
  .replace('session.city.society?.rulesetId === V20_RULESET ?', 'session.city.society?.rulesetId === V20_RULESET || session.city.society?.rulesetId === V21_RULESET ?')
  .replace('const hasShelf = meta.rulesetId === SOCIETY_RULESET || meta.rulesetId === V20_RULESET,', 'const hasShelf = meta.rulesetId === SOCIETY_RULESET || meta.rulesetId === V20_RULESET || meta.rulesetId === V21_RULESET,')
  .replace('const v20 = meta.rulesetId === V20_RULESET;', 'const v20 = meta.rulesetId === V20_RULESET;\n  const v21 = meta.rulesetId === V21_RULESET;')
  .replace('current ? isPlayerCharacter : v20', 'current ? isPlayerCharacter : v21 ? isV21PlayerCharacter : v20')
  .replaceAll('current || v20', 'current || v21 || v20')
  .replace(': v20 ? upgradeV20NpcWorldSession', ': v21 ? upgradeV21NpcWorldSession({ city, outside, npcs: candidate, bonds: [] }) !== null\n        : v20 ? upgradeV20NpcWorldSession')
  .replace('v18 || v19 || v20)', 'v18 || v19 || v20 || v21)')
  .replace(': upgradeV20Session(state, city.world.week);', ': v20 ? upgradeV20Session(state, city.world.week) : upgradeV21Session(state, city.world.week);'));
for (const [file, kind] of [['world-session.ts', 'WorldSession'], ['world-npc-session.ts', 'NpcWorldSession']]) {
  edit('packages/ui/src/' + file, s => s
    .replace('upgradeV20' + kind + ',', 'upgradeV20' + kind + ', upgradeV21' + kind + ',')
    .replace('V20_RULESET }', 'V20_RULESET, V21_RULESET }')
    .replace(': snapshot;', ': version === V21_RULESET ? upgradeV21' + kind + '(snapshot) : snapshot;'));
}
edit('packages/ui/src/character-life-session.ts', s => s
  .replace('upgradeV20Session,', 'upgradeV20Session, upgradeV21Session,')
  .replace('V20_RULESET, type GameStore', 'V20_RULESET, V21_RULESET, type GameStore')
  .replace('[...BEFORE_STYLES, V19_RULESET, V20_RULESET]', '[...BEFORE_STYLES, V19_RULESET, V20_RULESET, V21_RULESET]')
  .replace(': snapshot;', ': version === V21_RULESET ? upgradeV21Session(snapshot, savedSessionWeek(snapshot)) : snapshot;'));
console.log('Wired six existing persistence/UI readers.');
