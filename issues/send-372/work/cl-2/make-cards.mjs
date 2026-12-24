// The real cards of ideas 3 and 5: made and opened with the pages of the site itself, run here. node make-cards.mjs, from a checkout of the site with tests/browser.mjs
import { writeFile } from 'node:fs/promises'
const { start, end, visitor, saved, go, toOpen, says, picture, lockedText, WAIT } = await import(process.cwd() + '/tests/browser.mjs'), OUT = import.meta.dirname, K = 'tulip-ladder-42', W = 'maple river candle orbit velvet stone'
await start()
const v = await visitor(), { page: p } = v; p.setDefaultTimeout(12000)
for (const [i, name] of ['planet', 'butterfly', 'lake'].entries()) {
  await go(p, '/secret/share/'); await p.waitForTimeout(700); await p.waitForSelector('#make:visible'); await p.fill('#secret', K); await p.locator('#days-box').evaluate(e => { e.closest('details').open = true }); await p.check('input[name=days][value="30"]', { force: true }); await p.fill('#words', W); await p.check(`input[name=artwork][value="${i}"]`, { force: true }); await p.waitForTimeout(300); await p.click('#make-button')
  await p.waitForSelector('#save-picture:visible', { timeout: WAIT }); const d = await saved(p, () => p.click('#save-picture')); await writeFile(`${OUT}/card-${name}.png`, d.body)
  await go(p, '/secret/'); await p.waitForTimeout(700); const [f] = await Promise.all([p.waitForEvent('filechooser'), p.click('#choose')]); await f.setFiles(`${OUT}/card-${name}.png`); await p.waitForTimeout(1500); const box = p.locator('input:visible').first(); await box.fill(W); await box.press('Enter'); await p.waitForTimeout(3000); console.log(name, 'opens:', (await p.locator('main').innerText()).includes(K))
}
await go(p, '/keys/'); await p.click('#make-key'); await p.waitForSelector('#save-backup', { timeout: WAIT }); await saved(p, () => p.click('#save-backup')); const lock = await saved(p, () => p.click('#save-public-picture')); await writeFile(`${OUT}/card-lock.png`, lock.body)
const f = await visitor(); await go(f.page, '/use-cases/for-one-person/'); await f.page.waitForLoadState('networkidle'); await f.page.setInputFiles('#their-picture', picture(lock.body)); await f.page.waitForSelector('#their-print', { timeout: WAIT }); await f.page.fill('#secret-text', K); await lockedText(f.page)
const mine = await saved(f.page, () => f.page.click('#save-picture')); await writeFile(`${OUT}/card-mine.png`, mine.body)
await toOpen(p); await p.setInputFiles('input[type=file]', picture(mine.body)); await p.getByRole('button', { name: 'Show the secret' }).click({ timeout: WAIT }); await says(p, '#secret-text', new RegExp(K)); console.log('mine opens with the key: true')
await toOpen(f.page); await f.page.setInputFiles('input[type=file]', picture(mine.body)); await f.page.waitForTimeout(2500); console.log('in the browser of the friend:', (await f.page.locator('main').innerText()).includes(K)); await end()
