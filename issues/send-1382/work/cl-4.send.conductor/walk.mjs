// node walk.mjs <drawing, from the work folder> <width> "step" ... : presses buttons by visible text, in order. has:TEXT presses a button that contains TEXT, =TEXT an exact name, type:WORDS fills the first box, wait:S waits S seconds
import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright')
const [file, width, ...steps] = process.argv.slice(2)
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: +width, height: width == 390 ? 844 : 900 } })
await p.goto(new URL('../' + file, import.meta.url).href); await p.waitForTimeout(200)
const list = async () => (await p.evaluate(() => [...document.querySelectorAll('button,a[href],input:not([type=radio]),select,textarea,label')].filter(e => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden').map(e => `${e.tagName.toLowerCase()} "${(e.innerText || e.value || e.placeholder || e.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 50)}"`))).join(' | ')
const head = async () => (await p.evaluate(() => [...document.querySelectorAll('h1,h2,h3,[role=status],output,.status')].filter(e => e.getClientRects().length).map(e => e.innerText.replace(/\s+/g, ' ').trim().slice(0, 80)).filter(Boolean).slice(0, 6))).join(' / ')
for (const s of steps) {
  if (s.startsWith('wait:')) { await p.waitForTimeout(+s.slice(5) * 1000); console.log(`-> waited ${s.slice(5)} s
   H: ${await head()}`); continue }
  if (s.startsWith('type:')) { const t = p.locator('textarea:visible, input[type=text]:visible, input:not([type]):visible').first(); await t.fill(s.slice(5)); console.log(`-> typed`); continue }
  if (s.startsWith('label:')) { await p.locator('label:visible', { hasText: new RegExp('^\\s*' + s.slice(6) + '\\s*$') }).first().click(); await p.waitForTimeout(200); console.log(`-> ${s} (set, not counted)`); continue }
  if (s.startsWith('has:')) { try { await p.locator('button:visible, a:visible', { hasText: s.slice(4) }).first().click({ timeout: 2000 }); await p.waitForTimeout(250); console.log(`-> ${s}\n   H: ${await head()}\n   B: ${await list()}`) } catch { console.log(`XX ${s}: not found`); break } continue }
  const last = s.startsWith('last:'), exact = s.startsWith('='), name = s.replace(/^(link|last):|^=/, '')
  const all = p.getByRole(s.startsWith('link:') ? 'link' : 'button', { name, exact }).filter({ visible: true }), loc = last ? all.last() : all.first()
  try { await loc.click({ timeout: 2000 }); await p.waitForTimeout(200); console.log(`-> ${s}\n   H: ${await head()}\n   B: ${await list()}`) } catch (e) { console.log(`XX ${s}: not found`); break }
}
await b.close()
