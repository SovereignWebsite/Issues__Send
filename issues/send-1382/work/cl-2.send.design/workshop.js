/* The workshop, a drawing of cl-2.send.design for #1382. No network, no account, nothing kept. */
let L = 0
const pick = a => a[L], w = k => pick(W[k]), $ = s => document.querySelector(s)
const el = (tag, set = {}, ...inside) => { const { html, aria, ...rest } = set, e = Object.assign(document.createElement(tag), rest); for (const [k, v] of Object.entries(aria ?? {})) e.setAttribute('aria-' + k, v); if (html !== undefined) e.innerHTML = html; e.append(...inside.filter(x => x != null)); return e }
const btn = (text, onclick, className = 'plain', more = {}) => el('button', { type: 'button', textContent: text, onclick, className, ...more })
const fresh = () => ({ job: null, from: null, give: {}, versions: [], at: 0, pair: null, busy: 0 })
let S = fresh(), have = null, signed = false, spent = 0, clock = 0
const money = c => c === 0 ? w('isFree') : c < 1 ? w('less') : c >= 100 ? `$${(c / 100).toFixed(2)}` : `${Math.round(c)} ${w('cents')}`
const left = () => 200 - spent, leftSays = () => signed ? `$${(left() / 100).toFixed(2)} ${w('leftOf')}` : ''
const about = c => c === 0 || c < 1 ? money(c) : `${w('about')} ${money(c)}`
const say = s => { $('#says').textContent = s }
const job = id => JOBS.find(j => j.id === id)
const start = id => ({ birthday: { name: 'Maren', loves: 'garden' }, info: { text: pick(SAID.notes), logo: true, look: 'calm' }, deck: { text: pick(SAID.notes), logo: false, look: 'calm' }, pdf: { text: pick(SAID.notes) }, photo: { words: pick(SAID.wordsIs) }, season: { winter: true }, product: { back: 'sand' }, letter: { to: L ? 'en' : 'pt' }, voice: { as: 'points' }, chart: { table: pick(SAID.numbers) } })[id]

