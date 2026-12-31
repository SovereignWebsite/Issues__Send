const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const raw=fs.readFileSync(process.argv[2]||'keep-place-focus.html','utf8'),src=raw.split('<script>')[1].split('</script>')[0]
let checks=0
for(const lang of ['en','pt']){
 const frames=[],ids={},doc={documentElement:{},getElementById:k=>ids[k],createElement:t=>new E(t)},scrolls=[]
 class E{
  constructor(tag){this.tag=tag;this.children=[];this.value='';this.classList={toggle(){}};this.style={setProperty(){}};this.offsetHeight=208}
  addEventListener(k,v){this[k]=v}
  setAttribute(k,v){this[k]=v}
  focus(){doc.activeElement=this}
  scrollIntoView(){this.last=true}
  append(...a){for(let e of a)this.insertBefore(e,null)}
  insertBefore(e,b){e.remove();e.parent=this;this.children.splice(b?this.children.indexOf(b):this.children.length,0,e)}
  remove(){if(this.parent){this.parent.children.splice(this.parent.children.indexOf(this),1);this.parent=null;this.removed=true}}
  get isConnected(){return !!this.parent}
  getBoundingClientRect(){let top=240+(this.parent.children.indexOf(this)-49)*72;return{top,bottom:top+111}}
 }
 for(let [,tag,id] of raw.split('<script>')[0].matchAll(/<(\w+)[^>]*? id="([^"]+)"/g)){assert.ok(!ids[id]);ids[id]=new E(tag)}
 const win={scrollBy:(x,y)=>scrolls.push(y),scrollTo(){},addEventListener(){}}
 let c=vm.createContext({requestAnimationFrame:f=>frames.push(f),document:doc,window:win,innerHeight:640,getComputedStyle:()=>({position:'sticky'})})
 const run=s=>vm.runInContext(s,c,{timeout:1600})
 run(src)
 const press=(...names)=>{for(let name of names){assert.ok(!ids[name].hidden,name+' hidden');ids[name].onclick()}}
 if(lang==='pt')press('lang')
 assert.equal(doc.documentElement.lang,lang)
 const val=()=>ids.list.children.length,r=id=>run('pool.get('+id+')'),phase=p=>assert.equal(run('phase'),p)
 const fire=(top,h,mode='sticky',skip=false)=>{
   const b=r(48).b
   ids.head.getBoundingClientRect=()=>({bottom:h});b.getBoundingClientRect=()=>({top})
   c.getComputedStyle=()=>({position:mode})
   b.focus();ids.list.focusin?.({target:b})
   if(skip)r(47).b.focus()
   scrolls.length=0
   while(frames.length)frames.shift()()
   return scrolls.slice()
 }
 assert.deepEqual(fire(98,203),[-105])
 assert.deepEqual(fire(202.6,203),[-1])
 assert.deepEqual(fire(203,203),[])
 assert.deepEqual(fire(218,203),[])
 assert.deepEqual(fire(98,203,'sticky',true),[])
 assert.deepEqual(fire(98,203,'static'),[])
 assert.deepEqual(fire(97,180),[-83])
 checks+=7
 for(let n of [50,100]){
  press('reset');if(n===100)press('next','edge')
  const prev=r(n).b
  const active=()=>{assert.equal(run('opened'),n);assert.equal(r(n).b,prev);assert.equal(r(n).detail.hidden,false);assert.equal(r(n).b['aria-expanded'],'true')}
  active();assert.equal(val(),n)
  press('action');phase('during');press('fail');phase('bad');active();assert.equal(val(),n)
  press('action','action');phase('ready');active();assert.equal(val(),n)
  press('action');phase('done');active();assert.equal(val(),n+2)
  assert.equal(ids.list.children[n+1],r(n).li)
  assert.ok(r(n).detail.textContent.includes(' '+(n+2)+' '))
  if(n===50)assert.equal(scrolls.at(-1),144)
  press('action');assert.equal(doc.activeElement,r(-1).b);press('action');assert.equal(doc.activeElement,prev)
  press('next');assert.equal(doc.activeElement,r(n+1).b);assert.equal(val(),n+52)
  while(!ids.next.hidden)press('next')
  assert.equal(val(),502);assert.equal(new Set(ids.list.children).size,502)
  active();checks++
 }
 for(const [q,delta] of [[lang==='en'?'lease':'contrato',0],['ze',1],[lang==='en'?'choir':'coro',1],['zzz',0],['',2]]){
  press('reset','action','find');ids.place.value='g';ids.place.onchange();ids.q.value=q;ids.q.oninput()
  const n=run('rows().length');if(n)press('edge')
  const orig=run('opened');press('fail','action','action','action');phase('done')
  assert.equal(run('rows().length'),n+delta);assert.equal(ids.q.value,q);assert.equal(ids.place.value,'g')
  assert.equal(run('opened'),orig);assert.equal(ids.empty.hidden,n+delta>0)
  press('clear');assert.equal(run('rows().length'),502);assert.equal(val(),50)
  checks++
 }
 press('reset','action','action','action');r(0).b.onclick();assert.equal(run('opened'),0);press('action','action');assert.equal(doc.activeElement,r(0).b)
 r(0).b.onclick();assert.equal(run('opened'),null);checks++
 console.log(lang,'passed')
}
console.log(checks,'cases')
