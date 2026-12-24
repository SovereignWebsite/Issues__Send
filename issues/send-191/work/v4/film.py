"""One night only, third cut: the voice, the brand, and the new cards, where the drawing is the message. Uses the drawings of render.py (send-191).

python3 film.py DMSans_700Bold.ttf voice.mp3 card.png card2.png [proof|tall|wide]
voice.mp3: ten sentences, with voice.json beside it that says where each begins and ends. card.png and card2.png: pictures made on send.sgit.ai/secret/ with a made-up secret."""
import json, subprocess, sys
from math import sin, pi, cos
from pathlib import Path
from PIL import Image, ImageDraw
sys.argv, ARGS = sys.argv[:2], sys.argv
import base as b
from base import smooth, box, dot, star, text, phone, ticket, sky, INK, DEEP, SEA, MINT, CREAM, GOLD, CORAL, PAPER, FPS
VOICE, CARD = ARGS[2], Image.open(ARGS[3]).convert('RGB'); CARD2 = Image.open(ARGS[4]).convert('RGB')
# --- the voice says where the scenes change ---------------------------------------------------------------------------
said = json.loads(Path(VOICE).with_suffix('.json').read_text())      # the start and the end of each sentence, made with the voice
starts = [s['start'] for s in said]; ends = [s['end'] for s in said]; assert len(said)==10
LEAD, TAIL = .45, .55                              # a breath before and after each sentence
scenes = [
 ('SGIT SEND','Send a password|as a picture.','Need to send a password? Send it inside a picture.','open'),
 ('14 MAR','A password for|one night.','A film club posts a password in the group chat.','sent'),
 ('14 MAR','Three phones|light up.','Now all three have it.','three'),
 ('APR TO NOV','The chat|moves on.','Popcorn, seats, see you Friday.','buried'),
 ('14 DEC','Nine months|later.','Someone searches for the word “password”.','search'),
 ('14 DEC','Still on all|three phones.','And there it is.','three'),
 ('A BETTER WAY','Lock it inside|a picture.','Type it. Your browser locks it inside a picture.','make'),
 ('A BETTER WAY','Send it. Then|say the words.','Send the picture. Say the words on a call.','chat'),
 ('NEXT DECEMBER','Still there.|Still locked.','The picture is there. The password stays locked.','locked'),
 ('BETA','Try it at|send.sgit.ai','Use a made-up password for now.','end'),
]
SEE = [3.9,4.8,3.6,4.4,4.1,3.3,6.8,5.2,4.8,5.6]      # so long a scene needs to be seen, when the voice is faster
span = [max(LEAD+(e-s)+TAIL,m) for s,e,m in zip(starts,ends,SEE)]
at = [sum(span[:i]) for i in range(len(span)+1)]; TOTAL = at[-1]

def brand(im,x,y,s,c=CREAM,mark=GOLD):
    """The two arrows and the name, as on the first cards."""
    for k in (0,30):
        b.d.polygon([(x+(p+k)*s,y+q*s) for p,q in [(0,-22),(20,-22),(40,0),(20,22),(0,22),(20,0)]],mark)
    b.d.text((x+86*s,y),'SGit Send',c,font=b.font(round(44*s)),anchor='lm')

def paste_card(im,x,y,h,turn=0,shade=True,card=None):
    card=card or CARD; w=round(card.width*h/card.height); h=round(h)
    if w<8:return
    c=card.resize((w,h),Image.LANCZOS); m=Image.new('L',(w*2,h*2),0); ImageDraw.Draw(m).rounded_rectangle((0,0,w*2-1,h*2-1),round(h*.05),255); m=m.resize((w,h),Image.LANCZOS)
    if turn: c=c.rotate(turn,Image.BICUBIC,True); m=m.rotate(turn,Image.BICUBIC,True)
    p=(round(x-c.width/2),round(y-c.height/2))
    if shade: im.paste(Image.new('RGB',c.size,DEEP),(p[0]+10,p[1]+14),m)
    else: box(x,y,w+6,h+6,h*.05+3,'#D9B878')      # on a phone of the same colour the card needs an edge
    im.paste(c,p,m)

def lock(x,y,s,c=GOLD,shut=1):
    b.d.arc((x-46*s,y-105*s-30*s*(1-shut),x+46*s,y-13*s-30*s*(1-shut)),180,360,INK,width=round(20*s))
    for k in (-1,1): b.d.rectangle((x+k*36*s-10*s,y-60*s-30*s*(1-shut),x+k*36*s+10*s,y-20*s-(0 if shut==1 or k<0 else 30*s)),INK)
    box(x,y+20*s,160*s,124*s,24*s,c); dot(x,y+8*s,18*s,INK); box(x,y+38*s,14*s,40*s,5*s,INK)

