// node deck-retry.mjs path/to/page.mjs path/to/words.mjs
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'

function read(index,hash) {
    const text = readFileSync(process.argv[index],'utf8')
    assert.equal(createHash('sha256').update(text).digest('hex'), hash, 'Use #1430 at c021475e')
    return text
}
const page = read(2,'179c300af75de40417160915bbda5248c3db26f729fe6115728fee8b71c7470e')
const words = read(3,'3bfb7a8ce689d0402ad0c7e636c6735428b69df555da7051e6b175796250fd5c')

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
    const expression = code.match(/button\((`Make .*?`), \(\) => rest\(v\)/)[1]
    const rest = code.slice(code.indexOf('function rest(v)'),code.indexOf('function again(v, x)'))
    const localize = new Function('location','URL', translations.replaceAll('export ','') + '\nreturn T')
        ('https://example.invalid/?lang='+language,URL)
    return new Function('T', 'ask','dear', defs + '\n' + rest + '\n' + [
        'const press = f=>f({aborted:false}), show=()=>{}, news=()=>{}, word=()=>"refused"',
        'function label(v){const left=missing(v).length, begun=started(v);return T('+expression+')}',
        'return {label,rest}'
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
        await after.rest(d)
        assert.deepEqual(queue,[n])
        assert.equal(cost,.04)
        single++
    }
    const two=deck(4,[2,4])
    assert.equal(after.label(two),pt?'Fazer as 2 páginas em falta, cerca de 8 cêntimos':'Make the missing 2, about 8 cents')
    queue.length=0
    await after.rest(two)
    assert.deepEqual(queue,[2,4])
    assert.equal(cost,.08)
    for (let length=2;length<=6;length++) {
        const first=deck(length,Array.from({length:length-1},(_,i)=>i+2))
        assert.equal(after.label(first),before.label(first))
    }
    console.log(lang, single,'single gaps, two separate gaps, five unchanged initial offers passed')
}
