import sys, json, re, io, urllib.request, html
from html.parser import HTMLParser
from urllib.parse import urljoin
from PIL import Image
BASE="https://send.sgit.ai"
pages=["/","/send/","/open/","/examples/","/secret/share/","/use/pricing/","/learn/","/about/","/answers/password-on-whatsapp/","/answers/send-an-api-key/"]
class P(HTMLParser):
    def __init__(s):
        super().__init__(); s.meta=[]; s.title=None; s.intitle=False; s.links=[]
    def handle_starttag(s,t,a):
        a=dict(a)
        if t=="meta": s.meta.append(a)
        if t=="title": s.intitle=True; s.title=""
        if t=="link" and a.get("rel") in ("canonical",): s.links.append(a)
    def handle_endtag(s,t):
        if t=="title": s.intitle=False
    def handle_data(s,d):
        if s.intitle: s.title+=d
def get(u):
    r=urllib.request.urlopen(urllib.request.Request(u,headers={"User-Agent":"Mozilla/5.0 preview-check"}),timeout=30)
    return r.status, r.headers.get("Content-Type"), r.read()
out=[]; imgs={}
for p in pages:
    st,ct,b=get(BASE+p); h=P(); h.feed(b.decode("utf-8","replace"))
    tags={}
    for m in h.meta:
        k=m.get("property") or m.get("name")
        if k and (k.startswith("og:") or k.startswith("twitter:") or k=="description"):
            tags.setdefault(k,[]).append(m.get("content"))
    rec={"page":p,"status":st,"title":h.title,"canonical":[l.get("href") for l in h.links],"tags":tags}
    for im in tags.get("og:image",[])+tags.get("twitter:image",[]):
        u=urljoin(BASE+p,im)
        if u not in imgs:
            try:
                s2,c2,ib=get(u); I=Image.open(io.BytesIO(ib))
                imgs[u]={"status":s2,"ctype":c2,"bytes":len(ib),"format":I.format,"size":I.size,"mode":I.mode}
            except Exception as e: imgs[u]={"error":str(e)}
    out.append(rec)
json.dump({"pages":out,"images":imgs},open(sys.argv[1],"w"),indent=1)
