// Node 24. Invented club balances. No browser, files from readers or network.
const assert = require('node:assert/strict')
const {pathToFileURL} = require('node:url')
const {resolve} = require('node:path')
const file = resolve(process.argv[2] ||
  __dirname + '/../../../send-1386/work/cl-2.send.openrouter/trial/draw.mjs')

// Give the planner deterministic text widths. Check shapes, not actual fonts.
global.document = {createElement(tag) {
  assert.equal(tag, 'canvas')
  return {getContext: () => ({measureText: s => ({width: [...s].length * 7})})}
}}
const point = /^M(-?[\d.]+) (-?[\d.]+)/
const tip = /Q(-?[\d.]+) (-?[\d.]+) /
function number(label, lang) {
  return Number(lang === 'pt' ? label.replace(',', '.') : label)
}
function verify(plot, values, lang, look) {
  const {shapes, spots, lying} = plot
  assert.equal(spots.length, values.length)
  const axis = lying ? 1 : 2
  // A tick consists of a grid line followed by the printed value.
  const ticks = []
  shapes.forEach((s,i) => {
    if (!s.d || !s.stroke) return
    const label = shapes[i+1].text
    const v = number(label,lang)
    assert(Number.isFinite(v))
    ticks.push({v, pos:Number(s.d.match(point)[axis])})
  })
  const zero = ticks.find(t => t.v === 0)
  assert(zero && ticks.length >= 2)
  const far = ticks.reduce((a,b) => Math.abs(a.v)>Math.abs(b.v) ? a : b)
  const scale = (far.pos-zero.pos)/far.v
  assert(lying ? scale>0 : scale<0)
  for(const t of ticks) assert(Math.abs(t.pos-zero.pos-scale*t.v)<0.025)
  const bars = shapes.filter(s => s.bar !== undefined)
  const expected = values.filter(v => v!==null && v!==0)
  assert.deepEqual(bars.map(s=>s.bar), expected)
  for (const [i,bar] of bars.entries()) {
    assert.equal(bar.fill,look.series[0])
    // The first quadratic control point lies on the outer end. The
    // initial move lies on the baseline for either direction of the bar.
    const start = Number(bar.d.match(point)[axis])
    const end = Number(bar.d.match(tip)[axis])
    assert(Math.abs(start-zero.pos)<0.01,'baseline')
    assert(Math.abs(end-zero.pos-scale*expected[i])<0.025,'bar extent')
  }
  const labels = shapes.filter(s=>s.fill===look.ink && s.size===12 &&
    s.text!==undefined && Number.isFinite(number(s.text,lang))).map(s=>s.text)
  const amounts=values.filter(v=>v!==null)
  const places=amounts.every(Number.isInteger)?0:2
  assert.deepEqual(labels,amounts.map(v=>{
    const text=v.toFixed(places)
    return lang==='pt'?text.replace('.',','):text
  }))
}
async function run() {
  const {plan,LIGHT,DARK}=await import(pathToFileURL(file).href)
  let cases=0, bars=0
  for (const lang of ['en','pt']) for(const width of [390,1280])
  for(const values of [[2,4,8,16,32],[-2,-4,-8,-16,-32],[-20,0,null,10,20],
    [0,0,0,0,0],[-1.25,0.5,0,1.75,null],[null,6,null,12,18]]) {
    const data={kind:'bars',names:['North quay','South quay','East quay','West quay','Old quay'],
      series:[{slot:0,values}]}
    let first
    for(const look of [LIGHT,DARK]){
      const plot=plan(data,{width,lang,look,title:'Club',names:['Balance']})
      assert.equal(Boolean(plot.lying),width===390)
      verify(plot,values,lang,look)
      const geometry=plot.shapes.map(({fill,stroke,...s})=>s)
      if(first)assert.deepEqual(geometry,first)
      first=geometry
      cases++
      bars+=plot.shapes.filter(s=>s.bar!==undefined).length
    }
  }
  console.log('passed',cases,'plots and',bars,'bar extents, labels and theme comparisons')
}
run().catch(e=>{console.error(e);process.exitCode=1})
