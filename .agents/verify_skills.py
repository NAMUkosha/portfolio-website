#!/usr/bin/env python3
"""Verify vendored skill bytes and Git portability; Python standard library only."""
import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys

root = Path(__file__).resolve().parent.parent
lock = json.loads((root / '.agents/skills.lock.json').read_text(encoding='utf-8'))
expected = {entry['path']: entry for entry in lock['files']}
actual = {p.relative_to(root).as_posix() for p in (root / '.agents/skills').rglob('*')
          if p.is_file() and 'scripts/bin/' not in p.relative_to(root).as_posix()}
errors = []
for path in sorted(actual ^ expected.keys()):
    errors.append(f'Unexpected or missing file: {path}')
for path in sorted(actual & expected.keys()):
    file = root / path
    entry = expected[path]
    if file.is_symlink():
        errors.append(f'Symlink is not portable: {path}')
    data = file.read_bytes()
    if len(data) != entry['size'] or hashlib.sha256(data).hexdigest() != entry['sha256']:
        errors.append(f'Content mismatch: {path}')
    if os.name != 'nt' and bool(file.stat().st_mode & 0o111) != entry['executable']:
        errors.append(f'Executable mode mismatch: {path}')

if (root / '.git').exists():
    paths = sorted(expected) + ['.agents/README.md', '.agents/skills.lock.json',
                                '.agents/verify_skills.py']
    result = subprocess.run(['git', 'check-ignore', '--no-index', '--stdin'],
                            cwd=root, input='\n'.join(paths) + '\n',
                            text=True, capture_output=True)
    if result.returncode not in (0, 1):
        errors.append(f'Git ignore check failed: {result.stderr.strip()}')
    elif result.stdout.strip():
        errors.append(f'Files ignored by Git:\n{result.stdout.strip()}')

if errors:
    print('\n'.join(errors), file=sys.stderr)
    sys.exit(1)
print(f'OK: {len(expected)} skill files; content, modes and Git ignore checks passed.')
