// A trial of the drawings of #1103 by cl-4.send.conductor (Issues__Send). Run from this folder: node walk.mjs ../cl-3.send.conductor/back.html 390 "Open" "type:maple otter" "Open" "Make one back". Presses buttons by their words. type: fills the first box. label: sets a mock-up control, not counted. last: presses the last button with those words. Made-up words only.
import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright')
const [file, width, ...steps] = process.argv.slice(2)
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: +width, height: width == 390 ? 844 : 900 } })
await p.goto('file://' + new URL(file, import.meta.url).pathname); await p.waitForTimeout(200)
const list = async () => (await p.evaluate(() => [...document.querySelectorAll('button,a[href],input:not([type=radio]),select,textarea,label')].filter(e => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden').map(e => `${e.tagName.toLowerCase()} "${(e.innerText || e.value || e.placeholder || e.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 50)}"`))).join(' | ')
const head = async () => (await p.evaluate(() => [...document.querySelectorAll('h1,h2,h3,[role=status],output,.status')].filter(e => e.getClientRects().length).map(e => e.innerText.replace(/\s+/g, ' ').trim().slice(0, 80)).filter(Boolean).slice(0, 6))).join(' / ')
for (const s of steps) {
  if (s.startsWith('type:')) { const t = p.locator('textarea:visible, input[type=text]:visible, input:not([type]):visible').first(); await t.fill(s.slice(5)); console.log(`-> typed`); continue }
  if (s.startsWith('label:')) { await p.locator('label:visible', { hasText: new RegExp('^\\s*' + s.slice(6) + '\\s*$') }).first().click(); await p.waitForTimeout(200); console.log(`-> ${s} (set, not counted)`); continue }
  const last = s.startsWith('last:'), name = s.replace(/^(link|last):/, '')
  const all = p.getByRole(s.startsWith('link:') ? 'link' : 'button', { name, exact: false }).filter({ visible: true }), loc = last ? all.last() : all.first()
  try { await loc.click({ timeout: 2000 }); await p.waitForTimeout(200); console.log(`-> ${s}\n   H: ${await head()}\n   B: ${await list()}`) } catch (e) { console.log(`XX ${s}: not found`); break }
}
await b.close()
