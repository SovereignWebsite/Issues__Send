// Simulation. One randomly named tab record and two in-memory test doubles.
'use strict'
const $=q=>document.querySelector(q)
const places=['This browser','Drive · hidden folder','Drive · visible files','Vault']
const dialog=$('dialog'), source=new Map(), encoder=new TextEncoder()
const slot='sgit-demo-'+crypto.randomUUID()
let key,local=true,current,action,sequence=0,opener
function node(tag,text){
 const el=document.createElement(tag)
 el.textContent=text
 return el
}
function read(i){
 if(i===0&&local)return JSON.parse(sessionStorage.getItem(slot)||'[]')
 return source.get(i)||[]
}
function write(i,items){
 if(i===0&&local)sessionStorage.setItem(slot,JSON.stringify(items))
 else source.set(i,items)
}
function leave(){
 if(local)sessionStorage.removeItem(slot)
}
addEventListener('pagehide',e=>{if(!e.persisted)leave()})
const time=()=>new Date().toISOString().slice(0,16).replace('T',' ')+' UTC'
async function add(i,label,purpose,text,sealed=true){
 const bytes=encoder.encode(text)
 let data=bytes
 if(sealed){
  const iv=crypto.getRandomValues(new Uint8Array(12))
  const encrypted=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,bytes)
  data=new Uint8Array([...iv,...new Uint8Array(encrypted)])
 }
 const id='demo-'+(++sequence)
 write(i,[...read(i),{id,label,purpose,written:time(),sealed,data:Array.from(data)}])
}
async function reset(){
 source.clear()
 try{leave();write(0,[])}catch{local=false}
 key=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt'])
 await add(0,'Display setting','Remembers your colour choice.','Night sky',false)
 await add(0,'Saved draft','Keeps a note for later.','Meet by the blue boat.')
 await add(1,'List of sends','Finds earlier files.','Sketch.txt · Friday')
 await add(2,'Sketch','Keeps a file for sharing.','Fold the paper twice.')
 await add(3,'Project note','Shares a note with the team.','Try the teal version.')
 render(local?'Examples ready in this tab.':'Tab storage unavailable. Using memory only.')
}
const access=item=>item.sealed?'Needs a key to read the content':'Readable without you'
function render(message){
 const root=$('#places')
 root.replaceChildren()
 let count=0
 for(const [heading,ids] of [['This browser',[0]],['Google Drive · simulated',[1,2]],['Vault · simulated',[3]]]){
  const group=node('section','')
  group.className='column'
  group.append(node('h2',heading))
  for(const i of ids){
   const entries=read(i)
   count+=entries.length
   group.append(node('small',(i===0?(local?'Tab storage':'Memory'):places[i].replace('Drive · ',''))+' · '+entries.length))
   for(const item of entries){
    const card=node('article',''),more=node('details',''),button=node('button','Look inside')
    more.append(node('summary','More'),node('code',item.id))
    button.setAttribute('aria-label','Look inside '+item.label)
    button.onclick=()=>inspect(i,item,button)
    card.append(node('h3',item.label),node('small',item.data.length+' bytes · '+item.written),node('p',item.purpose),node('b',access(item)),more,button)
    group.append(card)
   }
  }
  root.append(group)
 }
 $('#status').textContent=message+' '+count+' entries.'
}
function inspect(i,item,button){
 current={i,item}
 opener=button
 $('#heading').textContent=item.label
 $('#where').textContent=places[i]+' · Demo'
 $('#purpose').textContent=item.purpose
 $('#bytes').textContent=item.data.map(n=>n.toString(16).padStart(2,'0')).join(' ')
 $('#content').textContent=item.sealed?'Needs the demo key':new TextDecoder().decode(new Uint8Array(item.data))
 $('#unlock').hidden=!item.sealed
 $('#explain').textContent=item.sealed?'The stored bytes contain the encrypted content. The demo key stays in this page. Labels and times are readable.':'No key is needed to read these bytes.'
 $('#confirm').hidden=true
 $('#error').textContent=''
 dialog.showModal()
}
$('#unlock').onclick=async()=>{
 const entry=current, bytes=new Uint8Array(entry.item.data)
 try{
  const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12)},key,bytes.slice(12))
  if(entry!==current)return
  $('#content').textContent=new TextDecoder().decode(plain)
  $('#unlock').hidden=true
 }catch{if(entry===current)$('#error').textContent='Could not unlock this example.'}
}
$('#close').onclick=()=>dialog.close()
dialog.onclose=()=>{
 current=null
 $('#content').textContent=''
 if(opener.isConnected)opener.focus()
 else $('#refresh').focus()
}
$('#save').onclick=()=>{
 const item=current.item
 const a=node('a','')
 a.href=URL.createObjectURL(new Blob([new Uint8Array(item.data)]))
 a.download='example.'+(item.sealed?'bin':'txt')
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}
function confirmAction(kind){
 action=kind
 const moving=kind==='move',s=$('select')
 s.replaceChildren()
 places.forEach((label,i)=>{if(i!==current.i)s.add(new Option(label,String(i)))})
 $('#target').hidden=!moving
 $('#question').textContent=moving?'Move these stored bytes and remove the original example?':'Remove this example from '+places[current.i]+'?'
 $('#yes').textContent=moving?'Move example':'Remove example'
 $('#confirm').hidden=false
 $('#cancel').focus()
}
$('#move').onclick=()=>confirmAction('move')
$('#remove').onclick=()=>confirmAction('remove')
$('#cancel').onclick=()=>{$('#confirm').hidden=true;$('#'+action).focus()}
$('#yes').onclick=()=>{
 const {i,item}=current
 try{
  const original=read(i)
  if(!original.some(x=>x.id===item.id))throw Error()
  if(action==='move'){
   const j=Number($('select').value)
   const dest=read(j)
   if(j===i||dest.some(x=>x.id===item.id))throw Error()
   write(j,[...dest,{...item,written:time()}])
   try{write(i,original.filter(x=>x.id!==item.id))}
   catch(e){write(j,dest);throw e}
  }else write(i,original.filter(x=>x.id!==item.id))
  dialog.close()
  render(action==='move'?'Example moved.':'Example removed.')
 }catch{$('#error').textContent='Could not finish. Check the list before trying again.'}
}
async function run(fn){
 const controls=document.querySelectorAll('main button')
 controls.forEach(b=>b.disabled=true)
 try{await fn()}
 catch{$('#status').textContent='Examples unavailable. Use a current browser with Web Crypto and reload.'}
 finally{controls.forEach(b=>b.disabled=false)}
}
$('#add').onclick=()=>run(async()=>{
 for(let i=0;i<places.length;i++)await add(i,'New test entry '+(sequence+1),'Checks the inventory.','Fictional tide table')
 render('Added one in each of four locations.')
})
$('#refresh').onclick=()=>run(()=>render('List refreshed.'))
$('#reset').onclick=()=>run(reset)
run(reset)
