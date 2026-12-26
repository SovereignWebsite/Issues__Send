// The offline preview follows the patch curves with decorative marks only.
// check.py replaces these with real output from the Send drawing engine.
const chats=document.querySelector('section')
for(const plan of vaultPlans){
  const card=document.createElement('article')
  card.innerHTML='<h2></h2><div class="phone"><b>Sample chat</b><figure><canvas width="800" height="1000"></canvas><figcaption>Vault key · Simulation</figcaption></figure></div><p></p>'
  card.querySelector('h2').textContent=plan.name
  card.querySelector('p').textContent=plan.alt
  card.querySelector('canvas').setAttribute('aria-label',plan.alt)
  chats.append(card)
}
function point(edge,t,k){
  const u=1-t
  return u**3*edge[k]+3*u*u*t*edge[k+2]+3*u*t*t*edge[k+4]+t**3*edge[k+6]
}
function preview(d,canvas,mood){
  const ctx=canvas.getContext('2d'),{colours,night}=d.moods[mood]
  ctx.setTransform(.5,0,0,.5,0,0)
  ctx.fillStyle=colours[night?0:3];ctx.fillRect(0,0,1600,2000)
  d.under({ctx,colours})
  let seed=537
  for(const [a,b] of d.patches){
    const at=(x,y)=>[0,1].map(k=>point(a,x,k)*(1-y)+point(b,x,k)*y)
    const [cols,rows]=d.patches.length===4?[58,19]:[16,11]
    for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0
      ctx.fillStyle=colours[seed>>>30];ctx.beginPath()
      for(const [u,v] of [[0,0],[.9,0],[.9,.9],[0,.9]])ctx.lineTo(...at((x+u)/cols,(y+v)/rows))
      ctx.fill()
    }
  }
  ctx.textAlign='center';ctx.fillStyle=colours[night?3:0]
  ctx.font='bold 84px Georgia';ctx.fillText('A vault key',800,221)
  ctx.font='54px system-ui';ctx.fillText('Simulation only',800,1835)
}
function paint(i){
  document.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
  document.querySelectorAll('canvas').forEach((c,j)=>preview(vaultPlans[j],c,i))
}
vaultPlans[0].moods.forEach(({name},i)=>{
  const b=document.createElement('button');b.textContent=name;b.onclick=()=>paint(i)
  document.querySelector('nav').append(b)
})
paint(0)
