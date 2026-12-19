'use strict';
// E2b.2 RED r2 editor (Claude, Orchestrator). Two test lines, typing only; no assertion changes.
// 1. npc-ntr-data.test.ts: the 'empty confrontation text' row gets its fifth element `false` (TS2345 at :598).
// 2. npc-ntr-behaviour.test.ts: `expectedContext` is typed as core.ItemWeekContext (TS2345 at :325).
// Line endings are kept as found (LF or CRLF); hashes are checked on the LF-normalised text.
// Usage: node redfix-r2.cjs <worktree>
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const sha = s => crypto.createHash('sha256').update(s).digest('hex');
const edits = [
  {
    file: 'packages/core/src/ntr/__tests__/npc-ntr-data.test.ts',
    pre: 'b29c54e23795f4b61482bae4cd83fb2b938a6554d11aaccb3325a5332fd63650',
    post: '0acc9b0f4a9a6a9e3b277530574af5e51bb8385b91564bca2558a4cb0e3bf7f4',
    from: "  ['empty confrontation text', 'text.confrontation', '', 'npc-ntr.json#text.confrontation: expected nonempty string'],\n",
    to: "  ['empty confrontation text', 'text.confrontation', '', 'npc-ntr.json#text.confrontation: expected nonempty string', false],\n",
  },
  {
    file: 'packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts',
    pre: 'c889ae45072245cc9e663c143d6d0dc343e8a3490b9c7ddbbf824686c3f62c56',
    post: '204ad35746fd86eef1f5c8b996c602790849024cb79821505b1f314b8d31316a',
    from: '    const expectedContext = { ...ctx, postSkills:',
    to: '    const expectedContext: core.ItemWeekContext = { ...ctx, postSkills:',
  },
];
const plan = edits.map(e => {
  const file = path.join(process.argv[2], e.file);
  const raw = fs.readFileSync(file, 'utf8');
  const crlf = raw.includes('\r\n');
  const lf = raw.replace(/\r\n/g, '\n');
  assert.ok(!lf.includes('\r'), `${e.file}: no lone CR`);
  if (crlf) assert.equal(raw.split('\r\n').length, raw.split('\n').length, `${e.file}: uniform CRLF`);
  assert.equal(sha(lf), e.pre, `${e.file}: pre-edit SHA-256 (LF-normalised RED)`);
  assert.equal(lf.split(e.from).length, 2, `${e.file}: unique anchor`);
  const next = lf.replace(e.from, e.to);
  assert.equal(sha(next), e.post, `${e.file}: post-edit SHA-256 (LF-normalised)`);
  const out = crlf ? next.replace(/\n/g, '\r\n') : next;
  return { e, file, raw, out, crlf };
});
for (const p of plan) {
  fs.writeFileSync(p.file, p.out, 'utf8');
  assert.equal(fs.readFileSync(p.file, 'utf8'), p.out, `${p.e.file}: written bytes`);
}
console.log(JSON.stringify(plan.map(p => ({ file: p.e.file, eol: p.crlf ? 'crlf' : 'lf', pre: p.e.pre, post: p.e.post, bytes: Buffer.byteLength(p.out) }))));
