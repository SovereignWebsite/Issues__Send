/* pieces.js: what both drawings use: a preview, a state, the three views and the page for one file. A drawing: it sends nothing and keeps nothing. */
const $ = s => document.querySelector(s)
function h(tag, props = {}, ...kids) {
    const n = document.createElement(tag)
    for (const [k, v] of Object.entries(props)) if (v === false || v == null) continue; else if (k.startsWith('on')) n.addEventListener(k.slice(2), v); else if (k === 'c') n.style.setProperty('--c', `var(--${v})`); else n.setAttribute(k, v === true ? '' : v)
    n.append(...kids.flat(9).filter(x => x || x === 0)); return n
}
const btn = (words, on, cls = 'btn', more = {}) => h('button', { type: 'button', class: cls, onclick: on, ...more }, words)
const look = { drawing: 'A', n: 20, persona: true, view: { A: 'table', B: 'grid' }, sort: 'at', down: true, text: '', filter: { group: 'all', project: '', folder: '', person: '', where: '' }, file: null, chosen: new Set(), menu: false, shown: 60, ask: '', said: '', page: 'start' }
const all = () => filesFor(look.n), byId = id => all().find(f => f.id === id)
const person = id => PEOPLE.find(p => p.id === id), project = id => PROJECTS.find(p => p.id === id)
const KIND = { film: 'Film', pdf: 'PDF', table: 'Table', photo: 'Photo', drawing: 'Drawing', sound: 'Sound', text: 'Text', folder: 'Folder' }
const WHERE = { drive: 'Google Drive', server: 'With Send, for some days', vault: 'My vault', browser: 'This browser', picture: 'Only with them' }
const DIR = { sent: 'Sent', received: 'Received', kept: 'Kept' }
const size = b => b > 1e9 ? `${(b / 1e9).toFixed(1)} GB` : b > 1e6 ? `${b > 1e7 ? Math.round(b / 1e6) : (b / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1e3))} KB`
const days = d => Math.round((new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate()) - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5)
const day = d => days(d) === 0 ? 'Today' : days(d) === 1 ? 'Yesterday' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', ...(d.getFullYear() === 2026 ? {} : { year: 'numeric' }) })
const time = d => d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
const month = d => days(d) < 7 ? 'The last seven days' : d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
/** Without the persona nobody has the name: only what Google shows. */
const nameOf = f => look.persona ? f.name : `Send, encrypted file, ${f.at.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}, ${time(f.at)}`
const face = (p, big) => h('span', { class: `face${big ? ' big' : ''}`, c: p.colour, 'aria-hidden': 'true' }, p.name.split(' ').map(w => w[0]).join(''))
const names = ids => ids.map(i => person(i).name).join(' and ')
const whoLine = f => f.dir === 'kept' ? 'Only you' : `${f.dir === 'sent' ? 'To' : 'From'} ${names(f.people)}`
const until = f => { const d = new Date(TODAY); d.setDate(d.getDate() + f.ends); return `${d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}, ${time(f.at)}` }
const first = f => f.people.length ? person(f.people[0]).name.split(' ')[0] : ''
const canOpen = f => stateOf(f)[1] === 'off' ? 'Nobody any more. What somebody saved already stays with them' : f.dir === 'received' ? 'You. Who else has it, only the sender knows' : f.open === 'me' ? 'Only you' : f.open === 'one' ? `Only ${names(f.people)}. It is locked for their key, and nobody else has that` : 'Whoever has the picture that you gave them: it opens the file'
function stateOf(f) {
    if (f.dir !== 'sent') return ['', '']
    if (f.state === 'ended') return ['Ended', 'off']; if (f.state === 'stopped') return ['Stopped', 'off']
    if (f.where === 'picture') return ['Cannot be taken back', '']
    return f.ends === 1 ? ['Ends tomorrow', 'warn'] : f.ends ? [`Ends in ${f.ends} days`, f.ends < 4 ? 'warn' : ''] : ['Works', '']
}
const state = f => { const [w, c] = stateOf(f); return h('span', { class: `state ${c}` }, w) }

