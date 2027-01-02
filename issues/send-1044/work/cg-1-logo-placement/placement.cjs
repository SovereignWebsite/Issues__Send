// Node 24. Synthetic measurements only. No actual artwork or model.
const assert = require('node:assert/strict')
const path = require('node:path')
const {pathToFileURL} = require('node:url')
const target = path.resolve(process.argv[2] ||
  path.join(__dirname, '../../..', 'send-1160/work/cl-2.send.openrouter/logo.mjs'))

// Capture the calls on each canvas separately. Return two representative
// opaque samples for the requested area. This does not rasterise anything.
function canvas() {
  const calls = []
  let source
  const context = {
    drawImage(item, ...args) { source = item; calls.push(['draw', item, ...args]) },
    getImageData() {
      const grey = source.grey
      return {data: [grey,grey,grey,255, grey,grey,grey,255]}
    },
    beginPath() {}, fill() {},
    roundRect(...args) { calls.push(['card', ...args]) },
    fillRect(...args) { calls.push(['strip', ...args]) },
    fillText(...args) { calls.push(['label', ...args]) }
  }
  return {calls, getContext(kind) { assert.equal(kind, '2d'); return context }}
}
function inside([x,y,w,h], width, height) {
  assert(x > 0 && y > 0 && w > 0 && h > 0 && x+w < width && y+h < height,
    'Keep the entire logo and its backing inside the picture')
}
function measure(finish, picture, logo, corner, mark) {
  const {width:w, height:h} = picture
  const out = finish(picture, {logo, corner, mark})
  const {calls,width,height} = out.canvas
  assert.equal(width,w)
  assert.deepEqual(calls[0], ['draw',picture,0,0])
  const find = kind => calls.filter(c => c[0] === kind)
  assert.equal(find('strip').length, Number(!!mark))
  assert.equal(find('label').length, Number(!!mark))
  if (mark) {
    assert(height > h)
    assert.deepEqual(find('strip')[0], ['strip',0,h,w,height-h])
    const [,label,x,y,max] = find('label')[0]
    assert.equal(label,mark)
    assert(y > h && y < height && x > 0 && max > 0 && x+max <= w)
  } else assert.equal(height,h)
  const card = !!logo && logo.grey === picture.grey
  assert.equal(out.card,card)
  assert.equal(find('card').length, Number(card))
  assert.equal(find('draw').length,logo ? 2 : 1)
  if (!logo) return
  const [,item,x,y,lw,lh] = calls.at(-1)
  assert.equal(item,logo)
  inside([x,y,lw,lh],w,h)
  assert(corner.endsWith('left') ? x+lw < w/2 : x > w/2, 'horizontal corner')
  assert(corner.startsWith('top') ? y+lh < h/2 : y > h/2, 'vertical corner')
  assert(Math.abs(lw/lh - logo.width/logo.height) < 1e-8, 'aspect ratio')
  assert(lw <= w*0.16+1e-8 && lh <= h*0.12+1e-8)
  if (card) {
    const [,a,b,c,d] = find('card')[0]
    inside([a,b,c,d],w,h)
    assert(a<x && b<y && a+c>x+lw && b+d>y+lh, 'backing surrounds logo')
  }
  return [x,y,lw,lh]
}
async function run() {
  const {finish} = await import(pathToFileURL(target).href)
  global.document = {createElement(tag) { assert.equal(tag,'canvas'); return canvas() }}
  let cases=0, controls=0
  for (const [width,height] of [[1280,720],[900,900],[800,1000]]) {
    const picture = Object.freeze({width,height,grey:245})
    for (const mark of ['', 'Club sample']) {
      measure(finish,picture,null,'top-left',mark)
      controls++
    }
    for (const corner of ['top-left','top-right','bottom-left','bottom-right'])
    for (const [width,height] of [[80,80],[300,50],[50,300]])
    for (const grey of [20,245]) {
      const logo = Object.freeze({width,height,grey})
      const plain = measure(finish,picture,logo,corner,'')
      const marked = measure(finish,picture,logo,corner,'Club sample')
      assert.deepEqual(marked,plain,'The footer must not move the logo')
      cases+=2
    }
  }
  console.log('passed',cases,'logo placements and',controls,'no-logo controls')
}
run().catch(e => { console.error(e); process.exitCode=1 })
