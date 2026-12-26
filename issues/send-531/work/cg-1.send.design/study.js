const set=(s,t)=>{$(s).textContent=t}
function control(label,run,pressed){
  const button=document.createElement('button')
  button.textContent=label
  if(pressed!==undefined)button.setAttribute('aria-pressed',String(pressed))
  button.onclick=()=>{
    const parent=$('#controls'),pos=Array.from(parent.children).indexOf(button)
    run()
    parent.children[pos]?.focus({preventScroll:true})
  }
  $('#controls').append(button)
}
const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const box=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'
const path=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>'
const label=(x,y,t,size=32,c='#fff5d8')=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+c+'" font-family="system-ui" font-size="'+size+'" font-weight="700">'+t+'</text>'
function show(art,alt){
  $('#art').innerHTML='<svg role="img" aria-labelledby="desc" viewBox="0 0 720 540" xmlns="http://www.w3.org/2000/svg"><title id="desc">'+alt+'</title>'+art+'</svg>'
  set('figcaption',alt)
}
const dark='#102844',sun='#ffca70',light='#fff5d8',mint='#76e1c7',red='#ee7653'

// Sixteen spokes, eight marks apiece. Every bit of the example is visible.
function sky(hex){
  let art=box(0,0,720,540,dark)
  for(let i=0;i<95;i++)art+=dot(i*107%718,i*239%530,i%3===0?2:1,'#92aec6')
  const bits=Array.from(hex,c=>parseInt(c,16).toString(2).padStart(4,'0')).join('')
  for(let i=0;i<16;i++){
    art+='<g transform="rotate('+i*22.5+' 360 270)">'+box(359,38,2,179,'#43627d')
    for(let j=0;j<8;j++){
      const y=45+j*22
      art+=bits[i*8+j]==='1'?dot(360,y,7,i%2?mint:sun):box(357,y-3,6,6,'#a9bdce')
    }
    art+='</g>'
  }
  return art+dot(360,270,43,sun)+dot(371,261,38,dark)+path('M369 240l6 15 15 6-15 6-6 15-6-15-15-6 15-6Z',light)
}
function guest(revealed){
  let art=box(0,0,720,540,'#10686c')+dot(564,88,130,'#217979')
  for(let x=0;x<750;x+=54)art+=dot(x,525,44,'#0e505c')
  art+=box(133,90,462,376,dark,25)+box(121,78,462,376,light,25)
  for(const x of [121,583])art+=dot(x,330,25,'#10686c')
  for(let x=159;x<558;x+=22)art+=box(x,329,12,3,dark)
  for(const r of [44,79,114])art+='<path d="M'+(352-r*.76)+' '+(252-r*.65)+'a'+r+' '+r+' 0 0 1 '+(r*1.52)+' 0" stroke="#10686c" fill="none" stroke-width="14" stroke-linecap="round"/>'
  art+=dot(352,250,11,dark)+label(352,301,'Guest Wi-Fi',35,dark)
  return art+label(352,400,revealed?'EXAMPLE ONLY':'••••  ••••',34,dark)
}
function memory(day){
  const skyColour=day?'#f59a69':'#1b3157'
  let art=box(0,0,720,540,skyColour)+dot(525,128,77,light)
  if(!day)art+=dot(554,103,69,skyColour)
  art+=path('M0 225L125 118 256 238 392 145 564 272 720 198V330H0Z',day?'#945265':'#425a83')
  art+=path('M0 226L220 303 427 211 720 283V398H0Z',dark)+box(0,331,720,209,'#12717a')
  for(let i=0;i<32;i++)art+=box(i*71%700,348+i*53%187,22+i%6*6,4,i%3?mint:sun)
  art+=path('M355 387H582L540 417H393Z',dark)+path('M448 198V374H352Z',light)+path('M462 246V374H548Z',red)
  art+=path('M0 337L95 319 271 540H0Z',dark)
  for(const x of [54,113,157]){
    art+=box(x,210+x*.45,10,155,dark)
    for(let i=0;i<3;i++)art+=path('M'+(x+5)+' '+(153+i*46+x*.5)+'l-48 91h96Z',i%2?'#14545d':'#0c3d48')
  }
  return art+path('M217 107q22-3 31 11q9-14 31-11q-16 4-31 24q-14-19-31-24',light)
}
let idea,detail,choice,phase,uuid
const format=s=>[s.slice(0,8),s.slice(8,12),s.slice(12,16),s.slice(16,20),s.slice(20)].join('-')
function refresh(){
  $('#controls').replaceChildren()
  phase=0
  set('#result','')
  set('#open',choice===1?'Open the first picture':'Preview opening')
  set('#step',['01 / UUID','02 / Password','03 / Word scene'][idea])
  set('h2',['A sky for each ID','A ticket for visitors','Remember a scene'][idea])
  set('#about',[
    'Read clockwise from the top, outer mark first. A large circle is one, a small square is zero. Compare the complete ID before relying on it.',
    'A visitor sees what the card is for before opening it. The cover never displays the password. This sample has no working password.',
    'The scene is a private reminder after opening. Keep the illustrated words off the shared cover. The examples below are story prompts only.'
  ][idea])
  set('#hint',[
    'The key travels in the picture. Anyone with a copy can open it.',
    'Send the key picture another way. Both pictures are needed.',
    'Only the chosen recipient can open it with their own key.'
  ][choice])
  if(idea===0){
    show(sky(uuid),'Example ID '+format(uuid)+'. Sixteen spokes of eight marks each.')
    control('Change one bit',()=>{uuid=uuid.slice(0,-1)+(parseInt(uuid.at(-1),16)^1).toString(16);refresh()})
    control('Another ID',()=>{uuid=crypto.randomUUID().replaceAll('-','');refresh()})
  }else if(idea===1){
    show(guest(detail),detail?'Inside the sample ticket. Example only.':'A guest Wi-Fi ticket with the value hidden.')
    control(detail?'Show cover':'Look inside',()=>{detail=!detail;refresh()})
  }else{
    show(memory(detail),detail?'Sun, peaks, lake, tree, sail and bird.':'Moon, peaks, lake, tree, sail and bird.')
    control(detail?'Change sun to moon':'Change moon to sun',()=>{detail=!detail;refresh()})
  }
}
window.study=i=>{
  idea=i;detail=false;choice=2
  if(i===0)uuid=crypto.randomUUID().replaceAll('-','')
  options.forEach((o,j)=>o.checked=j===choice)
  refresh()
}
options.forEach((o,j)=>o.onchange=()=>{choice=j;refresh()})
$('#open').onclick=()=>{
  if(choice===1&&phase===0){
    phase=1
    set('#result','Waiting for the second picture. It carries the key.')
    set('#open','Add the key picture')
    return
  }
  const sample=[idea===0?format(uuid):'', 'Guest Wi-Fi · EXAMPLE ONLY',detail?'Sun scene · six story prompts':'Moon scene · six story prompts'][idea]
  set('#result','Simulated opening · '+sample)
  set('#open','Try again')
  phase=0
}
