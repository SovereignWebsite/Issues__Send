// Fixed fictional content. No persistence or external key service.
const W=1440,H=840,split=884,pad=36
const encoder=new TextEncoder(), example='The ferry leaves at ten. Look for the blue sail.'
const random=n=>crypto.getRandomValues(new Uint8Array(n))
const importKey=bytes=>crypto.subtle.importKey('raw',bytes,'AES-GCM',false,['encrypt','decrypt'])
async function pair(){
  const tag=Array.from(random(4),v=>v.toString(16).padStart(2,'0')).join('').toUpperCase()
  if(typeof sendStrip==='undefined')return {tag,key:random(32),data:random(108)}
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
  const [,ink,,,fg]=seas[mood],k=document.querySelector('#light').selectedIndex
  const sun=lamps[k][3]
  let edges
  const left=side==='message',right=side==='key',person=side==='person'
  const start=right?split-pad:0,end=left?split+pad:W
  const canvas=surface(end-start,H),c=canvas.getContext('2d')
  c.translate(-start,0)
  function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
  function circle(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
  function line(t,x,y,sz,col=fg,width=800){
    c.fillStyle=col;c.font='bold '+sz+'px system-ui';c.fillText(t,x,y,width)
  }
  if(left||right){
    edges=[[split,0]]
    // Independent pair mark. No edge is derived from message or key bytes.
    for(let j=0;j<32;j++)edges.push([split+((parseInt(card.tag[j>>2],16)>>(j%4))&1?1:-1)*(12+j%5*4),13+j*26])
    c.beginPath();c.moveTo(left?0:W,0)
    for(const pt of edges)c.lineTo(...pt)
    c.lineTo(split,H);c.lineTo(left?0:W,H);c.closePath();c.clip()
  }
  coast(c,mood,k)
  if(edges)fibre(c,edges)
  if(typeof sendStrip!=='undefined'){
    if(!right)stripOn(c,'message',card,mood,k)
    if(!left&&!person)stripOn(c,'key',card,mood,k)
  }else{
    function marks(which,bytes){
      for(let n=0;n<bytes.length*8;n++){
        const [x,y,w,h]=cell(which,n)
        rect(x,y,w,h,which==='key'?lamps[k][1]:ink)
        if((bytes[n>>3]>>(7-n%8))&1)rect(x+1,y+1,w-2,h-2,which==='key'?lamps[k][4]:seas[mood][3])
      }
    }
    marks('message',card.data)
    if(!person)marks('key',card.key)
  }
  if(person){circle(1184,296,40,ink);circle(1184,409,70,ink);rect(1100,424,168,11,sun)}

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
  return out
}
async function openSample(data,key,mark){
  const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:data.slice(0,12),additionalData:encoder.encode(mark)},await importKey(key),data.slice(12))
  return new TextDecoder().decode(plain).trim()
}
