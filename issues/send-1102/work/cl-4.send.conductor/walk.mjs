// A trial of the drawings of #1102 by cl-4.send.conductor (Issues__Send). Run from this folder: node walk.mjs ../cl-3.send.conductor/home.html 390 "A card" "type:Happy new year" "Send it to somebody". Presses buttons by their words; type: fills the first box. Made-up words only.
// node walk.mjs <file> <width> "text1" "text2" ...  : presses buttons by visible text, in order, and lists what can be pressed after each
import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright')
const [file, width, ...steps] = process.argv.slice(2)
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: +width, height: width == 390 ? 844 : 900 } })
await p.goto('file://' + new URL(file, import.meta.url).pathname); await p.waitForTimeout(200)
const list = async () => (await p.evaluate(() => [...document.querySelectorAll('button,a[href],input:not([type=radio]),select,textarea,label')].filter(e => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden').map(e => `${e.tagName.toLowerCase()} "${(e.innerText || e.value || e.placeholder || e.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 50)}"`))).join(' | ')
const head = async () => (await p.evaluate(() => [...document.querySelectorAll('h1,h2,h3,[role=status],output,.status')].filter(e => e.getClientRects().length).map(e => e.innerText.replace(/\s+/g, ' ').trim().slice(0, 80)).filter(Boolean).slice(0, 6))).join(' / ')
for (const s of steps) {
  if (s.startsWith('type:')) { const t = p.locator('textarea:visible, input[type=text]:visible, input:not([type]):visible').first(); await t.fill(s.slice(5)); console.log(`-> typed`); continue }
  const exact = s.startsWith('='), loc = p.getByRole('button', { name: s.replace(/^=/, ''), exact }).filter({ visible: true }).first()
  try { await loc.click({ timeout: 2000 }); await p.waitForTimeout(200); console.log(`-> ${s}\n   H: ${await head()}\n   B: ${await list()}`) } catch (e) { console.log(`XX ${s}: not found`); break }
}
await b.close()
