/* Every picture is drawn here, by code. Words of a person go through esc. */
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`)
const svg = (w, h, body, name) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" ${name ? `role="img" aria-label="${esc(name)}"` : 'aria-hidden="true"'}>${body}</svg>`
const t = (x, y, size, s, fill = '#0F1424', more = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-family="Inter,system-ui,sans-serif" ${more}>${esc(s)}</text>`
const fit = (s, size, width) => Math.min(size, width / (Math.max(1, [...s].length) * .6))
/** A picture that comes from another tool, cut to a box. */
const put = (src, x, y, w, h) => src.html.replace('<svg ', `<svg x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" `).replace(/ role="img" aria-label="[^"]*"/, '')
const band = (words, w, h) => words ? `<path d="M0 ${h * .82}h${w}v${h * .18}h-${w}z" fill="#0F1424" opacity=".82"/>${t(w / 2, h * .94, fit(words, h * .085, w * .9), words, '#fff', 'text-anchor="middle" font-weight="700"')}` : ''
const LOOKS = { calm: ['#E3F2F0', '#0B7570', '#0F1424'], bright: ['#FFF0CF', '#B3391F', '#3A1410'] }
/** What the words of a person say: a title, a line, and the points of each part. */
function read(text) {
 const out = { title: '', line: '', parts: [] }
 for (const raw of text.split('\n')) { const l = raw.trim(); if (!l) continue
  if (/^# /.test(l)) out.title ||= l.slice(2); else if (/^## /.test(l)) out.parts.push({ name: l.slice(3), points: [] })
  else if (/^[-*] /.test(l)) { if (!out.parts.length) out.parts.push({ name: '', points: [] }); out.parts.at(-1).points.push(l.slice(2)) }
  else if (!out.title) out.title = l; else out.line ||= l }
 return out
}
const cut = (s, n) => s.length > n ? s.slice(0, n - 1) + '…' : s
const ART = {
 birthday({ name, shown, plate, loves, candles = 4, n = 0, careful }, label) {
  const sky = { garden: ['#CDEBD3', '#3E8E5A'], sea: ['#CFE8F7', '#2A7FB0'], stars: ['#2B2F63', '#4B4F93'] }[loves], dark = loves === 'stars', ink = dark ? '#fff' : '#3A1433', turn = n * 23
  const bits = [...Array(careful ? 26 : 14)].map((_, i) => { const x = (i * 97 + turn * 7) % 400, y = (i * 53 + turn * 3) % 250; return loves === 'garden' ? `<g transform="translate(${x} ${330 + (i * 31 % 120)})"><path d="M0 0v34" stroke="#2F6B45" stroke-width="3"/><circle r="9" fill="${['#E8658F', '#F4B63F', '#fff'][i % 3]}"/><circle r="3" fill="#7A4A10"/></g>` : loves === 'sea' ? `<path d="M${x - 20} ${340 + (i * 29 % 120)}q10 -9 20 0t20 0" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>` : `<circle cx="${x}" cy="${y + 60}" r="${1.5 + i % 3}" fill="#FFE9A8"/>` }).join('')
  const flags = [...Array(9)].map((_, i) => `<path d="M${i * 46 + 2} ${26 + 16 * Math.sin(i / 8 * 3.14)}h36l-18 30z" fill="${['#E8658F', '#F4B63F', '#0B7570'][(i + n) % 3]}"/>`).join('')
  const word = shown ?? name, s = fit(word, 64, 340), many = Math.min(candles, 13)
  return svg(400, 500, `<path fill="${sky[0]}" d="M0 0h400v500H0z"/><path fill="${sky[1]}" d="M0 340q100 -40 200 0t200 0v160H0z"/>${bits}${flags}
   ${t(200, 140, 27, pick(SAID.happy), ink, 'text-anchor="middle"')}${plate ? '<path fill="#fff" d="M22 152h356v76h-356z"/>' : ''}${t(200, 205, s, word, plate ? '#3A1433' : ink, 'text-anchor="middle" font-weight="800"')}
   <g transform="translate(200 ${400 + n % 2 * 6})"><ellipse cy="52" rx="112" ry="13" fill="#fff"/><path d="M-86 -12h172v62h-172z" fill="#F7C6D6"/><path d="M-86 -12h172v17q-14 16 -28 0t-29 0t-29 0t-29 0t-29 0t-28 0z" fill="#fff"/>${[...Array(many)].map((_, i) => -66 + (i + .5) * 132 / many).map(x => `<path d="M${x - 4} -48h8v36h-8z" fill="#0B7570"/><path d="M${x} -66q9 11 0 17q-9 -6 0 -17" fill="#F4A92B"/>`).join('')}</g>`, label)
 },
 garden({ src, winter, evening, bag, crop, face, words, n = 0 }, label) {
  const grass = winter ? '#EEF3F7' : evening ? '#7C8A45' : '#8CC379', sky = evening ? '#F6B98A' : winter ? '#D9E4EC' : '#BFE3F5', leaf = winter ? '#C4D0D8' : evening ? '#5E6B33' : '#3E8E5A'
  const snow = winter ? [...Array(44)].map((_, i) => `<circle cx="${(i * 71 + n * 19) % 400}" cy="${(i * 47) % 300}" r="${2 + i % 3}" fill="#fff"/>`).join('') : ''
  if (src) { const [x, y, w, h] = crop ? [src.w * .12, src.h * .1, src.w * .76, src.h * .76] : [0, 0, src.w, src.h], over = (c, o) => `<path d="M0 0h${src.w}v${src.h}H0z" fill="${c}" opacity="${o}"/>`; return svg(w, h, `<g transform="translate(${-x} ${-y})">${put(src, 0, 0, src.w, src.h)}${evening ? over('#E8603C', .3) : ''}${winter ? over('#fff', .35) + snow : ''}</g>${band(words, w, h)}`, label) }
  const body = `<path fill="${sky}" d="M0 0h400v300H0z"/><circle cx="${evening ? 320 : 70}" cy="${evening ? 145 : 55}" r="26" fill="${evening ? '#E8603C' : '#FFE08A'}"/><path fill="${grass}" d="M0 170q120 -30 400 0v130H0z"/>
   ${[40, 110, 300, 365].map((x, i) => `<path d="M${x - 5} 120h10v62h-10z" fill="#7A5A3C"/><circle cx="${x}" cy="${104 - i % 2 * 12}" r="36" fill="${leaf}"/>`).join('')}
   <path d="M120 212h170v10h-170zM120 190h170v9h-170zM132 222h8v34h-8zM270 222h8v34h-8z" fill="#8A5A33"/>
   <g><path d="M186 214q0 -48 22 -48t22 48z" fill="#B3391F"/><path d="M190 212h14v42h-14zM212 212h14v42h-14z" fill="#2B2F63"/><circle cx="208" cy="148" r="19" fill="#C98E66"/><path d="M188 146q2 -24 20 -24t20 24q-20 -12 -40 0" fill="#3A2418"/><circle cx="201" cy="150" r="2"/><circle cx="215" cy="150" r="2"/><path d="M201 158q7 5 14 0" fill="none" stroke="#3A1410" stroke-width="2"/></g>
   ${bag ? '' : '<g><path d="M244 184h32v28h-32z" fill="#F4B63F"/><path d="M252 184q8 -16 16 0" fill="none" stroke="#7A4A10" stroke-width="3"/></g>'}${snow}${face ? '<path d="M184 122h48v48h-48z" fill="#0F1424"/>' : ''}`
  const [x, y, w, h] = crop ? [120, 92, 176, 176] : [0, 0, 400, 300]
  return svg(w, h, `<g transform="translate(${-x} ${-y})">${body}</g>${band(words, w, h)}`, label)
 },
 mug(back = 'white') { const c = { white: '#fff', sand: '#F1E3CC', green: '#DCEBDD' }[back]; return `<path fill="${c}" d="M-400 -400h800v800h-800z"/><ellipse cy="74" rx="74" ry="10" fill="#0F1424" opacity=".14"/><path d="M56 -28q46 0 40 34t-46 30" fill="none" stroke="#0B7570" stroke-width="15"/><path d="M-60 -62h120l-8 118q-52 22 -104 0z" fill="#0B7570"/><ellipse cy="-62" rx="60" ry="12" fill="#075450"/><path d="M-4 24v-34M-4 -4q-24 -2 -24 -22q22 0 24 22M-4 -12q24 -2 24 -22q-22 0 -24 22" stroke="#E3F2F0" stroke-width="3" fill="#E3F2F0"/>` },
 product({ src, back }, label) { const one = (x, y, w, h, s, name) => `${src ? put(src, x, y, w, h) : `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${-w / 2} ${-h / 2} ${w} ${h}"><g transform="scale(${s})">${ART.mug(back)}</g></svg>`}<path d="M${x} ${y}h${w}v${h}h-${w}z" fill="none" stroke="#8892A0"/>${t(x + w / 2, y + h + 20, 13, name, '#525B6D', 'text-anchor="middle"')}`
  const s = pick(SAID.sizes).split(', '); return svg(400, 400, `<path fill="#F6F8FA" d="M0 0h400v400H0z"/>${one(20, 24, 200, 200, .8, s[0])}${one(20, 262, 200, 105, .48, s[1])}${one(244, 24, 136, 242, .58, s[2])}`, label) },
 info({ text, logo, look, n = 0 }, label) {
  const r = read(text), [bg, c, ink] = LOOKS[look], points = r.parts.flatMap(p => p.points).slice(0, 5); let y = 128
  const rows = points.map((p, i) => { const m = p.match(/\d[\d.,]*/), at = y + i * 64; return `<path d="M24 ${at}h352v54h-352z" fill="#fff"/><circle cx="58" cy="${at + 27}" r="21" fill="${c}"/>${t(58, at + 33, m ? fit(m[0], 17, 34) : 17, m ? m[0] : String(i + 1), '#fff', 'text-anchor="middle" font-weight="800"')}${t(92, at + 33, fit(p, 17, 272), p, ink)}` }).join('')
  return svg(400, 500, `<path fill="${bg}" d="M0 0h400v500H0z"/><path fill="${c}" d="M0 0h400v${n % 2 ? 14 : 8}H0z"/>${t(24, 62, fit(r.title, 32, 350), r.title, ink, 'font-weight="800"')}${t(24, 94, fit(r.line, 17, 350), r.line, ink)}${rows}${logo ? LOGO(326, 452) : ''}`, label)
 },
 deck({ text, look, logo, n = 0 }, label) {
  const r = read(text), [bg, c, ink] = LOOKS[look], all = r.parts.flatMap(p => p.points), pages = [{ h: r.title, s: r.line, big: 1 }, ...all.slice(0, 4).map(p => ({ h: p })), { h: r.parts.at(-1)?.name || r.title, s: all.at(-1) ?? '' }]; while (pages.length < 6) pages.push({ h: r.title })
  return svg(660, 272, `<path fill="#E9EEF4" d="M0 0h660v272H0z"/>` + pages.map((p, i) => { const x = 14 + i % 3 * 214, y = 14 + Math.floor(i / 3) * 128, m = p.h.match(/\d[\d.,]*/); return `<g transform="translate(${x} ${y})"><path fill="${p.big ? c : bg}" d="M0 0h204v116H0z"/>${!p.big && m ? t(14, 56, 40, m[0], c, 'font-weight="800"') : ''}${t(14, p.big ? 56 : m ? 84 : 52, fit(p.h, 19, 176), p.h, p.big ? '#fff' : ink, 'font-weight="700"')}${p.s ? t(14, p.big ? 78 : 76, fit(p.s, 12, 176), p.s, p.big ? '#fff' : ink) : ''}${t(190, 106, 9, String(i + 1), p.big ? '#fff' : ink, 'text-anchor="end"')}${logo ? `<g transform="translate(14 100) scale(.35)">${LOGO(0, 0)}</g>` : ''}</g>` }).join(''), label)
 },
 chart({ table, n = 0 }, label) {
  const rows = numbers(table), top = Math.max(1, ...rows.map(r => r[1])), step = 420 / Math.max(1, rows.length), w = Math.min(64, step - 2)
  return svg(480, 320, `<path fill="#fff" d="M0 0h480v320H0z"/>${t(30, 38, 20, pick(SAID.chartT), '#0F1424', 'font-weight="700"')}` + rows.map(([name, v], i) => { const h = v / top * 190, x = 30 + i * step + (step - w) / 2, y = 276 - h, r = Math.min(4, h); return `<path d="M${x} 276v${-(h - r)}q0 ${-r} ${r} ${-r}h${w - 2 * r}q${r} 0 ${r} ${r}v${h - r}z" fill="#0B7570"><title>${esc(name)}: ${v}</title></path>${t(x + w / 2, y - 8, 15, String(v), '#23283A', 'text-anchor="middle" font-weight="700"')}${t(x + w / 2, 298, fit(name, 14, step - 4), name, '#525B6D', 'text-anchor="middle"')}` }).join('') + '<path d="M30 276.5h420" stroke="#8892A0"/>', label)
 },
 page(text) { const r = read(text); let y = 74; return svg(400, 300, `<path fill="#E9EEF4" d="M0 0h400v300H0z"/><path fill="#fff" stroke="#D6DCE8" d="M90 20h220v290h-220z"/>${t(112, 60, fit(r.title, 20, 176), r.title, '#0F1424', 'font-weight="800"')}${r.parts.map(p => { let o = t(112, y += 26, 12, p.name, '#0F1424', 'font-weight="700"'); for (const q of p.points) o += t(118, y += 19, fit('• ' + q, 10.5, 172), '• ' + q); return o }).join('')}`) },
 voice() { return svg(400, 300, `<path fill="#EFE8FB" d="M0 0h400v300H0z"/>${[...Array(30)].map((_, i) => { const h = 14 + Math.abs(Math.sin(i * 1.7) * 62); return `<path d="M${24 + i * 12} ${90 - h / 2}v${h}" stroke="#5B3FA0" stroke-width="5" stroke-linecap="round"/>` }).join('')}<path fill="#fff" d="M60 160h280v140h-280z"/>${read(pick(SAID.notes)).parts[0].points.map((p, i) => t(82, 194 + i * 30, fit('• ' + p, 15, 240), '• ' + p)).join('')}`) },
 letter(a, b) { const one = (x, l) => `<path fill="#fff" stroke="#D6DCE8" d="M${x} 30h170v250h-170z"/>${t(x + 14, 62, 13, LETTER[l][0], '#0F1424', 'font-weight="700"')}${wrap(LETTER[l][1], 23).map((w, i) => t(x + 14, 90 + i * 19, 11.5, w)).join('')}`; return svg(400, 300, `<path fill="#E4EEFB" d="M0 0h400v300H0z"/>${one(20, a)}${one(210, b)}`) }
}
const wrap = (s, n) => s.split(' ').reduce((o, w) => ((o.at(-1) + ' ' + w).length > n ? o.push(w) : o[o.length - 1] = (o.at(-1) + ' ' + w).trim(), o), [''])
const LOGO = (x, y) => `<g transform="translate(${x} ${y})"><circle r="20" cx="20" cy="14" fill="#3E8E5A"/><path d="M20 26V6M20 16q-12 0 -12 -10q12 0 12 10M20 12q12 0 12 -10q-12 0 -12 10" stroke="#fff" stroke-width="2" fill="#fff"/></g>`
const numbers = s => s.split('\n').map(l => l.match(/^\s*(.+?)\s*[,;\t]\s*(\d+(?:\.\d+)?)\s*$/)).filter(Boolean).slice(0, 8).map(m => [m[1], Number(m[2])])
