from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from xml.sax.saxutils import escape
P=Path(__file__).parent
font=TTFont('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf')
gs=font.getGlyphSet()
cm=font.getBestCmap()
upm=font['head'].unitsPerEm
ink='#07514e'; coral='#bd452b'; dark_ink='#b1ece0'; dark_coral='#ff9375'
# The model sketch is a visual reference only: all curves here are redrawn by hand.
# Shapes remain distinct in one colour; all gaps are negative space.
ideas=[
 ('confluence','Confluence','Two paths become one delivery.',[
   ('M7 9Q7 6 12 6H19Q25 6 31 14L40 27Q42 30 38 30L16 24Q7 22 7 15Z',False),
   ('M7 49Q7 42 16 40L38 34Q42 34 40 37L31 50Q25 58 19 58H12Q7 58 7 54Z',False),
   ('M44 23H48Q59 23 59 32Q59 41 48 41H44Q41 41 43 38L47 32 43 26Q41 23 44 23Z',True)]),
 ('passage','Passage','A clear route between the sender and receiver.',[
   ('M5 31V20C5 10 14 6 25 9C35 12 43 21 49 21Q53 21 53 16V7Q53 4 56 4H58Q60 4 60 7V20C60 36 48 40 35 32C24 25 17 20 10 27Z',True),
   ('M5 38 10 34C17 27 24 32 35 39C48 47 60 43 60 27V44C60 54 50 60 39 55C29 51 22 44 16 44Q12 44 12 49V56Q12 60 8 60H7Q5 60 5 57Z',False)]),
 ('aperture','Aperture','A message finds its way through one clear opening.',[
   ('M29 5Q32 5 32 9L29 23Q28 26 25 27L11 31Q6 32 6 27A26 26 0 0 1 29 5Z',False),
   ('M38 8A25 25 0 0 1 56 23Q57 27 53 28L40 29Q37 29 36 25L34 14Q33 9 38 8Z',True),
   ('M43 35H55Q59 35 58 40A26 26 0 0 1 37 59Q33 59 33 55V42Q33 38 37 37Z',False),
   ('M23 34Q26 31 29 35L31 38Q33 40 31 44L24 56Q22 59 18 57A25 25 0 0 1 7 42Q6 38 10 37Z',False)])
]
def shape(paths,mode='light'):
 primary,accent=(ink,coral) if mode=='light' else (dark_ink,dark_coral) if mode=='dark' else ('currentColor','currentColor')
 return ''.join(f'<path fill="{accent if a else primary}" d="{d}"/>' for d,a in paths)
def letters(text,x,y,size,fill):
 pen=SVGPathPen(gs)
 pos=x
 sc=size/upm
 for c in text:
  g=cm[ord(c)]
  gs[g].draw(TransformPen(pen,(sc,0,0,-sc,pos,y)))
  pos+=font['hmtx'].metrics[g][0]*sc
 return f'<path fill="{fill}" d="{pen.getCommands()}"/>',pos
def svg(title,content,w=64,h=64):
 return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.2f} {h:.2f}" role="img" aria-label="{escape(title)}"><title>{escape(title)}</title>{content}</svg>\n'
for key,name,desc,paths in ideas:
 for mode in ('light','dark','mono'):
  base=shape(paths,mode)
  (P/'marks'/f'{key}-{mode}.svg').write_text(svg(f'Send, {name} mark',base))
  for label,size in [('Send',33),('send.sgit.ai',23)]:
   fill=ink if mode=='light' else dark_ink if mode=='dark' else 'currentColor'
   txt,end=letters(label,76,43 if label=='Send' else 40,size,fill)
   suffix='send' if label=='Send' else 'domain'
   (P/'marks'/f'{key}-{suffix}-{mode}.svg').write_text(svg(f'{label}, {name}',base+txt,end+5,64))
# Favicon and app mock-ups in a single browser-friendly page. Real SVG assets, no base64 or raster.
cards=[]
for key,name,desc,paths in ideas:
 cards.append(f'''<article id="{key}"><h2>{name}</h2><p>{desc}</p><div class="lockups"><div class="light"><img src="marks/{key}-send-light.svg" alt="{name} Send wordmark"><img src="marks/{key}-domain-light.svg" alt="{name} domain wordmark"></div><div class="dark"><img src="marks/{key}-send-dark.svg" alt="{name} dark Send wordmark"><img src="marks/{key}-domain-dark.svg" alt="{name} dark domain wordmark"></div></div><h3>Actual size and one colour</h3><div class="sizes"><div><img width="16" height="16" src="marks/{key}-light.svg" alt=""><span>16 px</span></div><div><img width="32" height="32" src="marks/{key}-light.svg" alt=""><span>32 px</span></div><div class="app"><img width="180" height="180" src="marks/{key}-light.svg" alt=""><span>180 px</span></div><div><img width="64" height="64" src="marks/{key}-mono.svg" alt=""><span>One colour</span></div><div class="mono-inverse"><svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">{shape(paths,'mono')}</svg><span>Inverse</span></div></div><h3>In place</h3><div class="contexts"><div class="tab"><img src="marks/{key}-light.svg" width="16" height="16" alt=""> Send · Secure sharing</div><div class="phone"><div><img src="marks/{key}-light.svg" width="56" height="56" alt=""></div><span>Send</span></div><div class="secret"><img src="marks/{key}-send-light.svg" width="98" alt=""><strong>A secret for you</strong><div class="card-art" aria-hidden="true"><i></i><i></i><i></i></div><span>Example card layout only</span></div></div></article>''')
