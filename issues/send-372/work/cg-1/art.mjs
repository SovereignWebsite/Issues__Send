// All words, arrows and byte marks are drawn here. Only the two empty
// architectural scenes are made by the image model.
const C={stage:'#0A1F33',navy:'#0B1826',panel:'#112336',cream:'#F6F1E8',mint:'#5CD6C4',teal:'#0B7570',amber:'#F6A623',white:'#FFFFFF',muted:'#D3E0E7',line:'#A9C2CF'};
const bits=[C.navy,C.teal,C.mint,C.cream];
export function createIllustration(canvas) {
const ctx=canvas.getContext('2d');
const scene=new Image();
const lerp=(a,b,t)=>a+(b-a)*t, clamp=v=>Math.max(0,Math.min(1,v)), smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
let W,H,art,fixture,procedural;
const rr=(x,y,w,h,r=16,fill=C.panel,stroke=null,lw=2)=>{
  ctx.beginPath();ctx.roundRect(x,y,w,h,r);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.stroke()}
};
function text(str,x,y,size,col=C.white,weight=500,align='left'){
  ctx.font=weight+' '+size+'px "DejaVu Sans", sans-serif';ctx.textAlign=align;ctx.textBaseline='alphabetic';ctx.fillStyle=col;ctx.fillText(str,x,y)
}
function line(x1,y1,x2,y2,color=C.line,lw=3){
  ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.lineWidth=lw;ctx.strokeStyle=color;ctx.lineCap='round';ctx.stroke()
}
function arrow(x1,y1,x2,y2,color=C.mint,lw=4){
  line(x1,y1,x2,y2,color,lw);
  const a=Math.atan2(y2-y1,x2-x1),s=lw*3.2;
  ctx.beginPath();ctx.moveTo(x2,y2);ctx.lineTo(x2-s*Math.cos(a-.55),y2-s*Math.sin(a-.55));ctx.lineTo(x2-s*Math.cos(a+.55),y2-s*Math.sin(a+.55));ctx.closePath();ctx.fillStyle=color;ctx.fill()
}
// A source-only architectural study, for comparison without the painted drafts.
function proceduralBackground(){
  const scale=W/1600;
  ctx.save();
  const horizon=H*.7;
  const floor=ctx.createLinearGradient(0,0,0,H);
  floor.addColorStop(0,'#0a1828');floor.addColorStop(.45,'#193749');floor.addColorStop(.72,'#132c3c');floor.addColorStop(1,'#091825');
  ctx.fillStyle=floor;ctx.fillRect(0,0,W,H);
  const spot=(x,y,r,c)=>{
    const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  };
  spot(W*.23,H*.48,W*.48,'rgba(92,214,196,.25)');
  spot(W*.86,H*.72,W*.35,'rgba(246,166,35,.16)');
  if(art===1){
    const p=(x,y,w,h)=>{
      ctx.save();ctx.shadowColor='rgba(0,0,0,.4)';ctx.shadowBlur=30*scale;ctx.shadowOffsetY=13*scale;
      rr(x,y,w,h,28*scale,'#394654');ctx.restore();
      const top=ctx.createLinearGradient(x,y,x+w,y+h);
      top.addColorStop(0,'#b4beb2');top.addColorStop(.5,'#ded7c7');top.addColorStop(1,'#9b938b');
      rr(x,y-12*scale,w,h*.47,27*scale,top);
    };
    p(W*.024,horizon,W*.35,H*.105);p(W*.64,horizon,W*.34,H*.105);
  }else{
    for(const [x,a,b] of [[W*.035,'#48676c','#c8bcaa'],[W*.505,'#2f7c7c','#70c3ba']]){
      const y=H*.19,w=W*.46,h=H*.59;
      const recess=ctx.createLinearGradient(x,y,x+w,y+h);
      recess.addColorStop(0,a);recess.addColorStop(.4,'#112536');recess.addColorStop(.96,b);
      rr(x,y,w,h,14*scale,recess,a,4*scale);
      rr(x+w*.045,y+h*.055,w*.91,h*.87,10*scale,'rgba(10,25,39,.55)');
      rr(x,y+h*.91,w,h*.09,8*scale,b);
    }
  }
  ctx.restore();
}
function bg(){
  ctx.fillStyle=C.stage;ctx.fillRect(0,0,W,H);
  // Stretch only the empty architecture to fit the layout. The foreground
  // is drawn separately, never scaled non-uniformly.
  if(procedural)proceduralBackground();
  else {ctx.globalAlpha=.84;ctx.drawImage(scene,0,0,W,H);ctx.globalAlpha=1;}
  const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(10,31,51,.98)');g.addColorStop(.21,'rgba(10,31,51,.66)');g.addColorStop(.53,'rgba(10,31,51,.10)');g.addColorStop(.83,'rgba(10,31,51,.48)');g.addColorStop(1,'rgba(10,31,51,.98)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)
}
function heading(title,subtitle,wide){
  const x=wide?64:40;
  let titleSize=wide?54:51;
  ctx.font='700 '+titleSize+'px "DejaVu Sans", sans-serif';
  titleSize=Math.min(titleSize,Math.floor(titleSize*(W-2*x)/ctx.measureText(title).width));
  text(title,x,wide?88:94,titleSize,C.white,700);
  text(subtitle,x,wide?136:145,wide?25:24,C.muted,500);
}
function footer(lines,wide){
  const x=wide?64:40, size=wide?23:23,y=H-(lines.length*size*1.36+30);
  line(x,y-25,W-x,y-25,'rgba(169,194,207,.65)',2);
  lines.forEach((s,i)=>text(s,x,y+i*size*1.36+size,size,i===0?C.white:C.muted,i===0?600:400));
}
function pill(label,x,y,w,h,active=false){
  rr(x,y,w,h,h/2,active?C.mint:C.panel,active?null:C.line,2);
  text(label,x+w/2,y+h*.69,h*.46,active?C.navy:C.white,700,'center')
}
function paper(x,y,w,h,readable=true){
  ctx.save();ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=20;ctx.shadowOffsetY=10;rr(x,y,w,h,18,C.cream);ctx.restore();
  const fold=w*.17;
  ctx.beginPath();ctx.moveTo(x+w-fold,y);ctx.lineTo(x+w,y+fold);ctx.lineTo(x+w-fold,y+fold);ctx.closePath();ctx.fillStyle='#D6DCE8';ctx.fill();
  text('picnic.txt',x+w*.09,y+h*.19,w*.125,C.navy,700);
  line(x+w*.09,y+h*.27,x+w*.87,y+h*.27,C.teal,Math.max(2,w*.015));
  // The words are the same made-up bytes encrypted by the release.
  text('Tea at 4.',x+w*.09,y+h*.49,w*.114,C.navy,600);
  text('Bring a blue',x+w*.09,y+h*.63,w*.105,C.navy,500);
  text('blanket.',x+w*.09,y+h*.76,w*.105,C.navy,500);
}
function mosaic(x,y,w,h){
  ctx.save();ctx.shadowColor='rgba(0,0,0,.32)';ctx.shadowBlur=20;ctx.shadowOffsetY=10;rr(x,y,w,h,17,C.navy,C.line,2);ctx.restore();
  const side=Math.min(w*.80,h*.72),startX=x+(w-side)/2,startY=y+(h-side)/2,gap=side*.022,t=(side-gap*7)/8;
  fixture.marks.forEach((v,i)=>rr(startX+(i%8)*(t+gap),startY+Math.floor(i/8)*(t+gap),t,t,Math.min(t*.18,3),bits[v],v===0?C.line:null,1));
}
function cardLabel(a,x,y,size=24,col=C.white){text(a,x,y,size,col,700,'center')}
function pulse(t,start,end){return t>=start&&t<=end?Math.sin(Math.PI*(t-start)/(end-start))**2:0}
function halo(x,y,w,h,a){
  if(a<=0)return;ctx.save();ctx.globalAlpha=a*.9;rr(x-7,y-7,w+14,h+14,23,null,C.mint,5);ctx.restore()
}
function dot(x,y,a,r=12){
  if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.shadowBlur=16;ctx.shadowColor=C.mint;ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fillStyle=C.mint;ctx.fill();ctx.restore()
}
function idea1(t,wide){
  const a=pulse(t,.55,2.15),b=pulse(t,2.35,4.9);
  if(wide){
    heading('Locked before it leaves','Your browser locks the file and its name first.',true);
    // The divider is the browser boundary. Plaintext never crosses it.
    const x=64,y=203,w=858,h=438;
    rr(x,y,w,h,30,'rgba(11,24,38,.84)',C.mint,3);
    pill('YOUR BROWSER',x+25,y+24,228,43,true);
    const py=298,pw=232,ph=250,lx=113,mx=614;
    paper(lx,py,pw,ph);mosaic(mx,py,pw,ph);
    arrow(lx+pw+24,py+ph/2,mx-28,py+ph/2,C.mint,5);
    text('Locks here',490,py+ph/2-29,27,C.white,700,'center');
    cardLabel('Readable file',lx+pw/2,py+ph+47,25);cardLabel('Locked bytes',mx+pw/2,py+ph+47,25);
    halo(mx,py,pw,ph,a);
    const sx=1195,sy=203,sw=341,sh=438;
    rr(sx,sy,sw,sh,30,'rgba(11,24,38,.87)',C.line,3);
    pill('SEND SERVER',sx+29,sy+24,sw-58,43);
    mosaic(sx+54,py,pw,ph);cardLabel('Locked bytes',sx+sw/2,py+ph+47,25);
    arrow(944,423,1174,423,C.mint,5);
    text('Only now',1058,393,25,C.white,700,'center');
    text('it travels',1058,468,23,C.muted,500,'center');
    dot(lerp(953,1164,smooth((t-2.35)/2.55)),423,b,12);
    halo(sx+54,py,pw,ph,pulse(t,4.2,5.8));
    footer(['The key that opens it does not go to our server.','Made-up demonstration · the tiles show an excerpt of actual encrypted bytes.'],true)
  }else{
    heading('Locked before it leaves','Your browser locks the file and its name first.',false);
    const bx=40,by=194,bw=W-80,bh=H>1200?458:365;
    rr(bx,by,bw,bh,24,'rgba(11,24,38,.87)',C.mint,3);
    pill('YOUR BROWSER',bx+21,by+21,244,44,true);
    const pw=H>1200?240:214,ph=pw*1.08,py=by+(H>1200?117:87),lx=bx+26,mx=W-bx-26-pw;
    paper(lx,py,pw,ph);mosaic(mx,py,pw,ph);
    arrow(lx+pw+17,py+ph/2,mx-17,py+ph/2,C.mint,5);
    text('Locks',W/2,py+ph/2-33,26,C.white,700,'center');
    cardLabel('Readable file',lx+pw/2,py+ph+35,23);cardLabel('Locked bytes',mx+pw/2,py+ph+35,23);
    halo(mx,py,pw,ph,a);
    const gap=H>1200?94:70,sy=by+bh+gap,sh=H>1200?385:242;
    arrow(W/2,by+bh+8,W/2,sy-8,C.mint,5);
    text('Only now it travels',W/2+27,by+bh+gap*.60,22,C.white,700);
    dot(W/2,lerp(by+bh+12,sy-12,smooth((t-2.35)/2.55)),b,11);
    rr(bx,sy,bw,sh,24,'rgba(11,24,38,.87)',C.line,3);
    const small=H>1200?232:161,msx=bx+28,msy=sy+(sh-small*1.08)/2;
    mosaic(msx,msy,small,small*1.08);
    text('SEND SERVER',msx+small+30,sy+sh*.37,29,C.white,700);
    text('Locked bytes',msx+small+30,sy+sh*.59,29,C.mint,600);
    halo(msx,msy,small,small*1.08,pulse(t,4.2,5.8));
    footer(['The opening key stays off our server.','Made-up file · actual locked-byte excerpt.'],false)
  }
}
function idea2(t,wide){
  if(wide){
    heading('What you see. What we see.','The same made-up file, from two sides.',true);
    const x1=64,x2=824,y=195,w=712,h=485;
    rr(x1,y,w,h,30,'rgba(11,24,38,.82)',C.line,3);
    rr(x2,y,w,h,30,'rgba(11,24,38,.87)',C.line,3);
    pill('YOUR BROWSER',x1+26,y+24,248,45,true);
    pill('SEND SERVER',x2+26,y+24,244,45);
    const cw=263,ch=283,cy=y+104;
    paper(x1+60,cy,cw,ch);mosaic(x2+60,cy,cw,ch);
    text('With the',x1+350,cy+90,34,C.white,700);
    text('opening key',x1+350,cy+133,34,C.white,700);
    text('File and name',x1+350,cy+190,25,C.muted);
    text('are readable.',x1+350,cy+222,25,C.muted);
    text('Locked bytes',x2+350,cy+90,34,C.mint,700);
    text('No file name',x2+350,cy+145,25,C.muted);
    text('or readable text.',x2+350,cy+177,25,C.muted);
    text('Size, timing visible.',x2+350,cy+230,23,C.muted);
    halo(x1+60,cy,cw,ch,pulse(t,.6,2.7));halo(x2+60,cy,cw,ch,pulse(t,3.1,5.5));
    footer(['The difference is the opening key.','The server sees ciphertext and delivery details, not the file or its name.'],true)
  }else{
    const x=40,w=W-80,by=198,bh=H>1200?465:319;
    heading('What you see. What we see.','One made-up file, from two sides.',false);
    const cy=by+86,cw=H>1200?250:194,ch=cw*1.08;
    rr(x,by,w,bh,24,'rgba(11,24,38,.87)',C.line,3);
    pill('YOUR BROWSER',x+21,by+21,244,45,true);
    paper(x+26,cy,cw,ch);
    const tx=x+cw+57;
    text('With the',tx,cy+63,30,C.white,700);text('opening key',tx,cy+101,30,C.white,700);
    text('Readable file',tx,cy+145,26,C.muted);text('and name.',tx,cy+179,26,C.muted);
    halo(x+26,cy,cw,ch,pulse(t,.6,2.7));
    const sy=by+bh+20,scy=sy+86;
    rr(x,sy,w,bh,24,'rgba(11,24,38,.87)',C.line,3);
    pill('SEND SERVER',x+21,sy+21,244,45);
    mosaic(x+26,scy,cw,ch);
    text('Locked bytes',tx,scy+66,30,C.mint,700);
    text('No file name',tx,scy+105,25,C.muted);text('or readable text.',tx,scy+139,25,C.muted);
    text('Size, timing visible.',tx,scy+181,23,C.muted);
    halo(x+26,scy,cw,ch,pulse(t,3.1,5.5));
    footer(['The difference is the opening key.','Made-up file · actual locked-byte excerpt.'],false)
  }
}
async function prepare({idea,kind,width,height,sample,sceneMode='painted'}){
  art=idea;fixture=sample;canvas.width=width;canvas.height=height;
  procedural=sceneMode==='procedural';
  if(!procedural){scene.src='/scenes/'+String(idea).padStart(2,'0')+'.png';await scene.decode();}
  W=kind==='wide'?1600:800;H=height/width*W;
  await document.fonts.ready;
  frame(0);
}
function frame(seconds){
  // All animated elements are absent at both ends; the base picture is
  // complete by itself. Motion never carries readable data outside a browser.
  const t=((seconds%6)+6)%6;
  ctx.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
  bg();(art===1?idea1:idea2)(t,W===1600);
}
return {prepare,frame};
}

// The original private renderer retains its existing entry points.
if(document.querySelector('#frame')){
  const artwork=createIllustration(document.querySelector('#frame'));
  window.prepare=artwork.prepare;
  window.frame=artwork.frame;
}
