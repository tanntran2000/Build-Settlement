const { git, header, hold, cwd, dir, base } = require('./run.cjs');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const zlib = require('node:zlib');
const assert = require('node:assert/strict');
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
try {
  assert(!fs.existsSync(path.join(dir, 'HOLD.txt')));
  const buildLog = fs.readFileSync(path.join(dir, 'gate-7-build.txt'), 'utf8');
  assert(buildLog.includes('EXIT CODE: 0'), 'Gate 7 has not passed');
  const baselineMetadata = JSON.parse(fs.readFileSync(path.join(dir, 'baseline-provenance.json'), 'utf8'));
  assert.equal(baselineMetadata.base, base);
  assert.equal(baselineMetadata.tree, git('rev-parse', base + '^{tree}'));
  const baseline = path.join(dir, 'bundle-base');
  const current = path.join(dir, 'bundle-head');
  fs.cpSync(path.join(cwd, 'packages/ui/dist'), current, { recursive: true, errorOnExist: true, force: false });
  const baseFiles = fs.readdirSync(path.join(baseline, 'assets'));
  const headFiles = fs.readdirSync(path.join(current, 'assets'));
  assert.equal(baseFiles.length, headFiles.length);
  const pairs = baseFiles.map(name => {
    const extension = path.extname(name);
    const matches = headFiles.filter(file => path.extname(file) === extension);
    assert.equal(matches.length, 1, 'Ambiguous bundle file extension');
    return [name, matches[0]];
  });
  const shortHead = git('rev-parse', '--short', 'HEAD');
  const measurements = [];
  for (const [baseName, headName] of pairs) {
    const before = fs.readFileSync(path.join(baseline, 'assets', baseName));
    const after = fs.readFileSync(path.join(current, 'assets', headName));
    let equal;
    let shaLiteralOccurrences = 0;
    if (baseName.endsWith('.js')) {
      const oldText = before.toString('utf8');
      const newText = after.toString('utf8');
      shaLiteralOccurrences = newText.split(shortHead).length - 1;
      assert.equal(oldText.split(baselineMetadata.baseBuildSHA).length - 1, 1);
      assert.equal(shaLiteralOccurrences, 1);
      equal = oldText.replaceAll(baselineMetadata.baseBuildSHA, '<BUILD_SHA>') === newText.replaceAll(shortHead, '<BUILD_SHA>');
    } else equal = before.equals(after);
    assert(equal, 'Bundle changed beyond build SHA: ' + baseName);
    measurements.push({ baseName, headName, baseBytes: before.length, headBytes: after.length, baseGzipBytes: zlib.gzipSync(before).length, headGzipBytes: zlib.gzipSync(after).length, baseSHA256: sha(before), headSHA256: sha(after), equalApartFromBuildSHA: equal, shaLiteralOccurrences });
  }
  let baseHtml = fs.readFileSync(path.join(baseline, 'index.html'), 'utf8');
  let headHtml = fs.readFileSync(path.join(current, 'index.html'), 'utf8');
  for (const [before, after] of pairs) { baseHtml = baseHtml.replaceAll(before, '<ASSET:' + path.extname(before) + '>'); headHtml = headHtml.replaceAll(after, '<ASSET:' + path.extname(after) + '>'); }
  assert.equal(baseHtml, headHtml, 'HTML changed beyond asset filename hash');
  const result = { utc: new Date().toISOString(), head: git('rev-parse', 'HEAD'), tree: git('rev-parse', 'HEAD^{tree}'), base, baseTree: baselineMetadata.tree, method: 'Fresh exact-base build with current toolchain and Git checkout filters; compare JS after replacing exactly one build SHA literal per bundle; CSS/font byte comparison; HTML compare after asset filename normalization.', node: process.version, measurements, htmlEqualApartFromAssetHash: true, verdict: 'PASS: bundle unchanged apart from the build SHA literal and its derived JS filename/hash reference.' };
  fs.writeFileSync(path.join(dir, 'bundle-comparison.json'), JSON.stringify(result, null, 2) + '\n', 'utf8');
  fs.writeFileSync(path.join(dir, 'bundle-comparison.txt'), header() + 'COMMAND: node compare-bundle.cjs\n' + JSON.stringify(result, null, 2) + '\nEXIT CODE: 0\n', 'utf8');
  console.log(JSON.stringify(result, null, 2));
} catch (error) { hold(error); }
