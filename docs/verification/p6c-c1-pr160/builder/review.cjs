const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const cwd = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
for (const name of ['p6c-c1-tests.patch', 'p6c-c1-product.patch']) {
  const patch = fs.readFileSync(path.join(__dirname, name), 'utf8');
  const blocks = patch.split(/(?=^diff --git )/m).filter(Boolean);
  const readable = [];
  for (const block of blocks) {
    const file = block.match(/^diff --git a\/(.*?) b\/(.*?)$/m)[2];
    const lines = block.split('\n');
    const adds = lines.filter(s => s.startsWith('+') && !s.startsWith('+++'));
    const removed = lines.filter(s => s.startsWith('-') && !s.startsWith('---'));
    console.log(`${name}: ${file}: +${adds.length} -${removed.length}`);
    if (/fixtures\//.test(file) && file.endsWith('.json')) {
      const isNew = block.includes('--- /dev/null');
      const base = isNew ? '' : cp.execFileSync('git', ['show', `e83a1512ce24fe08d85aaab5c0a4754d6d46a748:${file}`], { cwd, encoding: 'utf8', maxBuffer: 30_000_000 });
      const source = base.split('\n');
      const result = [];
      let cursor = 0;
      let inHunk = false;
      for (const s of lines) {
        const h = s.match(/^@@ -(\d+)(?:,\d+)? \+\d+(?:,\d+)? @@/);
        if (h) {
          const target = Math.max(0, +h[1] - 1);
          result.push(...source.slice(cursor, target));
          cursor = target;
          inHunk = true;
        } else if (inHunk && s.startsWith('+')) result.push(s.slice(1));
        else if (inHunk && s.startsWith('-')) cursor++;
        else if (inHunk && s.startsWith(' ')) { result.push(s.slice(1)); cursor++; }
      }
      result.push(...source.slice(cursor));
      JSON.parse(result.join('\n'));
      readable.push(`${lines[0]}\n[JSON fixture parsed in full: ${adds.length} added JSON lines, ${Buffer.byteLength(block)} bytes]`);
    } else readable.push(block);
  }
  fs.writeFileSync(path.join(__dirname, `${name}.review.txt`), readable.join('\n'), 'utf8');
}
