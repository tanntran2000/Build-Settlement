from pathlib import Path
import datetime as dt
import hashlib
import json
import subprocess
import sys

sys.stdout.reconfigure(encoding='utf-8')
f = Path(__file__).parent
p = f.parent
r = Path('C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01')
git = lambda *a: subprocess.check_output(['git', *a], cwd=r, text=True, encoding='utf-8').strip()
head = '39539437c15fece178b8a20032e6c0cb56d0df97'
tree = 'f82129b478cffad56f2657a56937f4ca8ce68f07'
assert git('rev-parse', 'HEAD') == head and git('rev-parse', 'HEAD^{tree}') == tree
assert git('status', '--porcelain') == ''
assert json.loads((f / 'status.json').read_text(encoding='utf-8-sig'))['stage'] == 'all-gates-and-smoke-passed'
assert 'keep-awake released' in (f / 'keep-awake-r4-output.txt').read_text(encoding='utf-8-sig')
assert (p / 'proof-baseline.json').read_bytes() == (p / 'proof-working.json').read_bytes()
for n, h in {
    'HOLD.md': '8ece4585aa79df7f2238104907e9af1534760f5741866efc127a6da70d80112e',
    'PERF-HOLD.md': '4d97792ed14af492acfc78bd441a3babb2c9d0bb6131241b88ca66606cad73b7',
    'pinned/measure-mansion-week.mjs': 'c6fc26466a05b7cb752349d8bfa8ff6871407b57d198ee8087abd9e82e62ea90',
}.items():
    assert hashlib.sha256((p / n).read_bytes()).hexdigest() == h
plan = p.parent.parent / 'binding-plan-fbeadc2.md'
assert hashlib.sha256(plan.read_bytes()).hexdigest() == '8d8ae69096392246e8201c7e5c23d29e0a0183f019ee62988643ecabd0e21023'
for n in [p / 'README.md', f / 'README.md']:
    text = n.read_text(encoding='utf-8')
    for quote in ['Tân', 'Sửa cả 4', 'Cho sửa thêm', 'Chấp nhận, đi tiếp']:
        assert quote in text, (n, quote)
extensions = {'.md', '.txt', '.json', '.py', '.mjs', '.ts', '.svelte', '.patch', '.ps1', '.ndjson', '.html', '.css', '.js'}
checked = []
for path in sorted(p.rglob('*')):
    if not path.is_file() or path.name == 'SHA256SUMS.txt' or path.suffix.lower() not in extensions:
        continue
    text = path.read_bytes().decode('utf-8-sig', errors='strict')
    assert '\ufffd' not in text and '\x00' not in text, path
    checked.append(path.relative_to(p).as_posix())
(f / 'utf8-audit.json').write_text(json.dumps(dict(
    utc=dt.datetime.now(dt.timezone.utc).isoformat(), head=head, tree=tree, result='PASS',
    method='Strict UTF-8, optional BOM; no replacement character or NUL; exact Vietnamese owner quotes verified',
    checkedInputs=checked), ensure_ascii=False, indent=2) + '\n', encoding='utf-8')

def seal(folder):
    manifest = folder / 'SHA256SUMS.txt'
    files = sorted((path for path in folder.rglob('*') if path.is_file() and path != manifest),
                   key=lambda path: path.relative_to(folder).as_posix())
    manifest.write_text(''.join(hashlib.sha256(path.read_bytes()).hexdigest() + '  ' +
                               path.relative_to(folder).as_posix() + '\n' for path in files),
                        encoding='utf-8', newline='\n')
    for line in manifest.read_text(encoding='utf-8').splitlines():
        digest, name = line.split('  ', 1)
        assert hashlib.sha256((folder / name).read_bytes()).hexdigest() == digest, name
    return dict(entries=len(files), sha256=hashlib.sha256(manifest.read_bytes()).hexdigest())

nested = seal(f)
outer = seal(p)
assert '  final/SHA256SUMS.txt\n' in (p / 'SHA256SUMS.txt').read_text(encoding='utf-8')
print(json.dumps(dict(head=head, tree=tree, nested=nested, parent=outer, textInputs=len(checked)), indent=2))
