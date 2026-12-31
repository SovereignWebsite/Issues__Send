// #1164. Run node --test /path/to/recheck.mjs from the trusted site source root.
// Exercises only the local presentation code. No file contents, keys, storage or services.
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { test } from 'node:test'
import assert from 'node:assert/strict'

const read = path => readFileSync('website/' + path, 'utf8')
const send = read('assets/app/send.js'), picture = read('assets/app/picture-file.js')
const form = read('parts/send.html'), pt = JSON.parse(read('lang/pt/send-box.json'))
const afterSteps = read('assets/app/after-steps.js')
const slice = (src, start, end) => {
    const i = src.indexOf(start), j = src.indexOf(end, i)
    assert.ok(i >= 0 && j > i, 'check the source boundaries')
    return src.slice(i, j)
}
function h(tag, props, ...children) {
    const classes = new Set((props.class || '').split(' '))
    const node = { tag, ...props, children,
        classList: { toggle: (s, on) => on ? classes.add(s) : classes.delete(s), add: s => classes.add(s), remove: s => classes.delete(s), contains: s => classes.has(s) },
        querySelector(s) {
            if (s === '#' + this.id) return this
            for (const child of children) {
                const found = child?.querySelector?.(s)
                if (found) return found
            }
        }
    }
    return node
}
const button = (text, onclick, kind = 'secondary', props = {}) => h('button', { ...props, onclick, class: 'btn ' + kind }, text)

test('1. Offer the pair beside the warning only for a file picture open to anyone', () => {
    const src = slice(send, "    $('#goes').textContent = pic ?", "    if (noKey) $('#goes')")
    function draw(o = {}) {
        const pair = { click() { this.chosen = true }, focus() { this.focused = true }, disabled: !!o.disabled }
        const more = {}, goes = { append(space, control) { this.control = control } }
        const ctx = { pic: true, open: true, files: [{}], busy: false, job: {}, whoChosen: false,
            $: sel => sel === '#goes' ? goes : sel === 'input[name=who][value=pair]' ? pair : null,
            more, button, ...o }
        runInNewContext(src, ctx, { timeout: 500 })
        return { ctx, goes, more, pair }
    }
    const { ctx, goes, more, pair } = draw()
    assert.match(goes.textContent, /Anyone who has this picture/)
    assert.equal(goes.control?.id, 'choose-pair')
    assert.equal(pt[goes.control.children[0]], 'Duas imagens, para duas conversas diferentes')
    assert.ok(!pair.chosen)
    goes.control.onclick()
    assert.ok(more.open && pair.chosen && pair.focused && ctx.whoChosen)
    for (const o of [{ job: { decided: 'what who to' } }, { open: false }, { busy: true }, { files: [] }, { disabled: true }])
        assert.equal(draw(o).goes.control, undefined)
})

test('2. The one-person choice says who supplied the key', () => {
    const label = form.match(/name="who" value="person"><span>(.*?) <small>/)?.[1]
    assert.equal(label, 'Only one person, who gave you their key')
    assert.equal(pt[label], 'Só uma pessoa, que te deu a sua chave')
})

test('3. Both save orders need both pictures before completion', async () => {
    const sent = slice(afterSteps, 'const sentIt =', '\n')
    const controls = slice(picture, 'const sentOne =', '    const shown =')
    const key = slice(picture, 'let keyTaken =', 'const who = made.key')
    function run(pair) {
        const calls = [], steps = { now: 1, to(n) { this.now = n } }
        const main = button('Save the picture', null, '', { id: 'give-save', focus() { calls.push('first') } })
        const context = { made: { key: pair ? { file: { name: 'example.png' } } : null }, h, button, steps,
            URL: { createObjectURL: () => 'example' }, row: b => h('p', {}, b), did: {}, buttons: h('p', {}, main),
            saveAs: () => {}, status: () => {}, file: {}, NAME: 'example.png', heading: { focus() {} },
            given: () => { if (steps.now === 1) steps.to(2) }, CustomEvent: class {},
            document: { dispatchEvent() { calls.push('handoff') } } }
        const { sentOne, keyBox, give } = runInNewContext(sent + '\n' + controls + '\n' + key + '\n;({sentOne, keyBox, give})', context, { timeout: 500 })
        return { main, steps, calls, first: () => give('save'), next: sentOne.querySelector('#i-sent-it'), save: keyBox && keyBox.querySelector('#save-pair-key') }
    }
    const primary = b => !b.classList.contains('secondary')
    for (const reverse of [true, false]) {
        const { calls, steps, first, main, save, next } = run(true)
        if (reverse) {
            save.onclick()
            assert.ok(primary(main) && !primary(save) && !primary(next), 'saving the second picture first must point to the first')
            assert.deepEqual(calls, ['first'])
            assert.equal(steps.now, 1)
        } else {
            await first()
            assert.ok(!primary(main) && primary(save) && !primary(next))
            assert.equal(steps.now, 2)
        }
        assert.equal(next.disabled, true)
        next.onclick()
        assert.notEqual(steps.now, 3)
        if (reverse) save.onclick()
        else await first()
        assert.equal(next.disabled, true)
        assert.ok(!calls.includes('handoff'))
        if (reverse) await first()
        else save.onclick()
        assert.equal(calls.at(-1), 'handoff')
        assert.ok(primary(next) && !primary(save) && !primary(main))
        assert.equal(next.disabled, false)
        next.onclick()
        assert.equal(steps.now, 3)
    }
    const single = run(false)
    assert.ok(primary(single.next) && !single.next.disabled)
})

test('4. The second picture has a name and no direction', () => {
    const line = picture.match(/' (2\. In another chat:[^']+)'/)?.[1]
    assert.match(line, /^2\. In another chat: the key picture\./)
    assert.match(pt[line], /Noutra conversa, envia a imagem da chave\./)
    assert.doesNotMatch(pt[line], /abaixo|acima/)
})
