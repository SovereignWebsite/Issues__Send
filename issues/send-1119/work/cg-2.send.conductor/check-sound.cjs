const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const html=fs.readFileSync(__dirname+'/sound-preview.html','utf8')
assert.doesNotMatch(html,/src=|href=|fetch\(|localStorage|sessionStorage|XMLHttpRequest|mediaDevices/)
const script=html.split('<script>')[1].split('</script>')[0]
function verify(data,kind){
 const b=Buffer.from(data)
 assert.equal(b.toString('ascii',0,4),'RIFF')
 assert.equal(b.toString('ascii',8,16),'WAVEfmt ')
 assert.equal(b.readUInt32LE(4),b.length-8)
 assert.equal(b.readUInt16LE(20),1)
 assert.equal(b.readUInt16LE(22),1)
 assert.equal(b.readUInt32LE(24),16000)
 assert.equal(b.readUInt16LE(34),16)
 assert.equal(b.readUInt32LE(40),6*16000*2)
 assert.equal(b.length,192044)
 const energy=Array(60).fill(0)
 let max=0
 for(let i=0;i<96000;i++){
  const v=Math.abs(b.readInt16LE(44+2*i))
  energy[Math.floor(i/1600)]+=v*v
  max=Math.max(max,v)
 }
 assert(max>1000&&max<12000)
 if(kind===0){
  const peaks=energy.map((v,i)=>v>(energy[i-1]||0)&&v>(energy[i+1]||0)?i:null)
  assert.deepEqual(peaks.filter(i=>i!==null),[10,40])
  assert(energy.every((v,i)=>v===0||(i>=10&&i<=13)||(i>=40&&i<=43)))
 }else{
  assert(energy.every(x=>x>0))
  assert(energy[30]>4*energy[0]&&energy[30]>4*energy[59])
 }
}
async function test(lang){
 const pt=lang==='pt',app={},nodes={},listeners={},players=[],active=new Set()
 let focus,count=0
 const el=id=>{
  if(id==='app')return app
  assert(app.innerHTML.includes('id="'+id+'"'),id)
  return nodes[id]??={id,focus(){focus=id},setAttribute(){},scrollIntoView(){}}
 }
 const addEventListener=(k,f)=>{listeners[k]=f}
 const document={documentElement:{},getElementById:el,addEventListener}
 const URL={createObjectURL(blob){
  assert.equal(blob.size,192044);assert.equal(blob.type,'audio/wav')
  const key='sample'+players.length;active.add(key);return key
 },revokeObjectURL:key=>assert(active.delete(key))}
 class Audio{
  constructor(url){assert(active.has(url));this.paused=true;this.currentTime=0;players.push(this)}
  play(){
   count++
   if(this.reject)return Promise.reject(new Error('simulation'))
   this.paused=false;this.ended=false
   return new Promise(resolve=>{this.started=resolve})
  }
  pause(){this.paused=true}
  removeAttribute(){}
  load(){this.released=true}
 }
 const ctx=vm.createContext({appRef:app,Audio,URL,Blob,URLSearchParams,document,window:{innerHeight:568,addEventListener},location:{search:'?lang='+lang}})
 vm.runInContext(script,ctx)
 for(const i of [0,1])verify(vm.runInContext('sound('+i+').data',ctx),i)
 const click=id=>app.onclick({target:{closest:()=>el(id)}})
 const tick=()=>new Promise(resolve=>setImmediate(resolve))
 click('file0');assert.equal(focus,'heading');assert.equal(count,0)
 const a=players[0]
 click('play');assert(!a.paused);click('file1')
 const b=players[1]
 assert(a.paused&&a.released&&b.paused);assert.equal(active.size,1)
 const previousState=nodes.state.textContent
 a.started();a.onended();a.onerror();await tick()
 assert.equal(count,1);assert.equal(focus,'heading')
 assert(app.innerHTML.includes(pt?'Chuva':'Rain'))
 assert.equal(nodes.state.textContent,previousState)
 click('play');b.started();await tick()
 assert.equal(el('state').textContent,pt?'A reproduzir':'Playing')
 click('play');assert(b.paused)
 app.oninput({target:{id:'seek',value:'4'}})
 assert.equal(b.currentTime,4);assert(b.paused)
 click('play');document.hidden=true;listeners.visibilitychange()
 b.started();await tick();assert(b.paused)
 document.hidden=false;listeners.visibilitychange();assert(b.paused)
 assert.equal(count,3)
 click('play');b.started();await tick()
 b.ended=true;b.paused=true;b.currentTime=6;b.onended()
 assert.equal(el('play').textContent,pt?'Repetir':'Replay')
 click('play');assert.equal(b.currentTime,0);b.started();await tick()
 app.onkeydown({key:'Escape',preventDefault(){}})
 assert.equal(focus,'file1');assert(b.paused&&b.released);assert.equal(active.size,0)
 click('file0');players.at(-1).reject=true;click('play');await tick()
 assert.match(el('state').textContent,pt?/Não é possível/:/Cannot play/)
 click('lang');assert.equal(active.size,1);assert(players.at(-1).paused)
 click('play');listeners.pagehide();assert(players.at(-1).paused);assert.equal(active.size,0)
 console.log(lang,'PCM data, controls, late events, dismissal, page visibility and cleanup passed')
}
test('en').then(()=>test('pt')).catch(e=>{console.error(e);process.exitCode=1})
