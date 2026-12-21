'use strict';
// Read-only cleanup preflight. This script never deletes or alters the target.
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const crypto = require('node:crypto');
const zlib = require('node:zlib');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const draft = __dirname;
const repo = 'D:/Thong_Tin/Build-Settlement';
const target = path.resolve('C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2');
const intendedParent = path.resolve('C:/Users/ADMIN/.t3/worktrees/Build-Settlement');
assert.equal(path.dirname(target), intendedParent);
assert.equal(path.basename(target), 'p7e-e2b2');
assert(!fs.lstatSync(target).isSymbolicLink(), 'Worktree root must not be a junction.');
const report = { utcStart: new Date().toISOString(), target, ownerApproval: 'Tan: ok; relayed by T3 Claude on TUF',
 commands: [], packages: [], wrappers: [], caches: [], errors: [], clean: false };
const sha = (b, algorithm = 'sha256') => crypto.createHash(algorithm).update(b).digest('hex');
function git(args, cwd = target) {
 const r = cp.spawnSync('git', args, { cwd, encoding: 'utf8', windowsHide: true, maxBuffer: 16 * 1024 * 1024 });
 report.commands.push({ utc: new Date().toISOString(), cwd, args, exit: r.status, output: r.stdout, stderr: r.stderr });
 assert.equal(r.status, 0, JSON.stringify(report.commands.at(-1)));
 return r.stdout;
}
const persist = () => fs.writeFileSync(path.join(draft, 'HOUSEKEEPING-FOLLOWUP.json'), JSON.stringify(report, null, 2) + '\n', 'utf8');
function inventory(folder, root = folder) {
 const result = { files: [], links: [], nested: [], directories: 0, bytes: 0 };
 function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
   const absolute = path.join(dir, entry.name), stat = fs.lstatSync(absolute);
   const name = path.relative(root, absolute).replaceAll('\\', '/');
   if (entry.name === '.git' && dir !== root) result.nested.push(name);
   if (stat.isSymbolicLink()) result.links.push({ path: name, target: fs.readlinkSync(absolute) });
   else if (stat.isDirectory()) { result.directories++; walk(absolute); }
   else if (stat.isFile()) {
    result.bytes += stat.size;
    result.files.push({ path: name, bytes: stat.size, sha256: sha(fs.readFileSync(absolute)) });
   } else throw Error('Unexpected file kind: ' + name);
  }
 }
 walk(folder); return result;
}
function tarFiles(bytes) {
 const raw = zlib.gunzipSync(bytes), files = new Map();
 let extended = {}, longPath, rootPrefix;
 for (let offset = 0; offset + 512 <= raw.length;) {
  const header = raw.subarray(offset, offset + 512);
  if (header.every(b => b === 0)) break;
  const str = (a, b) => header.subarray(a, b).toString('utf8').replace(/\0.*$/s, '');
  const size = parseInt(str(124, 136).trim() || '0', 8);
  assert(Number.isSafeInteger(size) && size >= 0);
  const body = raw.subarray(offset + 512, offset + 512 + size), kind = str(156, 157);
  const prefix = str(345, 500), short = str(0, 100);
  let name = longPath || extended.path || (prefix ? prefix + '/' : '') + short;
  offset += 512 + Math.ceil(size / 512) * 512;
  if (kind === 'x' || kind === 'g') {
   let cursor = 0; extended = {};
   while (cursor < body.length) {
    const space = body.indexOf(32, cursor), length = Number(body.subarray(cursor, space).toString());
    assert(Number.isSafeInteger(length) && length > 0);
    const row = body.subarray(space + 1, cursor + length - 1).toString('utf8'), equal = row.indexOf('=');
    extended[row.slice(0, equal)] = row.slice(equal + 1); cursor += length;
   }
   continue;
  }
  if (kind === 'L') { longPath = body.toString('utf8').replace(/\0.*$/s, ''); continue; }
  extended = {}; longPath = undefined;
  if (kind === '5') continue;
  assert(kind === '' || kind === '0', 'Unsupported tar entry ' + kind + ': ' + name);
  const slash = name.indexOf('/'); assert(slash > 0, 'Archive entry has no root: ' + name);
  rootPrefix ??= name.slice(0, slash);
  assert.equal(name.slice(0, slash), rootPrefix, 'Archive has mixed roots.');
  name = name.slice(slash + 1);
  assert(name && !name.split('/').includes('..'));
  files.set(name, body);
 }
 return files;
}
async function verify() {
 report.worktrees = git(['worktree', 'list', '--porcelain'], repo);
 report.base = git(['rev-parse', 'origin/main']).trim();
 report.head = git(['rev-parse', 'HEAD']).trim();
 assert.equal(report.head, 'cba2b674e709cfb26cd7ca76d80d25b40fe41375');
 assert.equal(git(['branch', '--show-current']).trim(), 'feat/p7e-e2b2-ntr-behaviour');
 assert.equal(git(['status', '--porcelain']), '');
 git(['merge-base', '--is-ancestor', 'HEAD', 'origin/main']);
 assert.equal(git(['log', '--oneline', 'origin/main..HEAD']), '');
 assert.equal(git(['ls-files', '--others', '--exclude-standard']), '');
 assert.equal(git(['submodule', 'status']), '');
 const ignored = git(['status', '--ignored', '--porcelain']);
 const expected = ['node_modules/', 'packages/core/dist/', 'packages/simulation/dist/', 'packages/ui/dist/',
  'packages/ui/node_modules/', 'packages/ui/regression/dist/', 'test-results/'].map(p => '!! ' + p).join('\n') + '\n';
 assert.equal(ignored, expected, 'Ignored roots changed unexpectedly.');
 report.inventory = inventory(target);
 assert.equal(report.inventory.nested.length, 0);
 assert.equal(report.inventory.links.length, 5);
 for (const link of report.inventory.links) {
  assert(link.path.startsWith('node_modules/@haven/'));
  const resolved = path.resolve(path.dirname(path.join(target, link.path)), link.target);
  assert(resolved.startsWith(target + path.sep), 'External workspace link: ' + link.path);
 }
 const lock = JSON.parse(fs.readFileSync(path.join(target, 'package-lock.json'), 'utf8'));
 const installed = JSON.parse(fs.readFileSync(path.join(target, 'node_modules/.package-lock.json'), 'utf8'));
 report.lockSha256 = sha(fs.readFileSync(path.join(target, 'package-lock.json')));
 const accounted = new Set(['node_modules/.package-lock.json']);
 const binTargets = new Map();
 let archiveFiles = 0;
 for (const [folder, meta] of Object.entries(installed.packages)) {
  if (meta.link || !folder.includes('node_modules/')) continue;
  const expectedMeta = lock.packages[folder]; assert(expectedMeta, 'Unlisted installed package: ' + folder);
  for (const key of ['version', 'resolved', 'integrity']) assert.equal(meta[key], expectedMeta[key], folder + ': ' + key);
  const [algorithm, base64] = meta.integrity.split('-'); assert.equal(algorithm, 'sha512');
  const hash = Buffer.from(base64, 'base64').toString('hex');
  const archive = path.join(process.env.LOCALAPPDATA, 'npm-cache/_cacache/content-v2/sha512', hash.slice(0, 2), hash.slice(2, 4), hash.slice(4));
  const bytes = fs.readFileSync(archive); assert.equal(sha(bytes, algorithm), hash, folder + ': cache integrity');
  const expectedFiles = tarFiles(bytes);
  for (const [relative, contents] of expectedFiles) {
   const name = folder + '/' + relative, actual = fs.readFileSync(path.join(target, name));
   assert(actual.equals(contents), 'Custom dependency bytes: ' + name);
   accounted.add(name); archiveFiles++;
  }
  const packageJson = JSON.parse(expectedFiles.get('package.json').toString('utf8'));
  let bins = packageJson.bin;
  if (typeof bins === 'string') bins = { [packageJson.name.replace(/^@[^/]+\//, '')]: bins };
  if (bins) for (const [name, relative] of Object.entries(bins)) {
   const binFolder = folder.slice(0, folder.lastIndexOf('node_modules/') + 'node_modules/'.length) + '.bin/';
   binTargets.set(binFolder + name, folder + '/' + relative.replace(/^\.\//, ''));
  }
  report.packages.push({ folder, version: meta.version, archiveSha512: hash, identicalFiles: expectedFiles.size });
 }
 const shimPath = 'C:/Program Files/nodejs/node_modules/npm/node_modules/cmd-shim/lib/index.js';
 const shimSource = fs.readFileSync(shimPath, 'utf8');
 const generated = new Map();
 const fakeFs = {
  stat: (...args) => fs.promises.stat(...args), readFile: (...args) => fs.promises.readFile(...args),
  mkdir: async () => {}, unlink: async () => {}, chmod: async () => {},
  writeFile: async (name, contents) => generated.set(path.resolve(name), Buffer.from(contents)),
 };
 const moduleShim = { exports: {} };
 vm.runInNewContext(shimSource, { module: moduleShim, exports: moduleShim.exports,
  require: name => name === 'fs/promises' ? fakeFs : name === 'path' ? path
    : name === './to-batch-syntax' ? require(path.join(path.dirname(shimPath), 'to-batch-syntax.js'))
    : (() => { throw Error('Unexpected shim import: ' + name); })(),
  process, Buffer, console, setTimeout, clearTimeout,
 }, { filename: shimPath });
 for (const [name, source] of binTargets) {
  if (!fs.existsSync(path.join(target, name))) continue;
  await moduleShim.exports(path.join(target, source), path.join(target, name));
 }
 for (const entry of report.inventory.files) {
  if (!entry.path.includes('node_modules/')) continue;
  if (accounted.has(entry.path)) continue;
  if (entry.path.includes('/.bin/')) {
   const expectedBytes = generated.get(path.resolve(target, entry.path));
   assert(expectedBytes, 'Unknown executable wrapper: ' + entry.path);
   assert(fs.readFileSync(path.join(target, entry.path)).equals(expectedBytes), 'Custom bin wrapper: ' + entry.path);
   report.wrappers.push(entry); continue;
  }
  assert(/^node_modules\/\.vite\/vitest\/[a-z0-9]+\/results\.json$/.test(entry.path), 'Unexpected ignored dependency file: ' + entry.path);
  JSON.parse(fs.readFileSync(path.join(target, entry.path), 'utf8')); report.caches.push(entry);
 }
 report.archiveFiles = archiveFiles;
 report.clean = true; report.utcEnd = new Date().toISOString(); persist();
 console.log(JSON.stringify({ clean: true, base: report.base, head: report.head, bytes: report.inventory.bytes,
  files: report.inventory.files.length, links: report.inventory.links, packages: report.packages.length,
  archiveFiles, wrappers: report.wrappers.length, caches: report.caches.map(x => x.path) }, null, 2));
}
verify().catch(error => {
 report.errors.push({ name: error.name, message: error.message }); report.utcEnd = new Date().toISOString(); persist();
 console.error(error.stack); process.exitCode = 1;
});
