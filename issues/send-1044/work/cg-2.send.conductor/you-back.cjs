// Node 24. Only run with the pinned offline drawing.
const fs = require('node:fs')
const assert = require('node:assert/strict')
const html = fs.readFileSync(process.argv[2], 'utf8').replace(/\r\n/g, '\n')
const digest = require('node:crypto').createHash('sha256').update(html).digest('hex')
const original = digest==='b664b7d295a4393a90038e0d1cde935bf0e137ddb0acd4f8822ee8fb91edb7ae'
assert(original || digest==='94895e8b046113a83a40dc8ca96fded11316d5e64cc56920c228ad5db1ff6d84',
  'Expected #1363 index.html at 3d3d75df or 5e72dc04')
const code = html.split('<script>')[1].split('</script>')[0]
const restored = original ? code.replace(" if(/^day[123]$/.test(a))", ` // Only You can interrupt another panel in this drawing.
 if(a==='you' && s.panel!=='you')s.behind=s.panel
 if(s.panel==='you' && (a==='close'||a==='you')){
  s.panel=s.behind||''
  s.behind=''
  return 'you'
 }
 if(['home','send','day1','day2','day3'].includes(a))s.behind=''
 if(/^day[123]$/.test(a))`) : code

// Describe Back with the visible text of the current preview only.
const trial = restored
 .replace('<h1 tabindex="-1">\'+panels[p][0]', '<h1 id="sample" tabindex="-1">\'+panels[p][0]')
 .replace('</h1><p>\'+panels[p][1]', '</h1><p id="notice">\'+panels[p][1]')
 .replace("b('close','Back','Voltar')", `(p==='preview'
   ? '<button type="button" data-a="close" aria-describedby="sample notice">'+t('Back','Voltar')+'</button>'
   : b('close','Back','Voltar'))`)
assert.notEqual(restored,trial)

function expected(pt,film){
 if(film)return pt?'Bay.mp4 · 24 MB Exemplo do Drive. Nenhum ficheiro escolhido ou partilhado.':
  'Bay.mp4 · 24 MB Drive example. No file selected or shared.'
 return pt?'Até já na baía! Quem tiver esta imagem poderá ler a mensagem.':
  'See you by the bay! Anyone with this picture could read the greeting.'
}
function description(markup){
 const tag=markup.match(/<button [^>]*data-a="close"[^>]*>/)?.[0]
 const refs=tag?.match(/aria-describedby="([^"]+)"/)?.[1]
 if(!refs)return ''
 return refs.split(' ').map(id=>{
  const parts=markup.split(' id="'+id+'"')
  assert.equal(parts.length,2)
  return parts[1].match(/^[^>]*>([^<]+)/)[1]
 }).join(' ')
}

function check(source, revised, linked) {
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
  let count=0, resumed=0, ordinary=0, previews=0, described=0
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
            assert.equal(description(app.innerHTML),'')
            press(leave)
            count++
            if(app.innerHTML===panel)resumed++
            assert.equal(app.innerHTML,revised?panel:base)
            assert.equal(focus,selector('you'))
            const text=description(app.innerHTML)
            if(action==='preview'){
              previews++
              if(text)described++
            }
            assert.equal(text,linked&&action==='preview'?expected(lang==='pt',day===3&&!simple):'')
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
    assert.equal(description(app.innerHTML),linked?expected(false,false):'')
    press('close')
    assert.equal(focus,selector('preview'))
  }
  assert(app.innerHTML.includes('Colour · Amber'))
  assert(app.innerHTML.includes('>Light</button>'))
  console.log(linked?'Trial':original?'3d3d75df':'5e72dc04', resumed+'/'+count,'panels restored,',
    described+'/'+previews,'preview descriptions,',ordinary,'direct returns passed')
}
check(code,!original,false)
check(trial,true,true)

async function browserCheck(){
 const browser=await require('playwright').chromium.launch()
 try{
  for(const width of [390,1280])for(const pt of [false,true]){
   const page=await browser.newPage({offline:true,viewport:{width,height:800}})
   await page.setContent(html.replace(code,()=>trial))
   const ax=await page.context().newCDPSession(page)
   const click=a=>page.click('[data-a="'+a+'"]')
   if(pt)await click('pt')
   for(const day of [1,3]){
    await click('day'+day);await click('send');await click('preview')
    await click('you');await click('close')
    assert.equal(await page.evaluate(()=>document.activeElement.dataset.a),'you')
    await page.keyboard.press('Tab')
    assert.equal(await page.evaluate(()=>document.activeElement.dataset.a),'close')
    const {nodes}=await ax.send('Accessibility.getFullAXTree')
    const back=nodes.find(n=>n.role?.value==='button'&&n.properties?.some(p=>p.name==='focused'&&p.value.value))
    assert.equal(back?.name?.value,pt?'Voltar':'Back')
    assert.equal(back?.description?.value,expected(pt,day===3))
   }
   await page.close()
  }
  console.log('Chromium checked eight preview descriptions')
 }finally{await browser.close()}
}
if(process.argv.includes('--browser'))browserCheck().catch(e=>{console.error(e);process.exitCode=1})
