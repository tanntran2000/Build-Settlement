const fs = require('node:fs');
const path = require('node:path');
const d = 'C:/Users/Admin/.t3/local-drafts/deps-02/delivery';
const preflightPath = path.join(d, 'preflight.txt');
const preflight = fs.readFileSync(preflightPath, 'utf8');
const projected = preflight.split('\n').map(line => {
  if (!line.startsWith('{"ghsa_id":')) return line;
  const data = JSON.parse(line);
  return JSON.stringify({ ghsa_id: data.ghsa_id, withdrawn_at: data.withdrawn_at }) +
    '\n[Evidence projection of the raw API response: required fields retained; advisory descriptions and public contributor profiles omitted under AGENTS.md section 6.6.]';
}).join('\n');
fs.writeFileSync(preflightPath, projected, 'utf8');
fs.copyFileSync('C:/Users/Admin/.t3/local-drafts/deps-02/run-builder.cjs', path.join(d, 'builder-runner.cjs'));
fs.copyFileSync('C:/Users/Admin/.t3/local-drafts/deps-02/deps-02-wp.md', path.join(d, 'binding-wp.md'));
console.log('Prepared binding WP and runner copies; limited raw advisory API evidence to ghsa_id and withdrawn_at to exclude public contributor profile data. Gate/audit/smoke output is unchanged.');
