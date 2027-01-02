// Run beside island-comparison.html with Node 24. No browser or network.
const fs = require('node:fs')
const assert = require('node:assert/strict')
const vm = require('node:vm')
const html = fs.readFileSync(require('node:path').join(__dirname, 'island-comparison.html'), 'utf8')
const script = html.split('<script>')[1].split('</script>')[0]

function open(pt, job) {
  const fields = {}, events = {}
  const doc = { documentElement:{}, addEventListener(k,f){ events[k]=f },
    getElementById(id){ return fields[id] ?? null } }
  const put = (id,value='') => fields[id] = {value,focus(){}}
  put('bar')
  put('status')
  let page
  fields.app = {set innerHTML(text) {
    page = text
    for (const id of ['caption','words','colour','zoom','change','preview','summary','heading','lang','send']) delete fields[id]
    // Only model the fields that this drawing actually renders.
    for (const [,id] of (fields.bar.innerHTML+text).matchAll(/ id="([^"]+)"/g)) put(id)
    if (!fields.caption) return
    fields.caption.value=text.match(/id="caption"[^>]* value="([^"]*)"/)[1]
    fields.words.value=text.match(/<textarea[^>]*>([^<]*)/)[1]
    for (const id of ['colour','zoom']) if(fields[id]){
      const block=text.split('id="'+id+'">')[1].split('</select>')[0]
      fields[id].value=(block.match(/value="([^"]+)" selected/)||block.match(/value="([^"]+)"/))[1]
    }
  }}
  const location={hash:'#'+job, search:pt?'?pt':''}
  const window={addEventListener:doc.addEventListener}
  const api=vm.runInNewContext(script+'\n;({keys,get total(){return historyList.length},get cost(){return left},get current(){return currentV()}})', {document:doc,window,location})
  function click(id) {
    assert.ok(fields[id],id)
    events.click({target:{closest:()=>({id})}})
  }
  return {fields,click,api,get page(){return page},get language(){return doc.documentElement.lang}}
}

for (const pt of [false,true]) {
  const jobs=open(pt,'birthday').api.keys
  assert.equal(jobs.length,10)
  for (const job of jobs) {
    const u=open(pt,job), f=u.fields, budget=u.api.cost
    const defaults=[f.caption.value,f.words.value]
    const other=open(!pt,job).fields
    u.click('lang')
    assert.deepEqual([f.caption.value,f.words.value],[other.caption.value,other.words.value])
    u.click('lang')
    assert.deepEqual([f.caption.value,f.words.value],defaults)
    const edits={caption:'Zé & Lia',words:'Cais\nBarco\nIlha\nLuz',colour:'1',change:'Farol'}
    if (job==='crop') edits.zoom='1.45'
    for(const [id,value] of Object.entries(edits)) f[id].value=value
    u.click('lang')
    assert.equal(u.language,pt?'en-GB':'pt-PT')
    for(const [id,value] of Object.entries(edits)) assert.equal(f[id].value,value,job+' '+id)
    assert.ok(f.preview.innerHTML.includes('Zé &amp; Lia'))
    assert.equal(u.api.total,1)
    u.click('send')
    assert.equal(u.api.total,2)
    assert.equal(u.api.current.caption,edits.caption)
    assert.equal(u.api.current.words,edits.words)
    assert.equal(u.api.current.colour,1)
    if(job==='crop') assert.equal(u.api.current.zoom,1.45)
    u.click('lang')
    assert.ok(u.page.includes('Zé &amp; Lia'))
    assert.equal(u.api.total,2)
    assert.equal(u.api.cost,budget)
  }
  console.log(pt?'PT → EN':'EN → PT',jobs.length,'starts, defaults, unsaved edits, review and budget passed')
}
