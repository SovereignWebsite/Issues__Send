// Fixed fictional content. No inputs, persistence or external key service.
const W=1440,H=840,split=884,pad=36
const palettes=[
 ['Midnight','#091f35','#185575','#45b9b4','#ffca74','#fff6dc'],
 ['Daybreak','#132f46','#24718b','#7ac5b9','#f9b370','#fff6e0'],
 ['Plum','#291637','#69385e','#d97572','#ffce8b','#fff2de']
]
const encoder=new TextEncoder(), example='The ferry leaves at ten. Look for the blue sail.'
const random=n=>crypto.getRandomValues(new Uint8Array(n))
const importKey=bytes=>crypto.subtle.importKey('raw',bytes,'AES-GCM',false,['encrypt','decrypt'])
async function pair(){
  const tag=Array.from(random(4),v=>v.toString(16).padStart(2,'0')).join('').toUpperCase()
  const key=random(32),iv=random(12)
  const bytes=encoder.encode(example.padEnd(80))
  const sealed=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:encoder.encode(tag)},await importKey(key),bytes)
  return {key,tag,data:new Uint8Array([...iv,...new Uint8Array(sealed)])}
}
// The three canvases share the same geometry. Only the labels change.
function surface(w,h){return Object.assign(document.createElement('canvas'),{width:w,height:h})}
function cell(side,n){
  if(side==='key')return [1088+n%16*12,236+Math.floor(n/16)*12,12,12]
  const x=n%48,y=Math.floor(n/48)
  return [58+x*16,309+y*14+Math.round(64*Math.sin(x*.139+.45)+24*Math.sin(x*.24)),16,14]
}
function paint(card,side,mood){
  const [name,ink,blue,sea,sun,cream]=palettes[mood]
  const sky=mood===1?cream:ink,fg=mood===1?ink:cream
  const left=side==='message',right=side==='key',person=side==='person'
  const start=right?split-pad:0,end=left?split+pad:W
  const canvas=surface(end-start,H),c=canvas.getContext('2d')
  c.translate(-start,0)
  function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
  function poly(list,col){
    c.fillStyle=col;c.beginPath()
    for(const p of list)c.lineTo(...p)
    c.closePath();c.fill()
  }
  function circle(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
  function line(t,x,y,sz,col=fg,width=800){
    c.fillStyle=col;c.font='bold '+sz+'px system-ui';c.fillText(t,x,y,width)
  }
  if(left||right){
    const edges=[[split,0]]
    // Independent pair mark. No edge is derived from message or key bytes.
    for(let j=0;j<32;j++)edges.push([split+((parseInt(card.tag[j>>2],16)>>(j%4))&1?1:-1)*(12+j%5*4),13+j*26])
    c.beginPath();c.moveTo(left?0:W,0)
    for(const pt of edges)c.lineTo(...pt)
    c.lineTo(split,H);c.lineTo(left?0:W,H);c.closePath();c.clip()
  }
  rect(0,0,W,H,sky)
  circle(729,242,108,sun)
  for(let i=0;i<34;i++)circle(47+i*157%1347,154+i*61%177,2+i%3,fg)
  poly([[1150,255],[0,155],[0,288],[1150,360]],mood===1?'#ffe4ac':'#ffffff26')
  for(let j=0;j<4;j++){
    const wave=Array.from({length:146},(_,x)=>[x*10,346+91*j+62*Math.sin(x*.089+.38+j*.17)+19*Math.cos(x*.143)])
    poly([...wave,[W,710],[0,710]],[sea,blue,ink,blue][j])
  }
  poly([[1010,695],[1094,429],[1274,429],[1358,695]],cream)
  poly([[1060,539],[1292,482],[1315,557],[1034,617]],sun)
  poly([[1192,452],[1278,448],[1359,695],[1268,695]],'#08233645')
  poly([[932,707],[1008,651],[1119,633],[1256,659],[1363,612],[1440,649],[1440,710]],ink)
  rect(1152,572,64,88,ink);circle(1184,572,32,ink)
  rect(1062,211,244,227,ink);rect(1034,435,300,22,sun)
  poly([[1023,213],[1184,130],[1345,213]],sun)
  rect(1180,116,8,36,sun);circle(1184,116,10,sun)
  rect(1079,227,210,210,sun)
  function marks(which,bytes){
    for(let n=0;n<bytes.length*8;n++){
      const [x,y,w,h]=cell(which,n)
      rect(x,y,w,h,ink)
      if((bytes[n>>3]>>(7-n%8))&1)rect(x+1,y+1,w-2,h-2,which==='key'?cream:'#abf6ec')
    }
  }
  marks('message',card.data)
  if(!person)marks('key',card.key)
  else{circle(1184,296,40,ink);circle(1184,409,70,ink);rect(1100,424,168,11,sun)}
  rect(0,704,W,136,sky)
  if(left){
    line('Message · Needs its key',38,76,56)
    line('The key comes another way',38,763,43)
  }else if(right){
    line('Key',959,84,74)
    line('Opens the message',1138,80,30,fg,264)
    line('Never in the same chat',943,748,37,fg,465)
    line('as the message',943,788,35)
  }else{
    line(person?'For one person':'Message + key',44,83,75)
    line(person?'Only the recipient has the key':'Anyone with this picture can open it',44,772,56,fg,1340)
  }
  line('DEMO   /   '+card.tag,right?943:44,823,26)
  return canvas
}
async function jpeg(canvas){
  const out=surface(960,Math.round(960*H/canvas.width)),g=out.getContext('2d')
  g.drawImage(canvas,0,0,out.width,out.height)
  const file=await new Promise(done=>out.toBlob(done,'image/jpeg',.70))
  const img=await createImageBitmap(file)
  g.drawImage(img,0,0);img.close()
  return g.getImageData(0,0,out.width,out.height)
}
// Read the pixels of the simulation, never the original byte arrays.
function read(image,side,which){
  const start=side==='key'?split-pad:0,end=side==='message'?split+pad:W
  const bytes=new Uint8Array(which==='key'?32:108)
  for(let n=0;n<bytes.length*8;n++){
    const [x,y,w,h]=cell(which,n)
    const col=Math.floor((x+w/2-start)*image.width/(end-start))
    const row=Math.floor((y+h/2)*image.height/H)
    const k=4*(row*image.width+col)
    const luma=image.data[k]*.3+image.data[k+1]*.59+image.data[k+2]*.11
    if(luma>133)bytes[n>>3]|=1<<(7-n%8)
  }
  return bytes
}
async function openSample(data,key,mark){
  const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:data.slice(0,12),additionalData:encoder.encode(mark)},await importKey(key),data.slice(12))
  return new TextDecoder().decode(plain).trim()
}
