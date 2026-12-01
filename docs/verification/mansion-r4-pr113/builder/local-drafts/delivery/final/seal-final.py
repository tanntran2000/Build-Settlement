from pathlib import Path
import datetime as dt
import hashlib
import json
import subprocess
import sys

sys.stdout.reconfigure(encoding='utf-8')
packet = Path('C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery')
root = Path('C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01')
head = '9112b09d17d9edc95e788fd7d14ed7afefa0a3b6'
tree = '1a44a197a11eb2b9a7fc2c1745cfe40b655b6848'

def git(*args):
    return subprocess.check_output(['git', *args], cwd=root, encoding='utf-8').strip()

assert git('rev-parse', 'HEAD') == head
assert git('rev-parse', 'HEAD^{tree}') == tree
assert git('status', '--porcelain') == ''
assert git('ls-remote', '--heads', 'origin', 'refs/heads/feat/mansion-furniture').split() == [head, 'refs/heads/feat/mansion-furniture']
delivery = json.loads((packet / 'DELIVERY.json').read_text(encoding='utf-8'))
assert delivery['stage'] == 'complete-pushed'
assert 'released' in (packet / 'final/keep-awake-r4-output.txt').read_text(encoding='utf-8').lower()
binding = packet.parent / 'binding-plan-9f883a2.md'
assert hashlib.sha256(binding.read_bytes()).hexdigest() == 'c1a112c93abd8607025618fe4064a4acf4bd36804c94bd1bdfee4663f739bcef'
assert hashlib.sha256((packet / 'perf/measure-mansion-week.mjs').read_bytes()).hexdigest() == 'c6fc26466a05b7cb752349d8bfa8ff6871407b57d198ee8087abd9e82e62ea90'
readme = (packet / 'README.md').read_text(encoding='utf-8')
for text in ['Tân', 'Duyệt cả 7', 'Duyệt sửa 1 dòng', 'Duyệt sửa 2 fixture', 'Cho sửa thêm 1 vòng', 'Cho làm tiếp', 'Duyệt cả hai', 'Cho tối ưu 1 vòng', 'Chấp nhận, đi tiếp', '→', '×']:
    assert text in readme, text
assert readme.count('### Correction20 substitution ') == 46

manifest = packet / 'SHA256SUMS.txt'
snapshot = packet / 'SHA256SUMS-before-final.txt'
if not snapshot.exists():
    snapshot.write_bytes(manifest.read_bytes())
text_extensions = {'.md', '.txt', '.json', '.py', '.mjs', '.ts', '.svelte', '.patch', '.ps1', '.ndjson', '.html', '.css', '.js'}
checked = []
for path in sorted(packet.rglob('*')):
    if path.is_file() and path != manifest and path.suffix.lower() in text_extensions:
        decoded = path.read_bytes().decode('utf-8-sig', errors='strict')
        assert '\ufffd' not in decoded and '\x00' not in decoded, str(path)
        checked.append(path.relative_to(packet).as_posix())
verification = packet / 'final/utf8-verification.json'
verification.write_text(json.dumps(dict(utc=dt.datetime.now(dt.timezone.utc).isoformat(), head=head, tree=tree, result='PASS', method='Strict UTF-8 (optional BOM), no replacement character or NUL; exact Vietnamese owner quotes and arrows in current README', checkedTextFiles=checked, note='This verification JSON is emitted after the listed input checks and is also checked by the final manifest verification.'), ensure_ascii=False, indent=2) + '\n', encoding='utf-8')

files = sorted((p for p in packet.rglob('*') if p.is_file() and p != manifest), key=lambda p: p.relative_to(packet).as_posix())
lines = [hashlib.sha256(p.read_bytes()).hexdigest() + '  ' + p.relative_to(packet).as_posix() for p in files]
manifest.write_text('\n'.join(lines) + '\n', encoding='utf-8', newline='\n')
for line in manifest.read_text(encoding='utf-8').splitlines():
    expected, relative = line.split('  ', 1)
    path = packet / relative
    assert hashlib.sha256(path.read_bytes()).hexdigest() == expected, relative
    if path.suffix.lower() in text_extensions:
        decoded = path.read_bytes().decode('utf-8-sig', errors='strict')
        assert '\ufffd' not in decoded and '\x00' not in decoded
print(json.dumps(dict(result='PASS', files=len(files), utf8InputFiles=len(checked), manifestSha256=hashlib.sha256(manifest.read_bytes()).hexdigest(), head=head, tree=tree), indent=2))
