// Simulation envelope. No dependency on the sender's page or original arrays.
const wave=x=>Math.round(42*Math.sin(x*.009+.4)+13*Math.sin(x*.018))
function stripOn(c,which,card,m,k){
  const key=which==='key'
  const id=card.tag.match(/../g).map(n=>parseInt(n,16))
  const bytes=Uint8Array.of(1,key?2:1,...id,...(key?card.key:card.data))
  const options={aspect:key?1:3.3,width:key?234:778,colours:(key?lamps[k]:seas[m]).slice(1)}
  const r=sendStrip.drawStrip(bytes,options)
  const tile=surface(r.width,r.height)
  tile.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(r.data),r.width,r.height),0,0)
  if(key)c.drawImage(tile,1076,225)
  else for(let x=0;x<r.width;x++)c.drawImage(tile,x,0,1,r.height,62+x,320+wave(x),1,r.height)
}
function fromPicture(source){
  const ratio=source.width/source.height
  const w=[W,split+pad,W-split+pad].find(width=>Math.abs(ratio-width/H)<.012)
  if(!w) throw Error('Choose a Beacon simulation picture without cropping.')
  const whole=w===W
  const input=surface(w,H)
  input.getContext('2d').drawImage(source,0,0,w,H)
  const parts={}
  for(const key of whole?[false,true]:[w===W-split+pad]){
    const tile=surface(key?216:748,key?216:231),g=tile.getContext('2d')
    if(key)g.drawImage(input,1076-(whole?0:split-pad),225,216,216,0,0,216,216)
    else for(let x=0;x<748;x++)g.drawImage(input,62+x,320+wave(x),1,231,x,0,1,231)
    const r=sendStrip.readStrip(g.getImageData(0,0,tile.width,tile.height))
    if(r.status!=='ok'||r.bytes.length!==(key?38:114)||r.bytes[0]!==1||r.bytes[1]!== (key?2:1))
      throw Error('Cannot read this part. Try the original picture.')
    const tag=Array.from(r.bytes.slice(2,6),v=>v.toString(16).padStart(2,'0')).join('').toUpperCase()
    if(parts.tag && tag!==parts.tag)throw Error('These halves do not fit.')
    parts.tag=tag
    parts[key?'key':'message']=r.bytes.slice(6)
  }
  return parts
}
