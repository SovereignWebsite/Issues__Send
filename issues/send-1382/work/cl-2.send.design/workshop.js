/* The workshop, a drawing of cl-2.send.design for #1382. No network, no account, nothing kept. */
let L = 0
const pick = a => a[L], w = k => pick(W[k]), $ = s => document.querySelector(s)
const el = (tag, set = {}, ...inside) => { const { html, aria, ...rest } = set, e = Object.assign(document.createElement(tag), rest); for (const [k, v] of Object.entries(aria ?? {})) e.setAttribute('aria-' + k, v); if (html !== undefined) e.innerHTML = html; e.append(...inside.filter(x => x != null)); return e }
const btn = (text, onclick, className = 'plain', more = {}) => el('button', { type: 'button', textContent: text, onclick, className, ...more })
const fresh = () => ({ job: null, from: null, give: {}, versions: [], at: 0, pair: null, busy: 0 })
let S = fresh(), have = null, onlyFree = false, signed = false, spent = 0, clock = 0
const money = c => c === 0 ? w('isFree') : c < 1 ? w('less') : c >= 100 ? `$${(c / 100).toFixed(2)}` : `${Math.round(c)} ${w(Math.round(c) === 1 ? 'cent' : 'cents')}`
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
 const card = j => el('button', { type: 'button', className: 'card', onclick: () => open(j.id) }, el('span', { className: 'art', html: small(j.id) }), el('b', { textContent: pick(j.name) }), el('i', { className: j.price ? '' : 'free', textContent: about(j.price ? j.price[0] : 0) }))
 const list = JOBS.filter(j => (!have || j.need === have) && (!onlyFree || !j.price)), again = i => { render(); document.querySelectorAll('.have .chip')[i].focus() }
 $('#main').replaceChildren(el('div', { className: 'home' }, el('h1', { textContent: w('h1') }), el('p', { className: 'small', textContent: w('first') }),
  el('div', { className: 'have' }, el('span', { textContent: w('have') }), ...Object.entries(HAVE).map(([k, v]) => btn(pick(v), () => { have = have === k ? null : k; again(Object.keys(HAVE).indexOf(k)) }, 'chip', { aria: { pressed: have === k } })), btn(w('onlyFree'), () => { onlyFree = !onlyFree; again(4) }, 'chip apart', { aria: { pressed: onlyFree } })),
  list.length ? el('div', { className: 'cards' }, ...list.map(card)) : el('p', {}, btn(w('all'), () => { have = null; onlyFree = false; render() }, 'second')), el('p', { className: 'small foot', textContent: w('why') })))
}

