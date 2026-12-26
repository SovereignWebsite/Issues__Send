// The cards of the films, made with the pages of the site itself, and opened again. From a checkout of the site with tests/browser.mjs: node <here>/cards.mjs
import { writeFile, readFile } from 'node:fs/promises'
const M = await import(process.cwd() + '/tests/browser.mjs'), { DRAWINGS } = await import(process.cwd() + '/website/assets/secret/drawn/index.mjs'), { start, end, visitor, saved, go, toOpen, says, picture, lockedText, WAIT } = M, OUT = import.meta.dirname, K = 'tulip-ladder-42'
await start(); const only = process.argv.slice(2), want = n => !only.length || only.includes(n)
for (const [id, name] of [['saturn', 'planet'], ['monarch', 'butterfly'], ['alpine', 'lake']]) if (want(name)) {
  const v = await visitor(), { page: p } = v; await go(p, '/secret/share/'); await p.waitForSelector('#make'); await p.fill('#secret', K); if (await p.isChecked('#lock')) await p.locator('#lock').evaluate(x => x.click())
  await p.evaluate(n => { const d = document.querySelector('input[name=days][value="30"]'); d.value = '0'; d.click(); document.querySelector(`input[name=artwork][value="${n}"]`).click() }, DRAWINGS.findIndex(d => d.id === id)); await p.waitForFunction(() => /no end date/.test(document.querySelector('#card').alt)); await p.waitForTimeout(1500)
  const png = Buffer.from((await p.evaluate(() => { const i = document.querySelector('#card'), c = document.createElement('canvas'); c.width = i.naturalWidth; c.height = i.naturalHeight; c.getContext('2d').drawImage(i, 0, 0); return c.toDataURL('image/png') })).split(',')[1], 'base64'); await writeFile(`${OUT}/card-${name}.png`, png); await v.context.close()
  const w = await visitor(); await go(w.page, '/secret/'); await w.page.waitForSelector('#open'); await w.page.setInputFiles('#file', picture(png)); await w.page.waitForSelector('#read:not([hidden])', { timeout: WAIT }); console.log(name, 'opens:', (await w.page.textContent('#read-text')) === K); await w.context.close()
}
if (want('mine')) {
  const v = await visitor(), { page: p } = v; p.setDefaultTimeout(15000); await go(p, '/keys/'); await p.click('#make-key'); await p.waitForSelector('#save-backup', { timeout: WAIT }); await saved(p, () => p.click('#save-backup')); const lock = await saved(p, () => p.click('#save-public-picture')); await writeFile(`${OUT}/card-lock.png`, lock.body)
  const f = await visitor(); await go(f.page, '/use-cases/for-one-person/'); await f.page.waitForLoadState('networkidle'); await f.page.setInputFiles('#their-picture', picture(lock.body)); await f.page.waitForSelector('#their-print', { timeout: WAIT }); await f.page.fill('#secret-text', K); await lockedText(f.page)
  const mine = await saved(f.page, () => f.page.click('#save-picture')); await writeFile(`${OUT}/card-mine.png`, mine.body)
  await toOpen(p); await p.setInputFiles('#open-picture', picture(mine.body)); await p.waitForTimeout(6000); await p.screenshot({ path: `${OUT}/../mine-open.png` }); const show = p.getByRole('button', { name: /^Show/ }); if (await show.count()) await show.first().click(); await p.waitForTimeout(1500); console.log('mine opens with the key:', p.url(), (await p.locator('main').innerText()).includes(K) || await p.evaluate(k => [...document.querySelectorAll('textarea, input, pre, #read-text, #secret-text')].some(x => (x.value ?? x.textContent).includes(k) || x.textContent.includes(k)), K))
  await toOpen(f.page); await f.page.setInputFiles('#open-picture', picture(mine.body)); await f.page.waitForTimeout(2500); console.log('in the browser of the friend:', (await f.page.locator('main').innerText()).includes(K))
}
if (want('agents')) {
  const lock = await readFile('www/test-agents/crumb/public-key.png').catch(() => null), f = await visitor(); f.page.setDefaultTimeout(15000); await go(f.page, '/use-cases/for-one-person/'); await f.page.waitForLoadState('networkidle')
  if (!lock) console.log('no picture of the key of Crumb'); else { await f.page.setInputFiles('#their-picture', picture(lock)); await f.page.waitForSelector('#their-print', { timeout: WAIT }); await f.page.fill('#secret-text', K); await lockedText(f.page); const got = await saved(f.page, () => f.page.click('#save-picture')); await writeFile(`${OUT}/card-agents.png`, got.body); console.log('agents made') }
}
await end()
