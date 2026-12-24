from pathlib import Path
from xml.etree import ElementTree as et
from birds import birds
p=Path('work')
p.mkdir(exist_ok=True)
def svg(w,h,s,t):
 return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img"><title>{t}</title>{s}</svg>\n'
def label(x,y,t,size,c):
 return f'<text x="{x}" y="{y}" fill="{c}" font-family="DejaVu Sans,sans-serif" font-size="{size}" font-weight="bold">{t}</text>'
def group(x,y,z,s):
 return f'<g transform="translate({x} {y}) scale({z})">{s}</g>'
glyph={
'S':(30,'M27 6C20 0 3 1 3 12C3 24 27 17 27 29C27 40 10 41 2 34'),
'e':(30,'M4 26H26C26 10 3 10 3 26C3 38 16 42 25 35'),
'n':(30,'M4 15V41M4 25C4 11 26 10 26 24V41'),
'd':(31,'M27 1V41M27 26.5A12 12 0 1 1 3 26.5A12 12 0 1 1 27 26.5'),
'G':(37,'M32 8C22 -2 3 3 3 21C3 38 21 43 33 34V23H22'),
'i':(8,'M4 15V38M4 2V7'),
't':(20,'M6 7V30Q6 40 17 38M1 15H16')}
def word(t,x,colour,w,rounded):
 s='';pos=0
 for ch in t:
  a,d=glyph[ch];d=d.replace("V41","V38").replace("M27 1V38","M27 3V38").replace("M4 2V7","M4 4V4.5") if rounded else d;s+=f'<path transform="translate({pos} 0)" d="{d}"/>';pos+=a+4
 cap="round" if rounded else "butt"
 return f'<g transform="translate({x} 11)" fill="none" stroke="{colour}" stroke-width="{w}" stroke-linecap="{cap}" stroke-linejoin="round">{s}</g>',pos-4
def lock(i,t,dark=False):
 name,bird=birds[i];ink,accent=('#f8fcff','#56e6ca') if dark else ('#102b47','#007d73')
 s=f'<g fill="{ink}">'+bird.replace('ACC',accent)+'</g>';x=80
 for w in t.split():
  a,l=word(w,x,ink if w=='Send' else accent,7 if w=='Send' else 5,i in [2,4]);s+=a;x+=l+16
 return s,x-16
names=['Send','SGit Send','Send SGit']
for dark in [False,True]:
 bg,ink,tint,rule=('#0b2036','#f5fcff','#66e4d0','#28415a') if dark else ('#ffffff','#112c47','#007d73','#dce6eb')
 s=f'<rect width="1320" height="1020" fill="{bg}"/>'+label(40,56,'Swift',34,ink)+label(1130,52,'Send   /   03',19,tint)
 for x,t in zip([218,540,943],names):s+=label(x,105,t,18,tint)
 for i,(name,bird) in enumerate(birds):
  y=126+i*148
  s+=f'<path stroke="{rule}" d="M40 {y}H1280"/>'+label(40,y+69,chr(65+i),17,tint)+label(40,y+95,name,18,ink)
  for x,t in zip([218,540,943],names):
   a,w=lock(i,t,dark);s+=group(x,y+41,1,a)
   f=name.lower()+'-'+t.lower().replace(' ','-')+('-dark' if dark else '')
   (p/(f+'.svg')).write_text(svg(w+12,76,group(6,6,1,a),name+' / '+t))
 (p/('night.svg' if dark else 'overview.svg')).write_text(svg(1320,1020,s,'Swift logo studies in three name formats'))
for f in p.glob('*.svg'):
 et.parse(f);assert all(v not in f.read_text() for v in ['<image','base64','<script'])
