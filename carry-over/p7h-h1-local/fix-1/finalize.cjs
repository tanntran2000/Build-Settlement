const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict'), { spawnSync } = require('node:child_process'), { createHash } = require('node:crypto');
const root = process.argv[2], out = __dirname, read = name => JSON.parse(fs.readFileSync(path.join(out, name), 'utf8'));
function git(args) { const r = spawnSync('git', args, { cwd: root, shell: false, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 }); assert.equal(r.status, 0, r.stderr); return r.stdout.trim(); }
const meta = read('head.json'), gates = read('gates.json'), pushed = read('push.json'), unit = read('unit-summary.json'), guard = read('guard.json'), probes = read('probe-summary.json');
const timing = read('timing.json'), baseDownload = read('download-main.json'), download = read('download-trial.json');
const architecturePassed = Number(fs.readFileSync(path.join(out, 'gate-5.txt'), 'utf8').match(/ℹ pass (\d+)/)?.[1]);
assert.equal(architecturePassed, 154);
const probability = read('unit.raw.json').testResults.flatMap(f => f.assertionResults).find(t => t.fullName.includes('10,000 real engine rolls'));
assert.equal(probability.status, 'passed'); assert(probability.duration < 120000);
fs.writeFileSync(path.join(out, 'verification-summary.json'), JSON.stringify({ head: meta.head, tree: meta.tree, units: { total: unit.total, passed: unit.passed, failed: unit.failed },
  architecture: { passed: architecturePassed, failed: 0 }, probability: { drawsPerChance: 10000, twoPointLimit: 2, durationMs: probability.duration, timeoutMs: 120000, workerCap: null },
  gates: gates.results.map(r => ({ gate: r.gate, exit: r.exit })) }, null, 2) + '\n');
