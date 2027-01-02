// node workshop-filter-focus.mjs ORIGINAL_DIRECTORY PATCHED_DIRECTORY
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { runInNewContext } from 'node:vm'

const dirs = process.argv.slice(2)
assert.equal(dirs.length, 2)
for (const [trial, dir] of dirs.entries()) for (const lang of ['en', 'pt']) {
    globalThis.location = 'https://example.invalid/?lang=' + lang
    const words = await import(pathToFileURL(resolve(dir, 'words.mjs')).href + '?' + lang)
    assert.equal(words.lang, lang)
    const src = readFileSync(resolve(dir, 'page.mjs'), 'utf8')
    assert.ok(src.includes('await letters(); await drawings(); start()'))
    const line = start => {
        const found = src.split('\n').find(x => x.startsWith(start))
        assert.ok(found, start)
        return found
    }
    const document = { activeElement: null, createElement: tag => new Part(tag) }
    class Part {
        constructor(tag) { this.tag = tag; this.children = []; this.dataset = {} }
        append(...xs) { this.children.push(...xs.filter(x => x instanceof Part)) }
        replaceChildren(...xs) {
            if (this.contains(document.activeElement)) document.activeElement = null
            this.children = []
            this.append(...xs)
        }
        all() { return [this, ...this.children.flatMap(x => x.all())] }
        contains(x) { return this.all().includes(x) }
        querySelectorAll(s) { assert.equal(s,'[data-k]'); return this.all().filter(e => e.dataset.k) }
        querySelector(s) { assert.equal(s,'button,a'); return this.all().find(e => ['button','a'].includes(e.tag)) }
        focus() { document.activeElement = this }
    }
    const roots = new Map()
    function $(id) {
        if (!roots.has(id)) roots.set(id, new Part('div'))
        return roots.get(id)
    }
    const env = {
        $, document, T: words.T, lang, have: null, unfolded: false, photo: null,
        brought: { text: '' }, textTurn: 0, photoTurn: 0,
        EXAMPLES: [
            { id: 'cake', title: 'Cake', job: 'card', need: 'name' },
            { id: 'photo', title: 'Portrait', need: 'photo' },
            { id: 'story', title: 'Story', need: 'text' }
        ],
        WORKS: ['photo','text','table','voice'].map(need => ({ id: need, need, price: need === 'voice' ? '2 cents' : '', href: need + '/', title: need })),
        COMING: [{ need: 'voice', title: 'Voice' }],
        price: () => '', showing: () => null, tell() {}
    }
    const code = ['const el =', 'const p =', 'function put(', 'const HAVE =', 'const toggle =', 'const LEAD ='].map(line)
    code.push(src.slice(src.indexOf('function start()'), src.indexOf('// A later file')))
    runInNewContext(code.join('\n'), env)
    env.start()
    const chips = () => $('have').all().filter(e => e.tag === 'button')
    const gallery = () => $('gallery').all()
    const articles = () => gallery().filter(e => e.tag === 'article').map(e => e.id).sort()
    const full = articles()
    assert.equal(full.length, 7)
    const expected = { photo: ['like-photo','tool-photo'], text: ['like-story','tool-text'], voice: ['tool-voice'], table: ['tool-table'] }
    for (const [i, need] of Object.keys(expected).entries()) for (const on of [true,false]) {
        const before = chips()[i]
        before.focus()
        before.onclick()
        assert.equal(document.activeElement, chips()[i])
        assert.equal(chips()[i].textContent, words.T(before.dataset.k))
        assert.deepEqual(chips().map(x => x.ariaPressed), Object.keys(expected).map(k => String(on && k === need)))
        assert.deepEqual(articles(), on ? expected[need] : full)
        assert.equal($('coming').hidden, !(on && need === 'voice'))
    }
    for (const find of [
        () => gallery().find(e => e.tag === 'summary'),
        () => gallery().find(e => e.href === (lang === 'pt' ? 'table/?lang=pt' : 'table/'))
    ]) {
        const before = find()
        before.focus()
        env.start() // same rebuild as after the drawings finish
        assert.ok(find() && find() !== before)
        assert.equal(document.activeElement, trial ? find() : gallery().find(e => e.tag === 'button'))
    }
    console.log(lang, trial ? 'trial' : 'original', '8 filter changes passed, 2 redraws:', trial ? 'focus retained' : 'moved to first card')
}
