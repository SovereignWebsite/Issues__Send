// From this folder with Playwright and Chromium installed, run node keyboard-rows.cjs
// Pass keep-place.html as the argument to try the previous drawing.
const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const { pathToFileURL } = require('node:url')
const { resolve } = require('node:path')
const url = pathToFileURL(resolve(__dirname, process.argv[2] || 'keep-place-focus.html')).href
const settle = page => page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(() => done(true)))))
async function check(page, index) {
    await settle(page)
    const actual = await page.evaluate(() => {
        const row = document.activeElement
        const head = document.querySelector('#head')
        const boundary = getComputedStyle(head).position === 'sticky' ? head.getBoundingClientRect().bottom : 0
        const rect = row.getBoundingClientRect()
        return { index: Array.from(document.querySelectorAll('.file')).indexOf(row) + 1, top: rect.top, bottom: rect.bottom, boundary, height: innerHeight }
    })
    assert.equal(actual.index, index)
    assert.ok(actual.top >= actual.boundary - 0.5 && actual.bottom <= actual.height + 0.5, JSON.stringify(actual))
}
async function run(){
    const browser = await chromium.launch()
    try {
        for (const width of [390, 1280]) for (const lang of ['en','pt']) {
            const page = await browser.newPage({ viewport: {width, height:844}, offline:true })
            await page.goto(url)
            if (lang === 'pt') {
                await page.click('#lang')
                await page.click('#reset')
            }
            assert.equal(await page.locator('html').getAttribute('lang'),lang)
            await check(page,50)
            for (let i=49; i>=47; --i) { await page.keyboard.press('Shift+Tab'); await check(page,i) }
            for (let i=48; i<=50; ++i) { await page.keyboard.press('Tab'); await check(page,i) }
            for (const control of ['action','fail','action','action','action']) await page.click('#'+control)
            const open = page.locator('button.file[aria-expanded=true]')
            assert.equal(await open.count(),1)
            await open.focus()
            await check(page,52)
            await page.keyboard.press('Shift+Tab')
            await check(page,51)
            console.log('Passed',width,lang)
            await page.close()
        }
    } finally { await browser.close() }
}
run().catch(error=>{console.error(error);process.exitCode=1})
