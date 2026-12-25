import { readFileSync, writeFileSync } from 'node:fs';
const root = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1/';
const colours = ['lychee', 'cherry', 'strawberry', 'peach', 'grape', 'blackberry'];
const itemFile = root + 'packages/core/src/data/items.json';
const items = JSON.parse(readFileSync(itemFile, 'utf8'));
for (const [i, colour] of colours.entries()) items.definitions[colour + '-lipstick'] = {
  name: colour[0].toUpperCase() + colour.slice(1) + ' Lipstick', category: 'consumable', rarity: i < 4 ? 'common' : 'rare', basePriceMilli: i < 4 ? 5000 : 15000,
};
writeFileSync(itemFile, JSON.stringify(items, null, 2) + '\n');
const conditionFile = root + 'packages/core/src/data/npc-condition.json';
const condition = JSON.parse(readFileSync(conditionFile, 'utf8'));
condition.drugStore.lipsticks = colours.map(colour => colour + '-lipstick');
writeFileSync(conditionFile, JSON.stringify(condition, null, 2) + '\n');
