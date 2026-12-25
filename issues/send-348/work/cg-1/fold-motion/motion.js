// The approved Fold paths. All coordinates are local to the bird's 64-unit square.
const Fold = (() => {
  const parts = [
    'M3 3L38 14L29 30Z', 'M6 61L27 40L22 51Z', 'M25 49L30 39H46Z',
    'M32 30L40 15L47 25Z', 'M2 38L29 31.388L24 37.511Z',
    'M29 31.388L51 26L47 37L24 37.511Z','M51 26Q57 24 63 30Q56 28 47 37Z'
  ].map(s=>new Path2D(s));
  const body = new Path2D('M32 30L40 15L47 25ZM2 38L51 26Q57 24 63 30Q56 28 47 37Z');
  const centres=[[23,16],[18,51],[34,42],[40,23],[18,36],[38,33],[54,29]];
  const edges=[[3,3,38,14],[6,61,27,40],[25,49,46,39],[32,30,47,25],[2,38,29,31.388],[29,31.388,51,26],[51,26,63,30]];
  const offsets=[[-12,-18],[-13,8],[7,11],[10,-14],[-23,-3],[6,0],[21,-4]];
  const order=[5,6,4,3,2,0,1];
  const white='#f8fcff',mint='#56e6ca';
  const clamp=x=>Math.min(1,Math.max(0,x));
  const smooth=x=>.5-.5*Math.cos(Math.PI*clamp(x));
  function piece(c,i,k,dots){
    const [x,y]=centres[i], [dx,dy]=offsets[i];
    const [a,b,h,j]=edges[i], theta=Math.atan2(j-b,h-a);
    const f=smooth((k-.35)/.65);
    c.save();
    c.translate(dx*k,dy*k);
    c.translate(x,y);
    c.scale(1-.2*k,1-.2*k);
    c.translate(-x,-y);
    c.translate(a,b);
    c.rotate(theta);
    // Orthographic projection of a panel turning around its crease.
    c.scale(1,Math.cos(f*(dots?1.56:.88)));
    c.rotate(-theta);
    c.translate(-a,-b);
    c.fillStyle=i<3?white:mint;
    c.globalAlpha=dots?1-f:1-.13*f;
    c.fill(parts[i]);
    c.restore();
    if(dots && f>0){
      c.save();
      c.fillStyle=i<3?white:mint;
      c.globalAlpha=f;
      for(let n=0;n<7;n++){
        c.fillStyle=[white,mint,'#ffcb7f','#b0b9ff',mint,white,mint][(n+3*i)%7];
        const angle=n*Math.PI/3+i*.78, radius=n===6?0:(5.3+(i+n*3)%4)*f;
        c.beginPath();
        c.arc(x+dx*k+Math.cos(angle)*radius,y+dy*k+Math.sin(angle)*radius,1.5+(n%3)*.33,0,Math.PI*2);
        c.fill();
      }
      c.restore();
    }
  }
  function panel(c,i,split,dots,returning){
    const n=returning?order[i]:i;
    const k=returning?1-smooth((1-split-n*.108)/.352):smooth((split-(6-order[i])*.082)/.508);
    piece(c,i,k,dots);
  }
  function scenery(c){
    const sky=c.createLinearGradient(0,0,0,196);
    sky.addColorStop(0,'#081a31');sky.addColorStop(.68,'#104461');sky.addColorStop(1,'#77bbba');
    c.fillStyle=sky;c.fillRect(0,0,480,196);
    for(let i=0;i<76;i++){
      c.fillStyle='rgba(222,249,255,'+(.16+(i%5)*.09)+')';
      c.beginPath();c.arc((i*179.7)%480,(i*i*1.8+7)%145,i%9===0?.93:.46,0,Math.PI*2);c.fill();
    }
    for(const [colour,path] of [
      ['#235470','M0 151L42 169 103 149 140 163 165 154 214 172 286 148 340 169 428 142 480 162V196H0Z'],
      ['#133b55','M0 163L26 146 122 183 173 170 230 182 277 166 335 178 449 148 480 153V196H0Z'],
      ['#0b2036','M0 170L60 180 89 175 154 189 261 179 295 186 384 171 402 174 480 159V196H0Z']
    ]){c.fillStyle=colour;c.fill(new Path2D(path))}
  }
  const swoosh=typeof makeSwoosh==='function' && makeSwoosh({parts,body,white,mint,smooth,clamp});
  function draw(c,{sweep=null,split=0,travel=0,dots=false,returning=false,still=false}={}){
    c.save();c.scale(c.canvas.width/480,c.canvas.height/196);scenery(c);
    if(swoosh&&sweep!==null&&!still){swoosh.draw(c,clamp(sweep));c.restore();return}
    c.translate(still?240:96+288*travel,92);
    c.scale(1.52,1.52);c.translate(-32,-32);
    if(still||split===0){
      c.fillStyle=white;for(let i=0;i<3;i++)c.fill(parts[i]);
      c.fillStyle=mint;c.fill(body);
    }else for(let i=0;i<7;i++)panel(c,i,split,dots,returning);
    c.restore();
  }
  function pose(t){
    const travel=smooth((t-.34)/.32),returning=t>=.66;
    return {split:clamp(returning?(.96-t)/.3:(t-.04)/.3),travel,returning};
  }
  return {draw,pose,panel};
})();
