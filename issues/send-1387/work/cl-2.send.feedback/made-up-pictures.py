import sys,io,random
from PIL import Image, ImageDraw, ImageFilter
out=sys.argv[1]; random.seed(7)
def pic(n,target,w=1024,h=1280):
    im=Image.effect_noise((w//2,h//2),60+n).convert('RGB').resize((w,h)); d=ImageDraw.Draw(im)
    for i in range(30): x,y=random.randrange(w),random.randrange(h); d.rectangle([x,y,x+random.randrange(60,400),y+random.randrange(40,300)],fill=tuple(random.randrange(256) for _ in 'rgb'))
    d.text((40,40),f'made up {n}',fill='black'); lo,hi=1,100; best=None
    for blur in (8,4,2,1,0):
        b=im.filter(ImageFilter.GaussianBlur(blur)) if blur else im
        for q in range(5,101,5):
            f=io.BytesIO(); b.save(f,'WEBP',quality=q); s=f.tell()
            if best is None or abs(s-target)<abs(len(best)-target): best=f.getvalue()
    return best
for name,t in (('s',58_000),('m',210_000)):
    for n in range(10): open(f'{out}/{name}{n}.webp','wb').write(pic(n,t))
open(f'{out}/l0.webp','wb').write(pic(99,1_400_000,2048,2560))
