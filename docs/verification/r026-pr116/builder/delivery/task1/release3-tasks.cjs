module.exports = c => {
  const {fs,path,crypto,root,delivery,phase,check,git,npx,write,append} = c;
  const test = 'packages/simulation/src/__tests__/end-week-checks.test.ts';
  if (phase === 'task1/red-rerun') {
    check(crypto.createHash('sha256').update(fs.readFileSync(path.join(delivery,'../r026-wp.md'))).digest('hex') === '9c7e56da7f065f3380d376c5107bf18337510808598567fcda11ac8d71515d55', 'Correction 3 WP SHA-256');
    check(c.head === 'e2f4b781cde09950458cf92067aad5e317656b64' && git('branch','--show-current') === 'perf/r026-end-week', 'Base/branch');
    check(git('status','--porcelain=v1') === '?? '+test, 'Only allowlisted baseline test');
    fs.copyFileSync(path.join(root,test),path.join(delivery,'task1/red-rerun-test.ts.txt'));
    append('Prescribed RED: exactly two count tests fail, four behavior tests pass.\n');
    const r = npx(['vitest','run',test],{expectedExit:1});
    check(/2 failed\s*\|\s*4 passed/.test(require('node:util').stripVTControlCharacters(r.stdout)), 'Exactly two count failures and four behavior passes');
  } else if (phase === 'task1/inspect') {
    c.run('rg',['-n','vi\\.spyOn|vi\\.mock|delegates','packages/simulation/src/__tests__/character-life-command.test.ts']);
    c.run('rg',['-n','executeWorldNpcCommand|executeWorldNpcCityCommand','packages/simulation/src','-g','*.test.ts']);
    c.run('git',['show','HEAD:packages/simulation/src/world-npc.ts']);
    c.run('git',['show','HEAD:packages/simulation/src/tile-trial.ts']);
  } else if (phase === 'task1/green' || phase === 'task2/green') {
    npx(['vitest','run','packages/simulation']);
  } else throw Error('Unknown phase '+phase);
};
