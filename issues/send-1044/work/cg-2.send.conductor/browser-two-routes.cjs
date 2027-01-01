// Run with node browser-two-routes.cjs where Playwright and Chromium are installed.
const assert = require('node:assert/strict')
const {pathToFileURL} = require('node:url')
const {join} = require('node:path')
const {chromium} = require('playwright')

async function check() {
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage({offline: true})
    const button = key => page.locator('[data-do="' + key + '"]')
    const load = async (lang, layout, job, list="full") => {
      const url = pathToFileURL(join(__dirname, 'two-routes.html'))
      url.search = new URLSearchParams({lang, layout, job, list}).toString()
      await page.goto(url.href)
      await page.evaluate(() => document.fonts.ready.then(() => true))
    }
    for (const [width,height] of [[320,568],[390,844],[1280,800]]) {
      await page.setViewportSize({width,height})
      for (const lang of ['pt','en']) {
        const pt = lang === 'pt'
        for (const layout of ['A','B']) {
          await load(lang,layout,'sent','empty')
          assert.equal(await page.locator('.frame .pad button').count(),3)
          await button('area').press('Enter')
          assert.equal(await button('sent').count(),0)
          assert.equal(await button('quick').count(),0)
        }
        for (const job of ['sent','cost']) {
          await load(lang,'A',job)
          assert.equal(await button('quick').count(),0)
          const note = await page.locator('.note').innerText()
          await load(lang,'B',job)
          assert.equal(await page.locator('.note').innerText(),note)
          assert.equal(await page.evaluate(() => scrollY),0)
          assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
          for (const key of ['usage','quick']) {
            const box = await button(key).boundingBox()
            assert.ok(box && box.y >= 0 && box.y+box.height <= height &&
              box.x >= 0 && box.x+box.width <= width, JSON.stringify({width,lang,job,key,box}))
            assert.ok(await button(key).evaluate(el => {
              const r = el.getBoundingClientRect()
              return el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
            }))
          }
        }
        for (const key of ['quick','sent']) {
          await load(lang,'B','sent')
          await button('area').press('Enter')
          assert.equal(await button('quick').innerText(),await button('sent').innerText())
          await button(key).press('Enter')
          assert.ok(await page.locator('#result').evaluate(el => el === document.activeElement))
          assert.equal(await page.locator('code').innerText(),pt ? '/pt/files/' : '/files/')
          const name = key === 'sent' ? 'menu' : pt ? 'atalho' : 'shortcut'
          const trail = pt ? 'Persona → Os teus ficheiros' : 'User area → Your files'
          assert.ok((await page.locator('.answer p').last().innerText()).endsWith(trail+' ('+name+')'))
        }
        console.log(width,height,lang,'passed')
      }
    }
  } finally {
    await browser.close()
  }
}
check().catch(error => {console.error(error); process.exitCode = 1})
