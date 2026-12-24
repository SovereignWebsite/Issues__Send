"""Regenerate the brand assets from the two approved SVG originals. Python 3.9+."""
from pathlib import Path
import re
from xml.etree import ElementTree as ET
from html import escape
root = Path(__file__).resolve().parent
navy, teal, snow, mint, night = '#102b47','#007d73','#f8fcff','#56e6ca','#0b2036'
def write(name,w,h,title,s):
    data = f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img"><title>{escape(title)}</title>\n{s}\n</svg>\n'
    ET.fromstring(data)
    (root/(name+'.svg')).write_text(data, encoding='utf-8')
def block(x,y,w,h,c):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{c}"/>'
def put(s,x,y,z=1):
    return f'<g transform="translate({x} {y}) scale({z})">{s}</g>'
def type_at(s,x,y,n,c=navy,b=700):
    return f'<text x="{x}" y="{y}" font-size="{n}" font-weight="{b}" font-family="Arial, sans-serif" fill="{c}">{escape(s)}</text>'
def inner(f):
    return (root/f).read_text().split('</title>')[1].split('</svg>')[0]
light,dark = inner('logo.svg'),inner('logo-dark.svg')
logos = {'':light,'-dark':dark,'-black':re.sub('#[a-f0-9]{6}','#000000',light),'-white':re.sub('#[a-f0-9]{6}','#ffffff',dark)}
birds={}
for suffix,logo in logos.items():
    if suffix in ('-black','-white'):
        write('logo'+suffix,348,76,'SGit Send',logo)
    bird = logo.split('scale(1)">',1)[1].split('</g>')[0]+'</g>'
    birds[suffix]=bird
    write('fold'+suffix,64,64,'Fold, the SGit Send swift',bird)
    ink={'':navy,'-dark':snow,'-black':'#000000','-white':'#ffffff'}[suffix]
    write('domain'+suffix,302,76,'send.sgit.ai',put(bird,6,6)+type_at('send.sgit.ai',85,50,35,ink))
bird,reverse=birds[''],birds['-dark']
write('app',512,512,'SGit Send',block(0,0,512,512,night)+put(reverse,64,64,6))
# Each fragment is a genuine section of the approved silhouette.
parts=['M3 3L38 14L29 30Z','M6 61L27 40L22 51Z','M25 49L30 39H46Z','M32 30L40 15L47 25Z','M2 38L29 31.39L24 37.64Z','M29 31.39L51 26L47 37L24 37.64Z','M51 26Q57 24 63 30Q56 28 47 37Z']
def flight(ink,accent):
    layout=[(30,26,132),(58,7,88),(84,47,171),(51,47,-12),(10,50,26),(84,16,-18),(109,33,104)]
    centres=[(23,16),(18,51),(34,42),(40,23),(18,36),(38,33),(54,29)]
    return ''.join(f'<path transform="translate({x} {y}) rotate({angle}) translate({-a} {-b})" fill="{ink if i<3 else accent}" d="{parts[i]}"/>' for i,((x,y,angle),(a,b)) in enumerate(zip(layout,centres)))
def sequence(ink,accent,mark):
    return put(mark,0,0)+put(flight(ink,accent),100,0)+put(mark,254,0)
tag='Share files and secrets securely'
write('chat',1200,630,'SGit Send. '+tag,block(0,0,1200,630,night)+put(dark,70,60,1.15)+put(sequence(snow,mint,reverse),78,215,3.27)+type_at(tag,77,555,57,snow))
write('header',1500,500,'SGit Send',block(0,0,1500,500,night)+put(dark,330,155,1.83)+put(flight(snow,mint),1035,147,3.1))
write('slide',1600,900,'SGit Send. '+tag,block(0,0,1600,900,'white')+put(light,93,75,1.26)+type_at('Share files',100,445,114)+type_at('and secrets securely',100,565,98,teal)+put(bird,1124,243,6.3)+type_at('send.sgit.ai',100,797,42,navy,400))
write('signature',360,104,'SGit Send at send.sgit.ai',block(0,0,360,104,'white')+put(light,8,6,.78)+type_at('send.sgit.ai',75,89,20,teal,400))
# No recipient information or real data appears in the card example.
write('card',720,420,'SGit Send picture card layout sample',block(0,0,720,420,night)+put(dark,32,24,.67)+put(flight(snow,mint),167,83,3.25)+type_at('Open your picture',36,349,37,snow)+type_at('send.sgit.ai/secret/',37,390,23,mint,400))
board=block(0,0,1200,906,'#ffffff')+put(light,60,62,1.48)+type_at(tag,70,236,34,navy,400)+put(bird,854,25,4.1)
board+=block(0,304,1200,395,night)+put(sequence(snow,mint,reverse),94,375,3.16)
for x,label in [(153,'Send'),(526,'Encrypted'),(967,'Open')]:
    board+=type_at(label,x,646,28,snow)
board+=put(logos['-black'],62,763,1.03)
for i,c in enumerate([navy,teal,night,mint]):
    x=533+i*153
    board+=block(x,757,135,52,c)+type_at(c.upper(),x,845,22,navy)
write('overview',1200,906,'SGit Send identity, illustrative motion sequence and palette',board)
def lum(hexcode):
    v=[int(hexcode[i:i+2],16)/255 for i in (1,3,5)]
    return sum(w*(n/12.92 if n<=.04045 else ((n+.055)/1.055)**2.4) for w,n in zip([.2126,.7152,.0722],v))
for fg,bg in [(navy,'#ffffff'),(teal,'#ffffff'),(snow,night),(mint,night)]:
    a,b=sorted([lum(fg),lum(bg)])
    ratio=(b+.05)/(a+.05)
    assert ratio>=4.5
    print(fg,bg,round(ratio,2))