assert(gates.complete); assert.equal(unit.failed, 0); assert.equal(guard.violations, 0); assert.deepEqual(probes.fuzz.found, {}); assert.deepEqual(probes.court.bad, []);
assert.equal(git(['rev-parse', 'HEAD']), meta.head); assert.equal(git(['rev-parse', 'HEAD^{tree}']), meta.tree); assert.equal(git(['status', '--porcelain']), '');
assert.equal(git(['branch', '--show-current']), 'feat/wander-rules'); assert.equal(git(['ls-remote', 'origin', 'refs/heads/feat/wander-rules']).split(/\s+/)[0], meta.head);
assert.equal(pushed.remote, meta.head); assert(timing.stats.trial.median < 50); assert(download.belowBudget);
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const secretMarkers = /\b(?:sk-[A-Za-z0-9]{20,}|gh[pousr]_[A-Za-z0-9]{20,})|-----BEGIN [A-Z ]*PRIVATE KEY-----/;
assert(!secretMarkers.test(git(['diff', '--binary', meta.start + '..HEAD'])), 'Secret marker in source diff');
const oldPackets = [];
for (const [label, folder, manifest] of [
  ['historical HOLD', out, 'SHA256SUMS.hold.txt'], ['step-0', path.join(out, '..', 'step-0'), 'SHA256SUMS.txt'],
  ['step-0-r2', path.join(out, '..', 'step-0-r2'), 'SHA256SUMS.txt'], ['original delivery', path.join(out, '..', 'delivery'), 'SHA256SUMS.txt'],
]) {
  const lines = fs.readFileSync(path.join(folder, manifest), 'utf8').trim().split(/\r?\n/);
  for (const line of lines) { const match = /^([a-f0-9]{64})  (.+)$/.exec(line); assert(match); assert.equal(sha(fs.readFileSync(path.join(folder, match[2]))), match[1], label + ': ' + match[2]); }
  oldPackets.push({ label, filesVerified: lines.length, unchanged: true });
}
let bytesRemoved = 0, filesRemoved = 0;
for (const name of ['r2-red.raw.json', 'r2-green-focused.raw.json', 'unit.raw.json', 'main-engine.cjs', 'trial-engine.cjs', 'timing-main-input.json']) {
  const file = path.resolve(out, name); assert(file.startsWith(out + path.sep));
  if (fs.existsSync(file)) { assert(fs.lstatSync(file).isFile()); bytesRemoved += fs.statSync(file).size; filesRemoved++; fs.unlinkSync(file); }
}
const fixed = meta.rows.filter(r => !r.file.includes('/__tests__/'));
const rows = meta.rows.map(r => `| ${r.file} | +${r.added}/−${r.removed} |`).join('\n');
const mainMs = timing.stats.main.median, trialMs = timing.stats.trial.median, deltaMs = trialMs - mainMs;
const report = `# P7-H H1 fix-1 — hoàn tất round 2\n\nPushed head: \`${meta.head}\`. Tree: \`${meta.tree}\`. Branch: \`feat/wander-rules\`, PR #168. Push fast-forward, exit 0. Không sửa PR, không review, không merge.\n\nBase main: \`${meta.base}\`; start fix-1: \`${meta.start}\`; plan: \`${meta.plan}\` (19–23). Owner gỡ HOLD bằng “Cho sửa test, làm tiếp”, brief \`bf16c31b\`.\n\n## Commits và RED/GREEN\n\n${meta.commits.map(c => '- ' + c).join('\n')}\n\nRED trên product head xuất phát: 221 tests, 172 PASS, 49 FAIL đúng mục tiêu, exit 1. Test hai card GREEN ngay từ đầu sau sửa fixture chính xác được duyệt. Các lỗi: 22 core limits, 22 persistence limits, 3 tham chiếu v21, 2 pin/completeness bonusCap. GREEN focused: 221/221, exit 0; typecheck trước commit GREEN exit 0.\n\nFinal unit ở exact pushed head: **${unit.passed}/${unit.total}**, ${unit.failed} FAIL, ${unit.pending} pending, ${unit.files.length} files. Tất cả 7 gate chạy đúng thứ tự ở head trên, exit: ${gates.results.map(r => r.exit).join(', ')}. Architecture checks và architecture tests PASS; chi tiết count trong gate-5.txt. Không chạy smoke.\n\n## Kết quả thực chạy\n\n| Kiểm tra | Kết quả |\n|---|---|\n| Fuzz, file gốc chạy một lần, 60 s, seed 1 | ${probes.fuzz.tried} trạng thái thử; ${probes.fuzz.valid} hợp lệ; ${probes.fuzz.commands} lệnh; found = {} |\n| Court, file gốc chạy một lần | 40 seeds × 104 = ${probes.court.endWeeks[1]} End Weeks; ${probes.court.attemptedCommands} lệnh thử, ${probes.court.acceptedCommands} thành công; bad = []; maxKnown = ${probes.court.maxKnown}; chaos 0.35 |\n| Guard bot sau push | ${guard.games} seeds (1000–1039), target 104 tuần, 4 processes; ${guard.completedWeeks} tuần thực chơi; ${guard.fallen} fallen; 0 violations |\n| End Week 100 NPC + 3 known, TUF | main ${mainMs.toFixed(3)} ms → fix-1 ${trialMs.toFixed(3)} ms median (${deltaMs >= 0 ? '+' : ''}${deltaMs.toFixed(3)} ms; ${(deltaMs / mainMs * 100).toFixed(2)}%); dưới 50 ms |\n| First download production, gzip JS/CSS eager | main ${baseDownload.gzip} B → fix-1 ${download.gzip} B; dưới budget ${download.budget} B |\n\nTiming chạy riêng, sau các job chậm; 32 warmups, 200 cặp AB/BA luân phiên. Cả input main và fix-1 ở open week 2; ba người quen có city key tuần 1 nên không cần tạo log giả tuần hiện tại. Clone ngoài timer; lệnh End Week thực; xác nhận 100 NPC và guard hợp lệ. Save fixture ${timing.saveBytes} B. Baseline là đúng main b8a2b5a3, không phải head trước fix. Production UI main được build riêng rồi trả lại branch và build feature; hash download feature giữ nguyên.\n\n## Phạm vi và khác biệt\n\n${meta.rows.length} file sửa trong fix-1: ${fixed.length} product, ${meta.rows.length - fixed.length} test/support mới của PR. Không file ngoài allowlist; không sửa existing test từ main; không sửa npc-wander-week.ts, text hay thêm refusal. ${meta.fixLinesWithoutJson} dòng thay đổi fix-1 ngoài JSON; toàn nhánh ${meta.changedLines} dòng ngoài JSON/fixtures, dưới 2400.\n\n| File | Dòng thay đổi từ start |\n|---|---:|\n${rows}\n\nMột hàm hasWanderLogProof dùng chung cho session guard và detached rows. Current-week proof chỉ đọc log có tuần bằng open city week; không thêm equality cho mọi save. bonusCap=60 có validation và được dùng ở cả hai nơi; mọi numeric leaf được pin độc lập. Migration quét city key trong id/npcId/from trên bản clone, giữ nguyên source và chấp nhận opaque departed refs cũ.\n\n## HOLD và môi trường\n\nHOLD cũ được giữ nguyên đầy đủ, gồm report.md/hold.json/patch/log và SHA256SUMS.hold.txt. Chẩn đoán robbery reserve đã được cloud xác nhận (excessMilli 8750). Fixture sửa đúng chỉ dẫn: Purse 0 trước End Week, robbery null sau Next Week, rồi cấp 30000. Không có HOLD mới.\n\nProbe chạy đồng thời trong hai invocation độc lập, maxWorkers=4; từng file chỉ chạy một lần, không rerun. Court đủ 40 seeds trong một worker nên mất 237.60 s thay vì khoảng một phút; protocol và hash input được ghi rõ. Hai bản .test.ts tạm đã xóa theo tên. Không chạy lại 500 seeds, pace hoặc sameness trong fix-1; bằng chứng cũ nằm ở packet delivery trước.\n\nGiữ worktree được giao trên feat/wander-rules tại pushed head, sạch, để Tester/Orchestrator tiếp tục PR #168. Không tạo worktree/branch mới. Các packet cũ được xác minh SHA và không thay đổi.\n`;
fs.writeFileSync(path.join(out, 'final-report.md'), report + `\nArchitecture tests: **${architecturePassed}/${architecturePassed} PASS**. Probability test: 10000 draws mỗi chance, giới hạn 2 điểm, ${probability.duration} ms < 120000 ms; full suite không cap worker.\n`);
const esc = v => String(v).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const chart = (label, a, b, format) => {
  const max = Math.max(a, b) * 1.08;
  return `<section><p>${esc(label)}</p>${[['main b8a2b5a3', a, 1], ['fix-1 3ffe95ff', b, 2]].map(([name, value, color]) =>
    `<div class="row"><span>${name}</span><div class="track"><div class="bar" style="width:${value / max * 100}%;background:var(--chart-${color})"></div></div><strong>${format(value)}</strong></div>`).join('')}</section>`;
};
fs.writeFileSync(path.join(out, 'comparison.html'), `<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0;color:var(--foreground);font:14px var(--font-sans)}section{margin:0 0 20px}p{margin:0 0 12px;font-weight:600}.row{display:grid;grid-template-columns:112px minmax(50px,1fr) 105px;gap:8px;align-items:center;margin:10px 0}.row span{color:var(--muted-foreground);font-size:12px}.track{height:20px}.bar{height:20px;border-radius:3px}strong{text-align:right;font:13px var(--font-mono)}small{color:var(--muted-foreground)}@media(max-width:420px){.row{grid-template-columns:95px minmax(40px,1fr) 90px;gap:5px}}</style></head><body>${chart('End Week · median · 100 NPC + 3 known', mainMs, trialMs, v => v.toFixed(3) + ' ms')}${chart('First download · production JS/CSS · gzip', baseDownload.gzip, download.gzip, v => Math.round(v).toLocaleString('en-US') + ' B')}<small>TUF · exact main and pushed fix-1 head · End Week: 200 alternating pairs</small></body></html>`);
const validation = { utc: new Date().toISOString(), head: meta.head, tree: meta.tree, remote: pushed.remote, branch: 'feat/wander-rules', worktreeClean: true,
  oldPackets, temporaryFilesRemoved: filesRemoved, temporaryBytesRemoved: bytesRemoved, suppliedProbeCopiesRemoved: 2,
  noFullJsonTestReports: true, noBuildFolders: true, noMachinePaths: true, noEmailOrSecretMarkers: true, sourceDiffSecretMarkers: false, noFileOverFiveMB: true };
