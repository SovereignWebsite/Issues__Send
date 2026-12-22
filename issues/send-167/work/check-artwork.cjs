// Run with Node and Playwright. No network requests leave the browser.
const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const path = require('node:path')
const fs = require('node:fs')
const root = path.resolve(process.argv[2] || path.join(__dirname, '../../send-209/work/secret'))
const url = 'https://sovereignwebsite.github.io/Issues__Send/issues/send-209/work/secret/'

async function test() {
    const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined })
    try {
        const p = await browser.newPage({ viewport: { width: 390, height: 844 } })
        let requests = 0, offline = false
        await p.route('**/*', route => {
            const address = route.request().url()
            if (!address.startsWith(url)) return route.abort()
            const name = address.slice(url.length) || 'index.html'
            if (name === 'artwork.mjs') {
                requests++
                if (offline) return route.abort()
            }
            const file = path.resolve(root, name)
            if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) return route.abort()
            return route.fulfill({path: file, contentType: /\.m?js$/.test(name) ? 'text/javascript' : undefined})
        })
        await p.goto(url)
        assert.equal(requests, 0)
        await p.click('#to-make')
        await p.waitForSelector('#art-picker canvas')
        assert.equal(requests, 1)
        assert.equal(await p.locator('#art-picker canvas').count(), 6)
        await p.click('details.kind summary')
        await p.check('[name=kind][value=qr]')
        assert(await p.isHidden('#art-picker'))
        await p.check('[name=kind][value=strip]')
        await p.check('[name=artwork][value="1"]')
        await p.check('[name=mood][value="2"]')
        async function make() {
            await p.fill('#secret', 'A made-up note for a paper boat.')
            await p.click('#make-button')
            await p.waitForSelector('#send:not([hidden]),#make-error:not([hidden])')
            assert(await p.isVisible('#send'), await p.textContent('#make-error'))
        }
        await make()
        const count = await p.evaluate(async () => {
            const {paintArtwork} = await import('./artwork.mjs')
            const {drawCard} = await import('./card.mjs')
            const {KINDS,readPicture} = await import('./kinds/index.mjs')
            const {loadPicture} = await import('./picture.mjs')
            const {seal,open} = await import('./label.mjs')
            let total = 0
            for (const n of [10,240]) for (let design=0; design<6; design++) for (let mood=0; mood<3; mood++) {
                const bytes = await seal({text:'x'.repeat(n), opens:'open', endsAt:null})
                const canvas = document.createElement('canvas')
                const opt = {kind:KINDS[0], title:'A message for you', address:'send.sgit.ai', locked:false, until:'Demo', bytes}
                const ctx = canvas.getContext('2d', {willReadFrequently:true})
                const lower = () => ctx.getImageData(0,540,1080,810).data
                await drawCard(canvas,opt)
                const before = lower()
                await drawCard(canvas,{...opt, artwork:{design,mood,paintArtwork}})
                if (!lower().every((v,i)=>v===before[i])) throw Error('Pixels changed below the drawing')
                const picture = await loadPicture(await new Promise(resolve=>canvas.toBlob(resolve)))
                const back = await readPicture(picture)
                picture.close()
                if ((await open(back)).text !== 'x'.repeat(n)) throw Error('Message mismatch')
                total++
            }
            return total
        })
        assert.equal(count,36)
        console.log('36 round trips passed. Lower pixels unchanged.')
        await p.reload()
        await p.click('#to-make')
        await p.click('details.kind summary')
        await p.check('[name=kind][value=qr]')
        await make()
        offline = true
        await p.reload()
        await p.click('#to-make')
        await make()
        assert(await p.isHidden('#art-picker'))
        console.log('Sender, QR and fallback passed.')
    } finally { await browser.close() }
}
test().catch(error => { console.error(error); process.exitCode = 1 })
