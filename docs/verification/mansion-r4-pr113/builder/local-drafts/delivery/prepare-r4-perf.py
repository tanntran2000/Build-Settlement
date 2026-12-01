from pathlib import Path
import shutil
src=Path(r'C:/Users/Admin/.t3/local-drafts/mansion-r3/delivery/fix-r1/perf');dst=Path(r'C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/perf');dst.mkdir(exist_ok=True)
for name in ['f3-rule.mjs','instrument-mansion.mjs','fixtures/normal-full-mansion-v15.json','fixtures/easy-full-mansion-v15.json']:
 p=dst/name;p.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(src/name,p)
s=(src/'measure-mansion-week.mjs').read_text(encoding='utf-8')
s=s.replace("const base = 'ac47c9cb9957e37a8e0cb2466b54fbf79a8c57fb';","const base = '3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9';")
a=s.index('registerHooks({');b=s.index('\nconst head =',a)
s=s[:a]+'''// Base is an immutable Git-backed module namespace, never another checkout.
const basePaths = new Set(git('ls-tree', '-r', '--name-only', base, 'packages').split('\\n'));
const baseSources = new Map();
const baseSource = path => {
  if (!baseSources.has(path)) baseSources.set(path, execFileSync('git', ['show', base + ':' + path], { cwd: headDir, encoding: 'utf8', maxBuffer: 16000000 }));
  return baseSources.get(path);
};
registerHooks({
  resolve(specifier, context, next) {
    const root = roots.find(url => context.parentURL?.startsWith(url)) ?? roots[1];
    if (specifier.startsWith('@haven/')) {
      const [, workspace] = specifier.split('/');
      return { url: new URL('packages/' + workspace + '/src/index.ts', root).href, shortCircuit: true };
    }
    if (specifier.startsWith('.') && context.parentURL?.startsWith(roots[0])) {
      const candidate = new URL(specifier, context.parentURL);
      const path = decodeURIComponent(candidate.href.slice(roots[0].length));
      if (path.endsWith('.js') && basePaths.has(path.slice(0, -3) + '.ts')) candidate.pathname = candidate.pathname.slice(0, -3) + '.ts';
      return { url: candidate.href, shortCircuit: true };
    }
    if (specifier.startsWith('.') && specifier.endsWith('.js') && context.parentURL?.endsWith('.ts')) {
      const candidate = new URL(specifier.slice(0, -3) + '.ts', context.parentURL);
      if (existsSync(candidate)) return next(candidate.href, context);
    }
    return next(specifier, context);
  },
  load(url, context, next) {
    const isBase = url.startsWith(roots[0]);
    if (isBase && url.endsWith('.json')) return { format: 'json', source: baseSource(decodeURIComponent(url.slice(roots[0].length))), shortCircuit: true };
    if (!url.startsWith('file:') || !url.endsWith('.ts')) return next(url, context);
    const source = isBase ? baseSource(decodeURIComponent(url.slice(roots[0].length))) : readFileSync(new URL(url), 'utf8');
    const code = instrument && url.startsWith(roots[1]) ? instrumentMansionSource(url, source.replaceAll('\\r\\n', '\\n')) : source;
    const { outputText } = ts.transpileModule(code, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext }, fileName: url });
    return { format: 'module', source: outputText, shortCircuit: true };
  },
});
''' +s[b:]
a=s.index('  const needs = player.needs');b=s.index('  const run =',a)
s=s[:a]+'''  const playerBefore = structuredClone(player);
  const resetRows = npcs.map(npc => ({ npc, before: structuredClone(npc) }));
  const reset = () => {
    for (const { npc, before } of resetRows) {
      Object.assign(npc.character.skills, before.character.skills);
      Object.assign(npc.character.emotions, before.character.emotions);
      Object.assign(npc.character.needs, before.character.needs);
      Object.assign(npc.character.relationshipToPlayer, before.character.relationshipToPlayer);
      npc.life.stress = before.life.stress;
      npc.life.mind = before.life.mind;
      for (const part of Object.keys(before.life.sexExp)) Object.assign(npc.life.sexExp[part], before.life.sexExp[part]);
      npc.household.obedience = before.household.obedience;
      npc.household.training = before.household.training;
    }
    player.needs = playerBefore.needs;
    Object.assign(player.character.skills, playerBefore.character.skills);
    Object.assign(player.character.emotions, playerBefore.character.emotions);
    Object.assign(player.character.needs, playerBefore.character.needs);
    player.character.health = playerBefore.character.health;
  };
''' +s[b:]
s=s.replace('  const expected = run();','  const beforeHash = jsonHash({ npcs, player });\n  const expected = run();\n  const expectedHash = jsonHash({ npcs, player });')
s=s.replace('    assert.deepEqual(run(), expected);','    assert.equal(jsonHash({ npcs, player }), beforeHash);\n    assert.deepEqual(run(), expected);\n    assert.equal(jsonHash({ npcs, player }), expectedHash);')
s=s.replace('  return Array.from({ length: 20000 }, () => {','  assert.equal(jsonHash({ npcs, player }), expectedHash);\n  const samples = Array.from({ length: 20000 }, () => {')
s=s.replace('    return ns;\n  });\n}', '    return ns;\n  });\n  assert.equal(jsonHash({ npcs, player }), expectedHash);\n  return samples;\n}')
(dst/'measure-mansion-week.mjs').write_text(s,encoding='utf-8',newline='\n')
print('Prepared paired rule and runner; no benchmark executed')
