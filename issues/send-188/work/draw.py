"""Draw a seven-panel review copy. Run from an empty output directory."""
import subprocess, random
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.colors import HexColor

panels = [
 ("A password in chat?", "It can stay there for months.\nTry an encrypted picture instead."),
 ("Put it inside.", "At send.sgit.ai, type a made-up\npassword. The drawing now holds it."),
 ("Send the picture.", "Copy it into any chat, or save it and\nsend the file. Keep this tab open."),
 ("Say the words.", "The page shows six words. Call them\nand read the words out."),
 ("Got the picture?", "Save it. Visit send.sgit.ai/secret/ and\nchoose the picture you received."),
 ("Open it.", "Enter the words you heard. Choose Open\nto read the made-up password."),
 ("Try it together.", "Visit send.sgit.ai and send a made-up\npassword. Say the words separately.")
]
ink, sea, mint, cream, orange, gold = '#09293A','#096865','#85E5CB','#FFF6DF','#FF825E','#FFD366'
c = Canvas('picture.pdf',pagesize=(1080,1080),invariant=1)
c.setTitle('SGit Send | An encrypted picture | Trial')
c.setAuthor('cg-1.send.design')
def fill(col): c.setFillColor(HexColor(col))
def box(x,y,w,h,r,col):
    fill(col)
    c.roundRect(x,y,w,h,r,fill=1,stroke=0)
def disc(x,y,r,col):
    fill(col)
    c.circle(x,y,r,fill=1,stroke=0)
def shape(col,*points):
    p=c.beginPath()
    p.moveTo(*points[0])
    for point in points[1:]: p.lineTo(*point)
    p.close()
    fill(col)
    c.drawPath(p,fill=1,stroke=0)
def line(col,width,*points):
    c.setStrokeColor(HexColor(col))
    c.setLineWidth(width)
    c.setLineCap(1)
    c.setLineJoin(1)
    for a,b in zip(points,points[1:]): c.line(*a,*b)
def type_at(x,y,t,size,col,bold=True):
    font='Helvetica-Bold' if bold else 'Helvetica'
    assert x+c.stringWidth(t,font,size)<=1020,t
    fill(col)
    c.setFont(font,size)
    c.drawString(x,y,t)
def lock(x,y,opened=False):
    c.setStrokeColor(HexColor(ink))
    c.setLineWidth(16)
    dx=66 if opened else 0
    c.bezier(x-33+dx,y+12,x-33+dx,y+104,x+33+dx,y+104,x+33+dx,y+12)
    box(x-58,y-61,116,90,16,gold)
    disc(x,y-8,13,ink)
    box(x-5,y-39,10,30,5,ink)
def card(x,y,scale,angle):
    c.saveState()
    c.translate(x,y)
    c.rotate(angle)
    c.scale(scale,scale)
    box(-276,-174,552,348,16,cream)
    box(-258,-155,516,310,4,mint)
    disc(128,63,61,orange)
    shape(sea,(-258,-63),(-130,113),(-28,8),(39,63),(170,-61),(258,1),(258,-155),(-258,-155))
    shape(cream,(-180,44),(-130,113),(-72,53),(-111,65),(-129,46),(-145,68))
    shape(ink,(-258,6),(-50,-85),(83,-30),(258,23),(258,-155),(-258,-155))
    marks=random.Random(4071)
    for row in range(5):          # the lake is the message: small marks in four colours, as in the drawings of send.sgit.ai
        for k in range(30):
            if row>1 or 5<k<25-row: box(-244+16.4*k,-144+15.5*(4-row),13,12,2,marks.choice((cream,mint,orange,gold)))
    for xx,yy,h in [(-210,-58,107),(-160,-65,72),(193,-41,107),(146,-58,78)]:
        shape(ink,(xx-h*.34,yy),(xx,yy+h),(xx+h*.34,yy))
    c.restoreState()
