// Centre lines on an 8 by 12 drafting grid. Each array is one pen stroke.
const Letters = (() => {
  const strokes = {
    A:[[0,12, 3.5,0, 4.5,0, 8,12],[1.5,8, 6.5,8]],
    B:[[0,0, 6,0, 8,2, 8,4, 6,6, 0,6, 6,6, 8,8, 8,10, 6,12, 0,12, 0,0]],
    C:[[8,2, 6,0, 2,0, 0,2, 0,10, 2,12, 6,12, 8,10]],
    D:[[0,0, 5,0, 8,3, 8,9, 5,12, 0,12, 0,0]],
    E:[[8,0, 0,0, 0,12, 8,12],[0,6, 6,6]],
    F:[[8,0, 0,0, 0,12],[0,6, 6,6]],
    G:[[8,2, 6,0, 2,0, 0,2, 0,10, 2,12, 6,12, 8,10, 8,7, 5,7]],
    H:[[0,0, 0,12],[8,0, 8,12],[0,6, 8,6]],
    I:[[1,0, 7,0],[4,0, 4,12],[1,12, 7,12]],
    J:[[2,0, 8,0],[7,0, 7,10, 5,12, 2,12, 0,10, 0,9]],
    K:[[0,0, 0,12],[8,0, 0,7],[3,5, 8,12]],
    L:[[0,0, 0,12, 8,12]],
    M:[[0,12, 0,0, 4,6, 8,0, 8,12]],
    N:[[0,12, 0,0, 8,12, 8,0]],
    O:[[2,0, 6,0, 8,2, 8,10, 6,12, 2,12, 0,10, 0,2, 2,0]],
    P:[[0,12, 0,0, 6,0, 8,2, 8,5, 6,7, 0,7]],
    Q:[[2,0, 6,0, 8,2, 8,9, 6,11, 2,11, 0,9, 0,2, 2,0],[5,8, 8,12]],
    R:[[0,12, 0,0, 6,0, 8,2, 8,4, 6,6, 0,6],[4,6, 8,12]],
    S:[[8,1, 6,0, 2,0, 0,2, 0,4, 2,6, 6,6, 8,8, 8,10, 6,12, 2,12, 0,11]],
    T:[[0,0, 8,0],[4,0, 4,12]],
    U:[[0,0, 0,10, 2,12, 6,12, 8,10, 8,0]],
    V:[[0,0, 4,12, 8,0]],
    W:[[0,0, 1,12, 4,6, 7,12, 8,0]],
    X:[[0,0, 8,12],[0,12, 8,0]],
    Y:[[0,0, 4,6, 8,0],[4,6, 4,12]],
    Z:[[0,0, 8,0, 0,12, 8,12]],
    0:[[4,0, 6,1, 7,3, 7,9, 6,11, 4,12, 2,11, 1,9, 1,3, 2,1, 4,0]],
    1:[[1,3, 5,0, 5,12],[1,12, 8,12]],
    2:[[0,2, 2,0, 6,0, 8,2, 8,4, 0,12, 8,12]],
    3:[[0,1, 2,0, 6,0, 8,2, 8,4, 6,6, 3,6, 6,6, 8,8, 8,10, 6,12, 2,12, 0,11]],
    4:[[6,12, 6,0, 0,8, 8,8]],
    5:[[8,0, 0,0, 0,5, 6,5, 8,7, 8,10, 6,12, 2,12, 0,11]],
    6:[[7,0, 3,0, 0,3, 0,10, 2,12, 6,12, 8,10, 8,7, 6,5, 2,5, 0,7]],
    7:[[0,0, 8,0, 2,12]],
    8:[[2,0, 6,0, 8,2, 8,4, 6,6, 2,6, 0,8, 0,10, 2,12, 6,12, 8,10, 8,8, 6,6, 2,6, 0,4, 0,2, 2,0]],
    9:[[1,12, 5,12, 8,9, 8,2, 6,0, 2,0, 0,2, 0,5, 2,7, 6,7, 8,5]]
  }
  const shapes = {
    '♥':[-1,5, -1,2, 1,0, 3,0, 4,1.5, 5,0, 7,0, 9,2, 9,5, 4,12],
    '★':[4,-1, 5.55,3.5, 9.5,3.5, 6.4,6.9, 7.6,12, 4,9.2, .4,12, 1.6,6.9, -1.5,3.5, 2.45,3.5]
  }
  const marks = {
    '\u0301':[[2.8,-3.8, 5.5,-5.6]], '\u0300':[[2.5,-5.6, 5.2,-3.8]],
    '\u0302':[[1,-3.8, 4,-5.8, 7,-3.8]], '\u0303':[[.5,-4, 2.5,-5.6, 5.5,-4, 7.5,-5.6]],
    '\u0308':[[1.7,-4.5, 1.7,-4],[6.3,-4.5, 6.3,-4]], '\u0327':[[4,13, 5.2,15, 3,16]]
  }
  const signs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZÁÀÂÃÉÊÍÓÔÕÚÜÇ0123456789♥★'
  function hits(x,y,lines,width) {
    return lines.some(line=>{
      for(let i=0;i<line.length-2;i+=2){
        const a=line[i], b=line[i+1], dx=line[i+2]-a, dy=line[i+3]-b
        const t=Math.min(1,Math.max(0,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy)))
        if((x-a-t*dx)**2+(y-b-t*dy)**2<=width*width) return true
      }
      return false
    })
  }
  function inside(x,y,path){
    let fill=false
    for(let i=0,j=path.length-2;i<path.length;j=i,i+=2){
      const a=path[i],b=path[i+1],c=path[j],d=path[j+1]
      if((b>y)!==(d>y) && x<a+(c-a)*(y-b)/(d-b)) fill=!fill
    }
    return fill
  }
  function grid(text){
    const word=text.normalize('NFC').replace(/[a-záàâãéêíóôõúüç]/gu,c=>c.toUpperCase())
    if(!word.length || word.length>4 || [...word].some(c=>!signs.includes(c))) throw RangeError('Choose one to four signs from the alphabet.')
    const on=new Uint8Array(64*48)
    const scale=[0,2.55,2.35,1.65,1.2][word.length]
    const top=/[ÁÀÂÃÉÊÍÓÔÕÚÜ]/.test(word)?5:0, bottom=word.includes('Ç')?4:0
    // Reserve the accent and cedilla before stretching the capitals.
    const height=Math.min([0,3,2.9,2.55,2.2][word.length],46/(15+top+bottom))
    for(let i=0;i<word.length;i++){
      const [base,accent]=word[i].normalize('NFD')
      const cx=32+(i-(word.length-1)/2)*13*scale, cy=24+(top-bottom)*height/2
      for(let r=0;r<48;r++) for(let c=0;c<64;c++){
        const x=(c+.5-cx)/scale+4, y=(r+.5-cy)/(shapes[base]?scale:height)+6
        if(x< -1.5 || x>9.5) continue
        const ink=shapes[base]?inside(x,y,shapes[base]):hits(x,y,strokes[base],1.4)
        if(ink || (accent && hits(x,y,marks[accent],1))) on[r*64+c]=1
      }
    }
    return on
  }
  return {signs,grid}
})()
if(typeof module!=='undefined') module.exports=Letters
