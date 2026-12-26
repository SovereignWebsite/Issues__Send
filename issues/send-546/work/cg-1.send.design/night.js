// Night shift. No visitor inputs or persistent stores.
const $=s=>document.querySelector(s)
const roles=['Chair','Finance','Audit','Shops','Courier']
const still=matchMedia('(prefers-reduced-motion: reduce)')
const colours=['#f0b560','#84d6ff','#ddabff','#66e0bc','#ff927a']
let board=game(),selected=null,busy=false,people,api,me,pending,sound
const say=text=>$('#status').textContent=text
const tray=$('#tray'),dialog=$('dialog'),seats=[]
function portrait(j,state){
  const skin=['#ffca8e','#bc754f','#77432f','#e49b65','#f1b27d'][j]
  const hair=['#e5e9fb','#593433','#321e36','#41293d','#723b2d'][j]
  const eyes=state==='reads'?'M34 48h8 M58 48h8':state==='agrees'?'M33 46q5-7 10 0 M57 46q5-7 10 0':''
  const mouth={waits:'M44 61h12',reads:'M44 60q6 4 12 0',surprised:'M47 61a3 4 0 1 0 6 0a3 4 0 1 0-6 0',agrees:'M40 58q10 13 20 0',refused:'M42 64q8-9 16 0'}[state]
  const cuts=['M19 47Q8 18 36 10Q81-2 79 46L64 24Q41 40 19 32','M21 41L17 16L34 19Q74-4 82 17L76 42L65 26L30 31Z','M16 61Q2 13 38 9Q85-6 87 58L73 68L69 30Q38 39 25 28L27 70Z','M20 46Q8 19 28 17Q33 1 49 10Q66 3 72 16Q90 20 78 45L66 26Q43 35 27 30Z','M17 39Q21 5 47 10Q78 6 83 39L71 42L68 29L27 29L26 40Z']
  const r=state==='surprised'?5:3
  return '<svg aria-hidden="true" viewBox="0 0 100 92"><path fill="'+colours[j]+'" d="M9 92Q9 68 50 68Q91 68 91 92"/><path fill="#16314b" d="M34 70L50 89L66 70Z"/><rect fill="'+skin+'" x="23" y="16" width="54" height="59" rx="23"/><path fill="'+hair+'" d="'+cuts[j]+'"/><g stroke="#1c172b" stroke-width="3" stroke-linecap="round" fill="none">'+(eyes?'<path d="'+eyes+'"/>':'<circle cx="38" cy="45" r="'+r+'" fill="#17192e"/><circle cx="62" cy="45" r="'+r+'" fill="#17192e"/>')+'<path d="'+mouth+'"/>'+(j===0||j===3?'<circle cx="38" cy="45" r="10"/><circle cx="62" cy="45" r="10"/><path d="M48 45h4"/>':'')+'</g></svg>'
}
function face(j,state,label){
  const el=seats[j]
  el.innerHTML=portrait(j,state)+'<b>'+board.seats[j]+'</b><span>'+label+'</span>'
}
function tone(good){
  if(!sound||sound.state!=='running')return
  const o=sound.createOscillator(),v=sound.createGain()
  o.frequency.value=good?670:248
  v.gain.setValueAtTime(.05,sound.currentTime)
  v.gain.exponentialRampToValueAtTime(.0001,sound.currentTime+.14)
  o.connect(v).connect(sound.destination);o.start();o.stop(sound.currentTime+.15)
}
$('#audio').onclick=async()=>{
  try{
    if(!sound)sound=new AudioContext()
    if($('#audio').getAttribute('aria-pressed')==='true')await sound.suspend()
    else await sound.resume()
    $('#audio').setAttribute('aria-pressed',String(sound.state==='running'))
    $('#audio').textContent=sound.state==='running'?'Sound on':'Sound off';tone(true)
  }catch{$('#audio').textContent='Sound unavailable'}
}
for(let i=0;i<35;i++){
  const el=document.createElement('i')
  el.style.cssText='left:'+i*3+'%;width:4%;height:'+(13+(i*17)%32)+'%'
  $('#city').append(el)
}
board.seats.forEach((name,j)=>{
  const button=document.createElement('button')
  button.className='seat'
  button.onclick=()=>give(j)
  button.ondragover=e=>e.preventDefault()
  button.ondrop=e=>{e.preventDefault();if(e.dataTransfer.getData('text/plain')==='night-card')give(j)}
  seats.push(button);$('#chairs').append(button);face(j,'waits',roles[j])
})
// Shuffled positions carry the symbols. Neither the key nor its owner sets the cue.
const cues=[
  ['Moon','#3e3979','M34 4A22 22 0 1 0 58 38A20 20 0 0 1 34 4Z'],
  ['Peak','#004e56','M3 48L24 11L34 27L43 17L62 48ZM19 30L26 26L30 30L24 20Z'],
  ['Bolt','#894016','M35 3H53L37 24H54L17 60L27 34H10Z'],
  ['Kite','#8a2f46','M32 3L55 24L32 51L9 24ZM31 55L24 60H40Z'],
  ['Star','#16467a','M32 2L40 22L62 23L45 37L50 59L32 46L14 59L19 37L2 23L24 22Z']
]
function markCard(el,index){
  const [name,colour,d]=cues[index]
  const badge=document.createElement('span')
  badge.className='cue'
  badge.innerHTML='<svg aria-hidden="true" viewBox="0 0 64 64"><path fill="'+colour+'" fill-rule="evenodd" d="'+d+'"/></svg>'
  badge.append(document.createTextNode(name))
  el.prepend(badge)
  el.cue=name
}
function select(el){
  if(busy)return
  selected=el
  for(const b of tray.children)b.setAttribute('aria-pressed',String(b===el))
  say('Choose the owner of the '+board.cards[el.slotIndex]+' card ('+el.cue+').')
}
function dispose(el){
  URL.revokeObjectURL(el.querySelector('img').src)
  el.remove()
}
function clearTray(){for(const el of Array.from(tray.children))dispose(el)}
function counts(){$('#count').textContent=board.kept.size+' / 4 swapped'}
async function start(){
  if(busy)return
  busy=true;selected=null;pending=null;clearTray();board=game();counts()
  $('#start').hidden=true;seats.forEach((s,i)=>face(i,'waits',roles[i]))
  say('Preparing the room…')
  try{
    api=await import('./crypto.mjs')
    me=await api.makePerson('Security')
    people=[]
    const deck=[]
    for(const [i,name] of board.cards.entries()){
      say('Preparing public cards · '+(i+1)+' of 5')
      const person=await api.makePerson(name)
      people.push(person)
      const file=await api.cardPicture(person)
      const el=document.createElement('button'),img=document.createElement('img')
      el.className='card';el.slotIndex=i
      img.alt='';img.src=URL.createObjectURL(file);img.draggable=false
      const label=document.createElement('span');label.textContent='Ends '+person.tail
      el.append(img,document.createTextNode(name),label)
      el.onclick=()=>select(el);el.draggable=true
      el.ondragstart=e=>{select(el);e.dataTransfer.setData('text/plain','night-card')}
      deck.splice(Math.floor(Math.random()*(deck.length+1)),0,el)
    }
    deck.forEach(markCard)
    tray.append(...deck)
    say('Pick a card, then its owner. You can also drag it.')
    $('#help').textContent='The symbols help you find a card again. Only the numbers on the call can tell the two Tom cards apart.'
    deck[0].focus()
  }catch{
    say('Could not prepare the cards. Check your connection and try again.')
    $('#start').hidden=false
  }finally{busy=false}
}
$('#start').onclick=start
async function give(j){
  if(busy)return
  if(!selected){say('Choose a public card first.');return}
  busy=true
  try{
    const i=selected.slotIndex,out=board.judge(i,j)
    if(out==='call'){
      $('#call').textContent='Is the '+selected.cue+' card Tom’s?'
      face(j,'reads','Calling')
      const [a,b]=await Promise.all([api.pairNumber(me,people[i].card),api.pairNumber(people[1],me.card)])
      $('#mine').textContent=a.join(' ');$('#his').textContent=b.join(' ')
      pending={i,j,same:a.join()===b.join()}
      $('#tip').textContent=''
      dialog.showModal()
    }else await resolveMove(out,j)
  }catch{face(j,'waits',roles[j]);say('The comparison could not finish. Please try again.')}
  finally{busy=false}
}
async function resolveMove(out,j){
  const info={courier:'Owen carries the papers. No key needed.',wrong:'Different name. Try another seat.',already:'This key is already checked.'}
  if(info[out]){
    if(out!=='already')face(j,'refused',out==='wrong'?'Try again':'Courier')
    tone(false);say(info[out]);return
  }
  if(!['discard','keep','won'].includes(out))return
  const bad=out==='discard'
  const from=selected.getBoundingClientRect(),to=seats[j].getBoundingClientRect()
  face(j,bad?'surprised':'reads',bad?'Mismatch':'Reading')
  if(!still.matches&&selected.animate){
    const end=bad?'scale(.7) rotate(-12deg)':'translate('+(to.x-from.x)+'px,'+(to.y-from.y)+'px) rotateY(170deg) scale(.4)'
    await selected.animate([{transform:'none'},{transform:end,opacity:0}],{duration:460,easing:'ease-in-out'}).finished.catch(()=>{})
  }
  dispose(selected);selected=null
  face(j,bad?'waits':'agrees',bad?'Find Tom':'Swapped')
  counts();tone(true)
  if(out==='won'){
    clearTray()
    say('Shift complete · '+board.stars()+' of 3 stars. Four owners confirmed.')
    $('#help').textContent='A name can be copied. Comparing the numbers with the real person checks which card to keep.'
    $('#start').textContent='Play again';$('#start').hidden=false;$('#start').focus()
  }else{
    say(bad?'False card discarded. Find the other Tom.':'Keys swapped with '+board.seats[j]+'. Choose the next card.')
    tray.firstElementChild.focus()
  }
}
async function reply(answer){
  if(!pending||busy)return
  const {i,j,same}=pending
  const out=board.judge(i,j,same,answer)
  if(out==='retry'){
    $('#tip').textContent=same?'All groups agree. Check again.':'A group differs. Check again before accepting.'
    tone(false);return
  }
  pending=null;dialog.close();busy=true
  try{await resolveMove(out,j)}finally{busy=false}
}
$('#yes').onclick=()=>reply(true)
$('#no').onclick=()=>reply(false)
$('#back').onclick=()=>dialog.close()
dialog.onclose=()=>{if(pending){face(1,'waits','Finance');pending=null}}
