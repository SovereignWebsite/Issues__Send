// Silent design study. Never read an input from the visitor.
const $=s=>document.querySelector(s), film=$('#film'), c=film.getContext('2d')
const buttons=[...document.querySelectorAll('nav button')], reduced=matchMedia('(prefers-reduced-motion: reduce)')
const scenes=[
 ['Cat.jpg','Choose a photo','Photo inside a picture','Share it as a file','They open your photo'],
 ['Contract.txt','Choose a contract','Add six words','Call with the words','They open the contract'],
 ['Guest Wi-Fi','Type a Wi-Fi password','Password inside a picture','Share in chat','They read the password']
]
const details=['Send the original picture as a document in chat. Anyone with it can open the photo.','Send the picture as a document. Say the six words on a separate call.','Anyone with this picture can read the secret. Only share it with your guest.']
const cream='#fff2d4',mint='#73edd8',ink='#112a40',amber='#ffb272'
function surface(w,h){return Object.assign(document.createElement('canvas'),{width:w,height:h})}
function rect(g,x,y,w,h,r,col){g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=col;g.fill()}
function dot(g,x,y,r,col){g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=col;g.fill()}
function label(g,txt,x,y,n,col){g.textAlign='center';g.font='650 '+n+'px system-ui';g.fillStyle=col;g.fillText(txt,x,y)}
function path(g,col,d){g.fillStyle=col;g.fill(new Path2D(d))}
function sample(i){
 const a=surface(320,360),g=a.getContext('2d')
 rect(g,0,0,320,360,0,[amber,cream,'#b6eee9'][i])
 if(i===0){
  dot(g,245,57,87,'#ffda93')
  path(g,'#283557','M0 256Q90 225 182 270T320 222V360H0Z')
  path(g,ink,'M48 179L47 36L121 99Q171 89 202 101L279 34L275 182Q278 232 235 266L273 360H45L83 262Q42 225 48 179')
  path(g,'#c0776b','M62 63L106 108L64 133ZM265 63L216 107L263 131Z')
  path(g,cream,'M160 152Q144 204 102 215Q77 254 113 272L76 360H242L204 268Q250 235 217 209Q178 203 160 152')
  for(let x of [104,215]){dot(g,x,171,24,mint);dot(g,x+6,169,14,ink);dot(g,x+12,162,5,'white')}
  path(g,'#cb7058','M144 213H176L160 228Z')
  g.strokeStyle=cream;g.lineWidth=3
  g.stroke(new Path2D('M105 218L16 198M108 229L13 235M213 218L305 198M211 230L310 238'))
  g.strokeStyle=ink;g.stroke(new Path2D('M160 226Q151 245 134 233M160 226Q168 245 186 233'))
 }else if(i===1){
  label(g,'Contract',160,70,46,ink)
  for(let n=0;n<5;n++)rect(g,38,105+n*29,n===4?146:245,8,4,'#78919e')
  dot(g,238,288,39,'#08756c');label(g,'✓',238,303,42,'white')
 }else{
  g.strokeStyle='#066866';g.lineWidth=17;g.lineCap='round'
  for(let r of [50,90,130]){g.beginPath();g.arc(160,186,r,3.9,5.53);g.stroke()}
  dot(g,160,186,14,ink);label(g,'Guest Wi-Fi',160,264,40,ink);label(g,'••••••••',160,320,38,ink)
 }
 return a
}
function placeholder(){
 const a=surface(300,400),g=a.getContext('2d')
 rect(g,0,0,300,400,0,cream);rect(g,13,13,274,322,4,'#362e65')
 dot(g,170,140,87,amber)
 ;['#9e7ac5','#374778','#0f6574','#09283e'].forEach((col,i)=>{
  g.beginPath();g.moveTo(13,335)
  for(let x=13;x<=287;x++)g.lineTo(x,196+i*34+27*Math.sin(x*.025+i))
  g.lineTo(287,335);g.fillStyle=col;g.fill()
 })
 label(g,'Illustration',150,377,28,ink);return a
}
const samples=[0,1,2].map(sample), sketch=placeholder()
let active=0,card=sketch,frame,serial=0,prepared=false
function fit(g,img,x,y,w,h,angle=0){
 const s=Math.min(w/img.width,h/img.height)
 g.save();g.translate(x,y);g.rotate(angle);g.scale(s,s)
 const l=-img.width/2,t=-img.height/2
 g.beginPath();g.roundRect(l,t,img.width,img.height,img.width*.055);g.clip();g.drawImage(img,l,t);g.restore()
}
const clamp=x=>Math.min(1,Math.max(0,x))
const ease=x=>{x=clamp(x);return x*x*(3-2*x)}
function phone(x,title,lit){
 rect(c,x-113,106,226,356,37,lit?'#82e8d6':'#4e7285')
 rect(c,x-108,111,216,346,33,'#081827')
 rect(c,x-99,122,198,324,26,lit?'#f4f9f7':'#183449')
 rect(c,x-27,132,54,9,5,'#071724')
 label(c,title,x,181,24,lit?ink:'#b5ced6')
}
function draw(t){
 const a=samples[active],s=scenes[active]
 const out=ease((t-.7)/1.25),toChat=ease((t-2.1)/1.15),receive=ease((t-3.85)/1.05),open=ease((t-4.85)/.87)
 const phase=t<1.35?1:t<2.8?2:t<4.88?3:4
 const grad=c.createLinearGradient(0,0,920,540)
 grad.addColorStop(0,'#0b2238');grad.addColorStop(.56,'#133957');grad.addColorStop(1,'#075356')
 c.fillStyle=grad;c.fillRect(0,0,960,540)
 for(let i=0;i<86;i++)dot(c,i*139%960,(i*i*83)%540,i%3*.62+.55,'#caf7f777')
 label(c,s[phase],480,68,44,'white')
 phone(180,'You',t<2);phone(780,'Friend',t>=4.35)
 if(t<1.95)fit(c,a,180,308,157*(1-out),188*(1-out),out*-.3)
 if(t>=1.95){label(c,'✓',180,314,62,mint);label(c,'Encrypted',180,364,24,mint)}
 if(t<4.35){dot(c,780,303,42,'#25465b');label(c,'···',780,316,43,'white')}
 const bubble=toChat*(1-receive)
 if(bubble>0){
  c.save();c.globalAlpha=bubble
  rect(c,350,110,260,336,24,'#ccf8e7')
  label(c,'Chat',480,152,27,ink)
  label(c,active===1?'Call separately':'Picture.png',480,423,24,ink)
  c.restore()
 }
 const x=180+300*out+300*receive,y=302-76*Math.sin(Math.PI*out)-63*Math.sin(Math.PI*receive)-22*out*(1-receive)
 if(out>0&&open<1){
  for(let i=0;i<42;i++){
   const w=out<1?out:receive,f=Math.sin(Math.PI*w)
   if(f<=0)continue
   dot(c,x-f*(60+i*4),y+f*(56*Math.sin(i*3+w*5)+i),f*(2+i%5),[mint,amber,cream][i%3])
  }
  const k=out*(1-open)
  fit(c,card,x,y,(212-52*receive)*k,(247-56*receive-28*bubble)*k,.26*Math.sin(out*Math.PI)-.25*Math.sin(receive*Math.PI))
 }
 if(open>0)fit(c,a,780,308,157*open,188*open,.24*(1-open))
 if(open===1)label(c,active===1?'Six words ✓':'Opened ✓',480,295,32,mint)
 const step=['Choose','Encrypt','Share','Open']
 for(let j=0;j<4;j++){
  rect(c,75+210*j,483,181,5,3,j<phase?mint:'#497084')
  label(c,step[j],166+j*210,522,23,j<phase?'#fff':'#b2cdd7')
 }
}
function play(){
 cancelAnimationFrame(frame)
 if(!prepared)return
 const less=reduced.matches;$('#again').hidden=less
 film.hidden=less;$('#stills').hidden=!less
 $('#again').textContent=less?'Four stills':'Replay'
 $('#again').disabled=less
 if(less){
  const grid=$('#stills');grid.replaceChildren()
  ;[samples[active],card,card,samples[active]].forEach((img,i)=>{
   const figure=document.createElement('figure'),cap=document.createElement('figcaption'),a=surface(340,400),g=a.getContext('2d')
   rect(g,0,0,340,400,0,i===2?'#c6f4e6':'#11314a')
   if(i===2)label(g,'Chat',170,48,29,ink)
   fit(g,img,170,i===2?213:200,264,i===2?280:320)
   cap.textContent=(i+1)+' · '+scenes[active][i+1];figure.append(a,cap);grid.append(figure)
  })
  return
 }
 const start=performance.now()
 function tick(now){const t=clamp((now-start)/6000)*6;draw(t);if(t<6)frame=requestAnimationFrame(tick)}
 frame=requestAnimationFrame(tick)
}
async function choose(i){
 const id=++serial
 prepared=false;cancelAnimationFrame(frame);active=i;card=sketch
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 $('#caption').textContent=details[i];$('#again').disabled=true
 $('#status').textContent='Preparing the example…';$('#stills').replaceChildren();film.hidden=reduced.matches;draw(0)
 if(location.protocol!=='file:'){
  try{
   const real=await (await import('./proof.js')).card(i,samples[i])
   if(id!==serial)return
   card=real
  }catch{if(id!==serial)return}
 }
 $('#status').textContent=card===sketch?'Offline storyboard · Illustrations only. No readable data.':'Sample picture opened and checked locally · Simulated chat'
 prepared=true;play()
}
buttons.forEach((b,i)=>b.onclick=()=>choose(i))
$('#again').onclick=play
reduced.addEventListener('change',play)
requestAnimationFrame(()=>choose(0))
