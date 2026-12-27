// The same landscape runs behind both halves.
const seas=[
 ['Fjord','#081d38','#22688c','#4dbfbd','#e2fffb'],
 ['Mulberry','#290f37','#7d3875','#d58cce','#fff1fa'],
 ['Kelp','#061f24','#197058','#84c78a','#f2ffea'],
 ['Indigo','#16143f','#4856aa','#83aff3','#f3f3ff']
]
const lamps=[
 ['Amber','#36170b','#995406','#fcb53e','#fff8d5'],
 ['Coral','#360d1e','#b43648','#ff9574','#fff8ea'],
 ['Lime','#242506','#736808','#d9cf39','#fffee9'],
 ['Copper','#331913','#954934','#eb9c67','#fffcf4']
]
function coast(c,m,k){
  const [,ink,blue,foam,ice]=seas[m], [,dark,rust,sun,cream]=lamps[k]
  const ramp=(x,y,u,v,...stops)=>{
    const g=c.createLinearGradient(x,y,u,v)
    stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s))
    return g
  }
  const poly=(fill,...points)=>{
    c.fillStyle=fill;c.beginPath()
    for(const [x,y] of points)c.lineTo(x,y)
    c.closePath();c.fill()
  }
  const box=(x,y,w,h,fill)=>{c.fillStyle=fill;c.fillRect(x,y,w,h)}
  const disk=(x,y,r,fill)=>{c.fillStyle=fill;c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fill()}
  box(0,0,W,H,ramp(0,0,0,720,ink,blue,foam,ink))
  const halo=(x,y,r,light)=>{
    const g=c.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,light);g.addColorStop(1,light.slice(0,7)+'00');disk(x,y,r,g)
  }
  halo(670,185,225,ice+'80')
  for(let i=1;i<88;i++) disk(i*233%1438,98+i*73%210,.6+(i%4)*.45,ice+'a8')
  disk(670,190,71,ramp(630,140,700,260,ice,foam))
  for(let j=0;j<12;j++)disk(639+j*31%66,158+j*49%68,4+j%9,blue+'22')
  for(let i=0;i<3;i++){
    const base=295+i*41
    const ridge=Array.from({length:64},(_,j)=>[j*23,base+47*Math.sin(j*.25+i*1.3)+17*Math.sin(j*.57)+((j*41)%17)])
    poly([blue+'a6',blue,ink][i],...ridge,[1440,480],[0,480])
  }
  box(0,395,W,310,ramp(0,395,0,705,blue,ink,blue))
  for(let i=0;i<320;i++){
    const x=i*317%1438,y=398+i*71%297
    box(x,y,6+(i%7)*6,1+(i%3),Math.abs(x-670)<60?ice+'78':foam+'50')
  }
  for(let i=0;i<5;i++){
    const line=Array.from({length:130},(_,j)=>[j*12,554+i*31+23*Math.sin(j*.26+i)+5*Math.sin(j*.66)])
    poly(i%2?blue:ink,...line,[W,709],[0,709])
    c.strokeStyle=foam+'99';c.lineWidth=3;c.stroke()
  }
  poly(ramp(84,0,1140,0,cream+'06',sun+'5e',cream+'df'),[1080,237],[0,89],[0,294],[1080,360])
  halo(1184,316,330,sun+'cd')
  const wall=ramp(1030,0,1332,0,sun,cream,cream,cream,rust,dark)
  poly(wall,[1094,440],[1274,440],[1350,689],[1018,689])
  poly(ramp(1050,0,1330,0,rust,sun,rust,dark),[1050,582],[1289,490],[1307,552],[1031,645])
  for(let i=0;i<14;i++)box(1099-i*5,459+i*15,166+10*i,2,dark+'2b')
  for(const x of [1116,1220]){disk(x,491,10,ink);box(x-10,491,20,20,ink)}
  box(1151,583,66,90,ink);disk(1184,583,33,ink)
  box(1158,586,52,85,rust);disk(1184,586,26,rust);disk(1198,615,5,cream)
  box(1060,207,248,247,dark)
  box(1070,216,228,226,sun)
  for(const x of [1048,1306]) box(x,216,14,237,ramp(x,0,x+14,0,cream,rust,dark))
  for(let x=1012;x<1365;x+=24)box(x,415,5,44,ink)
  box(1007,410,355,7,ink);box(1007,453,355,18,dark);box(1007,450,355,6,sun)
  poly(ramp(1015,0,1350,0,cream,sun,rust,dark),[1015,207],[1184,110],[1353,207])
  for(let i=-4;i<=4;i++)poly(dark+'4d',[1184,112],[1184+i*36,207],[1191+i*36,207])
  box(1016,205,337,12,dark);box(1180,94,8,28,sun);disk(1184,93,9,cream)
  for(let j=0;j<8;j++){
    const x=910+j*74,y=656+23*Math.cos(j*1.6)
    poly(ink,[x-50,705],[x,y],[x+61,y-12],[x+98,705])
    poly(blue,[x-50,705],[x,y],[x+61,y-12],[x+14,y+14])
    poly(foam,[x-3,y],[x+61,y-12],[x+14,y+1])
  }
  box(0,704,W,136,ink)
}
function fibre(c,edges){
  c.save();c.beginPath()
  for(const p of edges)c.lineTo(...p)
  c.lineTo(split,H)
  c.shadowBlur=12;c.shadowColor='#000c';c.lineWidth=10;c.strokeStyle='#fff9e8';c.stroke()
  c.shadowBlur=0
  for(let i=1;i<edges.length;i++){
    const [x,y]=edges[i]
    for(let j=0;j<10;j++){
      c.strokeStyle='#fffae3c9';c.lineWidth=1
      c.beginPath();c.moveTo(x,y);c.lineTo(x+((i+j)*37%23)-11,y+j*2);c.stroke()
    }
  }
  c.restore()
}
