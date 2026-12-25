const fs = require('node:fs');
const path = require('node:path');
const { gzipSync } = require('node:zlib');
const { createHash } = require('node:crypto');
const dist = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1/packages/ui/dist';
const prefix = process.argv[2] ? process.argv[2] + '-' : '';
const seen = new Set(), files = [];
function visit(relative) {
  relative = relative.replace(/^\//, ''); if (seen.has(relative)) return; seen.add(relative);
  const body = fs.readFileSync(path.join(dist, relative)), text = body.toString('utf8');
  files.push({ file: relative, bytes: body.length, gzipBytes: gzipSync(body).length, sha256: createHash('sha256').update(body).digest('hex') });
  if (relative.endsWith('.html')) {
    for (const match of text.matchAll(/(?:src|href)=["']([^"']+\.(?:js|css))["']/g)) visit(match[1]);
  } else if (relative.endsWith('.js')) {
    for (const match of text.matchAll(/\b(?:import|export)\s*(?:[^;"'()]*?\s*from\s*)?["']([^"']+)["']/g))
      if (match[1].startsWith('.')) visit(path.posix.join(path.posix.dirname(relative), match[1]));
  }
}
visit('index.html');
const result = { utc: new Date().toISOString(), method: 'Production HTML, static JS import closure, modulepreloads and linked CSS; gzip each response with default Node gzip. Lazy chunks and fonts excluded, matching the application payload measure of C4.', limitBytes: 250000, gzipBytes: files.reduce((sum, row) => sum + row.gzipBytes, 0), files };
result.passed = result.gzipBytes < result.limitBytes;
fs.writeFileSync(path.join(__dirname, prefix + 'first-download.json'), JSON.stringify(result, null, 2) + '\n', 'utf8');
fs.copyFileSync(path.join(dist, 'index.html'), path.join(__dirname, prefix + 'production-index.html'));
console.log(JSON.stringify(result, null, 2)); process.exitCode = result.passed ? 0 : 1;
