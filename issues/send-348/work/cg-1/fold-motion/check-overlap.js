function checkOverlap(){
const pane=document.createElement('canvas');pane.width=pane.height=360;
const c=pane.getContext('2d',{willReadFrequently:true});
const stats={};
for(const dots of [false,true])for(const returning of [false,true]){
  const key=(dots?'dots':'paper')+(returning?'In':'Out'),peaks={};stats[key]=peaks;
  for(let n=0;n<=100;n++){
    const owner=new Uint8Array(360*360),pairs={};
    for(let i=0;i<7;i++){
      c.clearRect(0,0,360,360);c.save();c.translate(84,84);c.scale(3,3);
      Fold.panel(c,i,n/100,dots,returning);c.restore();
      const px=c.getImageData(0,0,360,360).data;
      for(let j=0;j<owner.length;j++){
        if(px[4*j+3]<125)continue;
        if(owner[j]){const pair=(owner[j]-1)+'-'+i;pairs[pair]=(pairs[pair]||0)+1}
        owner[j]=i+1;
      }
    }
    for(let [pair,count] of Object.entries(pairs))if(count>(peaks[pair]?.count||0))peaks[pair]={count,n};
  }
}
return stats;
}
