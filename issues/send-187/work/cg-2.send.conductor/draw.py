"""Render the race-day draft with the shared drawing kit. No uploads."""
import json
import re
import sys
from pathlib import Path
from xml.etree import ElementTree as ET
from html import escape

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
import kit

def scene(which, colours):
    n, p, m, t, g = (colours[k] for k in ('ink', 'paper', 'mint', 'teal', 'gold'))
    def box(x, y, w, h, r, c):
        return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{c}"/>'
    def dot(x, y, r, c):
        return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/>'
    def stroke(d, c, width):
        return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{width}" stroke-linecap="round" stroke-linejoin="round"/>'
    def group(x, y, angle, scale, art):
        return f'<g transform="translate({x} {y}) rotate({angle}) scale({scale})">{art}</g>'
    def sheet(icon):
        return (box(-89,-118,196,258,18,n) + box(-99,-130,196,258,18,p)
                + box(-78,-105,152,145,10,m) + icon + box(-76,64,147,12,5,n)
                + box(-76,91,87,10,5,t))
    boat = (dot(42,-72,20,g) + '<path fill="'+n+'" d="M-62 4H62L40 25H-39ZM-5 -86V-5H-58Z"/>'
            + '<path fill="'+p+'" d="M5 -69L57 -6H5Z"/>')
    route = (stroke('M-43 5V-30H11V-68H40',n,11)+dot(-43,5,15,n)
             + dot(-43,5,7,p)+dot(40,-68,19,n)+dot(40,-68,10,g))
    clock = dot(0,-32,60,n)+dot(0,-32,48,p)+stroke('M0 -64V-32L26 -15',n,11)
    def sheets(x, step, scale, angle):
        return ''.join(group(x+i*step,202+abs(i)*14,i*angle,scale,sheet(icon))
                       for i,icon in [(-1,route),(1,clock),(0,boat)])
    # A file picture has a landscape and a strip. The marks here carry no data.
    card = (box(-92,-142,205,300,18,n)+box(-102,-152,205,300,18,p)
            +box(-91,-141,183,121,12,n)+dot(44,-93,24,g)
            +'<path fill="'+t+'" d="M-91 -67Q-50 -100 0 -65T92 -69V-20H-91Z"/>'
            +box(-80,1,126,12,4,n)+box(-80,28,84,10,4,t)
            +''.join(box(-81+i*14,63+j*16,12,14,1,[n,g,t,m][(i*5+j*i+j*j)%4])
                      for j in range(4) for i in range(12)))
    if which=='race':
        return sheets(450,205,1.08,11)
    if which=='save':
        arrow=stroke('M99 -110V48M47 -6L99 48L151 -6M18 67V99H180V67',n,34)
        return (group(356,194,-7,1.02,card)+group(460,196,0,1,arrow+
                stroke('M99 -110V48M47 -6L99 48L151 -6',g,16)+stroke('M18 67V99H180V67',p,15)))
    if which=='attach':
        bubble=(box(225,60,465,260,51,n)+box(214,46,465,260,51,p)
                +'<path d="M266 292L240 349L337 293Z" fill="'+p+'"/>')
        clip=stroke('M70 0V-69A46 46 0 0 0 -22 -69V62A32 32 0 0 0 42 62V-49A14 14 0 0 0 14 -49V45',n,17)
        return bubble+group(379,176,-4,.75,card)+group(529,194,26,.96,clip)
    if which=='finish':
        return (box(170,23,560,310,28,n)+box(159,12,560,310,28,p)+box(182,56,514,244,12,t)
                +''.join(dot(198+i*22,34,7,t) for i in range(3))+group(0,-23,0,1,sheets(440,154,.65,0)))
    raise ValueError(which)

def render(item, i, fmt, brand):
    # Keep the kit's palette, type, spacing, logo and bay. Replace only the foreground.
    kind = item[0]
    custom = kind in ('race','save','attach','finish')
    original = ['file',*item[1:]] if custom else item
    svg = kit.slide(original, brand, i, 6, fmt)
    if custom:
        art = kit.illustration('file',brand)
        bay = ET.fromstring('<g>'+art+'</g>')
        shore = bay[-1]
        assert all(x.tag=='g' for x in shore[-2:])
        del shore[-2:]
        shore.append(ET.fromstring('<g>'+scene(kind,brand)+'</g>'))
        assert svg.count(art)==1
        svg = svg.replace(art,ET.tostring(bay,encoding='unicode'))
    return svg

def main(out):
    story=json.loads((HERE/'story.json').read_text(encoding='utf8'))
    brand=kit.defaults | story.get('brand',{})
    for key in ('ink','paper','mint','teal','gold'):
        if not re.fullmatch('#[0-9a-fA-F]{6}',brand[key]):
            raise ValueError(key)
    slides=story['slides']
    assert len(slides)==6
    for a,b in [('ink','paper'),('ink','mint'),('teal','paper')]:
        ratio=kit.contrast(brand[a],brand[b])
        if ratio < 4.5: raise ValueError('Low contrast')
        print(a,b,round(ratio,2))
    out.mkdir(parents=True,exist_ok=False)
    proof=['<svg xmlns="http://www.w3.org/2000/svg" width="736" height="1382" viewBox="0 0 2208 4146" role="group" aria-labelledby="name">',
           '<title id="name">Three files, one picture. Review draft. Read each pair from left to right.</title>',
           '<rect width="2208" height="4146" fill="#D5E6EB"/>']
    descriptions=[]
    for i,item in enumerate(slides,1):
        label=f'{brand["name"]}. {i} of 6. {item[1]}. {item[2].replace("|"," ")} {item[3]} {item[4]}'
        descriptions.append(label)
        for fmt in kit.sizes:
            svg=render(item,i,fmt,brand)
            svg=svg.replace(escape(item[4])+'</desc>',escape(label)+'</desc>')
            (out/f'{fmt}-{i:02}.svg').write_text(svg,encoding='utf8')
            if fmt=='post':
                body=svg[svg.index('>')+1:svg.rindex('</svg>')]
                body=re.sub(r'(id="|url\(#)(bay|title|desc)(?=["\)])',rf'\g<1>p{i}-\2',body)
                x,y=16+1096*((i-1)%2),24+1374*((i-1)//2)
                proof.append(f'<g transform="translate({x} {y})" role="img" aria-labelledby="p{i}-title p{i}-desc">{body}</g>')
    (out/'proof.svg').write_text('\n'.join(proof+['</svg>'])+'\n',encoding='utf8')
    (out/'descriptions.txt').write_text('\n\n'.join(descriptions)+'\n',encoding='utf8')

if __name__=='__main__':
    main(Path(sys.argv[1]))
