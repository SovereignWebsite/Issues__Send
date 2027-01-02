// node deck-retry.mjs path/to/page.mjs path/to/words.mjs [--keyboard]
// Pass --keyboard with Playwright and Chromium for the isolated Tab and Enter check.
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'

function read(index,...hashes) {
    const text = readFileSync(process.argv[index],'utf8')
    assert.ok(hashes.includes(createHash('sha256').update(text).digest('hex')), 'Use #1430 at c021475e or 5c6639a1')
    return text
}
const page = read(2,'179c300af75de40417160915bbda5248c3db26f729fe6115728fee8b71c7470e')
const words = read(3,'3bfb7a8ce689d0402ad0c7e636c6735428b69df555da7051e6b175796250fd5c',
    'eac154cdcdd2c35037f2bad68d6e049d143897eaa8fa6a315eb53fb0be484f56')

// Suggested edits in memory. Keep the price expression, and leave the
// untouched first-page offer and the action handler alone.
const revisedPage = page.replace("left === 1 ? 'the last one'",
    "left === 1 && begun ? 'page ' + (v.pages.findIndex(x => !x.raw) + 1) : left === 1 ? 'the last one'")
const revisedWords = words
    .replace('PARTS = [',()=> 'PARTS = [\n    [`^Make page (\\\\d+), about ${P}$`, (n, price) => `Fazer a página ${n}, cerca de ${T(price)}`],'
    )
    .replace('n ? `as outras ${n}` : T(a)',"n ? (a.startsWith('the missing') ? `as ${n} páginas em falta` : `as outras ${n}`) : T(a)")

function handlers(code, translations, language) {
    const lines = code.split('\n')
    const defs = ['const cents =', 'const missing =','const started =']
        .map(prefix=>lines.find(line=>line.startsWith(prefix))).join('\n')
    const expression = code.match(/button\(`Make .*?`, \(\) => rest\(v\), \{ main: true, k: 'rest' \}\)/)[0]
    const rest = code.slice(code.indexOf('function rest(v)'),code.indexOf('function again(v, x)'))
    const localize = new Function('location','URL', translations.replaceAll('export ','') + '\nreturn T')
        ('https://example.invalid/?lang='+language,URL)
    return new Function('T', 'ask','dear', defs + '\n' + rest + '\n' + [
        'const press = f=>f({aborted:false}), show=()=>{}, news=()=>{}, word=()=>"refused"',
        'const button=(text,press,options)=>({text:T(text),press,options})',
        'function action(v){const left=missing(v).length, begun=started(v);return '+expression+'}',
        'return {label:v=>action(v).text,rest,action}'
    ].join('\n'))(localize,async (_,x)=>{
        queue.push(x.number)
        if (x.refuse) throw {ours:true,stops:false}
        x.raw=true
    }, usd=>{cost=usd;return false})
}
const queue=[]
let cost
const deck = (size, gaps, usd=.04) => ({
    model:{usd},
    pages:Array.from({length:size},(_,i)=>({number:i+1,raw:!gaps.includes(i+1)}))
})
for (const lang of ['en','pt']) {
    const pt = lang==='pt'
    const before=handlers(page,words,lang), after=handlers(revisedPage,revisedWords,lang)
    const v=deck(3,[2,3])
    assert.equal(before.label(v),after.label(v))
    v.pages[1].refuse=true
    queue.length=0
    await before.rest(v)
    assert.deepEqual(queue,[2,3])
    assert.deepEqual(v.pages.map(x=>x.raw),[true,false,true])
    assert.equal(before.label(v),pt?'Fazer a última, cerca de 4 cêntimos':'Make the last one, about 4 cents')
    console.log(lang, before.label(v),'→',after.label(v))
    queue.length=0
    await before.rest(v)
    assert.deepEqual(queue,[2])

    let single=0
    for (let length=2;length<=6;length++) for(let n=2;n<=length;n++) {
        const d=deck(length,[n])
        d.pages[n-1].fault='refused'
        assert.equal(after.label(d),pt?'Fazer a página '+n+', cerca de 4 cêntimos':'Make page '+n+', about 4 cents')
        queue.length=0
        await after.action(d).press()
        assert.deepEqual(queue,[n])
        assert.equal(cost,.04)
        single++
    }
    const two=deck(4,[2,4])
    assert.equal(after.label(two),pt?'Fazer as 2 páginas em falta, cerca de 8 cêntimos':'Make the missing 2, about 8 cents')
    queue.length=0
    await after.action(two).press()
    assert.deepEqual(queue,[2,4])
    assert.equal(cost,.08)
    for (let length=2;length<=6;length++) {
        const first=deck(length,Array.from({length:length-1},(_,i)=>i+2))
        assert.equal(after.label(first),before.label(first))
    }
    console.log(lang, single,'single gaps, two separate gaps, five unchanged initial offers passed')
}

// Optional keyboard replay on an isolated native button. Only the label
// and callback come from the trial. No workshop page or network needed.
if (process.argv.includes('--keyboard')) {
    const {createRequire} = await import('node:module')
    const {chromium} = createRequire(import.meta.url)('playwright')
    const browser = await chromium.launch()
    try {
        for (const width of [390,1280]) for (const lang of ['en','pt']) {
            const screen = await browser.newPage({viewport:{width,height:740},offline:true})
            try {
                const trial=handlers(revisedPage,revisedWords,lang)
                let action, presses
                await screen.exposeFunction('activate',async()=>{ presses++; await action.press() })
                for (const gaps of [[2],[2,4]]) {
                    const sample=deck(gaps.length+2,gaps)
                    action=trial.action(sample)
                    assert.equal(action.options.k,'rest')
                    presses=queue.length=0
                    cost=undefined
                    await screen.goto('about:blank')
                    await screen.setContent('<!doctype html><button type="button"></button>')
                    await screen.evaluate(({text,lang})=>{
                        document.documentElement.lang=lang
                        const b=document.querySelector('button')
                        b.textContent=text
                        b.onclick=async()=>{await window.activate(); b.dataset.done='yes'}
                    },{text:action.text,lang})
                    await screen.keyboard.press('Tab')
                    const b=screen.getByRole('button',{name:action.text,exact:true})
                    assert.ok(await b.evaluate(el=>document.activeElement===el))
                    await screen.keyboard.press('Enter')
                    await screen.locator('button[data-done=yes]').waitFor({timeout:3000})
                    assert.equal(presses,1)
                    assert.deepEqual(queue,gaps)
                    assert.equal(cost,gaps.length*.04)
                    console.log(lang,width,action.text,queue)
                }
            } finally { await screen.close() }
        }
    } finally { await browser.close() }
}
