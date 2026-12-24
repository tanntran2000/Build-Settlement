const fs = require('node:fs');
const path = require('node:path');
const [file, start = '1', count = '400'] = process.argv.slice(2);
const p = path.isAbsolute(file) ? file : path.join(__dirname, file);
const lines = fs.readFileSync(p, 'utf8').split(/\r?\n/);
console.log(lines.slice(+start - 1, +start - 1 + +count).map((s, i) => `${+start + i}: ${s}`).join('\n'));
