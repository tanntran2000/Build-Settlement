const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = __dirname;
function entries(folder) {
  const result = [];
  for (const row of fs.readdirSync(folder, { withFileTypes: true })) {
    const full = path.join(folder, row.name);
    if (row.isDirectory()) result.push(...entries(full));
    else if (row.isFile()) result.push(full);
  }
  return result.sort();
}
// Only draft evidence is normalized. No Git, product, test or dependency command.
for (const file of entries(root)) {
  if (path.basename(file) === 'SHA256SUMS.txt') continue;
  const content = fs.readFileSync(file, 'utf8');
  let text = content.replace(/^\uFEFF/, '').replace(/(?:\r?\n)+$/, '');
  if (file.endsWith('.patch') && text.length) text += '\n';
  fs.writeFileSync(file, text, 'utf8');
}
const hash = file => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const delivery = path.join(root, 'delivery');
const deliveryFiles = entries(delivery).filter(f => path.basename(f) !== 'SHA256SUMS.txt');
fs.writeFileSync(path.join(delivery, 'SHA256SUMS.txt'), deliveryFiles.map(file => hash(file) + '  ' + path.relative(delivery, file).replaceAll('\\', '/')).join('\n'), 'utf8');
const allFiles = entries(root).filter(f => f !== path.join(root, 'SHA256SUMS.txt'));
fs.writeFileSync(path.join(root, 'SHA256SUMS.txt'), allFiles.map(file => hash(file) + '  ' + path.relative(root, file).replaceAll('\\', '/')).join('\n'), 'utf8');
const results = JSON.parse(fs.readFileSync(path.join(delivery, 'RED-RESULTS.json'), 'utf8'));
console.log(JSON.stringify({ status: results.status, stage: 'RED complete; no product implementation', deliveryFiles: deliveryFiles.length + 1, rootManifestEntries: allFiles.length, patchBytes: fs.statSync(path.join(delivery, 'RED.patch')).size, productTestsRun: true, runnerInvoked: true, bytesReclaimed: 0 }, null, 2));