header='''<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Send | Three sign proposals</title><link rel="icon" type="image/svg+xml" href="marks/confluence-light.svg"><style>
*{box-sizing:border-box}body{margin:0;background:#f7f6f0;color:#132d2a;font:16px/1.5 system-ui,sans-serif}main{max-width:1200px;padding:32px 20px;margin:auto}h1,h2,h3{line-height:1.2;letter-spacing:-.03em;margin:.1em 0 .45em}h1{font-size:clamp(28px,5vw,48px)}h2{font-size:32px}h3{font-size:18px;margin:25px 0 12px}p{margin:0 0 1rem}article{border-top:1px solid #bac8bd;padding:28px 0}.lockups,.contexts{display:grid;grid-template-columns:1fr 1fr;gap:12px}.lockups>div{display:grid;gap:24px;align-content:center;border-radius:13px;border:1px solid #c6d1c8;padding:24px;min-height:170px}.lockups img{max-width:100%;height:auto;width:235px}.lockups img+img{width:260px}.light{background:#fff}.dark{background:#102f2a}.sizes{display:flex;flex-wrap:wrap;align-items:end;gap:16px;background:#fff;padding:16px;border:1px solid #c6d1c8;border-radius:13px}.sizes>div{display:flex;flex-direction:column;align-items:center;gap:8px;min-width:68px}.sizes span,.contexts span{font-size:13px}.sizes .app img{border:1px solid #cad7cf;border-radius:36px;background:#f5f7ef;padding:12px}.mono-inverse{color:#fff;background:#16372f;border-radius:10px;padding:8px}.contexts{grid-template-columns:1.1fr .7fr 1fr;align-items:stretch}.tab,.phone,.secret{border-radius:12px;border:1px solid #ccd6ce;padding:14px;background:#fff}.tab{display:flex;align-items:center;gap:8px;align-self:start;min-height:48px;font-size:14px}.phone{background:#e8efe8;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:8px}.phone div{padding:11px;background:#fff;border-radius:18px;border:1px solid #bbc8bb}.secret{display:grid;gap:8px;background:#fbf6e8}.secret img{display:block}.card-art{height:110px;display:flex;align-items:center;justify-content:center;gap:7px;background:#d7e5e0;border-radius:8px}.card-art i{width:22px;height:60px;transform:rotate(25deg);background:#c1724f;border-radius:16px}.card-art i:nth-child(2){height:80px;background:#1e6555}.card-art i:nth-child(3){height:42px;background:#c1a44d}.ref{color:#405b50;font-size:14px}a{color:#07514e}.tab img{flex:none}@media(max-width:620px){main{padding:20px 14px}.lockups,.contexts{grid-template-columns:1fr}.sizes{justify-content:center}.lockups>div{min-height:120px;padding:18px}.lockups img+img{width:225px}}
</style></head><body><main><h1>Send: three signs</h1><p>Independent concept proposals. Colour is secondary; the silhouette does the work.</p>'''
foot='''<section><h2>Reference checks</h2><p class="ref">Compared visually with current public tool icons from the linked official sources (24 December 2026). No third-party art in this repository. This is an informal design comparison, not trademark clearance.</p><ul><li><a href="https://bitwarden.com/brand/">Bitwarden</a></li><li><a href="https://wormhole.app/">Wormhole</a></li><li><a href="https://www.swisstransfer.com/en">SwissTransfer</a></li><li><a href="https://send.sgit.ai/">Current Send</a></li></ul></section></main></body></html>'''
(P/'preview.html').write_text(header+''.join(cards)+foot)
# One overview picture, clean SVG, no external resources.
parts=['<rect width="960" height="370" rx="18" fill="#f7f6f0"/>']
for i,(key,name,desc,paths) in enumerate(ideas):
 x=12+i*316
 parts.append(f'<rect x="{x}" y="12" width="304" height="346" rx="15" fill="#fff" stroke="#c7d5cb"/>')
 parts.append(letters(name,x+18,46,21,ink)[0])
 parts.append(f'<g transform="translate({x+97} 62) scale(1.72)">{shape(paths,"light")}</g>')
 parts.append(f'<rect x="{x+12}" y="184" width="280" height="65" rx="10" fill="#102f2a"/>')
 parts.append(f'<g transform="translate({x+27} 193) scale(.74)">{shape(paths,"dark")}</g>')
 parts.append(letters('Send',x+83,227,32,dark_ink)[0])
 parts.append(f'<g transform="translate({x+18} 272) scale(.75)" color="#151515">{shape(paths,"mono")}</g>')
 parts.append(letters('send.sgit.ai',x+79,305,20,ink)[0])
(P/'overview.svg').write_text(svg('Three proposed Send signs: Confluence, Passage and Aperture', ''.join(parts),960,370))
