import {createIllustration} from './art.mjs';
const by=id=>document.getElementById(id);
const layouts=by('layout'), button=by('motion'), status=by('status');
const reduced=matchMedia('(prefers-reduced-motion: reduce)'), phone=matchMedia('(max-width: 600px)');
const illustrations=[createIllustration(by('one')),createIllustration(by('two'))];
let sample, generation=0, tick=null, running=false, ready=false;

async function fixture(){
  // Independent local demonstration, NOT a Send transfer or the Send wire format.
  // The fictional name and text are both encrypted, and neither key nor bytes leave this page.
  const data=new TextEncoder().encode(JSON.stringify({filename:'picnic.txt',content:'Tea at 4.\nBring a blue blanket.'}));
  const key=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const locked=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,data));
  const opened=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv},key,locked));
  if(opened.length!==data.length||!data.every((v,i)=>opened[i]===v))throw Error('Local demonstration failed');
  return {marks:[...locked.slice(0,16)].flatMap(b=>[b>>6,(b>>4)&3,(b>>2)&3,b&3])};
}
function stop(){
  if(tick!==null)cancelAnimationFrame(tick);
  tick=null;running=false;
  button.textContent='Play 6-second loops';
  button.disabled=reduced.matches;
  if(ready)illustrations.forEach(a=>a.frame(0));
}
async function draw(){
  if(!sample)return;
  const ticket=++generation;
  stop();
  const kind=layouts.value==='auto'?(phone.matches?'phone':'wide'):layouts.value;
  document.documentElement.dataset.layout=kind;
  const [width,height]=kind==='phone'?[640,800]:[960,540];
  await Promise.all(illustrations.map((a,i)=>a.prepare({idea:i+1,kind,width,height,sample,sceneMode:'procedural'})));
  if(ticket!==generation)return;
  ready=true;button.hidden=false;
  status.textContent=reduced.matches?'Still pictures shown because reduced motion is enabled.':'Still pictures ready. Motion is optional.';
}
function animate(){
  if(reduced.matches||!sample)return;
  if(running){stop();status.textContent='Still pictures ready.';return}
  running=true;button.textContent='Stop animation';
  status.textContent='Six-second loops playing.';
  const start=performance.now();
  const next=now=>{
    if(!running)return;
    illustrations.forEach(a=>a.frame((now-start)/1000));
    tick=requestAnimationFrame(next);
  };
  tick=requestAnimationFrame(next);
}
async function init(){
  try{
    sample=await fixture();
    await draw();
    layouts.addEventListener('change',draw);
    phone.addEventListener('change',()=>{if(layouts.value==='auto')draw()});
    reduced.addEventListener('change',()=>{stop();status.textContent=reduced.matches?'Still pictures shown because reduced motion is enabled.':'Still pictures ready. Motion is optional.'});
    button.addEventListener('click',animate);
  }catch{status.textContent='The local encryption demonstration could not run. Open this page on localhost in a current browser. The captions still explain the ideas.';}
}
init();
