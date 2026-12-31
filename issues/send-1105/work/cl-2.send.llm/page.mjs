/** The trial page of #1105. The model is made up, and the page has no network. The real chat page is the one of cl-2.send.openrouter. */
import { give, MOST } from './give.mjs'
import { plain, letter, asFile } from './turn.mjs'

const ANSWERS = [
    '# A weekend for four, and the dog\n\n**Saturday:** walk to the old mill, two hours, mostly flat.\n* Bring water for the dog\n* Lunch at the bridge\n\n**Sunday:** breakfast late, then the market.',
    'If it rains, I would turn it around: the market on **Saturday**, and the mill on Sunday.',
], COST = 0.004
const SAYS = {
    blocked: 'Your browser did not let this page open Send. Allow it for this page and press again, or save it.', empty: 'There is nothing in it yet.', large: 'This is too long for Send, which takes up to 1 MB of text. Nothing was sent. Save it.',
    silent: 'Send has not asked for it yet. If its window shows a fault, close it and save the text here.', taken: 'Send has it, and nothing is sent yet. In its window you choose who can open it.', sent: 'Send says that it was sent. This page does not learn to whom.',
    stopped: 'It was not sent. It is still here.', closed: 'The window of Send was closed. This page did not hear that it was sent. It is still here.',
}
const el = (tag, set = {}, ...inside) => { const e = Object.assign(document.createElement(tag), set); e.append(...inside); return e }
const button = (textContent, onclick, className = '') => el('button', { type: 'button', textContent, onclick, className })
const log = document.getElementById('log'), words = document.getElementById('words'); let asked = 0

const money = () => { document.getElementById('cost').textContent = asked ? `This chat has cost $${(asked * COST).toFixed(3)}, made up.` : 'What you write here goes to nobody. In a real chat it goes to the model that you chose.' }
document.getElementById('ask').addEventListener('submit', e => {
    e.preventDefault(); if (!words.value.trim()) return
    const answer = ANSWERS[asked++ % ANSWERS.length]; log.append(el('article', {}, el('h2', { textContent: words.value.trim() }), el('div', { className: 'answer', textContent: plain(answer) }), turn(answer))); words.value = ''; money()
})

let count = 0
function turn(answer) {
    const at = el('div'), n = ++count; let going = null
    const start = button('Turn this into something to send', () => { at.replaceChildren(box()); at.querySelector('input').focus() }); at.append(start); return at

    function box() {
        const field = (name, label, tag = 'input', set = {}) => { const input = el(tag, { id: `${name}-${n}`, ...set }); return { input, both: el('div', {}, el('label', { htmlFor: input.id, textContent: label }), input) } }
        const to = field('to', 'To, as you greet them', 'input', { autocomplete: 'off' }), from = field('from', 'From', 'input', { autocomplete: 'off' }), text = field('text', 'The text. Change what you like', 'textarea', { rows: 9, value: plain(answer) })
        const kind = (value, label, checked) => el('label', {}, el('input', { type: 'radio', name: `kind-${n}`, value, checked, onchange: show }), label)
        const says = el('p', { role: 'status' }), size = el('li'), all = el('pre', { tabIndex: 0 })
        const isLetter = () => at.querySelector('input[type=radio]:checked')?.value !== 'file', whole = () => isLetter() ? letter({ to: to.input.value, text: text.input.value, from: from.input.value }) : text.input.value.trim()
        function show() { for (const f of [to, from]) f.both.hidden = !isLetter(); const w = whole(); all.textContent = w; size.textContent = `${isLetter() ? 'The letter' : 'The text'} as it stands here, ${w.length} characters, as a text file` }
        for (const f of [to, from, text]) f.input.addEventListener('input', show)
        const go = button('Take it to Send', () => { going?.stop(); says.textContent = 'Send opens in a window of its own…'; going = give(asFile(whole()), word => { says.textContent = SAYS[word] }, { most: MOST.text }) }, 'main')
        const save = button('Save it here', () => { const w = whole(); if (!w) { says.textContent = SAYS.empty; return } const href = URL.createObjectURL(asFile(w)); el('a', { href, download: isLetter() ? 'letter.txt' : 'text.txt' }).click(); setTimeout(() => URL.revokeObjectURL(href), 10000); says.textContent = 'Saved on this device.' })
        const close = button('Close', () => { going?.stop(); at.replaceChildren(start); start.focus() })
        const b = el('div', { className: 'box' }, el('fieldset', {}, el('legend', { textContent: 'Turn it into' }), el('div', { className: 'kinds' }, kind('letter', 'A letter', true), kind('file', 'A text file', false))), to.both, text.both, from.both,
            el('div', { className: 'along' }, el('strong', { textContent: 'What goes along' }), el('ul', {}, size), el('details', {}, el('summary', { textContent: 'See exactly what' }), all), el('strong', { textContent: 'What stays here' }), el('ul', {}, el('li', { textContent: 'Your questions, the other answers, which model it was, and what it cost' }))),
            el('p', { className: 'low', textContent: 'It goes to a window of SGit Send in this browser. Nothing is sent before you press there, and then it is encrypted.' }), el('div', { className: 'row' }, go, save, close), says)
        queueMicrotask(show); return b
    }
}
money()
