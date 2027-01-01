// node tile.mjs <drawing, from the work folder> <width> <tile title> [steps]: opens a tile by its "Make one like this", then presses steps by name; type: and wait: as in walk.mjs
import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright')
const [f, w, tile, ...steps] = process.argv.slice(2); const b = await chromium.launch(), p = await b.newPage({ viewport: { width: +w, height: 844 } }); const errs = []; p.on('pageerror', e => errs.push(e.message))
await p.goto(new URL('../' + f, import.meta.url).href); await p.waitForTimeout(300)
const vis = () => p.evaluate(() => [...document.querySelectorAll('h1,h2,h3,[role=dialog] p,output,[aria-live]')].filter(e => e.checkVisibility() && e.innerText.trim()).map(e => e.innerText.replace(/\s+/g, ' ').trim().slice(0, 70)).join(' / '))
const ctl = () => p.evaluate(() => [...document.querySelectorAll('button,a[href],input,textarea,select')].filter(e => e.checkVisibility()).map(e => `${e.tagName.toLowerCase()} "${(e.innerText || e.value || e.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 40)}"`).join(' | '))
let n = 0
const card = p.locator('article, li, .card, section > div').filter({ hasText: tile }).filter({ has: p.getByRole('link', { name: 'Make one like this' }) }).last()
await card.getByRole('link', { name: 'Make one like this' }).first().click(); n++; await p.waitForTimeout(300); console.log('-> tile', tile, '\n   H:', await vis())
for (const s of steps) {
  if (s.startsWith('wait:')) { await p.waitForTimeout(+s.slice(5) * 1000); continue }
  if (s.startsWith('type:')) { await p.locator('textarea:visible, input:not([type]):visible, input[type=text]:visible').first().fill(s.slice(5)); console.log('-> typed'); continue }
  const exact = s.startsWith('='), name = s.replace(/^=/, '')
  const loc = p.getByRole('button', { name, exact }).or(p.getByRole('link', { name, exact })).or(p.getByRole('radio', { name, exact })).filter({ visible: true }).first()
  try { await loc.click({ timeout: 2000 }); n++; await p.waitForTimeout(300); console.log('->', s, '\n   H:', await vis()) } catch { console.log('XX', s, 'not found'); break }
}
console.log('PRESSES', n, 'ERR', errs.length ? errs : 'none', '\n   B:', await ctl()); await b.close()
