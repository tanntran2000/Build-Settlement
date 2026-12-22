// P7-DESC D1a fix-1 (TASK-21). Usage: node d1a-fix1.cjs <worktree> tests|product
// Keeps line endings, checks LF-normalised SHA-256 before and after, refuses a second run.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const [root, part] = process.argv.slice(2);
const sha = s => crypto.createHash('sha256').update(s, 'utf8').digest('hex');
const EDITS = {
  tests: {
    file: 'packages/core/src/condition/__tests__/npc-condition-data.test.ts', pre: 'e0531528bad638b2dfa86d3d30841505142023157d6775e604179036f8b12bb4', post: '56299d6cbfcb4c2d5daaacefe961bcba2eb83dfd3dbf11778d2b0a7e793ea8f8',
    subs: [[`it.each([
  ['extra', 0, 'extra', 'unexpected field'],`, `it.each(['{pa{name}rt}', '{name} {pa{name}rt}'])('D110 does not join text fragments into a placeholder: %s', value => {
  rejects(changed('text.warn', value), 'text.warn', 'missing placeholder {part}');
});
it('D110 rejects a broken fragment beside every required placeholder', () => {
  rejects(changed('text.warn', '{name} {part} {pa{name}rt}'), 'text.warn', 'unknown placeholder');
});
it.each(['getter', 'value'])('D111 rejects a missing field that Object.prototype would supply: %s', kind => {
  const raw = structuredClone(EXPECTED); Reflect.deleteProperty(raw.wear, 'rest');
  let reads = 0, error: unknown;
  Object.defineProperty(Object.prototype, 'rest', kind === 'getter'
    ? { configurable: true, get() { reads++; return 2; } } : { configurable: true, value: 2 });
  try { validateNpcCondition(raw); } catch (caught) { error = caught; }
  finally { Reflect.deleteProperty(Object.prototype, 'rest'); }
  expect(reads).toBe(0);
  expect(error).toBeInstanceOf(CatalogError);
  expect((error as Error).message).toBe('npc-condition.json#wear.rest: expected integer >= 0');
});
it.each([
  ['extra', 0, 'extra', 'unexpected field'],`]],
  },
  product: {
    file: 'packages/core/src/data/validate.ts', pre: '30ee7445ae72982042bd6639e791eca3522c167630e7463379a7e35a79564f21', post: 'd81092ee3dbce964790856db1fb03e933b934daf2f6a03e032235412eb9373e3',
    subs: [[`        for (const [key, rule] of Object.entries(shape))
            rule(fields[key], ref, child(field, key));
    };
}
function tuple(`, `        for (const [key, rule] of Object.entries(shape))
            rule(Object.hasOwn(fields, key) ? fields[key] : undefined, ref, child(field, key));
    };
}
function tuple(`], [`        let remaining = raw as string;
        for (const token of tokens) {
            if (!remaining.includes(token)) fail(file, field, 'missing placeholder ' + token);
            remaining = remaining.replaceAll(token, '');
        }
        if (/[{}]/.test(remaining)) fail(file, field, 'unknown placeholder');`, `        const source = raw as string;
        for (const token of tokens)
            if (!source.includes(token)) fail(file, field, 'missing placeholder ' + token);
        // A space keeps the text around a removed token from joining into a new one.
        if (/[{}]/.test(tokens.reduce((rest, token) => rest.replaceAll(token, ' '), source)))
            fail(file, field, 'unknown placeholder');`]],
  },
};
const edit = EDITS[part];
if (!root || !edit) { console.error('usage: node d1a-fix1.cjs <worktree> tests|product'); process.exit(2); }
const target = path.join(root, edit.file), raw = fs.readFileSync(target, 'utf8');
const crlf = raw.includes('\r\n'); let text = raw.replace(/\r\n/g, '\n');
if (process.argv[4] !== '--hash' && sha(text) !== edit.pre) { console.error('REFUSED pre-hash ' + sha(text)); process.exit(1); }
if (process.argv[4] === '--hash') console.log('pre ' + sha(text));
for (const [a, b] of edit.subs) {
  if (text.split(a).length !== 2) { console.error('REFUSED anchor: ' + a.slice(0, 60)); process.exit(1); }
  text = text.split(a).join(b);
}
if (process.argv[4] === '--hash') { console.log('post ' + sha(text)); process.exit(0); }
if (sha(text) !== edit.post) { console.error('REFUSED post-hash ' + sha(text)); process.exit(1); }
fs.writeFileSync(target, crlf ? text.replace(/\n/g, '\r\n') : text, 'utf8');
console.log(`OK ${edit.file} ${crlf ? 'CRLF' : 'LF'} ${edit.pre.slice(0, 8)} -> ${edit.post.slice(0, 8)}`);
