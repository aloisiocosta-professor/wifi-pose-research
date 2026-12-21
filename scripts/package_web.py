from pathlib import Path
import zipfile,shutil
r=Path(__file__).resolve().parents[1];d=r/'dist';d.mkdir(exist_ok=True)
with zipfile.ZipFile(d/'wifi-pose-web.zip','w',zipfile.ZIP_DEFLATED) as z:
 for p in sorted((r/'web').rglob('*')):
  if p.is_file():z.write(p,p.relative_to(r/'web'))
shutil.copy2(r/'web/stats.wasm',d/'stats.wasm')
