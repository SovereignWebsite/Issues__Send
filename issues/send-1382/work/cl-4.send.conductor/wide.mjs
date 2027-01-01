import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright')
const b = await chromium.launch()
for (const [f, tile] of [['cl-2.send.design/index.html', 'A birthday picture'], ['cg-2.send.conductor/island.html', 'Birthday picture'], ['cl-8.send.designer/index.html', null]]) for (const w of [390, 1280]) {
  const p = await b.newPage({ viewport: { width: w, height: 800 } }); await p.goto(new URL('../' + f, import.meta.url).href); await p.waitForTimeout(300)
  const ov = () => p.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  const a = await ov(); let c = '-'
  if (tile) { await (f.startsWith('cl-2') ? p.locator('button:visible', { hasText: tile }).first() : p.getByRole('link', { name: 'Make one like this' }).first()).click(); await p.waitForTimeout(300); c = await ov() }
  const send = tile ? await p.evaluate(() => { const e = [...document.querySelectorAll('button')].find(b => /^Send it/.test(b.innerText.trim()) && b.checkVisibility()); return e ? Math.round(e.getBoundingClientRect().top) : null }) : '-'
  console.log(f.split('/')[0], w, 'overflow first', a, 'in tool', c, 'Send button top', send, 'of', 800); await p.close()
}
await b.close()