/** What one gives: filled in already, so that the first press works. */
function give(j) {
 const g = S.give, now = () => { if (j.price) { if ($('#own') && S.own === undefined) $('#own').value = pick(PROMPT[j.id](g)) } else { S.versions = [{ g: { ...g } }]; S.at = 0; result() } }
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
const how = { v: 'quick' }, SMALL = 1, price = j => !j.price ? 0 : how.v === 'four' ? 4 * SMALL : how.v === 'quick' ? j.price[0] : how.v === 'careful' ? j.price[1] : j.price[0] + j.price[1]

function tool() {
 const j = job(S.job), from = S.from && job(S.from)
 const level = j.price ? el('fieldset', {}, el('legend', { textContent: w('how') }), el('div', { className: 'chips' }, ...['quick', 'careful', 'both', ...['birthday', 'season'].includes(j.id) ? ['four'] : []].map(k => btn(k === 'both' ? w('both') : k === 'four' ? `${w('four')}, ${money(4 * SMALL)}` : `${w(k)}, ${money(j.price[k === 'quick' ? 0 : 1])}, ${j.secs[k === 'quick' ? 0 : 1]} s`, e => { how.v = k; for (const b of e.currentTarget.parentNode.children) b.setAttribute('aria-pressed', b === e.currentTarget); press() }, 'chip', { aria: { pressed: how.v === k } })))) : null
 if (level) for (const [i, k] of [[0, 'modelA'], [1, 'modelB']]) level.querySelectorAll('.chip')[i].append(el('small', { textContent: w(k) }))
 const own = j.price ? el('details', {}, el('summary', { textContent: w('own') }), el('textarea', { id: 'own', value: S.own ?? pick(PROMPT[j.id](S.give)), maxLength: 2000, aria: { label: w('own') }, oninput: e => { S.own = e.target.value } }), el('p', { className: 'small', textContent: w('ownWhy') })) : null
 $('#main').replaceChildren(el('div', { className: 'top' }, el('h1', { textContent: pick(j.name) }), from ? el('p', { className: 'small', textContent: `${w('from')}: ${pick(from.name)}` }) : null),
  el('div', { className: 'work' }, el('section', { className: 'give', aria: { label: w('yourThing') } }, ...give(j), own, level, el('div', { className: 'bar', id: 'press' })),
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
 const go = j.price ? btn(S.busy ? w('stop') : `${w(mine ? 'again' : 'make')} · ${money(price(j))}`, () => S.busy ? halt() : make(), 'main', { id: 'go' }) : null, line = el('p', { className: 'small', textContent: j.price ? w('who') : `${w('stays')} ${w('live')}` })
 $('#press').replaceChildren(line, el('div', { className: 'row', style: go || !phone ? '' : 'grid-template-columns:1fr' }, go, phone ? send : null)); $('#send-wide').replaceChildren(...phone ? [] : [send])
 $('#left').textContent = leftSays()
}
const caption = v => v.fixed ? `${w('nameDone')} · ${money(0)}` : v.made ? `${v.said ? `${w('changed')}: ${v.said}. ` : ''}${w(v.how)} · ${w('cost')} ${money(v.cost)} · ${v.secs} ${w('seconds')}` : job(S.job).price ? w('example') : ''
function result() {
 const at = $('#shown'), j = job(S.job), name = pick(j.name)
 if (S.busy) return at.replaceChildren(el('p', { className: 'wait', textContent: `${w('waiting')} ${S.busy} ${w('seconds')}.` }))
 const fig = v => el('figure', {}, draw(S.job, v.g, name), el('figcaption', { className: 'small', textContent: caption(v) }))
 if (S.pair) return at.replaceChildren(el('div', { className: 'pair' }, ...S.pair.map(i => { const f = fig(S.versions[i]); f.append(S.versions[i].how === 'small' ? btn(`${w('large')} · ${money(j.price[1])}`, () => make({ g: S.versions[i].g, list: ['careful'] }), 'second') : btn(w('take'), () => { S.at = i; S.pair = null; result() }, 'second')); return f })))
 const v = S.versions[S.at]
 at.replaceChildren(fig(v), ...v.made ? [S.job === 'birthday' && !v.g.plate ? wrong(v) : null, change(j, v)].filter(Boolean) : [], ...S.versions.length > 1 ? [el('div', { className: 'versions', role: 'group', aria: { label: w('versions') } }, ...S.versions.map((v, i) => btn(v.made ? `${i} · ${v.fixed ? pick(SAID.nameShort) : w(v.how)}` : w('ex'), () => { S.at = i; result(); document.querySelectorAll('.versions button')[i].focus() }, '', { aria: { pressed: i === S.at } })))] : [])
}
/** One line under the result: the next version is made from this one. */
function change(j, v) {
 const line = el('input', { id: 'change', maxLength: 200, autocomplete: 'off' }), cost = j.price[v.how === 'careful' ? 1 : 0]
 const go = (said, more = {}) => { if (!said.trim()) { say(w('sayWhat')); return line.focus() } make({ g: { ...v.g, ...more }, list: [v.how === 'careful' ? 'careful' : 'quick'], said: said.trim() }) }
 return el('form', { className: 'change', onsubmit: e => { e.preventDefault(); const known = (CHANGES[j.id] ?? []).find(([name]) => pick(name) === line.value.trim()); go(line.value, known?.[1](v.g)) } }, el('label', { htmlFor: 'change', textContent: w('change') }),
  el('div', { className: 'chips' }, ...(CHANGES[j.id] ?? []).map(([name]) => btn(pick(name), () => { line.value = pick(name); line.focus() }, 'chip'))), el('div', { className: 'line' }, line, el('button', { type: 'submit', className: 'second', textContent: `${w('changeGo')} · ${money(cost)}` })))
}
/** A misspelt name: the page writes it, and nobody pays again. */
function wrong(v) {
 return el('p', { className: 'wrong' }, `${w('nameLook')} `, btn(w('nameBad'), () => {
  const box = el('input', { value: v.g.name, maxLength: 24, aria: { label: w('nameT') } })
  sheet(w('nameT'), [], [box, el('p', { className: 'small', textContent: w('nameWhy') }), btn(`${w('nameGo')} · ${money(0)}`, () => { const name = box.value.trim(); if (!name) return box.focus(); S.versions.push({ made: true, fixed: true, how: v.how, cost: 0, secs: 0, g: { ...v.g, name, shown: name, plate: true } }); S.at = S.versions.length - 1; close(); result(); say(w('ready')) }, 'main'), btn(w('not'), close)])
 }, 'link'))
}
function make(ask = {}) {
 if (!signed) return sheet(w('signT'), [w('sign1'), w('sign2'), w('sign3')], [btn(`${w('signGo')} · ${money(price(job(S.job)))}`, () => { signed = true; close(); make(ask) }, 'main'), btn(w('not'), close)])
 const j = job(S.job), list = ask.list ?? (how.v === 'both' ? ['quick', 'careful'] : how.v === 'four' ? ['small', 'small', 'small', 'small'] : [how.v]), costs = k => k === 'small' ? SMALL : j.price[k === 'careful' ? 1 : 0]
 if (left() < list.reduce((sum, k) => sum + costs(k), 0)) return sheet(w('used'), [w('anew')], [btn(w('anewGo'), () => { spent = 0; close(); make(ask) }, 'main'), btn(w('not'), close)])
 const longest = j.secs[list.includes('careful') ? 1 : 0], g = { ...(ask.g ?? S.give) }
 S.busy = longest; S.pair = null; press(); result(); say(w('waiting')); if (innerWidth < 761) scrollTo({ top: 0 })
 clock = setTimeout(() => { S.busy = 0; const first = S.versions.length; for (const k of list) { const i = k === 'careful' ? 1 : 0, n = S.versions.length, name = g.name ?? ''; spent += costs(k); S.versions.push({ made: true, how: k, said: ask.said, cost: costs(k), secs: j.secs[i], g: { ...g, n, careful: k === 'careful', ...(S.job === 'birthday' && !g.plate ? { shown: k === 'careful' || name.length < 3 ? name : slip(name) } : {}) } }) } S.at = S.versions.length - 1; S.pair = list.length > 1 ? list.map((_, i) => first + i) : null; press(); result(); say(w('ready')) }, 1400)
}
/** As the quick models do now and then: two letters change places. So the drawing shows what one does then. */
const slip = s => { const a = [...s], n = a.length; return [...a.slice(0, n - 2), a[n - 1], a[n - 2]].join('') }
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
 S = { ...fresh(), job: id, from: from?.id ?? null, give: g, versions: [{ g: { ...g } }] }; how.v = 'quick'; if (keep) where(id)
 render(); scrollTo(0, 0); $('#main').focus({ preventScroll: true })
}
/** Each job has an address: ?job=birthday. Some viewers refuse to change it, and then it stays. */
const where = id => { const to = new URLSearchParams(location.search); id ? to.set('job', id) : to.delete('job'); L ? to.set('lang', 'pt') : to.delete('lang'); try { history.pushState({ id }, '', `?${to}`) } catch { try { history.pushState({ id }, '') } catch { /* no history here */ } } }
function leave(keep = true) { if (keep && S.job) where(null); clearTimeout(clock); S = fresh(); render(); scrollTo(0, 0); $('#main').focus({ preventScroll: true }) }
function render() {
 document.documentElement.lang = L ? 'pt-PT' : 'en-GB'; document.title = w('brand'); for (const e of document.querySelectorAll('[data-t]')) e.textContent = w(e.dataset.t); $('#lang').textContent = w('other'); $('#lang').lang = L ? 'en' : 'pt'; $('#home').textContent = (S.job ? '‹ ' : '') + w('brand'); $('#left').textContent = leftSays()
 S.job ? tool() : home()
}
$('#lang').onclick = () => { L = 1 - L; if (S.job) { const id = S.job; S = { ...fresh(), job: id, from: S.from, give: start(id), versions: [{ g: start(id) }] }; clearTimeout(clock) } render(); $('#lang').focus() }
$('#home').onclick = () => leave(); addEventListener('popstate', e => e.state?.id ? open(e.state.id, null, false) : leave(false)); matchMedia('(max-width:760px)').addEventListener('change', () => S.job && press())
{ const to = new URLSearchParams(location.search), id = to.get('job'); if (to.get('lang') === 'pt') L = 1; job(id) ? (history.replaceState({ id }, ''), open(id, null, false)) : render() }