/* A small picture of the file. In the real thing the browser of the sender makes it (#840). Here it is drawn from the name. */
function thumb(f, tiny) {
    const N = 'http://www.w3.org/2000/svg', s = document.createElementNS(N, 'svg'); s.setAttribute('viewBox', '0 0 160 120'); s.setAttribute('preserveAspectRatio', 'xMidYMid slice'); s.setAttribute('aria-hidden', 'true')
    let q = [...f.name].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 99991, 7); const r = n => (q = (q * 16807 + 11) % 99991) % n
    const put = (t, a) => { const e = document.createElementNS(N, t); for (const k in a) e.setAttribute(k, a[k]); s.append(e); return e }, hue = r(360), known = look.persona && f.small
    if (!known) { put('rect', { width: 160, height: 120, fill: 'var(--bg2)' }); put('path', { d: 'M58 30h30l16 16v44H58z', fill: 'none', stroke: 'var(--control)', 'stroke-width': 3 }); put('path', { d: 'M88 30v16h16', fill: 'none', stroke: 'var(--control)', 'stroke-width': 3 }) }
    else if (f.kind === 'photo' || f.kind === 'film') {
        put('rect', { width: 160, height: 120, fill: `hsl(${hue} 45% 62%)` }); put('circle', { cx: 30 + r(100), cy: 26 + r(20), r: 11, fill: `hsl(${(hue + 40) % 360} 85% 84%)` })
        put('path', { d: `M0 ${72 + r(14)} L${36 + r(20)} ${44 + r(18)} L${82 + r(14)} ${74} L${118 + r(20)} ${50 + r(16)} L160 84 V120 H0z`, fill: `hsl(${hue} 38% 40%)` }); put('path', { d: `M0 ${94 + r(8)} Q80 ${78 + r(14)} 160 ${96 + r(6)} V120 H0z`, fill: `hsl(${(hue + 25) % 360} 42% 24%)` })
        if (f.kind === 'film') { put('circle', { cx: 80, cy: 60, r: 21, fill: 'rgba(10,16,30,.72)' }); put('path', { d: 'M74 49v22l18-11z', fill: '#fff' }) }
    } else if (f.kind === 'folder') { put('rect', { width: 160, height: 120, fill: 'var(--soft)' }); for (let i = 0; i < 6; i++) { const g = r(360); put('rect', { x: 14 + (i % 3) * 46, y: 16 + (i > 2) * 47, width: 40, height: 40, rx: 4, fill: `hsl(${g} 42% 55%)` }); put('path', { d: `M${14 + (i % 3) * 46} ${50 + (i > 2) * 47}l14-14 12 9 14-12v23h-40z`, fill: `hsl(${g} 38% 32%)` }) } }
    else {
        put('rect', { width: 160, height: 120, fill: `hsl(${hue} 30% 72%)` }); put('rect', { x: 34, y: 12, width: 92, height: 120, rx: 3, fill: '#fff' })
        if (f.kind === 'table') { for (let y = 0; y < 7; y++) for (let x = 0; x < 3; x++) put('rect', { x: 40 + x * 28, y: 20 + y * 14, width: 24, height: 9, fill: y === 0 ? `hsl(${hue} 45% 45%)` : r(4) ? '#D5DBE6' : `hsl(${hue} 60% 82%)` }) }
        else if (f.kind === 'sound') { for (let x = 0; x < 15; x++) { const g = 8 + r(56); put('rect', { x: 40 + x * 5.4, y: 64 - g / 2, width: 3, height: g, rx: 1.5, fill: `hsl(${hue} 50% 42%)` }) } }
        else if (f.kind === 'drawing') { put('path', { d: 'M44 26h70v62H44zM44 56h34v32M78 26v18M96 88V66h18', fill: 'none', stroke: `hsl(${hue} 45% 36%)`, 'stroke-width': 3 }) }
        else { put('rect', { x: 44, y: 24, width: 44 + r(24), height: 7, fill: `hsl(${hue} 45% 42%)` }); for (let y = 0; y < 8; y++) put('rect', { x: 44, y: 40 + y * 9, width: 48 + r(26), height: 3.5, fill: '#B9C1D0' }) }
    }
    return h('span', { class: `thumb${tiny ? ' tiny' : ''}` }, s)
}

/* ---- finding ---- */
function found(more = {}) {
    const q = { ...look.filter, ...more }, t = look.text.trim().toLowerCase()
    return all().filter(f => (look.persona || f.where === 'drive' && f.dir !== 'received')
        && (q.group === 'all' || f.dir === q.group || q.group === 'none' && !f.project)
        && (!q.project || f.project === q.project) && (!q.folder || f.folder === q.folder) && (!q.person || f.people.includes(q.person)) && (!q.where || f.where === q.where)
        && (!t || t.split(/\s+/).every(w => [look.persona && [f.name, KIND[f.kind], names(f.people), f.project && project(f.project).name, f.folder], WHERE[f.where], day(f.at), f.at.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })].flat().join(' ').toLowerCase().includes(w))))
}
const COLUMN = { name: f => nameOf(f).toLowerCase(), who: f => names(f.people) || '~', where: f => WHERE[f.where], size: f => f.size, at: f => +f.at }
const sorted = list => [...list].sort((a, b) => { const x = COLUMN[look.sort](a), y = COLUMN[look.sort](b); return (x < y ? -1 : x > y ? 1 : 0) * (look.down ? -1 : 1) })
const set = change => { Object.assign(look, change); draw() }
/** One step into something, so that Back of the browser goes out again. */
const go = change => { history.pushState(null, ''); trail.push({ ...look, filter: { ...look.filter } }); set({ ask: '', said: '', ...change }); if (innerWidth < 721 || look.drawing === 'B') scrollTo(0, 0); $('[data-first]')?.focus({ preventScroll: true }) }
const trail = []
const back = () => { const t = trail.pop(); set(t ? { ...t, ask: '', chosen: look.chosen } : { file: null, page: 'start' }) }
addEventListener('popstate', back)
const openFile = f => go({ file: f.id })

