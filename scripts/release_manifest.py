from pathlib import Path
import hashlib,json,os
p=Path('dist')
(p/'manifest.json').write_text(json.dumps({'schemaVersion':1,'commit':os.environ['GITHUB_SHA'],'repository':os.environ['GITHUB_REPOSITORY'],'csiCollected':False,'poseEstimated':False,'purpose':'Capability diagnostic and timing statistics; not a pose model'},indent=2)+'\n')
files=sorted(x for x in p.iterdir() if x.is_file() and x.name!='SHA256SUMS')
(p/'SHA256SUMS').write_text(''.join(hashlib.sha256(x.read_bytes()).hexdigest()+'  '+x.name+'\n' for x in files))
