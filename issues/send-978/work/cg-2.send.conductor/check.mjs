// With Playwright and Chromium installed, run node check.mjs beside the two pages.
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
const { chromium } = createRequire(import.meta.url)('playwright')
const browser = await chromium.launch()
try {
    for (const width of [320, 390, 1280]) for (const colorScheme of ['light', 'dark']) {
        const page = await browser.newPage({ viewport: { width, height: 844 }, colorScheme })
        const requests = []
        await page.route(/^https?:/, route => {
            requests.push(route.request().url())
            return route.abort()
        })
        page.setDefaultTimeout(3500)
        await page.goto(new URL('index.html', import.meta.url).href)
        const at = selector => page.locator(selector)
        const fits = async () => assert.ok(await page.evaluate(() => {
            const body = document.documentElement
            return body.scrollWidth <= body.clientWidth &&
                [...document.querySelectorAll('label, fieldset, .sheet, .reply')].every(el => el.scrollWidth <= el.clientWidth + 1)
        }), width + 'px, ' + colorScheme)
        for (const lang of ['en-GB', 'pt-PT']) {
            assert.equal(await at('html').getAttribute('lang'), lang)
            assert.equal(await at('main h2').count(), 4)
            assert.equal(await at('.reply').count(), 2)
            assert.equal(await at('a[href^="https:"]').count(), 1)
            assert.equal(await at('input:not([type=radio]), script, form').count(), 0)
            const unchanged = await at('figure').innerText()
            assert.ok(await at('#file').isChecked())
            assert.ok(await at('.original').isVisible())
            assert.ok(await at('.copy').isHidden())
            await fits()
            await at('#file').focus()
            await page.keyboard.press('ArrowRight')
            assert.ok(await at('#paste').isChecked())
            assert.ok(await at('.original').isHidden())
            assert.ok(await at('.copy').isVisible())
            assert.equal(await at('figure').innerText(), unchanged)
            await page.keyboard.press('Tab')
            assert.equal(await page.evaluate(() => document.activeElement.tagName), 'SUMMARY')
            await page.keyboard.press('Enter')
            assert.ok(await at('details p').isVisible())
            await fits()
            await at('label[for=file]').click()
            assert.ok(await at('.original').isVisible())
            assert.ok(await at('.copy').isHidden())
            await at('header a').click()
        }
        assert.equal(await at('html').getAttribute('lang'), 'en-GB')
        assert.deepEqual(requests, [])
        await page.close()
        console.log(width, colorScheme, 'both languages passed')
    }
} finally {
    await browser.close()
}
