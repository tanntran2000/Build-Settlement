import path from 'node:path'; import { fileURLToPath } from 'node:url';
const packet=path.dirname(fileURLToPath(import.meta.url)), root=process.cwd();
export default { root, resolve:{ alias:{ '@trial/core':path.join(root,'packages/core/src/index.ts'),'@trial/command':path.join(root,'packages/simulation/src/character-life-command.ts'),'@trial/fixture':path.join(root,'packages/simulation/src/__tests__/acquisition-fixture.ts'),'@trial/lipstick-data':path.join(root,'packages/core/src/data/npc-lipstick.json') } }, test:{dir:packet,include:['sameness.trial.ts'],testTimeout:600000,maxWorkers:1} };
