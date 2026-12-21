const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const root = 'C:/Users/ADMIN/Desktop/Thông tin/Build-Settlement';
const records = [], results = [];
let failure = null;
function save() {
  const value = { utc: new Date().toISOString(), mode: 'CHECK-ONLY per relay; no deletion', bytesReclaimed: 0, results, records, failure };
  fs.writeFileSync(path.join(__dirname, 'HOUSEKEEPING.json'), JSON.stringify(value, null, 2), 'utf8');
  const text = ['E4a step 2 — CHECK-ONLY. No worktree or branch deletion. Bytes reclaimed: 0.', ...records.map(r => `UTC: ${r.utc}\nCWD: ${r.cwd}\nCommand: ${[r.exe, ...r.args].join(' ')}\nSTDOUT:\n${r.stdout}\nSTDERR:\n${r.stderr}\nExit code: ${r.exitCode}`), 'Inventory:\n' + JSON.stringify(results, null, 2), failure ? 'HOLD:\n' + failure : 'All requested observable checks completed. Arbitrary handles/CWD and inaccessible process command lines remain unverified.'].join('\n\n');
  fs.writeFileSync(path.join(__dirname, 'HOUSEKEEPING.txt'), text, 'utf8');
}
function run(exe, args, cwd = root) {
  const r = cp.spawnSync(exe, args, { cwd, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024, windowsHide: true });
  const record = { utc: new Date().toISOString(), cwd, exe, args, stdout: r.stdout || '', stderr: r.stderr || '', exitCode: r.status, error: r.error?.message };
  records.push(record); save();
  if (r.status !== 0 || r.error) throw Error(JSON.stringify(record, null, 2));
  return record;
}
try {
  for (const [name, branch] of [['p7e-e3a', 'feat/p7e-e3a-ntr-commands'], ['p7e-e3b', 'feat/p7e-e3b-ntr-consent-body']]) {
    const folder = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/' + name;
    if (run('git', ['status', '--porcelain'], folder).stdout !== '') throw Error(name + ': status is not empty');
    run('git', ['merge-base', '--is-ancestor', 'HEAD', 'origin/main'], folder);
    run('git', ['merge-base', '--is-ancestor', branch, 'origin/main']);
    const head = run('git', ['rev-parse', 'HEAD'], folder).stdout.trim();
    const untracked = run('git', ['ls-files', '--others', '--exclude-standard'], folder).stdout;
    if (untracked !== '') throw Error(name + ': unexpected untracked files');
    const ignored = run('git', ['status', '--ignored', '--porcelain'], folder).stdout;
    const ignoredFiles = run('git', ['ls-files', '--others', '-i', '--exclude-standard'], folder).stdout.split('\n').filter(Boolean);
    run('git', ['submodule', 'status'], folder);
    const inventory = { regularBytes: 0, regularFiles: 0, directories: 0, nestedRepositories: [], junctions: [] };
    function visit(dir) {
      for (const row of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, row.name), rel = path.relative(folder, full).replaceAll('\\', '/');
        if (row.name === '.git' && dir !== folder) inventory.nestedRepositories.push(rel);
        const stat = fs.lstatSync(full);
        if (stat.isSymbolicLink()) inventory.junctions.push({ path: rel, target: fs.readlinkSync(full) });
        else if (stat.isDirectory()) { inventory.directories++; visit(full); }
        else if (stat.isFile()) { inventory.regularFiles++; inventory.regularBytes += stat.size; }
      }
    }
    visit(folder);
    if (inventory.nestedRepositories.length) throw Error(name + ': nested repositories found');
    const target = folder.replaceAll('/', '\\');
    const ps = `$ErrorActionPreference='Stop'; $needle='${target}'.ToLowerInvariant(); $hits=@(); $missing=0; $moduleErrors=0; $all=@(Get-CimInstance Win32_Process); foreach($p in $all){if(-not $p.CommandLine){$missing++}; if($p.ProcessId -eq $PID){continue}; $cmd=([string]$p.CommandLine).Replace('/','\\').ToLowerInvariant(); $exe=([string]$p.ExecutablePath).Replace('/','\\').ToLowerInvariant(); if($cmd.Contains($needle) -or $exe.StartsWith($needle)){$hits+=@{pid=$p.ProcessId;name=$p.Name;method='command line or executable'}}}; foreach($p in @(Get-Process)){if($p.Id -eq $PID){continue};try{foreach($m in $p.Modules){if(([string]$m.FileName).ToLowerInvariant().StartsWith($needle)){$hits+=@{pid=$p.Id;name=$p.ProcessName;method='module'}}}}catch{$moduleErrors++}}; [Console]::Write((ConvertTo-Json -InputObject @{matches=$hits;processCount=$all.Count;unavailableCommandLines=$missing;moduleErrors=$moduleErrors;limitations='Arbitrary handles and process CWD unverified; no process stopped'} -Depth 6 -Compress))`;
    const process = JSON.parse(run('powershell.exe', ['-NoProfile', '-Command', ps]).stdout);
    results.push({ name, folder, branch, head, status: 'empty', headAncestorExit: 0, branchAncestorExit: 0, untracked: [], ignored, ignoredFilesCount: ignoredFiles.length, inventory, process, sizeMethod: 'logical regular-file bytes without following junctions; physical allocation not measured' });
    save();
    if (process.matches.length) throw Error(name + ': observed process is using folder');
    console.log(JSON.stringify(results.at(-1), null, 2));
  }
} catch (e) { failure = e.stack; save(); console.error(failure); process.exitCode = 1; }