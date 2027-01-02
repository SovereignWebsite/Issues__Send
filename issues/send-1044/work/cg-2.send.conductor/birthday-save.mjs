// node birthday-save.mjs path/to/birthday/page.mjs
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { runInNewContext } from 'node:vm'

const original = readFileSync(process.argv[2], 'utf8')
assert.equal(createHash('sha256').update(original).digest('hex'),
    '486e9e71b35bb037b706b841433ee4b1c00280618ac8b407a68f94e0e3b3c5c4', 'Expected #1423 at 21f2b029')

// Keep the snapshot belonging to each Save. Give the status line to the
// latest action, and label a save completed across an edit explicitly.
const earlier = ['Saved the earlier picture. Save again to include your changes.',
    'A imagem anterior foi guardada. Guarda de novo para incluir as alterações.']
const trial = original
    .replace('const EN = {', 'const EN = { earlier: ' + JSON.stringify(earlier[0]) + ',')
    .replace('const PT = {', 'const PT = { earlier: ' + JSON.stringify(earlier[1]) + ',')
    .replace('const soon = () => { quiet()', 'let edit = 0, action = 0\nconst soon = () => { ++edit; quiet()')
    .replace(/^const now = .*$/m, [
        'const now = f => e => sure(() => {',
        '    const id = ++action, version = edit',
        '    quiet()',
        '    const report = (text, changed) => {',
        '        if (id === action && (edit === version || changed)) tell(edit === version ? text : changed)',
        '    }',
        "    f(report).catch(() => report(say('wrong'), say('wrong')))",
        '}, e.currentTarget)'
    ].join('\n'))
    .replaceAll('now(async () =>', 'now(async report =>')
    .replace("tell(say('saved', T.file))", "report(say('saved', T.file), say('earlier'))")
    .replace("tell(say('sendsays'", "report(say('sendsays'")

// Supply the DOM, drawing and asynchronous PNG callback without any I/O.
function open(code, pt) {
    const nodes = {}, pending = [], clicks = []
    class Node {
        events = {}
        classList = { add() {}, remove() {} }
        append() {}
        replaceChildren() {}
        focus() {}
        select() {}
        setAttribute() {}
        addEventListener(kind, fn) { this.events[kind] = fn }
        click() {
            if (this.download) clicks.push([this.download, this.href.snapshot])
            else this.events.click({currentTarget:this})
        }
        getContext() { return {drawImage() {}} }
        toBlob(done) { pending.push({done, snapshot:this.snapshot}) }
    }
    const get = id => nodes[id] ??= new Node()
    get('name').value = 'Tilda'
    get('line').value = 'Happy birthday'
    get('candles').value = '5'
    runInNewContext(code.replace(/^import .*$/gm, ''), {
        document:{getElementById:get, createElement:() => new Node(), documentElement:{}, querySelectorAll:()=>[]},
        location:{search:pt ? '?lang=pt' : ''}, URLSearchParams,
        URL:{createObjectURL:b => b}, setTimeout(){}, requestAnimationFrame:()=>1, cancelAnimationFrame(){},
        LOVES:['garden','sea','stars'], scene(){}, letters:async()=>{},
        write(c, name, line){c.snapshot = [name, line, get('candles').value]}
    })
    const change = (id, value) => {get(id).value = value; get(id).events.input()}
    change('name', 'Pip')
    return {
        clicks, change, status:()=>get('told').textContent, press:id=>get(id).click(),
        finish:async (i, fail=false) => {
            const {done, snapshot} = pending[i]
            done(fail ? null : {snapshot, size:1234})
            await new Promise(resolve => setImmediate(resolve))
        }
    }
}

for (const pt of [false,true]) for (const code of [original,trial]) {
    const fixed = code === trial, file = pt ? 'aniversario.png' : 'birthday.png'
    const saved = (pt ? 'Guardado: ' : 'Saved: ') + file
    const first = ['Pip', pt ? 'Parabéns' : 'Happy birthday', '5']
    const start = () => open(code, pt)
    const control = start()
    control.press('save')
    await control.finish(0)
    assert.equal(control.status(), saved)
    assert.deepEqual(control.clicks, [[file,first]])

    for (const [id,value] of [['name','Zup'],['line','Olá'],['candles','6']]) {
        const p = start()
        p.press('save')
        p.change(id,value)
        await p.finish(0)
        assert.deepEqual(p.clicks, [[file,first]])
        assert.equal(p.status(), fixed ? earlier[Number(pt)] : saved)
        p.press('save')
        await p.finish(1)
        const second = first.with(['name','line','candles'].indexOf(id),value)
        assert.deepEqual(p.clicks, [[file,first],[file,second]])
        assert.equal(p.status(), saved)
    }
    for (const fail of [false,true]) {
        const p = start()
        p.press('save')
        p.change('name','Zup')
        p.press('send')
        await p.finish(1)
        const message = p.status()
        assert.match(message, /2 KB/)
        await p.finish(0,fail)
        assert.equal(p.status() === message, fixed)
        assert.deepEqual(p.clicks, fail ? [] : [[file,first]])
    }
    const failed = start()
    failed.press('save')
    await failed.finish(0,true)
    assert.match(failed.status(), /could not|não conseguiu/)
    assert.deepEqual(failed.clicks, [])
    console.log(pt ? 'PT' : 'EN', fixed ? 'trial' : 'original', '7 cases as expected')
}
