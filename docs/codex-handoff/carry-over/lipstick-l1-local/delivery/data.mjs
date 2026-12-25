import { fromTrial, edit, git, write, note, out } from './edit.mjs';
import { readFileSync } from 'node:fs';
for (const file of ['packages/core/src/data/items.json','packages/core/src/data/npc-condition.json','packages/core/src/data/npc-lipstick.json',
  'packages/core/src/data/validate.ts','packages/core/src/condition/catalog.ts','packages/core/src/lipstick/types.ts','packages/core/src/lipstick/catalog.ts']) fromTrial(file);
edit('packages/core/src/data/validate.ts', text => text.replaceAll('tile-society-21', 'tile-society-20'));
edit('packages/core/src/index.ts', text => "export * from './lipstick/types.js';\nexport * from './lipstick/catalog.js';\n" + text);
edit('packages/core/src/condition/__tests__/npc-condition-data.test.ts', text => text.replace("drugStore: {", "drugStore: { lipsticks: ['lychee-lipstick', 'cherry-lipstick', 'strawberry-lipstick', 'peach-lipstick', 'grape-lipstick', 'blackberry-lipstick'],"));
edit('packages/core/src/__tests__/catalog-data.test.ts', text => text.replace("expect(catalogHash(Object.fromEntries(Object.entries(ITEM_CATALOG).filter(([id])=>!added.has(id)))))", "expect(catalogHash(Object.fromEntries(Object.entries(ITEM_CATALOG).filter(([id])=>!added.has(id)&&!NPC_CONDITION.drugStore.lipsticks.includes(id)))))")
  .replace('faa10275a276083c586daa3aa010de09924d0cf5df181dab0625423b9faf84e5', 'aef93b4d6238632a4e6e8803f54c63e98c5e2b0426995feafc0522df3ea6038d'));
const red = JSON.parse(readFileSync(out + 'red.json', 'utf8'));
note(`RED commit ${git(['rev-parse','HEAD']).trim()}: ${red.numTotalTests} total, ${red.numFailedTests} failed, ${red.numPassedTests} passed; baseline is the sole passing case. No product code existed in that commit. Recaptured base-v20.json equals the trial witness byte-for-byte.`);
