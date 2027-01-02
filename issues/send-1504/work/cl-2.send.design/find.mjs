/* find.mjs: the field on /tools/. It shows the tools that fit what somebody types, in the words of the page and in others that people use (data-words). Nothing that is typed leaves the page or is kept. */
const form = document.getElementById('find'), field = document.getElementById('find-in'), says = document.getElementById('find-says')
const plain = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
const tools = [...document.querySelectorAll('#tools li')].map(li => ({ li, words: plain(li.textContent + ' ' + li.closest('section').querySelector('h2').textContent + ' ' + li.dataset.words).split(/[^a-z0-9-]+/) }))
/** Words that say nothing about a tool: "I want to make a photo smaller" looks for photo and smaller. */
const EMPTY = new Set('a an the i my of to for in on with and or is it me want need can how do from off quero preciso um uma o os as de da do dos das para em no na com e ou meu minha como que me posso'.split(' '))
function look() {
    const asked = plain(field.value).split(/[^a-z0-9-]+/).filter(w => w && !EMPTY.has(w)), fits = t => asked.every(a => t.words.some(w => w.startsWith(a)))
    const all = !asked.length || tools.every(t => !fits(t)), found = tools.filter(fits).length
    for (const t of tools) t.li.hidden = !all && !fits(t)
    for (const s of document.querySelectorAll('#tools section')) s.hidden = !s.querySelector('li:not([hidden])')
    document.getElementById('tools').classList.toggle('tl-few', !all)
    if (window.PT) says.textContent = !asked.length ? '' : all ? 'Ainda não temos uma ferramenta para isso. Aqui estão todas.' : found === 1 ? '1 ferramenta' : `${found} ferramentas`
    else says.textContent = !asked.length ? '' : all ? 'No tool for that yet. Here are all of them.' : found === 1 ? '1 tool' : `${found} tools`
}
field.addEventListener('input', look)
form.addEventListener('submit', e => { e.preventDefault(); const one = tools.filter(t => !t.li.hidden); if (field.value.trim() && one.length === 1) one[0].li.querySelector('a').click() })
form.hidden = false; if (field.value) look()
