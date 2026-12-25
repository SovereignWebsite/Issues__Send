'use strict';
const get=id=>document.getElementById(id);
const context=document.querySelector('canvas').getContext('2d');
const stages=[...document.querySelectorAll('li')];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const still=()=>reduced.matches||get('still').checked;
let mode='swoosh', frame=0, run=0, channel, current={}, busy=false;
function display(pose,step,title,detail){
  current=pose;
  Fold.draw(context,{...pose,still:still()});
  stages.forEach((el,i)=>el.classList.toggle('active',step===i));
  if(get('state').textContent!==title)get('state').textContent=title;
  if(get('detail').textContent!==detail)get('detail').textContent=detail;
}
function preview(t){
  if(mode==='swoosh'){
    const step=t<.33?0:t<.944?1:2;
    display({sweep:t},step,['Send','Encrypted','Open'][step],
      t===0?'Ready for a simulated journey.':t<.24?'The wings fold in.':t<.68?'The dots mix in flight.':t<.944?'The dots regroup and the wings unfold.':'Simulation complete.');
    return;
  }
  const step=t<.34?0:t<.96?1:2;
  display({...Fold.pose(t),dots:mode==='dots'},step,
    ['Send','Encrypted','Open'][step],
    t===0?'Ready for a simulated journey.':t<.34?'The seven pieces separate.':t<.66?'The pieces travel together.':t<.96?'The pieces return in sequence.':'Simulation complete.');
}
function stop(){
  cancelAnimationFrame(frame);frame=0;
  run++;busy=false;
  if(channel){channel.port1.close();channel.port2.close();channel=null}
  get('play').disabled=false;
  get('play').textContent=mode==='local'?'Run test':'Play once';
}
function reset(){
  stop();
  get('time').value=0;
  const local=mode==='local';
  get('scrub').hidden=local;
  get('intro').textContent=local?'Encrypt, transfer and open a sample in this tab. Nothing leaves your device.':
    'Watch the swift come apart and return. This simulation sends no data.';
  if(local)display({},0,'Ready for the local test','1 MiB of made-up data. No upload.');
  else preview(0);
}
function updateMotion(){
  get('still').disabled=reduced.matches;
  if(reduced.matches)get('still').checked=true;
  Fold.draw(context,{...current,still:still()});
}
get('still').onchange=updateMotion;
reduced.onchange=updateMotion;
get('reset').onclick=reset;
document.querySelectorAll('[name=mode]').forEach(el=>el.onchange=()=>{mode=el.value;reset()});
get('time').oninput=()=>{if(mode!=='local'){stop();preview(+get('time').value/1000)}};
function play(){
  if(frame){stop();get('play').textContent='Resume';return}
  if(+get('time').value===1000)get('time').value=0;
  const start=performance.now()-6*get('time').value;
  get('play').textContent='Pause';
  function tick(now){
    const t=Math.max(0,Math.min(1,(now-start)/6000));
    get('time').value=Math.round(t*1000);
    preview(t);
    if(t<1)frame=requestAnimationFrame(tick);
    else{stop();get('play').textContent='Replay'}
  }
  frame=requestAnimationFrame(tick);
}
// Local-only demonstration. Receipt follows actual port messages. No timers drive this path.
async function test(){
  if(busy)return;
  stop();const id=run;
  busy=true;get('play').disabled=true;
  const active=()=>id===run;
  function fail(){
    if(!active())return;
    stop();
    display({split:1,travel:.5},-1,'Test incomplete','No verified result. Try a secure local browser context.');
  }
  try{
    display({},0,'Encrypting','Preparing the sample.');
    const bytes=Uint8Array.from({length:1048576},(_,i)=>(i*31+17)%251);
    const key=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);
    if(!active())return;
    const params={name:'AES-GCM',iv:crypto.getRandomValues(new Uint8Array(12))};
    const buffer=await crypto.subtle.encrypt(params,key,bytes);
    if(!active())return;
    const incoming=new Uint8Array(buffer.byteLength);
    const ports=channel=new MessageChannel();
    const chunk=16384;
    let received=0, lastPaint=-Infinity;
    display({split:1},1,'Encrypted','Transferring inside this tab.');
    ports.port2.onmessageerror=fail;
    ports.port2.onmessage=async event=>{
      if(!active())return;
      try{
        const data=new Uint8Array(event.data);
        incoming.set(data,received);received+=data.length;
        const travel=received/incoming.length;
        const now=performance.now();
        if(now-lastPaint>=32 && received<incoming.length){
          lastPaint=now;
          display({split:1,travel},1,'Encrypted','Transferring inside this tab.');
        }
        if(received<incoming.length)return;
        display({split:1,travel:1},1,'Opening','Checking the received sample.');
        const opened=new Uint8Array(await crypto.subtle.decrypt(params,key,incoming));
        if(!active())return;
        if(opened.length!==bytes.length||!opened.every((x,i)=>x===bytes[i]))return fail();
        stop();
        display({travel:1},2,'Opened and verified','All 1,048,576 bytes match. Local test complete.');
      }catch{fail()}
    };
    for(let i=0;i<buffer.byteLength;i+=chunk){
      const part=buffer.slice(i,i+chunk);
      ports.port1.postMessage(part,[part]);
    }
  }catch{fail()}
}
get('play').onclick=()=>mode==='local'?test():play();
updateMotion();reset();
