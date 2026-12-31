/** The trial page against the built pages of Send. Everything is answered on this machine; whatever else a page asks for is refused and written down.
 *   SEND_WWW=<the folder www of a tree of Send>  [AXE=<axe.min.js>]  [SHOT=<beginning of a name>]  node test_give.cjs */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), assert = require('assert/strict')
const WWW = process.env.SEND_WWW, HOME = 'https://openrouter.platform.sovereignweb.site', SEND = 'https://send.sgit.ai', T = { timeout: 15000 }
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2' }
const file = (dir, p) => { let f = path.join(dir, path.normalize(decodeURIComponent(p))); if (f.endsWith('/')) f += 'index.html'; return fs.existsSync(f) && fs.statSync(f).isFile() ? { status: 200, contentType: TYPES[path.extname(f)] ?? 'text/plain', body: fs.readFileSync(f) } : { status: 404, body: '' } }

async function visit(browser, { send = p => file(WWW, p), options = {}, give = null } = {}) {
    const context = await browser.newContext({ acceptDownloads: true, ...options }), other = [], faults = []
    await context.route('**/*', r => { const u = new URL(r.request().url()); if (u.origin === HOME) return r.fulfill(give && u.pathname === '/give.mjs' ? { status: 200, contentType: 'text/javascript', body: give } : file(__dirname, u.pathname)); if (u.origin === SEND) return r.fulfill(send(u.pathname)); const q = r.request(); other.push({ from: q.frame().page().url(), all: `${q.url()} ${q.postData() ?? ''} ${JSON.stringify(q.headers())}` }); return r.abort() })
    context.on('page', p => p.on('pageerror', e => faults.push(String(e)))); const page = await context.newPage(); page.on('console', m => m.type() === 'error' && !/404/.test(m.text()) && faults.push(m.text())); await page.goto(HOME + '/')
    const ask = async () => { await page.fill('#words', 'A question that stays'); await page.click('#ask button'); await page.locator('article').last().getByRole('button', { name: 'Turn this' }).click() }
    const go = async () => { const [w] = await Promise.all([page.waitForEvent('popup'), page.click('text="Take it to Send"')]); return w }
    const says = re => page.waitForFunction(s => [...document.querySelectorAll('.box [role=status]')].some(x => new RegExp(s).test(x.textContent)), re.source, T)
    return { context, page, other, faults, ask, go, says }
}
const boxed = w => w.waitForSelector('#send-form[data-stage="file"]', T), chosen = w => w.evaluate(async () => { const f = document.querySelector('#file').files[0]; return { name: f.name, type: f.type, text: await f.text() } })

