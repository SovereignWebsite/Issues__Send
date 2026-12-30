"""How often does a plain search find the right page of Send? Run in www/ of a clone of SGit-AI__Website__Send: python3 -I find.py"""
import re,pathlib,json,math,gzip,unicodedata,sys
W=pathlib.Path('.')
def fold(s): return ''.join(c for c in unicodedata.normalize('NFD',s.lower()) if unicodedata.category(c)!='Mn')
STOP=set(fold("the a an of to in on is it i my do does how can what where which who with for and or not be if this that you your me at from o a os as um uma de do da dos das em no na que e se como posso onde qual para com meu minha eu por ao mais foi").split())
def tok(s): return [w[:6] if len(w)>6 else w for w in re.findall(r'[a-z0-9]+',fold(s)) if w not in STOP and len(w)>1]
def pages(root):
    out=[]
    for f in sorted(root.rglob('*.md')):
        p=f.relative_to(W).as_posix()
        if p.startswith('r/') or '/admin/' in '/'+p or (root==W and p.startswith('pt/')): continue
        t=f.read_text(); title=(re.search(r'^# (.+)',t,re.M) or [0,''])[1]; desc=(re.search(r'^> (.+)',t,re.M) or [0,''])[1]; heads=re.findall(r'^#{2,3} (.+)',t,re.M)
        body=t.split('\n---\n',1)[-1]; url='/'+re.sub(r'index\.md$','',p); out.append((url,title,desc,heads,body))
    return out
def rank(ps,q,mode):
    docs=[]
    for u,t,d,h,b in ps:
        c={}
        for w in tok(t): c[w]=c.get(w,0)+4
        for w in tok(d): c[w]=c.get(w,0)+2
        for w in tok(u): c[w]=c.get(w,0)+2
        if mode!='short':
            for w in tok(' '.join(h)): c[w]=c.get(w,0)+2
        if mode=='full':
            for w in tok(b): c[w]=c.get(w,0)+.5
        docs.append((u,c))
    N=len(docs); L=sum(sum(c.values()) for _,c in docs)/N; sc=[]
    for u,c in docs:
        l=sum(c.values()); s=0
        for w in set(tok(q)):
            n=sum(w in x for _,x in docs)
            if w in c: s+=math.log(1+(N-n+.5)/(n+.5))*c[w]*2.2/(c[w]+1.2*(.25+.75*l/L))
        sc.append((-s,u))
    return [u for s,u in sorted(sc) if s<0]
EN=[("Where do I see what I sent?",['/sent/']),("How do I send a password?",['/secret/share/','/use-cases/send-a-password/']),("Can Google read my files?",['/answers/can-google-read-my-drive/']),("How much does it cost?",['/use/pricing/']),("The link does not open",['/learn/problems/']),("Stop somebody from opening a file I sent",['/sent/']),("What do you know about me?",['/about/privacy/']),("Remove the place from a photo",['/answers/photo-location/','/tools/photo/']),("How do I change to dark?",['/settings/','/designs/']),("Give the wifi to a guest",['/use-cases/wifi-for-a-guest/']),("I have a picture, how do I open it?",['/open/']),("Is it safe?",['/learn/security/']),("Where are my keys?",['/keys/']),("Send an API key to a developer",['/answers/send-an-api-key/']),("Is there a REST API?",['/use/rest-api/']),("Who makes this?",['/about/team/','/about/participant/','/about/'])]
OUT=('/designs/','/storyboards/','/articles/','/versions/','/agents/','/test-agents/','/about/brief/','/about/corrections/','/about/needs/','/examples/','/for/')
few=[p for p in pages(W) if not p[0].startswith(OUT) and not p[0].endswith('.md')]
for name,ps,Q in(('EN all',pages(W),EN),('EN fewer pages',few,EN)):
    have={p[0] for p in ps}; print(name,len(ps),'pages; expected page missing:',[ (q,w) for q,w in Q if not have&set(w)])
    for m in('short','heads','full'):
        idx=[[u,t,d]+([h] if m!='short' else [])+([b] if m=='full' else []) for u,t,d,h,b in ps]; j=json.dumps(idx,ensure_ascii=False).encode()
        r=[(rank(ps,q,m),w) for q,w in Q]; one=sum(bool(x[:1]) and x[0] in w for x,w in r); three=sum(any(u in w for u in x[:3]) for x,w in r)
        print(f'  {m}: first {one}/{len(Q)}, in the first three {three}/{len(Q)}; {len(j)//1024} KB, {len(gzip.compress(j))//1024} KB gzip')
        if m=='heads':
            for (q,w),(x,_) in zip(Q,r):
                if not any(u in w for u in x[:3]): print('     miss:',q,'->',x[:3])
