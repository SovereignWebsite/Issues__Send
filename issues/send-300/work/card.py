from PIL import Image, ImageDraw, ImageFont

# Fonts: @expo-google-fonts/inter and /merriweather. Saturn.png, Blossom.png and Double.png are cards saved from send.sgit.ai/secret/, and
# message.png is a picture for one person, saved from send.sgit.ai/send/. All with made-up secrets.
F='expo-google-fonts-%s/package/%s.ttf'
f=lambda n,s:ImageFont.truetype(F%{'b':('inter','700Bold/Inter_700Bold'),'r':('inter','400Regular/Inter_400Regular'),'s':('merriweather','700Bold/Merriweather_700Bold')}[n],s)
msg=Image.open('message.png').convert('RGB'); px=msg.load(); W,H=msg.size
# the light frame of the code, found and not guessed
light=lambda c:min(c)>225
rows=[y for y in range(600,H) if sum(light(px[x,y]) for x in range(60,1020))>800]; t,b=rows[0],rows[-1]
cols=[x for x in range(W) if light(px[x,t+3])]; l,r=cols[0],cols[-1]; code=msg.crop((l,t,r+1,b+1)); print('code',(l,t,r,b),code.size)
def make(out,art,bg,ink,soft,accent,title,sub):
    a=Image.open(art+'.png').convert('RGB').crop((72,108,1008,540))
    im=Image.new('RGB',(1080,1350),bg); d=ImageDraw.Draw(im)
    d.polygon([(72,40),(92,40),(112,62),(92,84),(72,84),(92,62)],fill=accent); d.polygon([(102,40),(122,40),(142,62),(122,84),(102,84),(122,62)],fill=accent)
    d.text((158,62),'SGit Send',font=f('b',34),fill=ink,anchor='lm'); d.text((1008,62),'send.sgit.ai',font=f('r',30),fill=soft,anchor='rm')
    d.text((72,142),title,font=f('s',60),fill=ink,anchor='lm'); d.text((72,200),sub,font=f('r',32),fill=soft,anchor='lm')
    im.paste(a.crop((0,30,936,424)),(72,236))
    d.text((72,668),'Drop this picture at send.sgit.ai/open/',font=f('b',37),fill=ink,anchor='lm')
    d.text((72,718),'or choose it from your phone. A beta: made-up content only.',font=f('r',30),fill=soft,anchor='lm')
    im.paste(code,((1080-code.width)//2,1350-code.height-38)); im.save(out)
make('message-saturn.png','Saturn','#0B1A33','#FFFFFF','#C9D3E3','#F2A65A','An encrypted message','For Lamp. Use your own key to read it.')
make('message-blossom.png','Blossom','#FDF1D6','#1B1F3B','#4A4E69','#C8385A','Something for you','For Lamp. Only your own key opens it.')
make('message-helix.png','Double','#062430','#FFFFFF','#BFD9DC','#4ECDC4','An encrypted reply','For Lamp. Use your own key to read it.')
ims=[Image.open(f'message-{n}.png').resize((540,675)) for n in ('saturn','blossom','helix')]+[msg.resize((540,675))]
s=Image.new('RGB',(4*560-20,675),'#DDDDDD')
for i,m in enumerate(ims): s.paste(m,(i*560,0))
s.save('four.png')
