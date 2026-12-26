// Local simulation. The templates contain only fixed examples.
const $=s=>document.querySelector(s)
const menu=$('#menu'), main=$('main'), modal=$('dialog')
const decisions=[
 ['Which action comes first?', 'Put “Choose a file” before “Paste” on small screens.', 'File first','Paste first','14:23'],
 ['Which example leads?', 'Choose the opening example for the next guide.', 'A file','A password','14:16']
]
const media=[
 ['Swift over water','Picture','sea','14:18'],
 ['Evening flight','Picture','dusk','14:12'],
 ['Paper fold','Logo','paper','13:56']
]
const done=new Map(), views=['overview','decisions','media']
let filter='Waiting', last=null
const pending=()=>decisions.flatMap((d,i)=>done.has('d'+i)?[]:[i])
const waiting=()=>media.filter((m,i)=>!done.has('m'+i)).length
const stamp=t=>'<small>'+t+' UTC</small>'
const button=(text,key,style='')=>'<button class="'+style+'" data-key="'+key+'">'+text+'</button>'
const art=m=>'<div class="art '+m[2]+'" role="img" aria-label="'+m[0]+'"><i></i></div>'
function overview(){
 const cards=pending().map(i=>`<a class="task" href="#decisions/${i}"><b>${decisions[i][0]}</b>${stamp(decisions[i][4])}<span>Decide →</span></a>`)
 if(waiting())cards.push(`<a class="task" href="#media"><b>${waiting()} to review in Media</b>${stamp('14:30')}<span>Review artwork →</span></a>`)
 const tiles=[['Release','v0.2.12 · Checks passed','14:29','good'],['Last 24 hours','8 tasks finished','14:30',''],['Page views','Unavailable','Last attempt 14:28','bad'],['Agents','2 working','14:27','']]
 return `<h1>Overview</h1><h2>Waiting for you (${pending().length+waiting()})</h2>
 <div class="grid">${cards.join('')||'<p>All caught up at 14:30 UTC.</p>'}</div>
 <h2>Site and activity</h2><div class="tiles">${tiles.map(([name,value,t,c])=>`<article><b>${name}</b><strong class="${c}">${value}</strong>${stamp(t)}</article>`).join('')}</div>`
}
function queue(){
 return '<h1>For you</h1><p>Decisions waiting · '+pending().length+'</p>'+ (pending().map(i=>{
  const [q,why,a,b,t]=decisions[i]
  return `<article id="item${i}" tabindex="-1">${stamp(t)}<h3>${q}</h3><p>${why}</p><div class="actions">${button(a,'d'+i+'a','primary')}${button(b,'d'+i+'b')}</div></article>`
 }).join('')||'<p>All decisions made.</p>')+decisions.map(([q],i)=>done.has('d'+i)?`<article><b>${q}</b> ${done.get('d'+i)} · 14:30 UTC${button('Undo','ud'+i)}</article>`:'').join('')
}
function gallery(){
 const tabs=['Waiting','Chosen','Changes']
 return '<h1>Media centre</h1><div class="tabs">'+tabs.map(f=>`<button aria-pressed="${f===filter}" data-filter="${f}">${f} (${media.filter((m,i)=>(done.get('m'+i)||'Waiting')===f).length})</button>`).join('')+'</div><div class="grid">'+
 (media.map((m,i)=>(done.get('m'+i)||'Waiting')===filter?`<article>${art(m)}<h3>${m[0]}</h3><small>${m[1]} · ${m[3]} UTC</small>${button('View '+m[0],'v'+i)}</article>`:'').join('')||'<p>No items in this view.</p>')+'</div>'
}
function draw(){
 const [view,id]=location.hash.slice(1).split('/')
 const route=views.includes(view)?view:'overview'
 const labels=['Overview','For you','Media']
 document.title=labels[views.indexOf(route)]+' · Admin simulation'
 menu.setAttribute('aria-expanded','false')
 $('#dc').textContent=pending().length
 $('#mc').textContent=waiting()
 document.querySelectorAll('nav a').forEach(a=>{
  if(a.hash==='#'+route)a.setAttribute('aria-current','page')
  else a.removeAttribute('aria-current')
 })
 main.innerHTML='<div class="shortcuts">'+views.map((v,i)=>`<a href="#${v}" ${v===route?'aria-current="page"':''}>${labels[i]}${i===1?' '+pending().length:i===2?' '+waiting():''}</a>`).join('')+'</div>'+({overview,decisions:queue,media:gallery}[route])()
 const target=route==='decisions'&&/^[01]$/.test(id)?$('#item'+id):null
 if(target){target.focus();target.scrollIntoView({block:'center'})}
 else{main.focus({preventScroll:true});window.scrollTo(0,0)}
}
function show(i){
 const m=media[i]
 $('#detail').innerHTML=`<h2 id="title">${m[0]}</h2>${art(m)}<p>Simulation only. No feedback is sent.</p><div class="actions">${done.has('m'+i)?button('Undo','um'+i):button('Yes, this look','m'+i+'a','primary')+button('Change this','m'+i+'b')}</div>`
 modal.showModal()
}
function change(key){
 if(key[0]==='v')return show(+key[1])
 if(modal.open)modal.close()
 const undo=key[0]==='u'
 const entry=undo?key.slice(1):key.slice(0,2)
 if(undo){done.delete(entry);last=null}
 else{
  const first=key[2]==='a'
  done.set(entry,key[0]==='d'?decisions[+key[1]][first?2:3]:first?'Chosen':'Changes')
  last=entry
 }
 filter='Waiting'
 $('#notice').innerHTML=undo?'Choice undone.':'Simulation · '+done.get(entry)+' '+button('Undo','u'+last)
 draw()
}
document.addEventListener('click',e=>{
 const el=e.target.closest('button,a')
 if(!el)return
 if(el===menu)menu.setAttribute('aria-expanded',String(menu.getAttribute('aria-expanded')!=='true'))
 if(el.hash){filter='Waiting';if(el.hash===location.hash)draw()}
 if(el.dataset.filter){filter=el.dataset.filter;draw();$('.tabs [aria-pressed=true]').focus()}
 if(el.dataset.key)change(el.dataset.key)
 if(el.id==='reset'){
  done.clear();filter='Waiting';$('#notice').textContent=''
  if(location.hash==='#overview')draw()
  else location.hash='overview'
 }
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){menu.setAttribute('aria-expanded','false');menu.focus()}
})
addEventListener('hashchange',()=>{if(modal.open)modal.close();filter='Waiting';draw()})
draw()
