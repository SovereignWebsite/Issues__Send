// Node 24 + pdftotext. Run with the #1434 index.html as argument.
// The source stays unchanged. Only the PDF writer and text helpers run.
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'

const html=readFileSync(process.argv[2],'utf8')
assert.equal(createHash('sha256').update(html).digest('hex'),
    'eb577ce12267876c07678759b2db1ec20c26370622858fd541423642ca73cf23','Use #1434 at 48698060')
const helper=name=>html.split('\n').find(l=>l.startsWith('  function '+name+'('))
const original=html.slice(html.indexOf('  function pdf(pages)'),html.indexOf('  /* the bar:'))
const trial=original
    .replace('function pdf(pages)', 'function pdf(pages, countOnly)')
    .replace('var objs = [], kids = [];','var objs = [], kids = [], streams = [];')
    .replace('if (y < 72) return;',String.raw`if (y < 72) { streams.push(st + 'ET'); st = 'BT\n'; y = 780; }`)
    .replace("      st += 'ET';",[
        "      streams.push(st + 'ET');",
        "    });",
        "    if (countOnly) return streams.length;",
        "    streams.forEach(function (st) {"
    ].join('\n'))
if(process.argv[3]){
    const patched=readFileSync(process.argv[3],'utf8')
    assert.equal(patched.slice(patched.indexOf('  function pdf('),patched.indexOf('  /* the bar:')),trial)
    assert.ok(patched.includes('var n = pdf(st.fromDeck ? sheets(st.md) : [st.md], true);'))
    console.log('Patched writer matches the trial and the preview uses its count')
}
function load(source,pt) {
    const deck=html.slice(html.indexOf('  function deckPages('),html.indexOf('  function sheets('))
    return new Function('tt', [helper('lines'),deck,helper('sheets'),source,
        'return {pdf, deck: text=>sheets(deckPages(text))}'].join('\n'))((en,portuguese)=>pt?portuguese:en)
}
async function extract(blob) {
    const input=Buffer.from(await blob.arrayBuffer())
    const text=execFileSync('pdftotext',['-enc','UTF-8','-','-'],{input,encoding:'utf8'})
    return text.trimEnd().split('\f').map(p=>p.trim().split(/\n+/).map(x=>x.trim()))
}
for(const pt of [false,true]){
    const old=load(original,pt), fixed=load(trial,pt)
    const lang=pt?'PT':'EN'
    const words=pt?'Oficina de verão':'Summer workshop'
    const entries=n=>Array.from({length:n},(_,i)=>words+' '+String(i+1).padStart(3,'0'))
    for(const n of [6,36,37,48,72,73]) {
        const expected=entries(n), pages=[expected.join('\n')]
        const a=await extract(old.pdf(pages)), b=await extract(fixed.pdf(pages))
        assert.deepEqual(a.flat(),expected.slice(0,36))
        assert.deepEqual(b.flat(),expected)
        assert.equal(fixed.pdf(pages,true),b.length)
        assert.equal(b.length,Math.ceil(n/36))
        console.log(lang,n,'entries, saved before',a.flat().length,'after',b.flat().length,'pages',b.length)
    }
    // A single wrapping paragraph must continue too.
    const para=entries(160).join(' ')
    const long=await extract(fixed.pdf([para]))
    assert.equal(long.flat().join(' '),para)
    assert.equal(long.length,fixed.pdf([para],true))
    // Check the author's deck transformation and its explicit page breaks.
    const notes=entries(6).join('\n')
    const slides=old.deck(notes)
    const six=await extract(old.pdf(slides))
    assert.equal(six.length,6)
    assert.deepEqual(await extract(fixed.pdf(slides)),six)
    assert.equal(fixed.pdf(slides,true),6)
    slides[1]+='\n'+entries(48).join('\n')
    const seven=await extract(fixed.pdf(slides))
    assert.equal(seven.length,7)
    assert.equal(fixed.pdf(slides,true),7)
    assert.deepEqual(seven.slice(3),six.slice(2))
    assert.deepEqual(seven.slice(1,3).flat(),[...six[1],...entries(48)])
    console.log(lang,'wrapped paragraph, six slides and overflowing slide 2 passed')
}
