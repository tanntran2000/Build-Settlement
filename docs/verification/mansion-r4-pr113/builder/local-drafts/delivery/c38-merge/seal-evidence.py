from pathlib import Path
import datetime
import hashlib
import json
import subprocess

root = Path(r'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01')
folder = Path(__file__).resolve().parent
head = '11f68138d4a0985565c35b30d129e5c272d455c7'
tree = 'de2ba9e372320c0ace3f4b0b37d728f896da747a'

def git(*args):
    result = subprocess.run(['git', *args], cwd=root, capture_output=True)
    assert result.returncode == 0, result.stderr
    return result.stdout

assert git('rev-parse', 'HEAD').decode().strip() == head
assert git('rev-parse', 'HEAD^{tree}').decode().strip() == tree
assert git('status', '--porcelain') == b''
assert git('show', '-s', '--format=%P', 'HEAD').decode().strip() == (
    '4f0c3935e365ab8d3f4ab607bb9719e170807fc7 '
    '27ea1c99f37add27c1a33168bcf88e32891a7091'
)
lock = git('cat-file', 'blob', 'HEAD:package-lock.json')
assert lock == (folder / 'lockfile-committed.json').read_bytes()
assert lock.count(b'\r') == 0
assert hashlib.sha256(lock).hexdigest() == '24740ab485b6a351edc1e733ddc90dcfdecf54e5224fd8f223e8aa52de350b15'
assert (folder / 'actual-deps-only.patch').read_bytes() == (folder / 'expected-deps-only.patch').read_bytes()

checks = json.loads((folder / 'step3-checks.json').read_text(encoding='utf-8'))
assert checks['head'] == head and checks['tree'] == tree
for field in ['noConflict', 'diffExactlyApprovedMainDelta', 'treeMatchesDryRun', 'clean', 'checksBeforeAnyOtherPostMergeAction']:
    assert checks[field] is True, field
assert checks['changedFiles'] == ['package-lock.json']
assert checks['addedLines'] == checks['removedLines'] == 3
remote = json.loads((folder / 'remote-verification.json').read_text(encoding='utf-8'))
assert all(row['exit'] == 0 for row in remote)
assert remote[4]['stdout'].split() == [head, 'refs/heads/feat/mansion-furniture']

for name in ['merge.txt', 'npm-ci.txt', 'npm-audit.txt', 'push.txt', 'switch.txt']:
    text = (folder / name).read_text(encoding='utf-8')
    assert 'EXIT_CODE 0' in text, name
assert 'found 0 vulnerabilities' in (folder / 'npm-audit.txt').read_text(encoding='utf-8')
assert '4f0c3935..11f68138' in (folder / 'push.txt').read_text(encoding='utf-8')
assert 'force' not in (folder / 'push.txt').read_text(encoding='utf-8')

readme = (folder / 'README.md').read_text(encoding='utf-8')
assert readme.endswith((folder / 'correction38-verbatim.md').read_text(encoding='utf-8'))
assert 'M\u1edf PR deps ri\u00eang' in readme
assert 'Dot \u0111\u00e3 merg v\u00e0 xanh' in readme
plan = Path(r'C:/Users/Admin/.t3/local-drafts/mansion-r4/binding-plan-391796e.md').read_bytes()
assert hashlib.sha256(plan).hexdigest() == '62eaadbde718c6858d346f360e6909bae8c9b7204fdbc57e16374f262e89bc9b'
assert plan == git('show', '391796e54402e2ed66766231df7942e737b7ea76:docs/superpowers/plans/2026-11-28-mansion-rooms.md')

validation = {
    'utc': datetime.datetime.now(datetime.timezone.utc).isoformat(),
    'head': head, 'tree': tree, 'worktreeClean': True,
    'immediateMergeChecks': 'PASS', 'remoteHead': head,
    'committedLockfileCrBytes': 0, 'approvedPatchEquality': True,
    'npmCiExit': 0, 'npmAuditExit': 0, 'pushExit': 0,
    'utf8OwnerQuotesVerified': True, 'bindingPlanHashAndGitBlobMatch': True,
    'scope': 'merge/install/audit/push only; no gates or smoke',
}
(folder / 'evidence-validation.json').write_bytes((json.dumps(validation, indent=2) + '\n').encode('utf-8'))
files = sorted(p for p in folder.rglob('*') if p.is_file() and p.name != 'SHA256SUMS.txt')
assert all(p.parent == folder for p in files), 'Unexpected nested directory'
for path in files:
    decoded = path.read_bytes().decode('utf-8')
    assert '\ufffd' not in decoded and '\0' not in decoded, str(path)
manifest = ''.join(hashlib.sha256(p.read_bytes()).hexdigest() + '  ' + p.relative_to(folder).as_posix() + '\n' for p in files)
(folder / 'SHA256SUMS.txt').write_bytes(manifest.encode('utf-8'))
assert b'\r' not in (folder / 'SHA256SUMS.txt').read_bytes()
for line in manifest.splitlines():
    expected, name = line.split('  ', 1)
    assert hashlib.sha256((folder / name).read_bytes()).hexdigest() == expected
result = subprocess.run([r'C:/Program Files/Git/usr/bin/sha256sum.exe', '-c', 'SHA256SUMS.txt'], cwd=folder, capture_output=True, text=True)
print(result.stdout, end='')
if result.stderr:
    print(result.stderr)
assert result.returncode == 0
print('SHA256SUM_CHECK_EXIT 0')
print('EVIDENCE_FILES', len(files))
print('MANIFEST_SHA256', hashlib.sha256((folder / 'SHA256SUMS.txt').read_bytes()).hexdigest())
print('FINAL_HEAD', head)
print('FINAL_TREE', tree)
