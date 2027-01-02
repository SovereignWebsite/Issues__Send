// Node 24. A fixed text width lets the planner run without a browser.
const assert=require('node:assert/strict')
const {resolve}=require('node:path')
global.document={createElement:()=>({getContext:()=>({measureText:s=>({width:[...s].length*7})})})}
const {plan,LIGHT,DARK}=require(resolve(process.argv[2] ||
  __dirname+'/../../../send-1386/work/cl-2.send.openrouter/trial/draw.mjs'))
const near=(a,b)=>assert(Math.abs(a-b)<0.025, a+' versus '+b)
const sample=[[1200,980,1310,1150,1420],[450,720,890,1240,1380]]
const cases=[
  [sample,[-750,-260,-420,90,-40]],
  [[[null,4,null,-3,7],[0,4,6,null,3]],[null,0,null,null,-4]],
  [[[2,3,null,null,0],[1,null,5,null,-1]],[-1,null,null,null,-1]],
  [[[-4,-1,0,1,4],[4,1,0,-1,-4]],[8,2,0,-2,-8]]
]
let charts=0,dots=0,margins=0
for(const [values,expected] of cases) for(const lang of ['en','pt'])
for(const width of [320,390,1280]) for(const look of [LIGHT,DARK])
for(const times of [undefined,[0,31,59,90,120]]){
  const names=lang==='en'?['Jan','Feb','Mar','Apr','May']:['Jan','Fev','Mar','Abr','Mai']
  const data={names,times,kind:'line',series:values.map((v,slot)=>({slot,values:v.slice()}))}
  const {shapes,spots}=plan(data,{width,look,lang,names:['A','B'],title:'Club'})
  const ticks=[]
  for(const [i,s] of shapes.entries()){
    const grid=s.d?.match(/^M[\d.]+ ([\d.]+)H/)
    if(!grid)continue
    const value=Number(shapes[i+1].text.replace(/[\s,]/g,''))
    assert(Number.isInteger(value))
    ticks.push([value,+grid[1]])
  }
  assert(ticks.length>=2)
  const [lo,bottom]=ticks[0], [hi,top]=ticks.at(-1)
  const scale=(bottom-top)/(hi-lo)
  assert(scale>0)
  for(const [v,y] of ticks) near(bottom-(v-lo)*scale,y)
  assert.equal(spots.length,5)
  const xs=spots.map(s=>s.line)
  const ys=[[],[]]
  for(const [i,x] of xs.entries()){
    near(x,xs[0]+(xs[4]-xs[0])*(times?times[i]/120:i/4))
    assert(x>spots[i].x && x<spots[i].x+spots[i].w)
    if(i){
      near(spots[i-1].x+spots[i-1].w,spots[i].x)
      near(spots[i].x,(xs[i-1]+x)/2)
    }
  }
  for(const [slot,series] of values.entries()){
    const colour=look.series[slot]
    const path=shapes.find(s=>s.stroke===colour && !s.d.includes('h'))
    const coords=[...path.d.matchAll(/([ML])([\d.]+) ([\d.]+)/g)]
    const points=shapes.filter(s=>s.fill===colour && s.d?.includes('a4'))
    assert.equal(points.length,series.filter(v=>v!==null).length)
    assert.equal(coords.length,points.length)
    let j=0
    for(const [i,v] of series.entries()){
      if(v===null)continue
      const [,command,x,y]=coords[j]
      assert.equal(command,i && series[i-1]!==null?'L':'M')
      near(+x,xs[i])
      near(+y,bottom-(v-lo)*scale)
      const [,left,centre]=points[j].d.match(/^M([\d.]+) ([\d.]+)a/)
      near(+left+4,+x)
      near(+centre,+y)
      ys[slot][i]=+centre
      j++
      dots++
    }
  }
  for(const [i,margin] of expected.entries()){
    if(margin===null){assert(ys[0][i]===undefined||ys[1][i]===undefined);continue}
    near(ys[0][i]-ys[1][i],margin*scale)
    margins++
  }
  charts++
}
console.log({charts,dots,margins})
