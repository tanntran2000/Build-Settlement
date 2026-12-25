import { readFileSync, writeFileSync } from 'node:fs';
const root = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1/';
function edit(file, change) { const old = readFileSync(root + file, 'utf8'); const next = change(old); if (next === old) throw Error('No change: ' + file); writeFileSync(root + file, next); }
for (const [file, kind] of [['packages/persistence/src/character-life-save.ts', 'Session'], ['packages/persistence/src/world-session-save.ts', 'WorldSession']]) edit(file, text => {
  text = text.replace(/(import \{ upgradeV19[^\n]+\n)/, '$1' + `import { upgradeV20${kind}, V20_RULESET } from './upgrade-v20.js';\n`);
  text = text.replaceAll('version === V19_RULESET', 'version === V19_RULESET || version === V20_RULESET');
  text = text.replaceAll('value.cityRulesetId !== V19_RULESET', 'value.cityRulesetId !== V19_RULESET && value.cityRulesetId !== V20_RULESET');
  text = text.replaceAll('value.cityRulesetId === V19_RULESET', 'value.cityRulesetId === V19_RULESET || value.cityRulesetId === V20_RULESET');
  const terminal = kind === 'Session' ? 'upgradeV19Session(state, savedSessionWeek(state))' : 'upgradeV19WorldSession(state)';
  const test = kind === 'Session' ? 'version === V19_RULESET' : 'value.cityRulesetId === V19_RULESET';
  return text.replace(': ' + terminal + ';', ': ' + test + ' ? ' + terminal + ' : ' + terminal.replace('V19', 'V20') + ';');
});
for (const [file, kind] of [['character-life-session', 'Session'], ['world-npc-session', 'NpcWorldSession'], ['world-session', 'WorldSession']]) edit('packages/ui/src/' + file + '.ts', text => {
  text = text.replace('upgradeV19' + kind + ',', 'upgradeV19' + kind + ', upgradeV20' + kind + ',');
  // Imports and the restore path both name V19.
  text = text.replace(/V19_RULESET(\s*\} from '@haven\/persistence')/, 'V19_RULESET, V20_RULESET$1');
  const args = kind === 'Session' ? 'snapshot, savedSessionWeek(snapshot)' : 'snapshot';
  text = text.replace(`: version === V19_RULESET ? upgradeV19${kind}(${args}) : snapshot`, `: version === V19_RULESET ? upgradeV19${kind}(${args}) : version === V20_RULESET ? upgradeV20${kind}(${args}) : snapshot`);
  return text;
});