def handset(x,y,s,colour,title):
    def rect(a,q,w,h,r,c):box(x+a*s,y+q*s,w*s,h*s,r*s,c)
    rect(10,14,376,636,57,DEEP);rect(0,0,376,636,57,colour);rect(0,0,360,620,51,INK);rect(0,0,328,580,38,CREAM);rect(0,-267,100,13,7,INK)
    text(x,y-212*s,title,round(37*s),INK,296*s);rect(0,-172,286,2,0,'#B4BBB2');rect(0,261,110,8,4,INK)
    return rect

def frame(bg,t):
    im=bg.copy(); b.d=ImageDraw.Draw(im); d=b.d; w,h=im.size; tall=h>w
    i=max(k for k in range(len(scenes)) if at[k]<=t+1e-6); u=t-at[i]; left=span[i]-u
    stamp,title,caption,kind=scenes[i]
    cx,cy=(540,986) if tall else (1395,452); tx,ty=(540,300) if tall else (427,439); r=417 if tall else 372; S=1.28 if tall else 1.06
    dot(cx,cy,r,'#18445A');dot(cx,cy,r-4,'#10374C')
    d.arc((cx-r,cy-r,cx+r,cy+r),-90,360*t/TOTAL-90,MINT,width=5)
    for j in range(12): dot(cx+r*cos(2*pi*j/12-pi/2),cy+r*sin(2*pi*j/12-pi/2),6,MINT)
    v=2*pi*t/TOTAL-pi/2; dot(cx+r*cos(v),cy+r*sin(v),19,GOLD)
    for j,(a,q) in enumerate([(-.94,-.74),(.95,-.83),(-1,.69),(.92,.75)]): star(cx+a*r,cy+q*r,17+6*sin(t*3+j),GOLD if j%2 else MINT)
    # the brand is on every frame
    brand(im,*((54,70,.92) if tall else (60,64,.95)))
    if kind not in('open',):
        f=b.font(34); bw=max(248,f.getlength(stamp)+70); box(tx,ty-156,bw,65,33,GOLD if i>=6 else MINT); text(tx,ty-157,stamp,34,INK,bw-20)
    for j,line in enumerate(title.split('|')): text(tx,ty-24+114*j,line,107 if tall else 94,CREAM,956 if tall else 763)
    bob=6*sin(t*2)
    if kind=='open':
        q=smooth(u/.6); paste_card(im,cx,cy+bob+60*(1-q),(760 if tall else 660)*(.9+.1*q),3-3*q)
    elif kind=='three':
        for j,o in enumerate([-1,1,0]):
            q=smooth((u-j*.22)/.42); s=(.80 if tall else .76) if o else (.96 if tall else .91)
            x=cx+o*(326 if tall else 308); y=cy+(49 if o else -43)+54*(1-q)+5*sin(t*2+j)
            phone(x,y,s,[CORAL,MINT,GOLD][j],'sent',t)
            if 0<q<1: star(x+100,y-273*s,47*sin(pi*q),CREAM)
    elif kind in('sent','buried','search'):
        phone(cx,cy+bob,S,MINT,kind,u*(4.7/max(span[i],.1)) if kind=='buried' else u*1.15)
    elif kind=='make':
        # a box is typed into, and becomes the picture
        half=span[i]*.52; q=smooth((u-half)/.7); W=760 if tall else 640
        if q<1:
            y=cy+bob-20; k=1-q; box(cx+10,y+14,W*k,420*k,40*k,DEEP); box(cx,y,W*k,420*k,40*k,CREAM)
            if k>.75:
                text(cx,y-140,'Your secret',44,INK,W-80); box(cx,y-45,W-110,104,20,'#FFFFFF')
                n=int(4*smooth((u-.5)/1.6)); text(cx,y-45,'DEMO'[:n]+('|' if int(u*3)%2 and n<4 else ''),56,INK,W-160)
                on=u>half-.9; box(cx,y+100,W-110,96,24,GOLD if on else SEA); text(cx,y+99,'Make the picture',42,INK if on else PAPER,W-160)
        if q>0: paste_card(im,cx,cy+bob,(780 if tall else 680)*q,8*(1-q))
        if 0<q<1:
            for j in range(8): star(cx+(300+120*q)*cos(j*pi/4+q),cy+(300+120*q)*sin(j*pi/4+q),40*sin(pi*q),GOLD)
    elif kind=='chat':
        # first the picture goes into the chat, then the words go by voice
        half=span[i]*.42; q=smooth((u-half)/.6); x=cx-(170 if tall else 165)*q; s=S*(1-.2*q); y=cy+bob
        handset(x,y,s,MINT,'Film club'); a=smooth(u/.5); paste_card(im,x,y+(30+150*(1-a))*s,400*s,0,False)
        if q>.08:
            X=cx+(250 if tall else 235); s2=(.80 if tall else .70)*(.82+.18*q); Y=y+40+160*(1-q); rect=handset(X,Y,s2,GOLD,'On a call')
            if q>.9:
                words=['spoke','flute','focus','baker','peace','tower']
                for j,word in enumerate(words):
                    if u-half-.7>j*.27: text(X,Y+(-118+j*62)*s2,word,round(46*s2),INK,280*s2)
                for k in range(3): 
                    rr=(210+k*34+10*sin(t*6))*s2; d.arc((X-rr,Y-rr-20,X+rr,Y+rr-20),-28,28,MINT,width=7)
    elif kind=='locked':
        y=cy+bob; rect=handset(cx,y,S,MINT,'Film club'); rect(0,-128,290,60,28,PAPER); text(cx,y-128*S,'14 DEC',round(30*S),SEA,280*S)
        paste_card(im,cx,y+72*S,312*S,0,False); q=smooth((u-.6)/.45)
        if q>0: dot(cx+118*S,y+185*S,(74+10*sin(pi*q))*S*q,CREAM); lock(cx+118*S,y+196*S,.62*S*q)
    elif kind=='end':
        q=smooth(u/.6); y=cy+bob; paste_card(im,cx-(150 if tall else 130),y+10,(600 if tall else 520)*q,7,True,CARD2); paste_card(im,cx+(110 if tall else 95),y,(660 if tall else 570)*q,-5,True)
        box(cx,y+(330 if tall else 285),560*q,120*q,30*q,GOLD)
        if q>.9: brand(im,cx-188,y+(330 if tall else 285),1.28,INK,'#C8385A')
    yy=1570 if tall else 908; box(w/2,yy,w-112,190 if tall else 116,32,DEEP)
    if tall:
        ws=caption.split(); k=min(range(1,len(ws)),key=lambda j:abs(len(' '.join(ws[:j]))-len(' '.join(ws[j:]))))
        for j,line in enumerate([' '.join(ws[:k]),' '.join(ws[k:])]): text(w/2,yy-37+74*j,line,56,PAPER,w-170)
    else: text(w/2,yy,caption,55,PAPER,w-180)
    text(w/2,h-(141 if tall else 59),'FICTIONAL CHAT   /   AI-ASSISTED ANIMATION AND VOICE',30,MINT,w-120)
    return im

