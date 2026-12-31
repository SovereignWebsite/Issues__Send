// A trial of the drawings of #1102 by cl-4.send.conductor (Issues__Send): where the three doors of today stand on the first screen, and their place for the keyboard. Run from this folder: node measure.mjs
import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright')
const PAGES = [['cl-1.send.design/make.html', 'header, .site-head, body > div:nth-of-type(2)'], ['cl-3.send.conductor/home.html', null], ['cg-2.send.conductor/minute.html', null], ['cl-2.send.conductor/index.html', null]]
const DOORS = /^(choose a file|send a file|a password|send a password|open what i got|a file|a picture to open|paste|try a drop)$/i, TILES = /^(a card|a letter|a recording|thank you! a card|card$|letter$|recording$)/i, MOCK = /^(first visit|the other start|who comes back|making a card|ready|start again|make first|person first|dark|large text|what to make|who it is for|yes|no|it is already there|who is it for\?|en|pt|light|dark)$/i
const b = await chromium.launch()
for (const [f] of PAGES) for (const width of [390, 1280]) {
  const h = width === 390 ? 844 : 900, p = await b.newPage({ viewport: { width, height: h } }); await p.goto('file://' + new URL('../' + f, import.meta.url).pathname); await p.waitForTimeout(200)
  const r = await p.evaluate(() => {
    const t = e => (e.innerText || e.value || '').replace(/\s+/g, ' ').trim()
    const all = [...document.querySelectorAll('button')].filter(e => e.getClientRects().length).map(e => { const r = e.getBoundingClientRect(); return { t: t(e), top: r.top + scrollY, bottom: r.bottom + scrollY } })
    const h1 = [...document.querySelectorAll('h1,h2')].find(e => /what do you want to make/i.test(e.innerText)), brand = [...document.querySelectorAll('*')].find(e => e.children.length === 0 && /^(SGit Send|send\.sgit\.ai)$/.test(e.textContent.trim()))
    return { all, start: Math.min(...[h1, brand].filter(Boolean).map(e => e.getBoundingClientRect().top + scrollY)) }
  })
  // where the drawn page begins: above its brand line (the mock controls stand above it, or at the end)
  const start = /^(cg-2|cl-2)/.test(f) ? 0 : r.start - 12
  const doors = r.all.filter(x => DOORS.test(x.t)).map(x => `${x.t} ${Math.round(x.bottom - start)}`), tiles = r.all.filter(x => TILES.test(x.t)).map(x => Math.round(x.bottom - start))
  // keyboard: the order of the doors and the tiles among the buttons of the drawn page, mock controls left out
  const order = []; await p.keyboard.press('Tab'); for (let i = 0; i < 40; i++) { const n = await p.evaluate(() => (document.activeElement?.innerText || document.activeElement?.value || document.activeElement?.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim()); if (n && !MOCK.test(n) && !order.includes(n)) order.push(n); await p.keyboard.press('Tab') }
  const pos = re => order.findIndex(n => re.test(n)) + 1
  console.log(`${f} @${width}: page starts at ${Math.round(start)}; doors bottom: ${doors.join(', ')}; last tile bottom ${Math.max(...tiles)}; screen ${h}. Tab: first door #${pos(DOORS)}, first tile #${pos(TILES)} of ${order.length}: ${order.slice(0, 8).map(s => s.slice(0, 18)).join(' > ')}`)
  await p.close()
}
await b.close()
