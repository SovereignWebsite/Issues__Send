// All steel, shadows and machining stay outside the two reading tracks.
const steel=(()=>{
  const tau=Math.PI*2
  const finishes=[
    ['Brass','#361908','#ac610e','#fabb44','#fff2bd'],
    ['Copper','#3c1116','#ac4540','#ff8966','#ffead3'],
    ['Nickel','#172333','#53698a','#b6c4de','#ffffff'],
    ['Jade','#052826','#147266','#56d7a5','#e5ffdd']
  ].map(([name,...colours])=>({name,colours,night:false,strong:colours[1],alarm:colours[0]}))
  function paint(ctx,colours,metal,lifted,key){
    ctx.save()
    ctx.translate(800,1000)
    const black='#07121e',silver=['#111c29','#465669','#b4c7d1','#f6ffff']
    function shine(x,y,X,Y,p=silver){
      const g=ctx.createLinearGradient(x,y,X,Y)
      ;[1,3,2,1,2,0].forEach((v,i)=>g.addColorStop([0,.14,.25,.52,.74,1][i],p[v]))
      return g
    }
    function face(r,p){
      const g=ctx.createRadialGradient(-.45*r,-.6*r,0,0,0,r)
      ;[3,2,1,0].forEach((v,i)=>g.addColorStop(i/3,p[v]))
      return g
    }
    function circle(r,c,x=0,y=0){
      ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill()
    }
    function rim(r,w,c){
      ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.arc(0,0,r,0,tau);ctx.stroke()
    }
    function plate(x,y,w,h,r,c){
      ctx.fillStyle=c;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()
    }
    function bolt(x,y,r){
      circle(r+4,black,x+2,y+4)
      circle(r,shine(x-r,y-r,x+r,y+r),x,y)
      ctx.fillStyle=black;ctx.beginPath()
      for(let i=0;i<6;i++)ctx.lineTo(x+.44*r*Math.cos(i*tau/6),y+.44*r*Math.sin(i*tau/6))
      ctx.fill()
    }
    function wheel(k){
      ctx.save();ctx.scale(k,k)
      const m=shine(-157,-240,175,250,metal)
      rim(206,45,black);rim(206,35,m);rim(218,3,metal[3])
      for(let i=0;i<6;i++){
        ctx.save();ctx.rotate(.32+i*tau/6)
        plate(-24,-214,48,196,18,black)
        plate(-19,-210,38,190,15,shine(-19,0,19,0,metal))
        circle(29,metal[0],0,-206);circle(24,m,0,-209)
        bolt(0,-209,12);ctx.restore()
      }
      circle(103,black);circle(96,m);circle(82,metal[0]);circle(76,face(78,metal))
      circle(26,black,0,-14);plate(-13,-14,26,67,6,black)
      ctx.restore()
    }
    if(key){
      wheel(2.54)
      circle(303,black);circle(296,shine(-240,-235,210,280,metal))
      circle(284,colours[0]);circle(132,shine(-100,-130,95,120,metal))
      circle(115,metal[0]);circle(107,face(111,metal))
      circle(36,black,0,-22);plate(-19,-19,38,88,9,black)
    }else{
      plate(-749,-661,1498,1328,48,black)
      plate(-748,-664,1496,1300,44,shine(-730,-577,701,470))
      plate(-729,-647,1458,1266,32,face(1020,silver))
      for(let i=0;i<620;i++){
        plate(-722,-631+i*2,1444,1,0,i%3?'#ffffff19':'#060e2444')
      }
      for(const side of [-1,1]){
        for(const level of [-1,1]){
          bolt(660*side,566*level,31)
          bolt(540*side,566*level,20)
          if(side===1)continue
          plate(-777,level*299-129,113,258,22,black)
          plate(-776,level*299-135,106,252,15,shine(-776,0,-670,0))
          for(const offset of [-79,56])plate(-781,level*299+offset,116,23,6,shine(-766,0,-665,0,metal))
          plate(623,level*241-50,99,100,10,black)
          plate(616,level*241-47,96,85,6,shine(0,level*241-47,0,level*241+38))
        }
      }
      circle(642,'#081622be',9,14);circle(642,shine(-470,-495,405,530))
      circle(628,black);circle(623,shine(-310,-500,390,480,metal))
      circle(610,colours[0]);circle(349,shine(-200,-320,180,300))
      circle(338,black)
      for(let i=0;i<60;i++){
        ctx.save();ctx.rotate(i*tau/60)
        plate(-4,-329,8,i%5?14:35,2,i%5?silver[2]:silver[3]);ctx.restore()
      }
      circle(280,shine(-211,-176,205,240));circle(265,face(280,silver))
      circle(248,black);circle(237,'#263747')
      if(lifted){
        circle(122,shine(-100,-120,100,110));circle(94,black)
        for(let i=0;i<6;i++)bolt(167*Math.cos(i*tau/6),167*Math.sin(i*tau/6),19)
        plate(-37,-38,74,74,6,'#24344b')
      }else wheel(1)
    }
    ctx.restore()
  }
  return {paint,finishes}
})()