def sound():
    """Each sentence, put at the start of its scene."""
    parts=[f"[0:a]atrim={max(0,s-.08):.3f}:{e+.12:.3f},asetpts=PTS-STARTPTS,adelay={round((at[i]+LEAD-.08+(.3 if i==0 else 0))*1000)}:all=1[a{i}]" for i,(s,e) in enumerate(zip(starts,ends))]
    mix=''.join(f'[a{i}]' for i in range(10))+f'amix=inputs=10:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=11,apad=whole_dur={TOTAL:.3f},atrim=0:{TOTAL:.3f},aresample=48000[o]'
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',VOICE,'-filter_complex',';'.join(parts+[mix]),'-map','[o]','-c:a','aac','-b:a','96k','-ac','1','voice.m4a'],check=True)

def clock(t): return f'{int(t//3600):02d}:{int(t//60)%60:02d}:{int(t)%60:02d},{int(t*1000)%1000:03d}'
def render(name,w,h):
    bg=sky(w,h); frame(bg,1.2).save(name+'.png')
    p=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{w}x{h}','-r',str(FPS),'-i','-','-i','voice.m4a','-c:v','libx264','-threads','2','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','-c:a','copy','-movflags','+faststart',name+'.mp4'],stdin=subprocess.PIPE)
    for n in range(int(TOTAL*FPS)): p.stdin.write(frame(bg,n/FPS).tobytes())
    p.stdin.close(); assert p.wait()==0

if __name__=='__main__':
    print('scenes at',[round(x,1) for x in at])
    if 'proof' in ARGS:
        for n,w,h in (('tall',1080,1920),('wide',1920,1080)):
            bg=sky(w,h); T=[1.2]+[at[i]+span[i]*f for i,f in ((1,.6),(2,.8),(3,.5),(4,.8),(6,.35),(6,.85),(7,.3),(7,.92),(8,.7),(9,.6))]
            k=360/w if h>w else 480/w; im=[frame(bg,x).resize((round(w*k),round(h*k))) for x in T]; c=6 if h>w else 4
            s=Image.new('RGB',(c*(im[0].width+6),-(-len(im)//c)*(im[0].height+6)),'white')
            for j,m in enumerate(im): s.paste(m,((j%c)*(m.width+6),(j//c)*(m.height+6)))
            s.save(f'proof-{n}.png')
        sys.exit()
    sound(); Path('film.srt').write_text(''.join(f'{i+1}\n{clock(at[i])} --> {clock(at[i+1])}\n{s[2]}\n\n' for i,s in enumerate(scenes)),encoding='utf-8')
    [render(*x) for x in (('tall',1080,1920),('wide',1920,1080)) if len(ARGS)<6 or x[0]==ARGS[5]]
