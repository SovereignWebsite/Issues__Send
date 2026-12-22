// Run: node test.cjs [folder for screenshots]. AXE is the path of axe.min.js; without it that part is skipped, and says so.
const http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert')
const { chromium } = require('playwright')
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' }
const server = http.createServer((request, answer) => {
    const file = path.join(__dirname, path.normalize(new URL(request.url, 'http://x').pathname).replace(/\/$/, '/index.html'))
    if (!fs.existsSync(file)) return answer.writeHead(404).end()
    answer.writeHead(200, { 'content-type': types[path.extname(file)] || 'text/plain' }).end(fs.readFileSync(file))
})
const done = name => console.log('ok   ' + name)

async function main() {
    await new Promise(ready => server.listen(0, '127.0.0.1', ready))
    const url = `http://127.0.0.1:${server.address().port}/`
    const browser = await chromium.launch()
    const page = await browser.newPage({ viewport: { width: 1000, height: 900 } })
    const faults = [], asked = []
    page.on('pageerror', error => faults.push(error.message))
    page.on('console', message => message.type() === 'error' && !message.location().url.endsWith('favicon.ico') && faults.push(message.text()))
    page.on('request', request => asked.push(request.url()))
    await page.addInitScript(() => {
        window.heard = []
        document.addEventListener('send-passphrase:changed', event => window.heard.push({ from: event.target.id, ...event.detail }))
    })
    await page.goto(url)
    const ours = page.locator('#ours'), theirs = page.locator('#theirs')
    const value = part => part.evaluate(element => element.value)
    const last = () => page.evaluate(() => window.heard.at(-1))
    const field = ours.getByRole('textbox', { name: 'Passphrase', exact: true })

    await field.waitFor()
    assert.match(await value(ours), /^(\w+ ){5}\w+$/)
    assert.deepEqual(await last(), { from: 'ours', on: true, filled: true, suggested: true })
    done('it starts on, with six suggested words, and says so')

    assert.equal(await value(theirs), '')
    assert.ok(await theirs.getByText('Not locked. Whoever has the link can read this.').isVisible())
    await theirs.getByRole('switch', { name: 'Lock it with a phrase' }).check()
    assert.equal((await value(theirs)).split(' ').length, 4)
    assert.equal((await last()).from, 'theirs')
    done('the second one has its own words and settings, and the event says which one spoke')

    // From here, keyboard only.
    const before = await value(ours), other = await value(theirs)
    await page.evaluate(() => { document.activeElement.blur(); window.getSelection().removeAllRanges() })
    const focus = () => page.evaluate(() => document.querySelector('#ours').shadowRoot.activeElement?.id)
    await page.locator('h1').click()
    await page.keyboard.press('Tab'); assert.equal(await focus(), 'on')
    await page.keyboard.press('Tab'); assert.equal(await focus(), 'words')
    await page.keyboard.press('Control+A'); await page.keyboard.type('my own'); await page.keyboard.press('Enter'); await page.keyboard.type('words')
    assert.equal(await value(ours), 'my own words')
    assert.deepEqual(await last(), { from: 'ours', on: true, filled: true, suggested: false })
    await page.keyboard.press('Tab'); assert.equal(await focus(), 'suggest')
    assert.notEqual(await ours.locator('#suggest').evaluate(element => getComputedStyle(element).outlineStyle), 'none')
    await page.keyboard.press('Enter')
    assert.notEqual(await value(ours), 'my own words'); assert.notEqual(await value(ours), before)
    await page.keyboard.press('Shift+Tab'); await page.keyboard.press('Shift+Tab'); await page.keyboard.press('Space')
    assert.equal(await value(ours), ''); assert.ok(!await field.isVisible())
    assert.deepEqual(await last(), { from: 'ours', on: false, filled: false, suggested: false })
    assert.ok(await ours.getByText('Anyone who has the link can read this.').isVisible())
    await page.keyboard.press('Space'); assert.equal((await value(ours)).split(' ').length, 6)
    assert.equal(await value(theirs), other)
    done('typing, a new suggestion, off and on again, by keyboard only; the other one did not change')

    const style = part => part.locator('#words').evaluate(element => { const s = getComputedStyle(element); return [s.color, s.borderRadius, s.fontFamily] })
    const [one, two] = [await style(ours), await style(theirs)]
    one.forEach((found, i) => assert.notEqual(found, two[i]))
    done('colour, shape and font come from the page')

    const words = await page.evaluate(() => JSON.stringify(window.heard) + document.body.innerHTML)
    assert.ok(!words.includes(await value(ours)) && !words.includes('my own words'))
    assert.ok(asked.every(address => address.startsWith(url) && !address.includes('?')))
    done('no event, no markup of the page and no request carried the passphrase')

    const plain = await browser.newPage()
    await plain.goto(url + 'theme.css')
    const early = await plain.evaluate(async () => {
        const part = document.createElement('send-passphrase')
        part.value = 'set early'; document.body.append(part)
        await import('/uses.js'); await part.whenReady()
        const input = part.shadowRoot.querySelector('#words'), shown = [input.value, part.value]
        part.remove(); document.body.append(part); await new Promise(next => setTimeout(next, 50))
        part.shadowRoot.querySelector('#on').click()
        return [...shown, part.on]
    })
    assert.deepEqual(early, ['set early', 'set early', false])
    done('a value set before the code loads is kept, and the part still works after it is moved')

    // Why a component does not load a file of shared values: a value set on :host hides the page's own.
    const hidden = await plain.evaluate(() => {
        document.documentElement.style.setProperty('--sg-radius', '9px')
        const box = document.createElement('div'); document.body.append(box)
        box.attachShadow({ mode: 'open' }).innerHTML = '<style>:host { --sg-radius: 1px } p { border-radius: var(--sg-radius) }</style><p></p>'
        return getComputedStyle(box.shadowRoot.querySelector('p')).borderRadius
    })
    assert.equal(hidden, '1px')
    done('shown: shared values loaded inside a component would hide the theme of the page')

    await page.reload(); await field.waitFor()
    await theirs.getByRole('switch').waitFor()
    if (process.env.AXE) {
        for (const colorScheme of ['light', 'dark']) for (const state of ['first', 'swapped']) {
            await page.emulateMedia({ colorScheme })
            if (state === 'swapped') { await ours.getByRole('switch').click(); await theirs.getByRole('switch').click() }
            await page.addScriptTag({ path: process.env.AXE })
            const found = await page.evaluate(() => axe.run())
            assert.deepEqual(found.violations.map(v => v.id + ' ' + v.nodes.map(n => n.target)), [])
            done(`axe, ${colorScheme}, ${state}: 0 faults, ${found.passes.length} rules passed, ${found.incomplete.length} left for a person`)
            for (const part of [ours, theirs]) {                                   // axe cannot measure this field, so we do
                const contrast = await part.locator('#words').evaluate(element => {
                    const light = colour => colour.match(/\d+/g).slice(0, 3).map(n => n / 255).map(n => n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4)
                        .reduce((sum, n, i) => sum + n * [0.2126, 0.7152, 0.0722][i], 0.05)
                    const style = getComputedStyle(element), pair = [light(style.color), light(style.backgroundColor)]
                    return Math.max(...pair) / Math.min(...pair)
                })
                assert.ok(contrast >= 4.5, `contrast ${contrast}`)
            }
            if (process.argv[2]) await page.screenshot({ path: path.join(process.argv[2], `${colorScheme}-${state}.png`) })
            if (state === 'swapped') { await ours.getByRole('switch').click(); await theirs.getByRole('switch').click() }
        }
    } else console.log('skip axe: AXE is not set')
    await page.setViewportSize({ width: 320, height: 800 })
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    const long = 'maple otter lemon ridge cobalt wind'
    await ours.evaluate((element, text) => { element.value = text }, long)
    assert.ok(await ours.locator('#words').evaluate(element => element.scrollHeight <= element.clientHeight + 1))
    if (process.argv[2]) await page.screenshot({ path: path.join(process.argv[2], 'phone.png') })
    done('six words can be read whole, and no sideways scroll at 320 wide')
    assert.deepEqual(faults, [])
    done('no error in the console')
    await browser.close()
}
main().catch(error => { console.error(error); process.exitCode = 1; setTimeout(() => process.exit(1), 200) }).finally(() => server.close())
