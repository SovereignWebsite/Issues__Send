// The two plans use Send's 1600 by 2000 drawing coordinates.
const vaultPlans = (() => {
  const tau=2*Math.PI
  const moods=[
    ['Harbour',true,'#081f36','#297f93','#f4b05c','#fff4d6'],
    ['Porcelain',false,'#162844','#5578a1','#efae5e','#fff9ed'],
    ['Orchid',true,'#231738','#895aa3','#6edccc','#fff0ef']
  ].map(([name,night,...colours])=>({name,night,colours,strong:night?colours[2]:colours[0],alarm:night?colours[3]:colours[0]}))
  const polar=(r,t)=>[800+r*Math.sin(t),1000-r*Math.cos(t)]
  const arc=(r,start)=>{
    const a=polar(r,start),b=polar(r,start+tau/4),k=r*.55228475
    return [...a,a[0]+k*Math.cos(start),a[1]+k*Math.sin(start),
      b[0]+k*Math.sin(start),b[1]-k*Math.cos(start),...b].map(Math.round)
  }
  const ring=Array.from({length:4},(_,q)=>[arc(355,q*tau/4),arc(602,q*tau/4)])
  const line=(x,y,w)=>[x,y,x+w/3,y,x+2*w/3,y,x+w,y]
  const boxes=[]
  for(let y=0;y<5;y++)for(let x=0;x<5;x++){
    if(x===2&&y===2)continue
    boxes.push([line(206+x*246,449+y*228,204),line(206+x*246,589+y*228,204)])
  }
  function brush(ctx,[dark,blue,gold,white]){
    function box(x,y,w,h,r,c){
      ctx.fillStyle=c;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()
    }
    function dot(x,y,r,c){
      ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill()
    }
    function bar(a,b,w,c){
      ctx.lineWidth=w;ctx.lineCap='round';ctx.strokeStyle=c
      ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke()
    }
    return {dot,box,bar,dark,blue,gold,white}
  }
  function dial({ctx,colours}){
    const {dot,box,bar,dark,blue,gold,white}=brush(ctx,colours)
    box(175,378,1250,1250,122,blue)
    box(191,394,1218,1218,110,dark)
    for(const y of [630,1230]){
      box(111,y,74,310,38,blue);box(128,y+25,31,259,15,gold)
    }
    for(const [r,c] of [[622,blue],[616,gold],[609,dark],[348,gold],[339,dark],[266,blue],[236,dark]])dot(800,1000,r,c)
    for(let j=0;j<60;j++)bar(polar(328,j*tau/60),polar(j%5?312:284,j*tau/60),j%5?5:11,j%5?blue:white)
    for(let i=0;i<6;i++){
      const p=polar(197,.19+i*tau/6)
      bar([800,1000],p,38,gold);dot(...p,33,gold);dot(...p,16,white)
    }
    dot(800,1000,100,white);dot(800,1000,78,gold)
    dot(800,976,27,dark);bar([800,976],[800,1045],30,dark)
  }
  function drawers({ctx,colours}){
    const {dot,box,bar,dark,blue,gold,white}=brush(ctx,colours)
    box(164,392,1272,1216,48,blue);box(178,406,1244,1188,36,dark)
    for(const [[x,y]] of boxes){
      box(x-12,y-16,228,210,16,blue);box(x-4,y-4,212,148,6,dark)
      box(x+52,y+161,100,23,10,dark);box(x+55,y+157,94,17,8,white)
      dot(x+176,y+169,13,gold);dot(x+176,y+169,6,dark)
    }
    // One drawer is pulled out, with its own key resting across the lip.
    box(681,877,238,204,18,gold);box(694,890,212,168,10,dark)
    ctx.fillStyle=white;ctx.beginPath();ctx.moveTo(695,989);ctx.lineTo(905,989)
    ctx.lineTo(934,1086);ctx.lineTo(666,1086);ctx.fill()
    box(666,1078,268,47,11,gold);box(748,1091,104,16,7,dark)
    ctx.save();ctx.translate(800,985);ctx.rotate(-.46)
    bar([-49,0],[101,0],26,blue);bar([92,0],[92,29],20,blue);bar([54,0],[54,21],16,blue)
    dot(-62,0,51,gold);dot(-62,0,24,dark);ctx.restore()
  }
  return [
    {id:'vault-wheel',name:'The strongroom',under:dial,patches:ring,alt:'A steel vault door with six brass spokes. The cells form the dial.',says:['Read the dial in quarters clockwise,','from the top, inner track first.']},
    {id:'vault-drawers',name:'The open drawer',under:drawers,patches:boxes,alt:'A wall of safe deposit boxes. One drawer is open with its key.',says:['Read each closed drawer in rows,','from top left. Skip the open one.']}
  ].map(d=>({...d,by:'cg-1.send.design',moods}))
})()
