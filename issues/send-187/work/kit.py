"""Render a local JSON story as SVG, PNG, PDF and a text alternative."""
import argparse, hashlib, json, os, re
from html import escape
from pathlib import Path
from PIL import ImageFont
from playwright.sync_api import sync_playwright

sizes = {'post':(1080,1350), 'square':(1080,1080), 'tall':(1080,1920), 'wide':(1920,1080)}
defaults = dict(name='SGit Send', ink='#16213E', paper='#FFFFFF',
                mint='#4ECDC4', teal='#0B7570', gold='#E0B84E')
def contrast(a,b):
    def light(h):
        rgb=[int(h[i:i+2],16)/255 for i in (1,3,5)]
        return .05+sum(w*(v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4)
                       for w,v in zip((.2126,.7152,.0722),rgb))
    x,y=sorted([light(a),light(b)])
    return y/x

def illustration(kind,brand):
    n,p,m,t,g=[brand[k] for k in ('ink','paper','mint','teal','gold')]
    shapes=[]
    put=shapes.append
    def rect(x,y,w,h,r,c):
        put(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{c}"/>')
    def dot(x,y,r,c):
        put(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/>')
    def path(d,c):
        put(f'<path d="{d}" fill="{c}"/>')
    def group(x,y,s=1,a=0):
        put(f'<g transform="translate({x} {y}) rotate({a}) scale({s})">')
    def end():put('</g>')
    def page():
        rect(-103,-126,206,252,17,n)
        rect(-112,-137,206,252,17,p)
        rect(-80,-103,65,19,7,t)
        for j,w in enumerate([146,112,140,91]):rect(-80,-58+34*j,w,12,6,n)
    def padlock():
        put(f'<path d="M-46 0V-45a46 46 0 0 1 92 0V0" fill="none" stroke="{n}" stroke-width="24"/>')
        rect(-81,-20,162,123,24,n)
        rect(-86,-28,162,123,24,g)
        dot(-5,19,20,n)
        rect(-13,19,16,42,5,n)
    def screen():
        rect(-221,-134,442,274,28,n)
        rect(-214,-145,428,268,23,p)
        rect(-193,-91,386,191,10,m)
        for j in range(3):dot(-178+j*26,-118,7,t)
    def card():
        # The drawing is the message: the marks are the wings themselves, and nothing stands below them.
        rect(-124,-142,260,300,22,n)
        rect(-130,-152,260,300,22,p)
        rect(-114,-136,150,12,5,n)
        dot(0,4,102,m)
        put('<defs><clipPath id="wing"><path d="M8 -2C22 -58 62 -104 108 -98C124 -66 112 -20 84 0C104 24 100 72 66 92C34 88 14 46 8 6Z"/></clipPath></defs>')
        for side in (1,-1):
            put(f'<g transform="scale({side*.88} .88)">')
            path('M4 -4C20 -64 64 -114 114 -106C134 -68 120 -18 94 1C114 28 108 80 68 101C30 96 10 48 4 8Z',n)
            put('<g clip-path="url(#wing)">')
            for j in range(9):
                for k in range(14):
                    v=hashlib.sha256(f'{j} {k} {side}'.encode()).digest()[0]%4
                    if v:rect(9+12*j,-102+14.3*k,10.4,12.4,1,[n,g,t,p][v])
            end();end()
        rect(-5,-42,10,92,5,n);dot(0,-44,9,n)
        for side in (1,-1):put(f'<path d="M0 -48Q{8*side} -84 {28*side} -94" fill="none" stroke="{n}" stroke-width="4" stroke-linecap="round"/>')
        for x in (-108,108):
            for y in (-108,112):dot(x,y,9,n);dot(x,y,4,g)
        for j,c in enumerate([n,g,t,p]):
            rect(-114+26*j,126,18,14,3,n);rect(-112+26*j,128,14,10,2,c)
    def key():
        path('M-94 -39H154L196 3L152 48H122V25H94V48H58V25H30V48H-94Z',n)
        path('M-94 -26H148L176 2L146 32H136V11H80V32H72V11H16V32H-94Z',g)
        rect(-82,-14,232,9,4,p)
        dot(-114,4,104,n)
        dot(-114,-3,90,g)
        dot(-137,-3,39,n)
        dot(-137,-3,25,m)
    def phone():
        rect(-79,-142,158,284,25,n)
        rect(-72,-151,144,284,22,p)
        rect(-31,-138,62,10,5,n)
        rect(-60,-108,120,200,14,m)
        dot(0,112,10,n)
    # The distant shore stays constant as the subject changes.
    put(f'<defs><clipPath id="bay"><rect width="900" height="392" rx="70"/></clipPath></defs><g clip-path="url(#bay)">')
    rect(0,0,900,392,0,m)
    dot(706,114,80,g)
    for x,y,r in [(86,97,20),(205,54,11),(812,202,13),(570,62,14),(132,228,9)]:
        group(x,y,r/20)
        path('M0 -20Q1 -1 20 0Q1 1 0 20Q-1 1 -20 0Q-1 -1 0 -20',p)
        end()
    path('M0 240Q120 152 256 240T520 229T900 203V392H0Z',t)
    path('M0 319Q180 223 376 302T725 298T930 282V392H0Z',n)
    for j in range(3):rect(67+18*j,332+j*16,159-42*j,5,3,m)
    for j in range(3):rect(699+16*j,315+j*17,123-24*j,5,3,g)
    if kind=='card':
        group(455,198,1.17,-7);card();end()
    elif kind=='key':
        group(457,193,1.05,-22)
        key()
        end()
    elif kind=='open-padlock':
        group(462,201,1.19,-7)
        # The loose end stops well clear of the body even on a small screen.
        for colour,width in [(n,46),(p,20)]:
            put(f'<path d="M-60 12V-67a60 60 0 0 1 120 0V-58" fill="none" stroke="{colour}" stroke-linecap="round" stroke-width="{width}"/>')
        rect(-111,-4,222,146,32,n)
        rect(-100,6,200,119,22,g)
        rect(-80,17,156,8,4,p)
        dot(0,58,23,n)
        path('M-10 58H10L16 103H-16Z',n)
        end()
    elif kind=='file':
        group(420,201,1.08,-10);page();end()
        group(539,245,.88,9);padlock();end()
    elif kind=='tab':
        group(450,206);screen();group(0,4,.6,7);card();end();end()
    elif kind=='tab-key':
        group(450,206);screen();group(14,4,.72,-22);key();end();end()
    elif kind=='device':
        group(450,203,1.11,-9);phone();group(0,-6,.46);padlock();end();end()
    elif kind=='cloud':
        for x,y,r in [(324,205,81),(428,158,113),(550,190,96)]:dot(x,y,r,p)
        rect(323,182,232,104,0,p)
        group(450,235,.92);padlock();end()
    elif kind=='server':
        group(440,200,1,-5)
        for j in range(3):
            y=-139+96*j
            rect(-176,y+8,360,89,18,n);rect(-180,y,360,80,18,p)
            dot(-132,y+40,17,t);dot(-82,y+40,11,g)
            for k in range(5):rect(35+25*k,y+19,12,42,5,n)
        end()
    elif kind=='copy':
        for x,a in [(316,-9),(590,9)]:
            group(x,203,1.02,a);card();end()
    elif kind=='check':
        group(434,180,.92,-7);page();end()
        put(f'<path stroke="{n}" stroke-width="42" stroke-linecap="round" d="M517 234L636 345"/>')
        dot(481,197,109,n);dot(481,197,91,g)
        put(f'<path stroke="{n}" stroke-linejoin="round" stroke-linecap="round" fill="none" stroke-width="19" d="M436 200l31 31 60 -68"/>')
    elif kind=='choice':
        for x,y,c,s in [(455,92,p,1),(445,193,g,-1),(455,294,p,1)]:
            group(x,y)
            put(f'<g transform="scale({s} 1)">')
            path('M-182 -31H98V-66L197 0L98 66V31H-182Z',c)
            end();end()
    elif kind=='host':
        group(450,183);screen();dot(0,0,70,n);dot(0,0,51,p)
        dot(0,0,23,t);rect(-112,143,224,22,9,n);end()
    else:raise ValueError('Unknown drawing: '+kind)
    end()
    return ''.join(shapes)

def slide(item,b,i,total,fmt):
    kind,tag,title,copy,alt=item
    if not all(v.strip() for v in item):raise ValueError('Missing text or description')
    w,h=sizes[fmt]
    wide=fmt=='wide'
    dark=i in (1,total) or i%2==1
    bg,fg,accent=(b['ink'],b['paper'],b['mint']) if dark else (b['paper'],b['ink'],b['teal'])
    top={'square':75,'post':95,'wide':110,'tall':206}[fmt]
    left=80 if not wide else 115
    tw=920 if not wide else 784
    parts=[f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" role="img" aria-labelledby="title desc">',
           f'<title id="title">{escape(title.replace("|"," "))}</title><desc id="desc">{escape(alt)}</desc>',
           f'<rect width="{w}" height="{h}" fill="{bg}"/>']
    def line(x,y,s,sz,col,bold=True):
        weight=700 if bold else 400
        parts.append(f'<text x="{x}" y="{y}" font-family="DejaVu Sans" font-size="{sz}" font-weight="{weight}" fill="{col}">{escape(s)}</text>')
    def length(s,sz,bold=True):
        return ImageFont.truetype('DejaVuSans-Bold.ttf' if bold else 'DejaVuSans.ttf',sz).getlength(s)
    if length(b['name'],40)>tw-270 or length(tag.upper(),36)>tw:raise ValueError('Shorten brand or label')
    # The logo Fold, from send-348/work/cg-1/fold-kit: the swift in two colours, and the name beside it.
    parts.append(f'<g transform="translate({left} {top-44}) scale(.92)"><path fill="{fg}" d="M3 3L38 14L29 30ZM6 61L27 40L22 51ZM25 49L30 39H46Z"/><path fill="{accent}" d="M32 30L40 15L47 25ZM2 38L51 26Q57 24 63 30Q56 28 47 37Z"/></g>')
    line(left+74,top,b['name'],40,fg)
    line(w-left-170,top,f'{i:02} / {total:02}',36,accent)
    ytag=top+{'square':80,'post':107,'tall':166,'wide':154}[fmt]
    line(left,ytag,tag.upper(),36,accent)
    lines=title.split('|')
    sz=98 if not wide else 89
    while max(length(s,sz) for s in lines)>tw:sz-=1
    if len(lines)>2 or sz<60:raise ValueError('Shorten heading: '+title)
    for j,s in enumerate(lines):
        line(left,ytag+112+j*106,s,sz,fg)
    yart={'square':410,'post':479,'tall':720,'wide':310}[fmt]
    parts.append(f'<g transform="translate({945 if wide else 80} {yart}) scale({.955 if wide else 1.022})">{illustration(kind,b)}</g>')
    y={'square':885,'post':984,'tall':1280,'wide':615}[fmt]
    size={'square':45,'post':50,'tall':53,'wide':47}[fmt]
    rows=['']
    for word in copy.split():
        if length(word,size,False)>tw:raise ValueError('Word too long')
        trial=(rows[-1]+' '+word).strip()
        if length(trial,size,False)>tw:rows.append(word)
        else:rows[-1]=trial
    for j,row in enumerate(rows):
        yy=y+round(size*1.28*j)
        if yy>h-(55 if fmt=='square' else top):raise ValueError('Shorten copy: '+copy)
        line(left,yy,row,size,fg,False)
    end=h-(30 if fmt=='square' else top//2)
    parts.append(f'<rect x="{left}" y="{end}" width="{(w-left*2)*i/total}" height="9" rx="4" fill="{accent}"/></svg>')
    return ''.join(parts)

def run():
    ap=argparse.ArgumentParser()
    ap.add_argument('story',type=Path)
    ap.add_argument('format',choices=sizes)
    ap.add_argument('folder',type=Path)
    args=ap.parse_args()
    data=json.loads(args.story.read_text(encoding='utf8'))
    b=defaults|data.get('brand',{})
    for key in ('ink','paper','mint','teal','gold'):
        if not re.fullmatch('#[0-9a-fA-F]{6}',b[key]):raise ValueError(key)
    for a,c in [('ink','paper'),('ink','mint'),('teal','paper')]:
        ratio=contrast(b[a],b[c])
        print(a,c,round(ratio,2))
        if ratio<4.5:raise ValueError('Low contrast')
    slides=data['slides']
    if not 6<=len(slides)<=9:raise ValueError('Use 6 to 9 panels')
    art=[slide(row,b,i,len(slides),args.format) for i,row in enumerate(slides,1)]
    w,h=sizes[args.format]
    out=args.folder
    out.mkdir(parents=True,exist_ok=False)
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROME') or None)
        page=browser.new_page(viewport={'width':w,'height':h},offline=True,java_script_enabled=False)
        css=f'<style>@page{{size:{w}px {h}px;margin:0}}body{{margin:0}}svg{{display:block;break-after:page}}svg:last-child{{break-after:auto}}</style>'
        for i,svg in enumerate(art,1):
            (out/f'{i:02}.svg').write_text(svg,encoding='utf8')
            page.set_content(css+svg)
            page.screenshot(path=out/f'{i:02}.png')
        page.set_content(css+''.join(art))
        page.pdf(path=out/'story.pdf',print_background=True,prefer_css_page_size=True,tagged=True)
        browser.close()
    (out/'descriptions.txt').write_text('\n\n'.join(
        f'{i}. {tag} | {title.replace("|"," ")}\n{copy}\n{alt}'
        for i,(_,tag,title,copy,alt) in enumerate(slides,1)),encoding='utf8')

if __name__=='__main__':run()
