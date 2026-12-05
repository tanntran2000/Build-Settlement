const fs = require('fs');
const [input, output] = process.argv.slice(2);
let t = fs.readFileSync(input, 'utf8');
const swap = (from, to) => { if (t.split(from).length !== 2) throw new Error('not found once: ' + from); t = t.replace(from, () => to); };
swap('-[^/]+' + String.fromCharCode(92) + '.js$`);', '-[^/]+[.]js$`);');
swap("  await expect(log).toContainText('PANEL_LOAD_FAILED');\n  await expect(log).toContainText('Occurrences: 1');\n",
  "  const entry = log.getByRole('listitem').filter({ hasText: 'PANEL_LOAD_FAILED' });\n  await expect(entry).toHaveCount(1);\n  await expect(entry).toContainText(/Occurrences: 1 ·/);\n");
fs.writeFileSync(output, t);
