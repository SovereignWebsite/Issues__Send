/* find.mjs: the field on /tools/. It shows the tools that fit what somebody types, in the words of the page and in others that people use (data-words). Nothing that is typed leaves the page or is kept. */
const form = document.getElementById('find'), field = document.getElementById('find-in'), says = document.getElementById('find-says')
const plain = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
const tools = [...document.querySelectorAll('#tools li')].map(li => ({ li, words: plain(li.textContent + ' ' + li.dataset.words).split(/[^a-z0-9-]+/) }))
/** Words that say nothing about a tool: "I want to make a photo smaller" looks for photo and smaller. */
const EMPTY = new Set('a an the i my of to for in on with and or is it too me you want need can how do from off make open send tool tools please quero preciso abrir enviar mandar um uma o os as de da do dos das para em no na com e ou meu minha como que me posso fazer ferramenta ferramentas'.split(' '))
/** "fing" finds fingerprint, and "recorder" finds record. */
const same = (asked, word) => word.startsWith(asked) || word.length > 4 && asked.startsWith(word)
let sure = false                                         // one tool, and it fits every word: only then Enter opens it. What comes nearest is a guess, and stays to be read
/** The tools that fit the most of what is typed, and not only those that fit every word. */
function look() {
    const asked = plain(field.value).split(/[^a-z0-9-]+/).filter(w => w && !EMPTY.has(w)), fit = tools.map(t => asked.filter(a => t.words.some(w => same(a, w))).length), most = Math.max(...fit), all = !most, found = fit.filter(n => n === most).length
    sure = !all && most === asked.length && found === 1
    tools.forEach((t, i) => { t.li.hidden = !all && fit[i] < most })
    for (const s of document.querySelectorAll('#tools section')) s.hidden = !s.querySelector('li:not([hidden])')
    document.getElementById('tools').classList.toggle('tl-few', !all)
    if (window.PT) says.textContent = !asked.length ? '' : all ? 'Ainda não temos uma ferramenta para isso. Aqui estão todas.' : most < asked.length ? 'As que mais se aproximam' : found === 1 ? '1 ferramenta' : `${found} ferramentas`
    else says.textContent = !asked.length ? '' : all ? 'No tool for that yet. Here are all of them.' : most < asked.length ? 'These come nearest' : found === 1 ? '1 tool' : `${found} tools`
}
field.addEventListener('input', look)
form.addEventListener('submit', e => { e.preventDefault(); if (sure) tools.find(t => !t.li.hidden).li.querySelector('a').click() })
form.hidden = false; if (field.value) look()
