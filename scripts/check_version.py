import json,os,re
from pathlib import Path
tag=os.environ['TAG']
assert re.fullmatch(r'v(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)',tag),'Invalid SemVer'
assert tag[1:]==json.loads(Path('package.json').read_text())['version'],'Version mismatch'
