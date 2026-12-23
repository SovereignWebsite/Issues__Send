"""Writes the three signs, as SVG shapes with no fonts and no scripts. python3 gen.py"""
import math, os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
S = 'node_modules/@fontsource/'  # npm i @fontsource/outfit @fontsource/bricolage-grotesque @fontsource/familjen-grotesk (all three have the SIL Open Font License)
O = './'
def words(text, font, size, x, y, track=0):
    f=TTFont(S+font); g=f.getGlyphSet(); cm=f.getBestCmap(); k=size/f['head'].unitsPerEm; out=[]
    for ch in text:
        n=cm[ord(ch)]; p=SVGPathPen(g, lambda v:f'{v:.1f}'.rstrip('0').rstrip('.')); g[n].draw(TransformPen(p,(k,0,0,-k,x,y))); out.append(p.getCommands()); x+=g[n].width*k+track
    return ''.join(out), x
n=lambda v:f'{v:.2f}'.rstrip('0').rstrip('.')
# ---- 1 the wink: a face with one eye open, and that eye is a mark
def wink(ground,ink,small=False):
    t=f'<rect width="64" height="64" rx="17" fill="{ground}"/>' if ground else ''
    if small: return t+f'<rect x="12" y="16" width="16" height="16" rx="2" fill="{ink}"/><path d="M36 28q8-11 16 0M20 44q14 10 26-2" fill="none" stroke="{ink}" stroke-width="6.5" stroke-linecap="round"/>'
    return t+f'<rect x="13" y="17" width="14" height="14" rx="2.6" fill="{ink}"/><path d="M36.5 28.5q7.5-10 15 0M19 43.5q14 10.500 27.500-2" fill="none" stroke="{ink}" stroke-width="5" stroke-linecap="round"/>'
# ---- 2 both sides: one circle. Half of it is marks, half of it is whole
ON=["011","111","101","111","110","111","011"]
def both(a,cols,small=False):
    whole=f'<path d="M34 4a28 28 0 0 1 0 56z" fill="{a}"/>'; out=''
    if small:
        for x,y,c in [(18,6,0),(18,22,1),(18,36,2),(18,50,0),(4,22,2),(4,36,1)]: out+=f'<rect x="{x}" y="{y if y!=50 else 49}" width="11" height="10" fill="{cols[c]}"/>'
        return whole+out
    s,g=6.8,1.35; k=0
    for r in range(7):
        for c in range(3):
            y=4.0+r*(s+g); x=30.6-(3-c)*(s+g)+.0
            far=max(math.hypot(x+s/2-34,yy-32) for yy in (y+s/2,))
            k+=1
            if far>28.6 or ON[r][c]=='0': continue
            out+=f'<rect x="{n(x)}" y="{n(y)}" width="{s}" height="{s}" rx=".8" fill="{cols[(r*2+c*3+r//3)%len(cols)]}"/>'
    return whole+out
# ---- 3 the stamp: a small picture that carries a message to one person
def edge(k,r,a=2,b=62):
    step=(b-a)/k; d=f'M{a} {a}'
    def side(dx,dy):
        s=''; gap=(step-2*r)/2
        for _ in range(k): s+=f'l{n(dx*gap)} {n(dy*gap)}a{r} {r} 0 0 0 {n(dx*2*r)} {n(dy*2*r)}l{n(dx*gap)} {n(dy*gap)}'
        return s
    return d+side(1,0)+side(0,1)+side(-1,0)+side(0,-1)+'z'
def stamp(paper,sky,sun,marks,small=False):
    if small: return f'<path d="{edge(4,3.6,1,63)}" fill="{paper}"/><path d="M11 11h42v42H11z" fill="{sky}"/><circle cx="32" cy="27" r="10.500" fill="{sun}"/><path d="M11 42h11v11H11zM32 42h11v11H32z" fill="{marks[0]}"/><path d="M22 42h10v11H22zM43 42h10v11H43z" fill="{marks[1]}"/>'
    out=f'<path d="{edge(7,2.5)}" fill="{paper}"/><path d="M9.500 9.500h45v45h-45z" fill="{sky}"/><circle cx="32" cy="29" r="12" fill="{sun}"/>'
    rows=["0121021","2102120","1021012"]; w=45/7
    for r,row in enumerate(rows):
        for c,v in enumerate(row): out+=f'<rect x="{n(9.5+c*w+.35)}" y="{n(54.5-(3-r)*w+.35)}" width="{n(w-.7)}" height="{n(w-.7)}" fill="{marks[int(v)]}"/>'
    return out
def svg(body,w=64,h=64,title=''): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {n(w)} {n(h)}" role="img"><title>{title}</title>{body}</svg>\n'
FONT={'wink':'bricolage-grotesque/files/bricolage-grotesque-latin-800-normal.woff2','both':'outfit/files/outfit-latin-700-normal.woff2','stamp':'familjen-grotesk/files/familjen-grotesk-latin-700-normal.woff2'}
INK,PALE='#122344','#fff4df'
C={'wink':{'sign':lambda s=False:wink('#ffc53a','#1d1640',s),'dark':lambda s=False:wink('#ffc53a','#1d1640',s),'one':lambda c:wink(None,c)},
   'both':{'sign':lambda s=False:both(INK,['#e2583a','#7d4fa3','#d98a1f'],s),'dark':lambda s=False:both('#ffeecb',['#ff8966','#b58ad6','#ffc96b'],s),'one':lambda c:both(c,[c])},
   'stamp':{'sign':lambda s=False:stamp('#0f6b55','#fff4df','#f0603f',['#0f6b55','#f2b63c','#8fc7a8'],s),'dark':lambda s=False:stamp('#fff4df','#0f6b55','#ff8a66',['#fff4df','#f2b63c','#6fb795'],s)}}
def one_stamp(c): # one colour: the picture is cut out
    b=edge(7,2.5)+'M9.500 9.500v45h45v-45z'; out=f'<path d="{b}" fill="{c}"/><circle cx="32" cy="23.3" r="9.8" fill="{c}"/>'; w=45/7
    for r,row in enumerate(["1010011","0101100","1011010"]):
        for q,v in enumerate(row):
            if v=='1': out+=f'<rect x="{n(9.5+q*w+.35)}" y="{n(54.5-(3-r)*w+.35)}" width="{n(w-.7)}" height="{n(w-.7)}" fill="{c}"/>'
    return out
C['stamp']['one']=one_stamp
if __name__=='__main__':
    for i,(k,c) in enumerate(C.items(),1):
        d=f'{O}{i}-{k}/'; os.makedirs(d,exist_ok=True); w=lambda f,t:open(d+f,'w').write(t)
        w('sign.svg',svg(c['sign'](),title='Send')); w('sign-on-dark.svg',svg(c['dark'](),title='Send')); w('sign-small.svg',svg(c['sign'](True),title='Send')); w('sign-small-on-dark.svg',svg(c['dark'](True),title='Send'))
        w('sign-one-colour.svg',svg(c['one']('#000'),title='Send'))
        for t,f in (('Send','send'),('send.sgit.ai','address')):
            for tone,ink,sg in (('',INK if k!='wink' else '#1d1640','sign'),('-on-dark',PALE,'dark')):
                p,e=words(t,FONT[k],46 if t=='Send' else 34,76,47 if t=='Send' else 43,-.6); w(f'with-{f}{tone}.svg',svg(c[sg]()+f'<path d="{p}" fill="{ink}"/>',e+2,64,t))
