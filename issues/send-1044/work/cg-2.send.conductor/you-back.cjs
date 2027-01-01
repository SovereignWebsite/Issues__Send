// Node 24. Only run with the pinned offline drawing.
const fs = require('node:fs')
const assert = require('node:assert/strict')
const html = fs.readFileSync(process.argv[2], 'utf8').replace(/\r\n/g, '\n')
assert.equal(require('node:crypto').createHash('sha256').update(html).digest('hex'),
  'b664b7d295a4393a90038e0d1cde935bf0e137ddb0acd4f8822ee8fb91edb7ae',
  'Expected #1363 index.html at 3d3d75df')
const code = html.split('<script>')[1].split('</script>')[0]
const trial = code.replace(" if(/^day[123]$/.test(a))", ` // Only You can interrupt another panel in this drawing.
 if(a==='you' && s.panel!=='you')s.behind=s.panel
 if(s.panel==='you' && (a==='close'||a==='you')){
  s.panel=s.behind||''
  s.behind=''
  return 'you'
 }
 if(['home','send','day1','day2','day3'].includes(a))s.behind=''
 if(/^day[123]$/.test(a))`)
assert.notEqual(code, trial)

function check(source, revised) {
  const events = {}
  let focus
  const app = {querySelector(q) {
    if (q==='h1' ? this.innerHTML.includes('<h1') : this.innerHTML.includes(q.slice(1,-1)))
      return {focus(){focus=q}}
  }}
  const document = {
    getElementById:()=>app,
    documentElement:{classList:{toggle(){}},style:{setProperty(){}}},
    addEventListener(type, handler){events[type]=handler}
  }
  new Function('document',source)(document)
  const selector = a=>'[data-a="'+a+'"]'
  function press(a) {
    focus=null
    if (a==='Escape') events.keydown({key:a})
    else {
      assert(app.querySelector(selector(a)), a)
      events.click({target:{closest:()=>({dataset:{a}})}})
    }
    assert(focus)
  }
  let count=0, resumed=0, ordinary=0
  for(const lang of ['en-GB','pt']){
    if(lang==='pt')press('pt')
    for(const day of [1,2,3]) for(const page of ['home','send'])
      for(const simple of day===1?[false]:[false,true]){
        press('day'+day)
        press(page)
        if(simple)press('simple')
        assert.equal(document.documentElement.lang,lang)
        const base=app.innerHTML
        for(const action of ['google','tools','history','preview']){
          if(!app.querySelector(selector(action)))continue
          for(const leave of ['close','Escape','you']){
            press(action)
            const panel=app.innerHTML
            assert.notEqual(panel,base)
            press('you')
            assert(app.innerHTML.includes('Persona FB27'))
            press(leave)
            count++
            if(app.innerHTML===panel)resumed++
            assert.equal(app.innerHTML,revised?panel:base)
            assert.equal(focus,selector('you'))
            if(revised){
              press('Escape')
              assert.equal(focus,selector(action))
              assert.equal(app.innerHTML,base)
            }
          }
        }
        for(const leave of ['close','Escape','you']){
          press('you')
          press(leave)
          assert.equal(app.innerHTML,base)
          assert.equal(focus,selector('you'))
          ordinary++
        }
      }
  }
  // A deliberate navigation must abandon the interrupted panel.
  for(const next of ['home','send','day2']){
    press('day1'); press('send'); press('preview'); press('you')
    press(next)
    const chosen=app.innerHTML
    assert(!app.querySelector(selector('close')))
    press('you'); press('Escape')
    assert.equal(app.innerHTML,chosen)
  }
  // Language and theme changes should survive both returns.
  press('day1'); press('send'); press('preview'); press('you')
  press('pt'); press('dark'); press('tone'); press('close')
  assert.equal(document.documentElement.lang,'en-GB')
  if(revised){
    assert(app.innerHTML.includes('Anyone with this picture'))
    press('close')
    assert.equal(focus,selector('preview'))
  }
  assert(app.innerHTML.includes('Colour · Amber'))
  assert(app.innerHTML.includes('>Light</button>'))
  console.log(revised?'Trial':'Original', resumed+'/'+count,'interrupted panels restored,',ordinary,'direct returns passed')
}
check(code,false)
check(trial,true)