/** What cannot wait: a file that ends tomorrow. Both drawings show it at the top. */
const soon = () => look.persona && !look.text && all().filter(x => x.dir === 'sent' && x.state === 'works' && x.ends === 1).slice(0, 2).map(x => h('div', { class: 'todo row between' }, h('span', {}, h('strong', { class: 'state warn' }, 'Ends tomorrow: '), x.name, `, for ${names(x.people)}`), btn('Look at it', () => openFile(x), 'link')))

/* ---- three views of the same files ---- */
const VIEWS = [['table', 'Table'], ['grid', 'Pictures'], ['days', 'By time']]
const views = () => h('div', { class: 'tabs', role: 'group', 'aria-label': 'How to show them' }, VIEWS.map(([v, w]) => btn(w, () => set({ view: { ...look.view, [look.drawing]: v } }), 'pick', { 'aria-pressed': String(look.view[look.drawing] === v), 'data-view': v })))
const tick = f => h('input', { type: 'checkbox', 'aria-label': `Choose ${nameOf(f)}`, 'data-tick': f.id, checked: look.chosen.has(f.id), onchange: e => { e.target.checked ? look.chosen.add(f.id) : look.chosen.delete(f.id); draw(); $(`[data-tick="${f.id}"]`)?.focus({ preventScroll: true }) } })
const title = f => h('button', { type: 'button', class: 'open', onclick: () => openFile(f), 'data-open': f.id }, h('span', { class: 'name', translate: 'no' }, nameOf(f)))
const place = f => f.project ? h('span', { class: 'row small', style: 'gap:.35rem' }, h('span', { class: 'dot', c: project(f.project).colour }), project(f.project).name + (f.folder ? ` / ${f.folder}` : '')) : h('span', { class: 'small muted' }, 'No project')
function list(files) {
    const v = look.view[look.drawing], some = sorted(files).slice(0, look.shown), drag = f => ({ draggable: 'true', ondragstart: e => { if (!look.chosen.has(f.id)) look.chosen = new Set([f.id]); e.dataTransfer.setData('text/plain', f.id) } })
    let body
    if (!files.length) return h('p', { class: 'says' }, 'Nothing here fits. ', btn('Show all files', () => set({ text: '', filter: { group: 'all', project: '', folder: '', person: '', where: '' } }), 'link'))
    if (v === 'table') {
        const head = (k, w, c = '') => h('th', { scope: 'col', class: c, 'aria-sort': look.sort === k ? look.down ? 'descending' : 'ascending' : 'none' }, btn(w + (look.sort === k ? look.down ? ' ↓' : ' ↑' : ''), () => set({ sort: k, down: look.sort === k ? !look.down : k === 'at' || k === 'size' }), ''))
        const P = look.persona
        body = h('table', {}, h('caption', { class: 'hide' }, 'Files'), h('thead', {}, h('tr', {}, h('th', {}, h('span', { class: 'hide' }, 'Choose')), head('name', 'Name'), P && head('who', 'To or from', 'wide'), head('where', 'Where it is', 'wide'), h('th', { scope: 'col', class: 'wide' }, 'State'), head('size', 'Size', 'wide'), head('at', 'When', 'wide'))),
            h('tbody', {}, some.map(f => h('tr', { ...drag(f), onclick: e => { if (!e.target.closest('input, button')) openFile(f) }, class: stateOf(f)[1] === 'off' ? 'off-row' : '', 'aria-selected': String(look.file === f.id) }, h('td', { class: 'pickcell' }, tick(f)), h('td', { class: 'main' }, h('div', { class: 'row', style: 'flex-wrap:nowrap' }, thumb(f, true), h('div', {}, title(f), h('div', { class: 'sub small muted' }, [P && whoLine(f), day(f.at), stateOf(f)[0]].filter(Boolean).join(' · ')), P && !look.filter.project && h('div', { class: 'wideonly' }, place(f))))),
                P && h('td', { class: 'wide small' }, whoLine(f)), h('td', { class: 'wide small' }, WHERE[f.where]), h('td', { class: 'wide' }, state(f)), h('td', { class: 'wide small tight' }, size(f.size)), h('td', { class: 'wide small tight' }, `${day(f.at)}, ${time(f.at)}`)))))
    } else if (v === 'grid') body = h('ul', { class: 'grid' }, some.map(f => h('li', { ...drag(f), class: stateOf(f)[1] === 'off' ? 'off-row' : '' }, tick(f), h('button', { type: 'button', class: 'open', onclick: () => openFile(f), 'data-open': f.id }, thumb(f), h('span', { class: 'name', translate: 'no' }, nameOf(f))), h('div', { class: 'small muted' }, [look.persona && whoLine(f), day(f.at)].filter(Boolean).join(' · ')), state(f))))
    else {
        const g = Map.groupBy ? Map.groupBy([...some].sort((a, b) => b.at - a.at), f => month(f.at)) : some.reduce((m, f) => m.set(month(f.at), [...m.get(month(f.at)) ?? [], f]), new Map())
        body = h('ul', { class: 'days' }, [...g].map(([m, fs]) => h('li', {}, h('h3', {}, `${m} (${fs.length})`), fs.map(f => h('div', { class: 'line', ...drag(f) }, tick(f), thumb(f, true), h('div', { class: 'grow' }, title(f), h('div', { class: 'small muted' }, [`${day(f.at)}, ${time(f.at)}`, look.persona && whoLine(f), WHERE[f.where]].filter(Boolean).join(' · '))), state(f))))))
    }
    return [body, files.length > some.length && h('p', {}, btn(`Show more (${files.length - some.length} left)`, () => set({ shown: look.shown + 120 })))]
}

