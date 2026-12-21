from pathlib import Path
import re, json
root=Path(__file__).resolve().parents[1]
errors=[]
for p in root.rglob('*.md'):
 if any(x in p.parts for x in ('node_modules','.git','build')):continue
 text=p.read_text(encoding='utf-8')
 for link in re.findall(r'\]\(([^)]+)\)',text):
  if '://' not in link and not link.startswith('#') and not (p.parent/link.split('#')[0]).exists():errors.append(f'{p}: missing {link}')
for p in (root/'.github/workflows').glob('*.yml'):
 text=p.read_text()
 for action in re.findall(r'uses:\s*([^\s]+)',text):
  if not action.startswith('./') and not re.search(r'@[a-f0-9]{40}$',action):errors.append(f'Unpinned action: {action}')
 if 'pull_request_target' in text:errors.append(f'Unsafe trigger: {p}')
 if 'permissions:' not in text:errors.append(f'Missing permissions: {p}')
for p in (root/'web').glob('*.js'):
 text=p.read_text()
 for forbidden in ('innerHTML','eval(','localStorage','getUserMedia('):
  if forbidden in text:errors.append(f'{p}: forbidden {forbidden}')
if errors:raise SystemExit('\n'.join(errors))
print('Repository links, workflow pins and browser data-handling policy checked.')