fs.writeFileSync(path.join(out, 'final-validation.json'), JSON.stringify(validation, null, 2) + '\n');
const names = fs.readdirSync(out).filter(name => name !== 'SHA256SUMS.txt').sort();
for (const name of names) {
  const p = path.join(out, name); assert(fs.lstatSync(p).isFile(), name); const bytes = fs.readFileSync(p); assert(bytes.length <= 5000000, name);
  const text = bytes.toString('utf8'); assert(!/\b[A-Za-z]:[\\/]|\/(?:Users|home)\//.test(text), 'Machine path: ' + name);
  assert(!/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/.test(text), 'Email: ' + name);
  assert(!/\b(?:sk-[A-Za-z0-9]{20,}|gh[pousr]_[A-Za-z0-9]{20,})|-----BEGIN [A-Z ]*PRIVATE KEY-----/.test(text), 'Secret: ' + name);
  assert(!/trace\.zip|\.raw\.json$/.test(name), name);
}
fs.writeFileSync(path.join(out, 'SHA256SUMS.txt'), names.map(name => sha(fs.readFileSync(path.join(out, name))) + '  ' + name).join('\n') + '\n');
console.log(JSON.stringify({ head: meta.head, tree: meta.tree, files: names.length, units: unit.passed, gates: gates.results.map(r => r.exit), guard: { games: guard.games, weeks: guard.completedWeeks, fallen: guard.fallen, violations: 0 }, timing: timing.stats, download: { main: baseDownload.gzip, fix: download.gzip }, oldPackets, temporaryBytesRemoved: bytesRemoved }));
