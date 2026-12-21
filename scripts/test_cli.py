import subprocess,json,sys
exe=sys.argv[1]
p=subprocess.run([exe],input='10\n20\n30\n',text=True,capture_output=True,check=True)
r=json.loads(p.stdout)
assert r['mean_ms']==20 and r['samples']==3 and r['csiCollected'] is False
for bad in ('','nan\n','inf\n','-1\n','1x\n','1e999\n','0'*300+'\n','1\n'+'2'*300+'\n'):
 p=subprocess.run([exe],input=bad,text=True,capture_output=True)
 assert p.returncode!=0,(bad,p.stdout)
print('CLI valid-input and malformed-input checks passed.')
