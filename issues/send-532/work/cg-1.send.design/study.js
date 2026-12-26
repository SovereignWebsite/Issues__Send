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

// Fixed, fictional comparison labels. They never represent live keys.
const examples=[
  {role:'Harbour',number:'2186 4309 7112',colour:'#fbc965',building:'tower'},
  {role:'Lookout',number:'9361 2850 0146',colour:'#89e0d3',building:'dome'},
  {role:'Workshop',number:'3702 6548 9003',colour:'#ff9978',building:'sail'},
  {role:'Harbour',number:'2186 4309 7117',colour:'#e9b9fc',building:'arch'}
]
const seal=(e,x,y,k)=>{
  let art='<g transform="translate('+x+' '+y+') scale('+k+')">'
  art+=dot(0,0,140,light)+dot(0,0,133,dark)
  // One raised notch per digit around the rim.
  const digits=e.number.replaceAll(' ','')
  for(let j=0;j<12;j++){
    const h=8+Number(digits[j])*1.6
    art+='<g transform="rotate('+j*30+')">'+box(-4,-127,8,h,e.colour,3)+'</g>'
  }
  art+=dot(0,0,99,e.colour)
  if(e.building==='tower'){
    art+=path('M-31 48L-17-37H17L31 48Z',light)+box(-26,-50,52,17,dark)+path('M-32-54L0-78L32-54Z',dark)+box(-8,8,16,30,dark)
    art+=path('M-24 -6L20-27L22-10L-26 11Z',red)
  }else if(e.building==='dome'){
    art+=dot(0,0,55,dark)+box(-62,0,124,39,light)+path('M-34-11L12-66L27-60L-12-6Z',light)+box(-12,11,24,24,dark)
  }else if(e.building==='sail'){
    art+=path('M-54 9L-8-64V9Z',dark)+path('M0-50V9H57Z',light)+path('M-68 16H66L40 41H-35Z',dark)
  }else{
    art+=dot(0,-10,58,dark)+box(-58,-10,116,49,dark)+dot(0,-10,32,e.colour)+box(-32,-10,64,50,e.colour)
  }
  for(let i=0;i<3;i++)art+=box(-76+i*13,42+i*14,152-26*i,8,dark,4)
  return art+'</g>'
}
function stamp(e){
  let art=box(0,0,720,540,'#156366')
  for(let j=0;j<11;j++)art+=dot(j*74,515,61,'#164e58')
  art+=box(104,48,530,451,dark,22)+box(91,35,530,451,light,22)
  for(let j=0;j<11;j++)for(const x of [91,621])art+=dot(x,66+j*39,8,'#156366')
  return art+label(356,99,e.role+' / Public card',34,dark)+seal(e,356,254,1)+label(356,446,e.number,41,dark)
}
function team(active){
  let art=box(0,0,720,540,dark)
  art+=label(360,76,'Choose a desk',39)
  examples.slice(0,3).forEach((e,i)=>{
    const x=126+i*234
    if(active===i)art+=box(x-111,121,222,284,'#225366',20)
    art+=seal(e,x,244,.72)+label(x,379,e.role,31,light)
  })
  return art+label(360,478,'Selected · '+examples[active].role,33,mint)
}
function compare(replaced){
  const a=examples[0],b=examples[replaced?3:0]
  return box(0,0,720,540,dark)+label(180,78,'Saved',34)+label(540,78,'Received',34)+
    seal(a,180,242,.94)+seal(b,540,242,.94)+label(180,422,a.number,31)+label(540,422,b.number,31)+
    label(360,500,replaced?'Different numbers':'Numbers match',33,replaced?sun:mint)
}
let view,active,choice,phase,replaced,checked
function draw(){
  $('#controls').replaceChildren()
  phase=0
  set('#result','')
  const owner=examples[active]
  const blocked=view===2&&(replaced||!checked)
  $('#open').disabled=blocked
  set('#open',blocked?'Check the numbers first':choice===1?'Preview first picture':'Preview opening')
  set('#step',['01 / Calling card','02 / Team wall','03 / Key change'][view])
  set('#hint',[
    'Anyone with the picture can open the reply. The picture includes its key.',
    'Whoever gets both pictures can open the reply. Share the key picture another way.',
    'Only '+owner.role+' can open the reply with the matching private key.'
  ][choice])
  if(view===0){
    show(stamp(owner),owner.role+' · '+owner.building+' · comparison number '+owner.number+'.')
    set('h2','A stamp to recognise')
    set('#about','The public card can be shared. Twelve notches follow the digits. Use the complete comparison number with the other person before trusting a new card.')
    control('Next sample',()=>{active=(active+1)%3;draw()})
    control('Show the invitation',()=>set('#result','Send a reply to '+owner.role+'. Check '+owner.number+' together on a call.'))
  }else if(view===1){
    show(team(active),'Harbour has a tower, Lookout a dome and Workshop a sail. Selected '+owner.role+', '+owner.number+'.')
    set('h2','Reply to '+owner.role)
    set('#about','A fictional team with three previously checked cards. Pick a desk to preview a reply. Check the label as well as the drawing.')
    examples.slice(0,3).forEach((e,j)=>control(e.role,()=>{active=j;choice=2;options.forEach((o,i)=>o.checked=i===choice);draw()},active===j))
  }else{
    show(compare(replaced),'Saved '+examples[0].number+'. Received '+examples[replaced?3:0].number+'. '+(replaced?'Different numbers.':'Numbers match.'))
    set('h2',replaced?'Same name, different card':'Compare every group')
    set('#about',replaced?'Pause the reply. Call the desk using a contact route you already trust. The drawing cannot confirm who sent this card.':'Use the simulation to compare the full numbers. The sample call reads '+examples[0].number+'.')
    control(replaced?'Try the saved card':'Try a changed card',()=>{replaced=!replaced;checked=false;draw()})
    control('Compare on a call',()=>{
      checked=!replaced
      draw()
      set('#result',replaced?'Last group differs. The reply stays paused.':'The sample numbers agree. Preview the reply.')
    })
  }
}
window.study=i=>{
  view=i;choice=2;active=0;checked=false;replaced=true
  options.forEach((o,j)=>o.checked=j===choice)
  draw()
}
options.forEach((o,j)=>o.onchange=()=>{choice=j;draw()})
$('#open').onclick=()=>{
  if($('#open').disabled)return
  if(choice===1&&!phase){
    phase=1
    set('#result','The message arrived. The separate key picture is missing.')
    set('#open','Add the key picture')
    return
  }
  set('#result','Simulated reply for '+examples[active].role+' · The tide chart is ready.')
  phase=0
  set('#open',choice===1?'Preview first picture':'Preview again')
}
