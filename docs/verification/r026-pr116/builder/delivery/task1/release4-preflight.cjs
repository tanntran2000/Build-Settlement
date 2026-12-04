module.exports = c => {
  c.check(c.crypto.createHash('sha256').update(c.fs.readFileSync(c.path.join(c.delivery,'../r026-wp.md'))).digest('hex') === '9e82a5285476e055a75ab62e5555071268deaca072598cec0b26de68b9e34f7e','Correction 4 WP hash');
  c.check(c.head === 'e2f4b781cde09950458cf92067aad5e317656b64' && c.git('branch','--show-current') === 'perf/r026-end-week','Required branch/base');
  c.check(c.git('status','--porcelain=v1') === '?? packages/simulation/src/__tests__/end-week-checks.test.ts','Only authorized test before implementation');
  c.run('rg',['-n','INVALID_COMMAND|INVALID_STATE|STALE_COMMAND|spyOn','packages/simulation/src/__tests__/world-npc.test.ts']);
};