/** The result as an element. What a person wrote is always text, or goes through esc. */
function draw(id, g, label) {
 const pic = html => el('div', { className: 'art', html }), paper = (...x) => el('div', { className: 'art' }, el('div', { className: 'paper' }, ...x))
 const doc = text => { const out = []; let ul; for (const raw of text.split('\n')) { const l = raw.trim(); if (/^[-*] /.test(l)) { if (!ul) out.push(ul = el('ul')); ul.append(el('li', { textContent: l.slice(2) })); continue } ul = null; if (l) out.push(/^## /.test(l) ? el('h3', { textContent: l.slice(3) }) : /^# /.test(l) ? el('h2', { textContent: l.slice(2) }) : el('p', { textContent: l })) } return out }
 const letter = l => [el('p', {}, el('strong', { textContent: LETTER[l][0] })), el('p', { textContent: LETTER[l][1] }), el('p', { textContent: LETTER[l][2] })]
 if (id === 'pdf') return paper(...doc(g.text))
 if (id === 'letter') { const own = L ? 'pt' : 'en', to = el('div', { className: 'paper', lang: g.to }, el('p', { className: 'small', textContent: TONGUES[g.to] }), ...letter(g.to)); return el('div', { className: 'art two' }, el('div', { className: 'paper' }, el('p', { className: 'small', textContent: TONGUES[own] }), ...letter(own)), to) }
 if (id === 'voice') { const r = read(pick(SAID.notes)), all = r.parts.flatMap(p => p.points); return g.as === 'points' ? paper(...doc(pick(SAID.notes))) : g.as === 'asletter' ? paper(...letter(L ? 'pt' : 'en')) : paper(el('p', { textContent: `${r.line}. ${all.join('. ')}.` })) }
 if (id === 'chart') return el('div', { className: 'art two' }, el('div', { html: ART.chart(g, label) }), el('table', {}, el('tbody', {}, ...numbers(g.table).map(([a, b]) => el('tr', {}, el('td', { textContent: a }), el('td', { textContent: b }))))))
 return pic(ART[{ photo: 'garden', season: 'garden' }[id] ?? id](g, label))
}
const small = id => id === 'pdf' ? ART.page(pick(SAID.notes)) : id === 'letter' ? ART.letter(L ? 'pt' : 'en', L ? 'en' : 'pt') : id === 'voice' ? ART.voice() : ART[{ photo: 'garden', season: 'garden' }[id] ?? id](id === 'photo' ? { crop: true, face: true, words: pick(SAID.wordsIs) } : start(id))

function home() {
 const card = j => el('button', { type: 'button', className: 'card', onclick: () => open(j.id) }, el('span', { className: 'art', html: small(j.id) }), el('b', { textContent: pick(j.name) }), el('i', { textContent: about(j.price ? j.price[0] : 0) }))
 const group = (title, why, list) => list.length ? el('section', { className: 'group' }, el('h2', {}, `${title} `, el('span', { textContent: why })), el('div', { className: 'cards' }, ...list.map(card))) : null
 const list = JOBS.filter(j => !have || j.need === have)
 $('#main').replaceChildren(el('div', { className: 'home' }, el('h1', { textContent: w('h1') }), el('p', { className: 'small', textContent: w('first') }),
  el('div', { className: 'have' }, el('span', { textContent: w('have') }), ...Object.entries(HAVE).map(([k, v]) => btn(pick(v), () => { have = have === k ? null : k; render(); [...document.querySelectorAll('.have .chip')][Object.keys(HAVE).indexOf(k)].focus() }, 'chip', { aria: { pressed: have === k } }))),
  group(w('free'), w('freeWhy'), list.filter(j => !j.price)), group(w('paid'), w('paidWhy'), list.filter(j => j.price))))
}

/** What one gives: filled in already, so that the first press works. */
function give(j) {
 const g = S.give, now = () => { if (!j.price) { S.versions = [{ g: { ...g } }]; S.at = 0; result() } }
 const chips = (title, key, list) => el('fieldset', {}, el('legend', { textContent: pick(SAID[title]) }), el('div', { className: 'chips' }, ...list.map(([v, name]) => btn(name ?? pick(SAID[v]), e => { g[key] = v; for (const b of e.target.parentNode.children) b.setAttribute('aria-pressed', b === e.target); now() }, 'chip', { aria: { pressed: g[key] === v } }))))
 const ticks = (title, list) => el('fieldset', {}, el('legend', { textContent: pick(SAID[title]) }), el('div', { className: 'chips' }, ...list.map(v => btn(pick(SAID[v]), e => { g[v] = g[v] ? false : v === 'words' ? pick(SAID.wordsIs) : true; e.target.setAttribute('aria-pressed', !!g[v]); now() }, 'chip', { aria: { pressed: !!g[v] } }))))
 const text = (title, key, tag = 'textarea') => el('label', {}, pick(SAID[title]), el(tag, { value: g[key], maxLength: tag === 'input' ? 24 : 2000, oninput: e => { g[key] = e.target.value; now() } }))
 const logo = () => btn(pick(SAID.logo), e => { g.logo = !g.logo; e.target.setAttribute('aria-pressed', g.logo) }, 'chip', { aria: { pressed: !!g.logo } })
 const looks = () => chips('look', 'look', [['calm'], ['bright']]), still = s => el('p', { className: 'small', textContent: s })
 return ({ birthday: () => [text('name', 'name', 'input'), chips('loves', 'loves', [['garden'], ['sea'], ['stars']])], info: () => [text('text', 'text'), looks(), logo()], deck: () => [text('text', 'text'), looks(), logo()], pdf: () => [text('text', 'text')],
  photo: () => [ticks('do', g.src ? ['crop', 'words'] : ['crop', 'face', 'words'])], season: () => [ticks('what', g.src ? ['winter', 'evening'] : ['winter', 'evening', 'bag'])], product: () => g.src ? [still(pick(SAID.cutting))] : [chips('back', 'back', [['white'], ['sand'], ['green']])],
  letter: () => [chips('into', 'to', Object.entries(TONGUES).filter(([k]) => k !== (L ? 'pt' : 'en'))), still(w('fixed'))], voice: () => [el('div', {}, el('h3', { textContent: pick(SAID.voice) }), still(pick(SAID.rec))), chips('as', 'as', [['points'], ['astext'], ['asletter']]), still(w('fixed'))],
  chart: () => [text('table', 'table'), still(pick(SAID.tableIs))] })[j.id]()
}
const how = { v: 'quick' }, price = j => !j.price ? 0 : how.v === 'quick' ? j.price[0] : how.v === 'careful' ? j.price[1] : j.price[0] + j.price[1]

function tool() {
 const j = job(S.job), from = S.from && job(S.from)
 const level = j.price ? el('fieldset', {}, el('legend', { textContent: w('how') }), el('div', { className: 'chips' }, ...['quick', 'careful', 'both'].map(k => btn(k === 'both' ? w('both') : `${w(k)}, ${money(j.price[k === 'quick' ? 0 : 1])}, ${j.secs[k === 'quick' ? 0 : 1]} s`, e => { how.v = k; for (const b of e.target.parentNode.children) b.setAttribute('aria-pressed', b === e.target); press() }, 'chip', { aria: { pressed: how.v === k } })))) : null
 $('#main').replaceChildren(el('div', { className: 'top' }, el('h1', { textContent: pick(j.name) }), from ? el('p', { className: 'small', textContent: `${w('from')}: ${pick(from.name)}` }) : null),
  el('div', { className: 'work' }, el('section', { className: 'give', aria: { label: w('yourThing') } }, ...give(j), level, el('div', { className: 'bar', id: 'press' })),
   el('section', { className: `shown ${j.wide ? 'wide' : ''}`, id: 'shown', aria: { label: w('yours') } }),
   el('section', { className: 'then', id: 'then' })))
 then(); press(); result()
}
function then() {
 const j = job(S.job)
 $('#then').replaceChildren(el('div', { id: 'send-wide' }), btn(w('save'), () => { say(w('saveDone')); sheet(w('save'), [], [btn(w('saveDone'), close, 'plain')]) }), el('h2', { textContent: w('into') }), ...j.to.map(id => btn(`${pick(INTO[id])} · ${about(job(id).price ? job(id).price[0] : 0)}`, () => open(id, j))))
}
/** The one press and "Send it" stand in the same place for every tool. On a phone both are at the foot. */
function press() {
 const j = job(S.job), phone = matchMedia('(max-width:760px)').matches, mine = S.versions.some(v => v.made), send = btn(phone ? w('send') : w('sendLong'), sending, 'second')
 const go = j.price ? btn(S.busy ? w('stop') : `${w(mine ? 'again' : 'make')} · ${money(price(j))}`, () => S.busy ? halt() : make(), 'main') : null, line = el('p', { className: 'small', textContent: j.price ? w('who') : `${w('stays')} ${w('live')}` })
 $('#press').replaceChildren(line, el('div', { className: 'row', style: go || !phone ? '' : 'grid-template-columns:1fr' }, go, phone ? send : null)); $('#send-wide').replaceChildren(...phone ? [] : [send])
 $('#left').textContent = leftSays()
}
const caption = v => v.made ? `${w(v.how)} · ${w('cost')} ${money(v.cost)} · ${v.secs} ${w('seconds')}` : job(S.job).price ? w('example') : ''
function result() {
 const at = $('#shown'), j = job(S.job), name = pick(j.name)
 if (S.busy) return at.replaceChildren(el('p', { className: 'wait', textContent: `${w('waiting')} ${S.busy} ${w('seconds')}.` }))
 const fig = v => el('figure', {}, draw(S.job, v.g, name), el('figcaption', { className: 'small', textContent: caption(v) }))
 if (S.pair) return at.replaceChildren(el('div', { className: 'pair' }, ...S.pair.map(i => { const f = fig(S.versions[i]); f.append(btn(w('take'), () => { S.at = i; S.pair = null; result() }, 'second')); return f })))
 at.replaceChildren(fig(S.versions[S.at]), ...S.versions.length > 1 ? [el('div', { className: 'versions', role: 'group', aria: { label: w('versions') } }, ...S.versions.map((v, i) => btn(v.made ? `${i} · ${w(v.how)}` : w('ex'), () => { S.at = i; result(); document.querySelectorAll('.versions button')[i].focus() }, '', { aria: { pressed: i === S.at } })))] : [])
}
function make() {
 if (!signed) return sheet(w('signT'), [w('sign1'), w('sign2'), w('sign3')], [btn(`${w('signGo')} · ${money(price(job(S.job)))}`, () => { signed = true; close(); make() }, 'main'), btn(w('not'), close)])
 if (left() < price(job(S.job))) return sheet(w('used'), [w('anew')], [btn(w('anewGo'), () => { spent = 0; close(); make() }, 'main'), btn(w('not'), close)])
 const j = job(S.job), list = how.v === 'both' ? ['quick', 'careful'] : [how.v], longest = j.secs[list.includes('careful') ? 1 : 0], g = { ...S.give }
 S.busy = longest; S.pair = null; press(); result(); say(w('waiting')); if (innerWidth < 761) scrollTo({ top: 0 })
 clock = setTimeout(() => { S.busy = 0; const first = S.versions.length; for (const k of list) { const i = k === 'quick' ? 0 : 1; spent += j.price[i]; S.versions.push({ made: true, how: k, cost: j.price[i], secs: j.secs[i], g: { ...g, n: S.versions.length, careful: k === 'careful' } }) } S.at = S.versions.length - 1; S.pair = list.length > 1 ? [first, first + 1] : null; press(); result(); say(w('ready')) }, 1400)
}
function halt() { clearTimeout(clock); S.busy = 0; press(); result(); say(w('stopped')) }
const close = () => $('#sheet').close()
function sheet(title, lines, buttons) { $('#sheet').replaceChildren(el('div', {}, el('h2', { id: 'sheet-title', textContent: title }), lines.length ? el('ul', {}, ...lines.map(x => el('li', { textContent: x }))) : null, ...buttons)); if (!$('#sheet').open) $('#sheet').showModal() }
const sending = () => job(S.job).price && !S.versions[S.at].made ? sheet(w('firstMine'), [w('stillEx')], [btn(w('not'), close)]) : sheet(w('sendT'), [w('send1'), w('send2')], [btn(w('sendGo'), () => { say(w('sendDone')); sheet(w('sendT'), [], [el('p', { textContent: w('sendDone') }), btn(w('not'), close)]) }, 'main'), btn(w('not'), close)])

/** Opens a tool. `from`: the one that it comes from, and its words or its photo go along. */
function open(id, from, keep = true) {
 clearTimeout(clock); const g = start(id), old = from ? S.versions[S.at].g : {}, PICS = ['photo', 'season']
 if (from) {
  const words = old.text ?? (from.id === 'letter' ? `# ${LETTER[old.to][0]}\n${LETTER[old.to][1]}\n- ${LETTER[old.to][2]}` : from.id === 'chart' ? `# ${pick(SAID.chartT)}\n${numbers(old.table).map(r => `- ${r[0]}: ${r[1]}`).join('\n')}` : null); if (words && 'text' in g) g.text = words
  if (PICS.includes(from.id) && PICS.includes(id)) Object.assign(g, old, { words: id === 'photo' ? g.words : old.words })
  else if ([...PICS, 'product'].includes(id)) { const html = draw(from.id, old).innerHTML, [, , x, y] = html.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number); g.src = { html, w: x, h: y }; g.words = ''; g.winter = false }
 }
 S = { ...fresh(), job: id, from: from?.id ?? null, give: g, versions: [{ g: { ...g } }] }; how.v = 'quick'; if (keep) try { history.pushState({ id, from: from?.id }, '') } catch { /* some viewers refuse it */ }
 render(); scrollTo(0, 0); $('#main').focus({ preventScroll: true })
}
function leave() { clearTimeout(clock); S = fresh(); render(); scrollTo(0, 0); $('#main').focus({ preventScroll: true }) }
function render() {
 document.documentElement.lang = L ? 'pt-PT' : 'en-GB'; document.title = w('brand'); for (const e of document.querySelectorAll('[data-t]')) e.textContent = w(e.dataset.t); $('#lang').textContent = w('other'); $('#lang').lang = L ? 'en' : 'pt'; $('#home').textContent = (S.job ? '‹ ' : '') + w('brand'); $('#left').textContent = leftSays()
 S.job ? tool() : home()
}
$('#lang').onclick = () => { L = 1 - L; if (S.job) { const id = S.job; S = { ...fresh(), job: id, from: S.from, give: start(id), versions: [{ g: start(id) }] }; clearTimeout(clock) } render(); $('#lang').focus() }
$('#home').onclick = leave; addEventListener('popstate', e => e.state?.id ? open(e.state.id, null, false) : leave()); matchMedia('(max-width:760px)').addEventListener('change', () => S.job && press())
render()