/* ---- many at once ---- */
const moveTo = (files, value) => { const [p, d = ''] = value.split('|'); for (const f of files) { f.project = p; f.folder = d } look.said = `${files.length === 1 ? files[0].name : `${files.length} files`}: now in ${p ? project(p).name + (d ? ` / ${d}` : '') : 'no project'}. ` }
const projectChoice = (now, on, label) => h('select', { 'aria-label': label, onchange: e => on(e.target.value) }, now === null && h('option', { value: '-' }, 'Put in a project...'), h('option', { value: '', selected: now === '' }, 'No project'), PROJECTS.map(p => [h('option', { value: p.id, selected: now === p.id }, p.name), p.folders.map(d => h('option', { value: `${p.id}|${d}`, selected: now === `${p.id}|${d}` }, `${p.name} / ${d}`))]))
const chosenBar = () => { const fs = [...look.chosen].map(byId).filter(Boolean), back = fs.filter(f => f.dir === 'sent' && f.state === 'works' && f.where !== 'picture')
    return fs.length > 0 && h('div', { class: 'chosen row', role: 'region', 'aria-label': 'Chosen files' }, h('strong', {}, fs.length === 1 ? 'One file' : `${fs.length} files`), look.persona && projectChoice(null, v => { if (v === '-') return; moveTo(fs, v); set({ chosen: new Set() }) }, 'Put the chosen files in a project'),
        back.length > 0 && btn(`Stop ${back.length === 1 ? 'it' : back.length} for everybody`, () => set({ ask: 'many' }), 'btn risk'), btn('Choose none', () => set({ chosen: new Set(), ask: '' }), 'link'),
        look.ask === 'many' && h('div', { class: 'ask', role: 'alert' }, h('p', {}, `Nobody opens ${back.length === 1 ? 'this file' : `these ${back.length} files`} any more. What somebody saved already stays with them.`), h('div', { class: 'row' }, btn('Yes, stop', () => { for (const f of back) f.state = 'stopped'; set({ chosen: new Set(), ask: '', said: `Stopped: ${back.length === 1 ? back[0].name : `${back.length} files`}.` }) }, 'btn risk'), btn('No, leave it', () => set({ ask: '' }))))) }
const said = () => h('p', { role: 'status', class: look.said ? 'says' : 'hide' }, look.said)

