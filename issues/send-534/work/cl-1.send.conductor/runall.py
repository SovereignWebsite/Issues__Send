# Runs the whole matrix of ci.yml here, four at a time. Results: $OUT/results.txt (default /tmp/allrun), one log for each part.
# SEND_API=<clone of the API's site> AXE=<node_modules/axe-core> python3 runall.py <clone of the site> [file | file:part ...]. Needs pillow, pillow-heif, segno, cryptography, sgit-ai.
# A start for cl-1.send.dev-ops (534), not a tool of ours yet. Two runs at once on four cores give time-outs that are no faults
import re,os,subprocess,sys,time
from concurrent.futures import ThreadPoolExecutor
W=sys.argv[1]; O=os.environ.get('OUT','/tmp/allrun'); os.makedirs(O,exist_ok=True)
y=open(W+'/.github/workflows/ci.yml').read(); jobs=[('secret',p,'') for p in 'drawings pages screens-light screens-dark send'.split()]
for m in re.finditer(r'- \{ file: (\w+), part: ([\w-]+)(?:, where: ([^ }]+))? \}',y): jobs.append((m[1],m[2],m[3] or ''))
only=set(sys.argv[2:]); jobs=[j for j in jobs if not only or f'{j[0]}:{j[1]}' in only or j[0] in only]
env={**os.environ}
open(O+'/results.txt','w').close()
def run(j):
    f,p,w=j; t=time.time(); e={**env,'PART':p}
    if w: e['WHERE']=w
    try: r=subprocess.run(['node','--test',f'tests/test_{f}.mjs'],cwd=W,env=e,capture_output=True,text=True,timeout=600); out=r.stdout+r.stderr; c=r.returncode
    except subprocess.TimeoutExpired as x: out=(x.stdout or b'').decode() if isinstance(x.stdout,bytes) else (x.stdout or ''); c='timeout'
    n=f'{f}-{p}{"-where" if w else ""}'; open(f'{O}/{n}.log','w').write(out); skip='SKIP' in out and re.search(r'^(# )?SKIP',out,re.M)
    open(O+'/results.txt','a').write(f'{"ok" if c==0 and not skip and re.search(r"pass [1-9]",out) else "BAD"} {n} {c} {int(time.time()-t)}s\n')
with ThreadPoolExecutor(4) as p: list(p.map(run,sorted(jobs,key=lambda j:j[0]!='secret')))
open(O+'/results.txt','a').write('END\n')
