const live=typeof sendStrip!=='undefined'
const $=s=>document.querySelector(s)
const statusLine=$('#status'),scene=$('#scene'),slots=$('#slots')
let card,other,mode='whole',sent=false,received={},generation=0,revision=0
function render(){
  revision++
  const torn=mode==='torn',person=mode==='person'
  $('#toggle').textContent=torn?'Join the halves':'Tear it in two'
  $('#toggle').disabled=sent||person
  $('#person').disabled=sent
  $('#person').textContent=person?'Back to whole':'For one person'
  $('#wrong').hidden=!torn
  $('#hint').textContent=person?'Visual study only. The recipient already has the key. No key appears in this picture.':
    torn?'Whoever has both can open it. Send the halves two ways, for example by chat and email.':
    'Anyone with this picture can open it. Tear it before sharing to send the halves separately.'
  scene.replaceChildren()
  for(const side of torn?['message','key']:[mode]){
    const figure=document.createElement('figure'),caption=document.createElement('figcaption')
    const image=paint(card,side,$('select').selectedIndex)
    image.id=person?'recipient':side
    image.draggable=live&&!person
    image.ondragstart=e=>e.dataTransfer.setData('application/x-demo',side)
    const label={whole:'Wave and lighthouse · Anyone with this picture can open it',message:'Message · The key comes another way',key:'Key · Never in the same chat as the message',person:'For one person · The recipient supplies the key'}[side]
    image.setAttribute('aria-label',label)
    caption.textContent=label+' · '+card.tag
    figure.className=side
    figure.append(image,caption)
    if(live&&!person){
      const b=document.createElement('button')
      b.textContent={message:'Send the message',key:'Send the key another way',whole:'Send the whole picture'}[side]
      b.onclick=()=>receive(side)
      figure.append(b)
    }
    scene.append(figure)
  }
  $('#open').hidden=person||!live
  if(!live)$('#hint').textContent+=' Visual preview. Open beacon.html for the local Send reader.'
  $('#match').hidden=!torn
  $('#match').replaceChildren()
  if(torn)for(const side of ['message','key']){
    const part=paint(card,side,$('select').selectedIndex)
    part.className='absent'
    $('#match').append(part)
  }
  update()
}
function update(){
  slots.replaceChildren()
  const complete=received.message&&received.key
  $('#wrong').disabled=!received.tag
  $('#wrong').textContent=received.message?'Try a different key':'Try a different message'
  slots.classList.toggle('joined',!!complete)
  for(const s of ['message','key']){
    if(mode==='torn')$('#match').children[s==='message'?0:1].classList.toggle('absent',!received[s]||received.tag!==card.tag)
    const part=document.createElement('div')
    part.textContent=(s==='message'?'Message':'Key')+(received[s]?' · '+received.tag:' missing')
    if(received[s])part.className='in'
    slots.append(part)
  }
  if(!complete)statusLine.textContent=received.message?'Waiting for the key.':received.key?'Waiting for the message.':'Ready for a picture.'
}
async function receive(side){
  if(!['message','key','whole','wrong'].includes(side))return
  const bad=side==='wrong'
  const image=bad?paint(other,received.message?'key':'message',0):document.getElementById(side)
  if(!image||mode==='person'||(bad&&mode!=='torn'))return
  const tick=revision
  const pixels=await jpeg(image)
  if(tick!==revision)return
  await accept(pixels,tick)
}
async function accept(pixels,tick){
  try{
    const parts=fromPicture(pixels)
    if(received.tag && received.tag!==parts.tag){
      statusLine.textContent='These halves do not fit. Try the matching part or start a new pair.'
      return
    }
    Object.assign(received,parts)
    sent=true
    $('#toggle').disabled=$('#person').disabled=true
    update()
    $('#open').scrollIntoView({block:'nearest'})
    if(!received.key||!received.message)return
    const text=await openSample(received.message,received.key,received.tag)
    if(tick===revision)statusLine.textContent='Opened · '+text
  }catch{
    if(tick===revision){
      if(received.key&&received.message){received={};update()}
      statusLine.textContent='Could not open this picture. Try the original Beacon simulation.'
    }
  }
}
$('#file').onchange=async e=>{
  const file=e.target.files[0],tick=revision
  e.target.value=''
  if(!file)return
  try{
    if(!['image/jpeg','image/png'].includes(file.type)||file.size>5000000)throw Error()
    const img=await createImageBitmap(file)
    try{if(tick===revision)await accept(img,tick)}finally{img.close()}
  }catch{statusLine.textContent='Choose a Beacon JPEG or PNG under 5 MB.'}
}
$('#open').ondragover=e=>e.preventDefault()
$('#open').ondrop=e=>{e.preventDefault();receive(e.dataTransfer.getData('application/x-demo'))}
async function reset(){
  const run=++generation
  revision++
  scene.replaceChildren()
  $('#toggle').disabled=$('#person').disabled=$('#wrong').disabled=true
  const fresh=await pair()
  let second
  do{second=await pair()}while(fresh.tag===second.tag)
  if(run!==generation)return
  card=fresh;other=second;sent=false;received={};mode='whole'
  $('#wrong').disabled=false
  render()
}
$('#wrong').onclick=()=>receive('wrong')
$('#reset').onclick=reset
$('#toggle').onclick=()=>{mode=mode==='torn'?'whole':'torn';render()}
$('#person').onclick=()=>{mode=mode==='person'?'whole':'person';render()}
$('#light').onchange=$('#water').onchange=()=>{if(card)render()}
$('#grey').onchange=e=>document.body.classList.toggle('grey',e.target.checked)
reset().catch(()=>statusLine.textContent='Open the study in a browser with Web Crypto.')
