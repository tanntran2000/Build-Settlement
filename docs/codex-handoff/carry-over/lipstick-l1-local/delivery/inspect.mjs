import { read, cwd } from './edit.mjs';
for (const name of ['robbery','raid','wound','death']) {
  const s = JSON.parse(read('packages/persistence/src/__tests__/fixtures/society-v20/life-crime-' + name + '.json')).state;
  console.log(JSON.stringify({ name, seed: s.city.world.worldMetadata.worldSeed, outsideSeed: s.outside.seed, gold: s.city.world.settlements.settlement_haven_01.inventory.gold,
    revision: s.city.revision, crime: s.city.society.order.crime, security: s.city.society.order.security }));
}
for (const [file, start, count] of [
  ['packages/core/src/world/__tests__/npc-generator.test.ts',60,6],
  ['packages/persistence/src/__tests__/upgrade-v18.test.ts',23,20],
]) console.log(file + '\n' + read(file).split('\n').slice(start,start+count).join('\n'));