def fold(x,y,k,one,two):          # the logo, from send-348/work/cg-1/fold-kit
    at=lambda *points: [(x+a*k,y-b*k) for a,b in points]
    for points in [((3,3),(38,14),(29,30)),((6,61),(27,40),(22,51)),((25,49),(30,39),(46,39))]: shape(one,*at(*points))
    shape(two,*at((32,30),(40,15),(47,25)))
    p=c.beginPath(); q=at((2,38),(51,26),(55,24.7),(59,26),(63,30),(58.3,28.7),(53,31),(47,37))
    p.moveTo(*q[0]); p.lineTo(*q[1]); p.curveTo(*q[2],*q[3],*q[4]); p.curveTo(*q[5],*q[6],*q[7]); p.close(); fill(two); c.drawPath(p,fill=1,stroke=0)
def bubble(x,y,w,col):
    box(x,y,w,138,49,col)
    shape(col,(x+44,y+24),(x+18,y-35),(x+125,y+13))
def burst(x,y):
    for dx,dy in [(1,0),(0,1),(-1,0),(0,-1)]:
        line(gold,9,(x+dx*12,y+dy*12),(x+dx*32,y+dy*32))
def sound(x,y,col):
    for j,h in enumerate([15,42,73,32,53,18,35,11]):
        line(col,15,(x+j*29,y-h),(x+j*29,y+h))

for i,(title,copy) in enumerate(panels,1):
    words=('SGit Send Trial Made-up data '+title+' '+copy+' '+str(i)).split()
    assert len(words)<=25
    print(i,len(words))
    dark=i in [1,4,7]
    bg,fg,accent=(ink,cream,mint) if dark else (cream,ink,sea)
    box(0,0,1080,1080,0,bg)
    fold(66,1022,.92,fg,accent)
    type_at(138,979,'SGit Send',39,fg)
    type_at(665,981,'Trial / Made-up data',30,accent)
    type_at(68,833,title,94,fg)
    for j,t in enumerate(copy.splitlines()): type_at(70,730-60*j,t,49,fg,False)
    c.saveState()
    c.translate(540,362)
    if i==1:
        bubble(-375,-79,463,cream)
        for j in range(6): disc(-285+53*j,-11,15,ink)
        card(184,8,.76,-9)
        lock(318,-73)
        burst(-295,120)
    elif i==2:
        card(-52,-2,1.07,4)
        box(80,-124,307,150,75,sea)
        disc(309,-49,62,cream)
        lock(309,-44)
        burst(300,123)
    elif i==3:
        card(-141,1,.94,-7)
        shape(sea,(-5,18),(411,167),(255,-158),(155,-39))
        shape(ink,(155,-39),(411,167),(120,3))
        shape(orange,(155,-39),(148,-135),(211,-83))
    elif i==4:
        sound(-396,5,mint)
        sound(178,5,orange)
        c.saveState()
        c.rotate(-43)
        box(-162,-42,324,84,42,cream)
        box(-182,-45,97,125,36,cream)
        box(85,-45,97,125,36,cream)
        c.restoreState()
    elif i==5:
        box(-385,-171,770,355,27,ink)
        for j,col in enumerate([orange,gold,mint]):disc(-341+32*j,148,9,col)
        box(-363,-150,726,265,12,sea)
        card(0,-19,.68,0)
        shape(gold,(98,5),(128,-196),(171,-143),(228,-201),(258,-171),(200,-114),(265,-97))
    elif i==6:
        card(-86,0,1,0)
        disc(204,0,149,mint)
        lock(187,-17,True)
        burst(379,126)
    else:
        card(-140,0,.92,6)
        bubble(41,-70,358,mint)
        sound(118,0,ink)
        burst(246,138)
    c.restoreState()
    for j in range(7): box(70+113*j,75,100,9,4,accent if j<i else ('#40606A' if dark else '#D8D3BC'))
    type_at(931,63,'0'+str(i),41,fg)
    c.showPage()
c.save()
subprocess.run(['pdftoppm','-r','72','-png','picture.pdf','panel'],check=True)
