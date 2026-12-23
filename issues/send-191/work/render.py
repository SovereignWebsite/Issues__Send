"""Render the fictional film club story in an empty output directory."""
from functools import lru_cache
from math import sin, cos, pi
from pathlib import Path
import subprocess, sys
from PIL import Image, ImageDraw, ImageFont

FPS = 24
INK, DEEP, SEA, MINT = '#091F32', '#061525', '#126766', '#85E5CB'
CREAM, GOLD, CORAL, PAPER = '#FFF6DF', '#FFD366', '#FF896B', '#FFFCF5'
TYPE = sys.argv[1] if len(sys.argv)>1 else 'DejaVuSans-Bold.ttf'
scenes = [
 ('14 MAR', 'A password for|one night.', 'Film club posts a password in the group chat.'),
 ('14 MAR', 'Three phones|light up.', 'All three members receive the same message.'),
 ('APR TO NOV', 'The chat|moves on.', 'New messages push the password out of sight.'),
 ('14 DEC', 'Nine months|later.', 'Someone searches the chat for “password”.'),
 ('14 DEC', 'Still on all|three phones.', 'The March message is still there on each phone.'),
 ('BEFORE YOU SEND', 'Would you want it|there in December?', 'Keep passwords out of group chats.')
]

@lru_cache(None)
def font(sz):
    return ImageFont.truetype(TYPE, sz)

def smooth(x):
    x=max(0,min(1,x))
    return x*x*(3-2*x)

def text(x,y,s,size,c,limit):
    f=font(size)
    while f.getlength(s)>limit:
        size-=1
        f=font(size)
    assert size>=20, s
    d.text((x,y),s,c,font=f,anchor='mm')

def box(x,y,w,h,r,c):
    d.rounded_rectangle((x-w/2,y-h/2,x+w/2,y+h/2),r,c)

def dot(x,y,r,c):
    d.ellipse((x-r,y-r,x+r,y+r),c)

def star(x,y,r,c):
    d.polygon([(x+r*(1 if i%2==0 else .28)*cos(i*pi/4),
                y+r*(1 if i%2==0 else .28)*sin(i*pi/4)) for i in range(8)],c)

def sky(w,h):
    global d
    im=Image.new('RGB',(w,h))
    d=ImageDraw.Draw(im)
    for y in range(h):
        p=smooth(y/h)
        d.line((0,y,w,y),(8+int(10*p),23+int(78*p),44+int(66*p)))
    for i in range(93):
        x,y=(i*431+13)%w,(i*283+71)%int(.82*h)
        if y>h*.1 and (x>w*.5 if w>h else y>h*.3):
            dot(x,y,1+i%3,'#67919D')
    for k,c in enumerate(['#135361','#103D50','#0B2D40',INK]):
        pts=[(x,h*(.68+k*.058+.052*sin(x/215+k*2)+.022*cos(x/118+k))) for x in range(-10,w+20,10)]
        d.polygon(pts+[(w,h),(0,h)],c)
    return im

def phone(x,y,s,colour,mode,phase):
    # Screen coordinates are local to the handset centre.
    def rect(a,b,w,h,r,c):box(x+a*s,y+b*s,w*s,h*s,r*s,c)
    def label(b,t,size,c,width=296):text(x,y+b*s,t,round(size*s),c,width*s)
    def circle(a,b,r,c):dot(x+a*s,y+b*s,r*s,c)
    rect(10,14,376,636,57,DEEP)
    rect(0,0,376,636,57,colour)
    rect(0,0,360,620,51,INK)
    rect(0,0,328,580,38,CREAM)
    rect(0,-267,100,13,7,INK)
    label(-212,'Film club',37,INK)
    # Three bobbins in the film reel beside the group name.
    circle(-124,-212,22,INK)
    for j in range(3):
        angle=j*2*pi/3+phase*.32
        circle(-124+10*cos(angle),-212+10*sin(angle),5,CREAM)
    rect(0,-172,286,2,0,'#B4BBB2')
    if mode=='search':
        rect(0,-113,290,72,34,PAPER)
        circle(-107,-116,13,INK)
        circle(-107,-116,9,PAPER)
        rect(-95,-103,9,9,3,INK)
        label(-114,'  '+'password'[:int(8*smooth(phase/1.9))],32,INK)
    if mode=='buried':
        month=min(7,int(phase*1.7))
        label(-115,['APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV'][month],31,SEA)
        for j,t in enumerate(['Popcorn?','I’m in!','Friday?','Sold out','Next week','Seats?','Row six','See you!','Tickets?','Yes!','At eight']):
            yy=205+j*100-790*smooth(phase/4.7)
            if -40<yy<218:
                a=22 if j%2 else -22
                rect(a,yy,250,79,27,MINT if j%2 else PAPER)
                text(x+a*s,y+yy*s,t,round(32*s),INK,229*s)
    elif mode!='search' or phase>2:
        lift=28*(1-smooth((phase-2)/.45)) if mode=='search' else 0
        cy=(93 if mode=='search' else 20)+lift
        label(cy-110,'14 MAR',30,SEA)
        rect(0,cy+10,294,154,26,GOLD)
        d.polygon([(x+u*s,y+(cy+v)*s) for u,v in [(94,76),(139,104),(132,66)]],GOLD)
        label(cy-23,'Password',33,INK)
        label(cy+34,'DEMO',52,INK)
        if mode!='search':
            label(182,'Tonight only',31,SEA)
    rect(0,261,110,8,4,INK)

