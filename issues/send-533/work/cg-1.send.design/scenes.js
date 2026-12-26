// Fictional coastal prints. No file, map, location, network or storage access.
const $=s=>document.querySelector(s)
const canvas=$('canvas'),g=canvas.getContext('2d')
const ink='#132f41',white='#fff3ce',teal='#147d83',coral='#ea724f',sun='#ffca63'
function rect(x,y,w,h,colour){
  g.fillStyle=colour;g.fillRect(x,y,w,h)
}
function dot(x,y,r,colour){
  g.fillStyle=colour;g.beginPath();g.arc(x,y,r,0,2*Math.PI);g.fill()
}
function poly(points,colour){
  g.fillStyle=colour;g.beginPath()
  for(const p of points)g.lineTo(...p)
  g.closePath();g.fill()
}
function text(s,x,y,size,colour){
  g.font='bold '+size+'px system-ui';g.fillStyle=colour;g.fillText(s,x,y)
}
function boat(x,y,scale){
  g.save();g.translate(x,y);g.scale(scale,scale)
  poly([[-100,0],[96,0],[61,29],[-63,29]],ink)
  rect(-7,-213,7,217,ink)
  poly([[-13,-205],[-13,-10],[-100,-10]],white)
  poly([[5,-166],[99,-10],[5,-10]],sun)
  poly([[-7,-213],[-58,-200],[-7,-187]],coral)
  g.restore()
}
function printScene(index,crop=false){
  g.save()
  if(crop){g.scale(1.43,1.43);g.translate(-295,-45)}
  const sky=['#ffad80','#8adad4','#57476d'][index]
  rect(0,0,1000,720,sky)
  dot([690,255,510][index],202,126,index===2?white:sun)
  for(let n=0;n<6;n++)rect((n*173+122)%925,72+(n*61)%188,110+n*9,7,white+'99')
  if(index===2)for(let n=0;n<58;n++)dot(n*167%1000,n*143%254,2+n%3,white)
  poly([[0,215],[226,315],[370,256],[510,337],[785,234],[1000,183],[1000,411],[0,410]],index===1?'#39868d':'#aa5363')
  poly([[0,256],[223,307],[346,358],[490,324],[551,354],[1000,252],[1000,415],[0,400]],ink)
  rect(0,371,1000,349,index===2?'#29507a':teal)
  for(let n=0;n<54;n++)rect(n*137%1000,380+n*59%335,23+n%6*14,3+n%4,n%4?'#afe5d594':sun)
  if(index===0){
    boat(671,478,1.46)
    poly([[0,487],[182,529],[573,720],[0,720]],'#bc6347')
    for(let i=0;i<9;i++)rect(0,514+27*i,119+54*i,5,ink)
    rect(103,270,26,351,ink);rect(110,270,5,337,white)
    rect(16,292,266,98,ink);rect(23,299,252,84,white)
    text('KITE PIER',39,358,45,ink)
  }else if(index===1){
    poly([[0,692],[409,588],[1000,531],[1000,720],[0,720]],sun)
    for(let j=0;j<3;j++){
      const x=435+j*155,y=475-j*16
      rect(x,y,147,135,[coral,ink,white][j])
      poly([[x-9,y],[x+73,y-70],[x+156,y]],ink)
      rect(x+44,y+28,51,107,[white,sun,teal][j])
    }
    boat(181,482,.7)
  }else{
    boat(345,561,1.25);boat(737,452,.58)
    poly([[0,585],[112,612],[417,720],[0,720]],ink)
  }
  g.restore()
}
function postcard(){
  rect(0,0,1000,720,ink)
  for(let i=0;i<100;i++)dot(37+i*119%941,36+i*177%637,1+i%4,white)
  // A folded paper boat above overlapping scalloped waves.
  for(let j=0;j<5;j++)for(let i=0;i<11;i++){
    const x=100*i-(j%2)*50,y=493+j*58
    dot(x,y,78,[coral,sun,white,teal,ink][j])
    dot(x,y,67,ink)
  }
  dot(500,314,212,sun);dot(500,314,192,coral)
  poly([[265,326],[486,102],[695,326]],white)
  poly([[486,102],[550,324],[695,326]],sun)
  poly([[184,290],[500,358],[815,290],[674,466],[332,466]],ink)
  poly([[184,290],[500,358],[332,466]],white)
  poly([[815,290],[500,358],[674,466]],white)
  poly([[500,358],[674,466],[332,466]],teal)
  rect(0,551,1000,169,ink)
  text('A picture for you',229,632,64,white)
  text('SIMULATION',400,685,29,sun)
}
const titles=['Kite Pier','Beach huts','Moon crossing']
const notes=['A boat beside a sign reading Kite Pier.','Three beach huts by a quiet bay.','Two boats on moonlit water.']
let idea,clean,crop,flipped,opened,who,selected,active
function button(where,label,fn,pressed){
  const b=document.createElement('button')
  b.textContent=label
  if(pressed!==undefined)b.setAttribute('aria-pressed',String(pressed))
  b.onclick=()=>{
    fn();draw()
    const buttons=[...$(where).querySelectorAll('button')]
    const target=buttons.find(el=>el.textContent===label)||buttons[0]||$('#next')
    target.focus({preventScroll:true})
  }
  $(where).append(b)
}
function draw(){
  $('#action').replaceChildren()
  $('#under').replaceChildren()
  $('#result').textContent=''
  $('#step').textContent=['01 / Visible details','02 / Chat preview','03 / Photo selection'][idea]
  $('#side').textContent=opened?'Recipient preview':'Sender preview'
  $('#counter').textContent='Fictional photo'
  let description
  if(idea===0){
    printScene(0,crop)
    $('#headline').textContent=!clean?'What travels with it?':crop?'Ready to share':'The sign is still there'
    $('#body').textContent=!clean?'The example file lists Kite Pier, 08:10 and a Coral 3 camera. Remove those details first.':
      crop?'The new frame leaves out the sign. Your original stays as it was.':'The file details are gone. The words on the pier are part of the photo. Keep them or trim the edge.'
    description=crop?'A closer view of a sailboat. The pier sign is outside the frame.':notes[0]
    if(!clean){
      rect(0,624,1000,96,ink)
      text('Kite Pier     /     08:10     /     Coral 3',44,687,46,white)
      description+=' The strip shows the three file details.'
    }
    if(!opened)button('#under',clean?(crop?'Restore full view':'Trim out the sign'):'Remove file details',()=>{
      if(!clean)clean=true
      else crop=!crop
    })
  }else if(idea===1){
    const show=opened||flipped
    if(show)printScene(1)
    else postcard()
    $('#side').textContent=show?'After opening':'What the chat sees'
    description=show?notes[1]:'A folded paper boat on waves. The cleaned photo is behind this cover.'
    $('#headline').textContent='Keep the photo out of the chat preview'
    $('#body').textContent='Flip between the illustrated cover and the cleaned photo. The cover changes what people see at a glance. Your choice below decides who can open it.'
    if(!opened)button('#under',show?'Show the cover':'Flip to the photo',()=>{
      flipped=!flipped
      canvas.classList.remove('turn');void canvas.offsetWidth;canvas.classList.add('turn')
    })
  }else{
    printScene(active,active===0)
    $('#counter').textContent=selected.length+' of 3 included'
    $('#headline').textContent='A gallery in one picture'
    $('#body').textContent='Choose which cleaned photos travel together. Open the gallery to check their order. The first photo has already been trimmed.'
    description=active===0?'A trimmed sailboat photo with the pier sign removed.':notes[active]
    // Make small contact prints, then restore the selected drawing.
    for(const i of (opened?selected:[0,1,2])){
      button('#under',titles[i],()=>{active=i},active===i)
      const thumb=document.createElement('canvas')
      thumb.width=160;thumb.height=115
      thumb.setAttribute('aria-hidden','true')
      printScene(i,i===0)
      thumb.getContext('2d').drawImage(canvas,0,0,160,115)
      $('#under').lastChild.prepend(thumb)
    }
    printScene(active,active===0)
    if(!opened){
      const included=selected.includes(active)
      if(!included||selected.length>1)button('#action',included?'Leave this out':'Include this photo',()=>{
        if(included){selected=selected.filter(i=>i!==active)}
        else selected.push(active)
      })
      else $('#action').textContent='Keep at least one photo.'
      description+=(included?' Included.':' Left out.')
    }
  }
  $('#description').textContent=description
  canvas.setAttribute('aria-label',description)
  document.querySelectorAll('input').forEach((el,i)=>{el.checked=i===who;el.disabled=opened})
  $('#audience').textContent=['The picture includes its key. Anyone with a copy can open it.','Send the photo card in one chat and its key picture another way. Both are needed.','Only the recipient with the matching private key can open this. Their key stays with them.'][who]
  $('#next').hidden=idea===0&&!clean
  $('#next').textContent=opened?'Back to editing':idea===2?'Preview the gallery':'Preview for the recipient'
  if(opened)$('#result').textContent='Simulated opening. No files were sent.'
}
window.chooseStudy=i=>{
  idea=i;opened=false;clean=i!==0;flipped=crop=false;who=2
  selected=[0,1,2];active=0
  $('section').hidden=false
  document.querySelectorAll('nav button').forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)))
  draw()
}
$('fieldset').onchange=e=>{who=Number(e.target.value);draw()}
$('#reset').onclick=()=>window.chooseStudy(idea)
$('#next').onclick=()=>{
  opened=!opened
  if(idea===2&&opened)active=selected[0]
  draw()
  $('.visual').scrollIntoView({block:'nearest'})
}
