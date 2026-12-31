import { spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { dirname, resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const root = process.cwd();
const drafts = dirname(fileURLToPath(import.meta.url));
const [label, kind, ...args] = process.argv.slice(2);
mkdirSync(join(drafts, 'runs'), { recursive: true });
const stamp = new Date().toISOString();
const git = args => spawnSync('git', args, { cwd: root, encoding: 'utf8', shell: false }).stdout.trim();
const command = kind === 'npm' ? process.execPath : kind === 'node' ? process.execPath : kind;
const argv = kind === 'npm' ? [join(dirname(process.execPath), 'node_modules/npm/bin/npm-cli.js'), ...args] : args;
const result = spawnSync(command, argv, { cwd: root, encoding: 'utf8', shell: false, maxBuffer: 64 * 1024 * 1024, env: { ...process.env, FORCE_COLOR: '0', NO_COLOR: '1', ...(kind === 'browser' ? { CI: '1' } : {}) } });
let output = `${result.stdout ?? ''}${result.stderr ?? ''}`.replaceAll(root, '<workspace>').replaceAll(root.replaceAll('\\', '/'), '<workspace>');
const log = `UTC ${stamp}\nHEAD ${git(['rev-parse','HEAD'])}\nTREE ${git(['rev-parse','HEAD^{tree}'])} (working edits may follow)\nCOMMAND ${kind} ${args.join(' ')}\n${output}\nEXIT ${result.status}\n`;
writeFileSync(join(drafts, 'runs', `${label}.txt`), log, 'utf8');
console.log(output.split(/\r?\n/).slice(-28).join('\n'));
console.log(`EXIT ${result.status}; LOG runs/${label}.txt`);
if (kind === 'npm' && args[0] === 'run' && args[1] === 'build' && result.status === 0) {
  const html = readFileSync(resolve(root, 'packages/ui/dist/index.html'), 'utf8');
  const files = [...html.matchAll(/<(script|link)\b[^>]*>/g)].flatMap(([tag]) => {
    const url = /\s(?:src|href)="\/(assets\/[^\"]+\.(?:js|css))"/.exec(tag)?.[1];
    return url && (tag.startsWith('<script') ? /\stype="module"/.test(tag) : /\srel="(?:modulepreload|stylesheet)"/.test(tag)) ? [url] : [];
  });
  const rows = files.map(file => [file, gzipSync(readFileSync(resolve(root, 'packages/ui/dist', file))).length]);
  const size = rows.reduce((n, row) => n + row[1], 0);
  writeFileSync(join(drafts, 'runs', `${label}-download.txt`), `First download: ${size} B gzip\n${rows.map(r => r.join('\t')).join('\n')}\n`, 'utf8');
  console.log(`FIRST DOWNLOAD ${size} B gzip`);
}
process.exitCode = result.status ?? 1;