def ticket(x,y,s,phase):
    box(x+12,y+16,740*s,378*s,36*s,DEEP)
    box(x,y,740*s,378*s,36*s,GOLD)
    for sign in (-1,1):dot(x+370*s*sign,y,32*s,INK)
    for j in range(16):box(x+(j*38-285)*s,y+46*s,21*s,4*s,2,INK)
    text(x,y-98*s,'FILM CLUB',round(46*s),INK,610*s)
    text(x,y-15*s,'ONE NIGHT ONLY',round(62*s),INK,610*s)
    text(x,y+111*s,'14 MAR',round(49*s),INK,550*s)
    if phase>.4:
        a=smooth((phase-.4)/.5)
        box(x,y+112*s,496*s*a,99*s,16*s,INK)
        if a>.85:text(x,y+110*s,'9 MONTHS ON',round(49*s),MINT,450*s)

def frame(bg,t):
    global d
    im=bg.copy()
    d=ImageDraw.Draw(im)
    w,h=im.size
    tall=h>w
    i=min(5,int(t/5))
    u=t-i*5
    stamp,title,caption=scenes[i]
    cx,cy=(540,986) if tall else (1395,452)
    tx,ty=(540,290) if tall else (427,439)
    # Orbit and marker give a continuous clock across cuts.
    radius=417 if tall else 372
    dot(cx,cy,radius,'#18445A')
    dot(cx,cy,radius-4,'#10374C')
    d.arc((cx-radius,cy-radius,cx+radius,cy+radius),-90,360*t/30-90,MINT,width=5)
    for j in range(12):
        v=2*pi*j/12-pi/2
        dot(cx+radius*cos(v),cy+radius*sin(v),6,MINT)
    v=2*pi*t/30-pi/2
    dot(cx+radius*cos(v),cy+radius*sin(v),19,GOLD)
    for j,(a,b) in enumerate([(-.94,-.74),(.95,-.83),(-1,.69),(.92,.75)]):
        star(cx+a*radius,cy+b*radius,17+6*sin(t*3+j),GOLD if j%2 else MINT)
    box(tx,ty-156,394 if i==5 else 270,65,33,MINT)
    text(tx,ty-157,stamp,34,INK,360 if i==5 else 248)
    for j,line in enumerate(title.split('|')):
        text(tx,ty-24+114*j,line,107 if tall else 94,CREAM,956 if tall else 763)
    if i in (1,4):
        for j,offset in enumerate([-1,1,0]):
            q=smooth((u-j*.28)/.48)
            s=(.80 if tall else .76) if offset else (.96 if tall else .91)
            x=cx+offset*(326 if tall else 308)
            y=cy+(49 if offset else -43)+54*(1-q)+5*sin(t*2+j)
            phone(x,y,s,[CORAL,MINT,GOLD][j],'sent',t)
            if 0<q<1:
                star(x+100,y-273*s,47*sin(pi*q),CREAM)
    elif i==5:
        ticket(cx,cy,1.08 if tall else 1,u)
    else:
        phone(cx,cy+7*sin(t*2),1.28 if tall else 1.06,MINT,['sent','','buried','search'][i],u)
    # Captions stay inside the frame even on the narrow layout.
    yy=1570 if tall else 908
    box(w/2,yy,w-112,190 if tall else 116,32,DEEP)
    if tall:
        words=caption.split()
        k=min(range(1,len(words)),key=lambda j:abs(len(' '.join(words[:j]))-len(' '.join(words[j:]))))
        for j,line in enumerate([' '.join(words[:k]),' '.join(words[k:])]):
            text(w/2,yy-37+74*j,line,56,PAPER,w-170)
    else:
        text(w/2,yy,caption,55,PAPER,w-180)
    text(w/2,h-(141 if tall else 59),'FICTIONAL CHAT   /   AI-ASSISTED ANIMATION',30,MINT,w-120)
    return im

def clock(t):
    return f'00:00:{t:02d},000'

def render(name,w,h):
    bg=sky(w,h)
    frame(bg,0).save(name+'.png')
    if 'proof' in sys.argv:
        for i in range(6):frame(bg,i*5+3.5).save(name+str(i)+'.png')
        return
    with subprocess.Popen(['ffmpeg','-loglevel','error','-n','-f','rawvideo','-pix_fmt','rgb24','-s',f'{w}x{h}','-r',str(FPS),'-i','-','-an','-c:v','libx264','-threads','3','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart',name+'.mp4'],stdin=subprocess.PIPE) as proc:
        for n in range(30*FPS):
            proc.stdin.write(frame(bg,n/FPS).tobytes())
    assert proc.returncode==0

if __name__=='__main__':
    Path('film.srt').write_text(''.join(f'{i+1}\n{clock(5*i)} --> {clock(5*i+5)}\n{c}\n\n' for i,(_,_,c) in enumerate(scenes)),encoding='utf-8')
    render('tall',1080,1920)
    render('wide',1920,1080)
