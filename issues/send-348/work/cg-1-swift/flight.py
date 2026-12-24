from build import svg
import math
parts=['M3 3L38 14L29 30Z','M6 61L27 40L22 51Z','M25 49L30 39H46Z','M32 30L40 15L47 25Z','M2 38L29 31.39L24 37.64Z','M29 31.39L51 26L47 37L24 37.64Z','M51 26Q57 24 63 30Q56 28 47 37Z']
centres=[(23,16),(18,51),(34,42),(40,23),(18,36),(38,33),(54,29)]
targets=[(57,48),(1,17),(40,4),(19,59),(65,13),(13,35),(39,34)]
def ease(t):return .5-.5*math.cos(math.pi*min(1,max(0,t)))
def frame(t):
 travel=ease((t-.21)/.58);x=178+544*travel
 body='<rect width="900" height="380" rx="24" fill="#0b2036"/>'
 for i,d in enumerate(parts):
  f=ease((t-.10-i*.012)/.23)*(1-ease((t-.60-(6-i)*.012)/.23))
  a,b=centres[i];u,v=targets[i];rot=[143,-162,218,-124,138,201,-187][i]
  dx=(u-a)*f+math.sin(math.pi*f)*(i%3-1)*8;dy=(v-b)*f+math.sin(math.pi*f)*(1-i%4)*5
  col='#f8fcff' if i<3 else '#56e6ca'
  body+=f'<g transform="translate({x-96} 62) scale(3) translate({dx:.3f} {dy:.3f}) rotate({rot*f:.2f} {a} {b})"><path fill="{col}" stroke="{col}" stroke-width=".25" d="{d}"/></g>'
 for i in range(3):
  col='#56e6ca' if (0 if t<.28 else 1 if t<.73 else 2)==i else '#a4b6ca'
  body+=f'<text x="{178+i*272}" y="319" font-family="DejaVu Sans" font-weight="bold" font-size="22" text-anchor="middle" fill="{col}">'+['Send','Encrypted','Open'][i]+'</text>'
 return svg(900,380,body,'Illustrative Swift motion study')
from pathlib import Path
with Path("work/flight.html").open("w") as out:
 out.write("""<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Swift motion study</title><style>body{background:#0b2036;color:white;text-align:center;font:16px system-ui;margin:5vw auto;max-width:900px}svg{width:100%;height:auto}button{padding:12px 22px;background:#56e6ca;border:0;border-radius:20px;font:inherit}</style><main><h1>Swift</h1><p>Motion study only. No data is sent.</p><div id="stage">"""+frame(0)+"""</div><button>Play once</button></main><script>let stage=document.querySelector('#stage'),button=document.querySelector('button');let frames=[""")
 import json
 for n in range(81):
  out.write(json.dumps(frame(n/80))+',')
 out.write(""" ];button.onclick=()=>{button.disabled=true;let start=performance.now();function draw(now){let t=now-start;let n=Math.min(80,Math.floor((t<2000?t:Math.max(2000,t-500))/50));stage.innerHTML=frames[n];if(n<80)requestAnimationFrame(draw);else button.disabled=false}requestAnimationFrame(draw)}</script></html>""")
