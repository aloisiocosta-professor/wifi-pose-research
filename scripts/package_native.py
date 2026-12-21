from pathlib import Path
import subprocess,os,zipfile
r=Path(__file__).resolve().parents[1]
candidates=[r/'build/Release/wifi-pose-stats.exe',r/'build/wifi-pose-stats',r/'build/Release/wifi-pose-stats',r/'build/wifi-pose-stats.exe']
exe=next(p for p in candidates if p.exists())
subprocess.run(['python','scripts/test_cli.py',str(exe)],check=True)
d= r/'dist';d.mkdir(exist_ok=True)
with zipfile.ZipFile(d/f'wifi-pose-stats-{os.environ["PLATFORM"]}.zip','w',zipfile.ZIP_DEFLATED) as z:
 z.write(exe,exe.name);z.write(r/'docs/release.md','USAGE.md')
