const el=s=>document.querySelector(s)
const badge=name=>'<span class="avatar '+name.toLowerCase()+'">'+name[0]+'</span>'
const who=(name,where)=>'<div class="row">'+badge(name)+'<strong>'+name+' · '+where+'</strong></div>'
const group='<div class="group">'+['Pip','Reed','Cove'].map(n=>'<div>'+badge(n)+n+'</div>').join('')+'</div>'
// A paper prop, with no readable code, signature or key.
const letter=`<svg viewBox="0 0 300 180" role="img" aria-label="A cream envelope with a coral wax seal">
<rect width="300" height="180" rx="13" fill="#153547"/>
<path fill="#e9b46c" d="M22 21H278V159H22Z"/>
<path fill="#ffedbf" d="M22 159L150 60L278 159Z"/>
<path fill="#693a2d" opacity=".22" d="M22 27L150 128L278 27Z"/>
<path fill="#fff8df" d="M22 21L150 114L278 21Z"/>
<circle cx="150" cy="103" r="29" fill="#9d3727"/><circle cx="150" cy="100" r="27" fill="#df5c38"/>
<circle cx="150" cy="100" r="20" fill="none" stroke="#ffc184" stroke-width="2"/>
<path d="M133 94L151 97L164 88L154 104L137 112L145 102Z" fill="#ffdfa0"/></svg>`
const note=(s,kind='')=>'<div class="note '+kind+'">'+s+'</div>'
const card=who('Cove','Key picture')+`<svg viewBox="0 0 300 145" role="img" aria-label="Cove’s shareable key picture, a prop"><rect width="300" height="145" rx="15" fill="#076662"/><g stroke="#ffdda4" fill="none" stroke-width="16"><circle cx="88" cy="71" r="37"/><path d="M125 71H245M210 71V103M235 71V95"/></g></svg>`
const scenes=[
 [4,'Theatre chat','Three people. One letter.','Who can read it?',group+letter,'Open on a fictional theatre group. Leave the question unanswered.'],
 [6,'Before the show','Cove shares a key picture.','The private key stays in Cove’s browser.',card+note('Use this to write to me.'),'Record Make my key. Use a retained demo key. Share only the public picture in the simulated chat.'],
 [6,'Pip writes','Pip chooses Cove.','Pip and Cove have compared their numbers.',who('Pip','Writing to Cove')+note('A surprise for opening night')+letter,'Show the compared contact, write the line and make a letter. Keep the surprise out of shot.'],
 [5,'Group chat','Everyone gets the picture.','Pip posts the letter in the group.',group+letter+note('Sent to the group'),'Return to the group. Show the same envelope, with no preview of the text.'],
 [6,'Reed tries','Reed cannot open it.','This browser has a different key.',who('Reed','Another browser')+letter+note('No matching key','warn'),'Use a second browser with its own key. Choose the same picture and hold the actual refusal.'],
 [7,'Cove opens it','Cove sees the surprise.','Cove uses the browser that made the key.',who('Cove','Original browser')+'<div class="ticket">Opening night<b>Seat B12</b>Front row, just for you.</div>'+note('Written for your key','good'),'Choose the picture in the original browser. Reveal the seat only after the page opens the letter.'],
 [6,'The difference','Same picture. One reader.','Of the people in the chat, only Cove has the key to open it.',group+note('Reed · Cannot open')+note('Cove · Seat B12','good'),'End on this still for reduced motion. The writer already knows the text. No claim about identity or forwarding.']
]
const total=scenes.reduce((s,a)=>s+a[0],0)
let current=0,start=0,offset=0,timer=null
const play=el('#play'),stage=el('#stage')
function stop(){
  if(timer!==null)offset+=performance.now()-start
  clearInterval(timer);timer=null;play.textContent='Play'
}
function show(i){
  current=i
  const [sec,cue,title,line,art,direction]=scenes[i]
  el('#cue').textContent=cue
  el('h1').textContent=title
  el('#words p').textContent=line
  el('#art').innerHTML='<div class="panel">'+art+'</div>'
  el('#direction').textContent=direction
  el('#duration').textContent='Scene '+(i+1)+' of 7 · '+sec+' seconds'
  Array.from(el('#steps').children).forEach((b,j)=>b.setAttribute('aria-current',String(j===i)))
}
function tick(){
  const t=Math.min(total,(offset+(timer===null?0:performance.now()-start))/1000)
  let i=0,end=scenes[0][0]
  while(i<scenes.length-1&&t>=end)end+=scenes[++i][0]
  if(i!==current)show(i)
  el('output').textContent=Math.floor(t)+' / '+total+' s'
  stage.style.setProperty('--progress',100*t/total+'%')
  if(t>=total){stop();offset=total*1000;play.textContent='Replay'}
}
function jump(i){
  stop();offset=scenes.slice(0,Math.min(6,Math.max(0,i))).reduce((a,b)=>a+1000*b[0],0);tick()
}
scenes.forEach(([s,cue],i)=>{
  const b=document.createElement('button')
  b.innerHTML=(i+1)+'<span>'+s+' s</span>'
  b.setAttribute('aria-label','Scene '+(i+1)+', '+cue+', '+s+' seconds')
  b.onclick=()=>jump(i);el('#steps').append(b)
})
play.onclick=()=>{
  if(timer!==null){stop();tick();return}
  if(offset>=total*1000)offset=0
  start=performance.now();timer=setInterval(tick,100);play.textContent='Pause';tick()
}
el('#prev').onclick=()=>jump(current-1)
el('#next').onclick=()=>jump(current+1)
function format(tall){
  stage.classList.toggle('tall',tall)
  el('#format').textContent=tall?'Show wide':'Show tall'
}
el('#format').onclick=()=>format(!stage.classList.contains('tall'))
format(innerWidth<630)
show(0);tick()
if(matchMedia('(prefers-reduced-motion: reduce)').matches)jump(6)