const tests = {
    async 'an answer becomes a letter in the box of Send, letter by letter, and nothing else goes along; Send says sent'(b) {
        const v = await visit(b, { options: { viewport: { width: 390, height: 844 } } }); await v.ask(); const p = v.page
        assert.equal(await p.inputValue('textarea[id^=text]'), 'A weekend for four, and the dog\n\nSaturday: walk to the old mill, two hours, mostly flat.\n- Bring water for the dog\n- Lunch at the bridge\n\nSunday: breakfast late, then the market.')
        await p.fill('[id^=to]', 'Dear Tilda'); await p.fill('textarea[id^=text]', 'Come on Saturday: olá, 你好, 🐕.\n<b>Bring water</b>'); await p.fill('[id^=from]', 'Sunny Robin')
        const want = 'Dear Tilda,\n\nCome on Saturday: olá, 你好, 🐕.\n<b>Bring water</b>\n\nSunny Robin'; await p.click('summary'); assert.equal(await p.textContent('.along pre'), want); assert.match(await p.innerText('.along'), new RegExp(`${want.length} characters`))
        if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT + '-chat.png', fullPage: true })
        const w = await v.go(); await boxed(w); await v.says(/Send has it, and nothing is sent yet/); assert.deepEqual(await chosen(w), { name: 'text.txt', type: 'text/plain', text: want }); assert.match(await w.innerText('#take-says'), /From: Make with OpenRouter/)
        assert.ok(!(await w.content()).includes('A question that stays')); if (process.env.SHOT) await w.screenshot({ path: process.env.SHOT + '-send.png' })
        await w.click('label:has(input[name=via][value=picture])'); await w.click('#go'); await w.waitForSelector('#result:not(.hidden)', T); await p.waitForTimeout(300); await v.says(/nothing is sent yet/)
        await Promise.all([w.waitForEvent('download'), w.click('#give-save')]); await v.says(/Send says that it was sent/); assert.deepEqual(v.faults, []); assert.deepEqual(v.other.filter(o => o.from.startsWith(HOME)), [], 'our page asks nobody'); for (const x of ['Tilda', 'Saturday', 'Sunny', 'question']) assert.ok(!v.other.some(o => o.all.includes(x)), `Send tells nobody ${x}`); await v.context.close()
    },
    async 'the letter goes into a picture, and somebody else opens it in another browser and reads the same words'(b) {
        const v = await visit(b); await v.ask(); await v.page.fill('[id^=to]', 'Dear Tilda'); await v.page.fill('[id^=from]', 'Sunny Robin'); const want = await v.page.textContent('.along pre'), w = await v.go(); await boxed(w); await w.click('label:has(input[name=via][value=picture])'); await w.click('#go'); await w.waitForSelector('#result:not(.hidden)', T)
        const [d] = await Promise.all([w.waitForEvent('download'), w.click('#give-save')]), png = fs.readFileSync(await d.path()); await v.context.close()
        const o = await visit(b), p = o.page; await p.goto(SEND + '/open/'); await p.waitForLoadState('networkidle'); await p.setInputFiles('#open-picture', { name: 'got.png', mimeType: 'image/png', buffer: png }); await p.getByText('walk to the old mill').first().waitFor(T); if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT + '-open.png' })
        const [s] = await Promise.all([p.waitForEvent('download', T), p.getByRole('button', { name: /^(Save|Download)/ }).locator('visible=true').first().click()]); assert.equal(fs.readFileSync(await s.path(), 'utf8'), want); await o.context.close()
    },
    async 'as a text file, without a greeting; "Do not send it" in Send is said here'(b) {
        const v = await visit(b); await v.ask(); await v.page.fill('[id^=to]', 'Dear Tilda'); await v.page.click('text="A text file"'); assert.ok(!(await v.page.isVisible('[id^=to]'))); await v.page.fill('textarea[id^=text]', 'Only this')
        const w = await v.go(); await boxed(w); assert.equal((await chosen(w)).text, 'Only this'); await Promise.all([w.waitForEvent('close'), w.click('#take-stop').catch(() => {})]); await v.says(/It was not sent\. It is still here/); await v.context.close()
    },
    async 'Send loads again: it gets the same text once more. After "sent" it gets nothing'(b) {
        const v = await visit(b); await v.ask(); const w = await v.go(); await boxed(w); const one = await chosen(w); await w.reload(); await boxed(w); assert.deepEqual(await chosen(w), one)
        await w.click('label:has(input[name=via][value=picture])'); await w.click('#go'); await Promise.all([w.waitForEvent('download'), w.click('#give-save')]); await v.says(/was sent/); await w.reload(); await w.waitForTimeout(1500); assert.equal(await w.evaluate(() => document.querySelector('#file').files.length), 0); await v.context.close()
    },
    async 'a window that is closed, and one that is blocked, are said'(b) {
        const v = await visit(b); await v.ask(); const w = await v.go(); await boxed(w); await w.close(); await v.says(/window of Send was closed/)
        await v.page.evaluate(() => { window.open = () => null }); await v.page.click('text="Take it to Send"'); await v.says(/did not let this page open Send/)
        const [d] = await Promise.all([v.page.waitForEvent('download'), v.page.click('text="Save it here"')]); assert.equal(d.suggestedFilename(), 'letter.txt'); await v.context.close()
    },
    async 'nothing in it, or too much: no window opens'(b) {
        const v = await visit(b); await v.ask(); const p = v.page; await p.fill('textarea[id^=text]', '  '); await p.click('text="Take it to Send"'); await v.says(/nothing in it yet/)
        await p.evaluate(() => { const t = document.querySelector('textarea[id^=text]'); t.value = 'é'.repeat(524289) }); await p.click('text="Take it to Send"'); await v.says(/too long for Send/); assert.equal(v.context.pages().length, 1); await v.context.close()
    },
    async 'a page that is not Send, or a wrong word, gets no file'(b) {
        const fake = say => `<!doctype html><script>window.got=[];addEventListener('message',e=>got.push(e.data));const o=opener;${say}</script>`, wait = w => w.waitForTimeout(700).then(() => w.evaluate(() => window.got.length))
        const load = 'a'.repeat(32), good = `{is:'ready',v:1,load:'${load}'}`
        for (const [say, n] of [[`o.postMessage(${good},'*');o.postMessage(${good},'*')`, 1], [`o.postMessage({is:'ready',v:2,load:'${load}'},'*')`, 0], ["o.postMessage({is:'ready',v:1,load:'x'},'*')", 0], ["o.postMessage({is:'ready',v:1},'*')", 0], [`o.postMessage({is:'give',v:1,load:'${load}'},'*')`, 0], ["o.postMessage('ready','*')", 0], ["o.postMessage(null,'*')", 0]]) {
            const v = await visit(b, { send: () => ({ status: 200, contentType: 'text/html', body: fake(say) }) }); await v.ask(); const w = await v.go(); assert.equal(await wait(w), n, say); await v.context.close()
        }
        const v = await visit(b, { send: () => ({ status: 200, contentType: 'text/html', body: '<!doctype html>' }) }); await v.ask(); const w = await v.go()          // the window has gone to another site, which asks in the same words
        await v.context.route('https://other.example/', r => r.fulfill({ contentType: 'text/html', body: fake(`setInterval(()=>o.postMessage(${good},'*'),50)`) })); await Promise.all([w.waitForURL('https://other.example/'), w.evaluate(() => { location.href = 'https://other.example/' })]); assert.equal(await wait(w), 0); assert.ok(await w.evaluate(() => !!opener), 'it could ask')
        await Promise.all([w.waitForURL(SEND + '/take/'), w.evaluate(at => { location.href = at }, SEND + '/take/')]); await w.evaluate(g => { window.got = []; addEventListener('message', e => got.push(e.data)); opener.postMessage(g, '*') }, { is: 'ready', v: 1, load }); assert.equal(await wait(w), 1, 'back at Send, the same word still counts: the other site has not used it up')
        const z = await visit(b, { send: () => ({ status: 200, contentType: 'text/html', body: fake('') }) }); await z.ask(); const x = await z.go(); await x.waitForFunction(() => window.got)
        await z.page.evaluate(g => dispatchEvent(new MessageEvent('message', { data: g, origin: 'https://send.sgit.ai', source: window })), { is: 'ready', v: 1, load }); assert.equal(await wait(x), 0, 'the right origin, another window'); await z.context.close()
        assert.match(fs.readFileSync(path.join(__dirname, 'give.mjs'), 'utf8'), /postMessage\(\{ is: 'file', v: 1, file \}, SEND, \[/, 'the file is addressed to Send, and never to "*"'); await v.context.close()
    },
    async '"sent" counts only after "taken", and what comes after the end is not heard'(b) {
        const page = words => `<!doctype html><script>addEventListener('message',e=>{const p=e.ports[0];for(const w of ${JSON.stringify(words)})p.postMessage(w)});opener.postMessage({is:'ready',v:1,load:'${'b'.repeat(32)}'},'*')</script>`
        for (const [words, want] of [[[{ is: 'sent' }], /opens in a window/], [[{ is: 'taken' }, { is: 'sent' }, { is: 'not-sent', why: 'stopped' }], /was sent/], [[{ is: 'not-sent', why: 'large' }], /too long/], [[{ is: 'not-sent', why: '<b>x</b>' }], /It was not sent/], [['taken', null, { is: 'x' }], /opens in a window/]]) {
            const v = await visit(b, { send: () => ({ status: 200, contentType: 'text/html', body: page(words) }) }); await v.ask(); await v.go(); await v.page.waitForTimeout(400); await v.says(want); await v.context.close()
        }
    },
    async 'Send that stays silent is said, and the text can still go'(b) {
        const v = await visit(b, { give: fs.readFileSync(path.join(__dirname, 'give.mjs'), 'utf8').replace('SILENT = 20000', 'SILENT = 300'), send: () => ({ status: 200, contentType: 'text/html', body: `<!doctype html><script>addEventListener('message',e=>e.ports[0].postMessage({is:'taken'}));setTimeout(()=>opener.postMessage({is:'ready',v:1,load:'${'c'.repeat(32)}'},'*'),1500)</script>` }) })
        await v.ask(); await v.go(); await v.says(/has not asked for it yet/); await v.says(/Send has it/); await v.context.close()
        const q = await visit(b, { give: fs.readFileSync(path.join(__dirname, 'give.mjs'), 'utf8').replace('SILENT = 20000', 'SILENT = 1500'), send: () => ({ status: 200, contentType: 'text/html', body: `<!doctype html><script>addEventListener('message',e=>e.ports[0].postMessage({is:'taken'}));opener.postMessage({is:'ready',v:1,load:'${'d'.repeat(32)}'},'*')</script>` }) })
        await q.ask(); await q.go(); await q.says(/Send has it/); await q.page.waitForTimeout(1800); await q.says(/Send has it/); await q.context.close()
    },
    async 'control characters, which nobody sees, do not go along'(b) { const v = await visit(b), r = await v.page.evaluate(async () => { const m = await import('/turn.mjs'); return [m.plain('a\x00b\r\nc\x85\td'), await m.asFile('x\x1b[1my\r\nz').text()] }); assert.deepEqual(r, ['ab\nc\td', 'x[1my\nz']); await v.context.close() },
    ...process.env.AXE && Object.fromEntries([['light', 360], ['dark', 1200]].map(([colorScheme, width]) => [`axe, ${colorScheme}, ${width} wide`, async b => {
        const v = await visit(b, { options: { colorScheme, viewport: { width, height: 800 } } }); await v.ask(); const s = await v.context.newCDPSession(v.page); await s.send('Runtime.evaluate', { expression: fs.readFileSync(process.env.AXE, 'utf8') })
        assert.deepEqual(await v.page.evaluate(async () => (await axe.run()).violations.map(x => `${x.id}: ${x.nodes[0].html}`)), []); assert.ok(await v.page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await v.context.close()
    }])),
}
;(async () => {
    const browser = await chromium.launch({ proxy: { server: 'http://127.0.0.1:9' }, args: ['--host-resolver-rules=MAP * ~NOTFOUND'] }); let bad = 0
    try { await Promise.all(Object.entries(tests).map(async ([name, f]) => { try { await f(browser); console.log('ok', name) } catch (e) { bad++; console.log('NOT OK', name, '\n', String(e.stack).slice(0, 900)) } })) } finally { await browser.close() }
    console.log(`${Object.keys(tests).length - bad} of ${Object.keys(tests).length}`); process.exitCode = bad ? 1 : 0
})()