/* ---- the page for one file ---- */
function filePage(f, inPanel) {
    const live = f.dir === 'sent' && f.state === 'works', drive = f.where === 'drive', H = inPanel ? 'h2' : 'h1', tell = w => () => set({ said: w })
    if (!look.persona) return h('article', { class: 'file' }, btn(inPanel ? 'Close' : '← Back', () => history.back(), 'link', { 'data-first': true }), thumb(f), h(H, {}, nameOf(f)), h('p', { class: 'says' }, 'This browser has your Google Drive and not your persona. So it knows the date and the size, and neither the name nor the key: nobody can open the file from here, not even you.'),
        h('div', { class: 'acts' }, btn('Bring my persona here', () => set({ persona: true, said: 'Your persona is here. The names and the keys are back.' }), 'btn main'), btn('See it in my Google Drive ↗', tell('In the real thing: a new window with this file in Google Drive.'))), h('dl', { class: 'facts' }, h('dt', {}, 'Size'), h('dd', {}, size(f.size)), h('dt', {}, 'Sent'), h('dd', {}, `${day(f.at)}, ${time(f.at)}`)))
    const main = f.dir === 'sent' ? live || f.where === 'picture' ? btn(`Copy it for ${first(f)} again`, tell(`Copied, as a picture. Paste it in your chat with ${first(f)}: with it the ${f.inside ? `${f.inside} files open` : 'file opens'}.`), 'btn main') : btn('Send it again', tell('In the real thing: the page Send, with this file chosen.'), 'btn main') : btn(`Download, ${size(f.size)}`, tell('In the real thing: the file is fetched, decrypted here, and saved.'), 'btn main')
    return h('article', { class: 'file', 'data-page': 'file' }, btn(inPanel ? 'Close' : '← Back', () => history.back(), 'link', { 'data-first': true }), thumb(f), h(H, { translate: 'no', class: 'name', style: 'margin-top:.7rem' }, f.name),
        h('p', {}, `${KIND[f.kind]}, ${f.inside ? `${f.inside} files, ` : ''}${size(f.size)}. ${DIR[f.dir]} ${day(f.at).toLowerCase().replace(/^\d/, 'on $&')}, ${time(f.at)}. `, stateOf(f)[0] && h('strong', {}, stateOf(f)[0], '.')), !f.small && h('p', { class: 'small muted' }, 'No preview: it was sent before there were previews.'), said(),
        h('div', { class: 'acts' }, main, f.dir === 'sent' && btn('Send it to one more person', tell('In the real thing: choose the person. The file is not uploaded a second time.')), f.dir !== 'received' && f.dir === 'sent' && live && btn(`Download, ${size(f.size)}`, tell('In the real thing: the file is fetched, decrypted here, and saved.')), drive && btn('See it in my Google Drive ↗', tell('In the real thing: a new window. Google shows the encrypted file, and no preview.'))),
        live && f.where !== 'picture' && (look.ask === 'file' ? h('div', { class: 'ask', role: 'alert' }, h('p', {}, drive ? 'Nobody opens it any more. The file stays in your Google Drive, and you can share it again.' : 'Send deletes it. Nobody opens it any more, and you cannot undo this.'), h('p', { class: 'small' }, 'What somebody saved already stays with them.'), h('div', { class: 'row' }, btn('Yes, stop it', () => { f.state = 'stopped'; set({ ask: '', said: 'Stopped. Nobody opens it any more.' }) }, 'btn risk'), btn('No, leave it', () => set({ ask: '' })))) : btn('Stop it for everybody', () => set({ ask: 'file' }), 'btn risk', { style: 'width:100%' })),
        h('dl', { class: 'facts' }, h('dt', {}, 'Who can open it'), h('dd', {}, canOpen(f)), f.people.length > 0 && [h('dt', {}, f.dir === 'sent' ? 'It was for' : 'It came from'), h('dd', { class: 'row', style: 'gap:.4rem' }, f.people.map(i => btn([face(person(i)), ' ', person(i).name], () => goPerson(i), 'link')))],
            h('dt', {}, 'Project'), h('dd', {}, projectChoice(f.project + (f.folder ? `|${f.folder}` : ''), v => { moveTo([f], v); draw() }, 'Project of this file')), h('dt', {}, 'Where it is'), h('dd', {}, { drive: `${f.dir === 'received' ? 'The sender\'s' : 'Your'} Google Drive. There it is called "Send, encrypted file, ${f.at.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}"`, server: f.state !== 'works' ? 'Nowhere any more. It was with Send, and is deleted there' : `With Send, encrypted, until ${until(f)}. Then it is deleted`, vault: 'Your vault', browser: 'Only this browser. On no other device', picture: 'In the picture that you gave them. We keep nothing' }[f.where])),
        f.where === 'picture' && h('p', { class: 'small muted' }, 'It cannot be taken back: the file is whole in the picture that they have.'), f.state === 'stopped' && drive && btn('Share it again', () => { f.state = 'works'; set({ said: 'It works again, with the same picture.' }) }))
}
