const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict'), { spawnSync } = require('node:child_process');
const root = process.argv[2], out = __dirname, scope = JSON.parse(fs.readFileSync(path.join(out, 'scope.json'), 'utf8'));
function git(args) { const r = spawnSync('git', args, { cwd: root, shell: false, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 }); assert.equal(r.status, 0, r.stderr); return r.stdout.trim(); }
const diff = git(['diff', '--binary', scope.start + '..HEAD']);
const secret = /\b(?:sk-[A-Za-z0-9]{20,}|gh[pousr]_[A-Za-z0-9]{20,})|-----BEGIN [A-Z ]*PRIVATE KEY-----/;
assert(!secret.test(diff)); assert.equal(git(['status', '--porcelain']), '');
const data = { head: git(['rev-parse', 'HEAD']), tree: git(['rev-parse', 'HEAD^{tree}']), sourceDiffSecretMarkers: false, utc: new Date().toISOString(), exit: 0 };
fs.writeFileSync(path.join(out, 'pre-push-scan.json'), JSON.stringify(data, null, 2) + '\n'); console.log(JSON.stringify(data));
