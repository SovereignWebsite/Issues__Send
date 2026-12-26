/* A person's hands and eyes on the site. node act.mjs <person> <what> [...]
 *   open <address>          go to a page (send.sgit.ai only)
 *   press <words>           press a button or link with these words        tap <x> <y>   press at a place of the last picture
 *   type <text>             type where the cursor is                       key <Enter|Tab|Escape>
 *   drop <file> <x> <y>     drag a file from the desktop, and let go there choose <file>  after a press that opened "choose a file"
 *   paste <file>            copy a picture and paste it                    scroll <pixels>    wait <seconds>    back
 * Each one ends with a new picture of the screen: <person>/screen.png. Files that the page saves lie in <person>/saved/. */
import { createRequire } from 'node:module'; import { readFile, mkdir, writeFile, appendFile } from 'node:fs/promises'; import { existsSync } from 'node:fs'; import { spawn } from 'node:child_process'; import path from 'node:path'
const { chromium } = createRequire('/opt/node22/lib/node_modules/')('playwright'), here = import.meta.dirname, [who, what, ...a] = process.argv.slice(2), dir = path.join(here, who), port = who === 'anna' ? 9331 : 9332, phone = who === 'ben'
const size = phone ? { width: 390, height: 780 } : { width: 1280, height: 860 }
let b = await chromium.connectOverCDP(`http://127.0.0.1:${port}`).catch(() => null)
if (!b) { spawn(chromium.executablePath(), ['--headless=new', '--no-sandbox', `--remote-debugging-port=${port}`, `--user-data-dir=${dir}/profile`, `--proxy-server=${process.env.HTTPS_PROXY}`, `--window-size=${size.width},${size.height}`, 'about:blank'], { detached: true, stdio: 'ignore' }).unref(); for (let i = 0; i < 40 && !b; i++) { await new Promise(ok => setTimeout(ok, 300)); b = await chromium.connectOverCDP(`http://127.0.0.1:${port}`).catch(() => null) } }
const c = b.contexts()[0], p = c.pages()[0] ?? await c.newPage(); await p.setViewportSize(size); await mkdir(`${dir}/saved`, { recursive: true })
await c.addInitScript(() => { try { localStorage.setItem('sg.obs.off', '1') } catch {} }); await c.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: 'https://send.sgit.ai' }).catch(() => {})
await c.route('**/*', r => /^https:\/\/([\w.]+\.)?sgit\.ai\/|^(data|blob):|sgraph\.ai/.test(r.request().url()) && !(/sgraph\.ai/.test(r.request().url()) && r.request().method() !== 'GET') ? r.continue() : r.abort())
const file = f => path.join(here, 'files', path.basename(f)), pick = async f => existsSync(file(f)) ? file(f) : path.join(dir, 'saved', path.basename(f))
let note = ''; p.on('download', async d => { await d.saveAs(`${dir}/saved/${d.suggestedFilename()}`); note += `The page saved a file: ${d.suggestedFilename()}\n` })
const t0 = Date.now()
try {
    if (what === 'open') { const u = new URL(a[0].startsWith('http') ? a[0] : 'https://' + a[0]); if (!/(^|\.)sgit\.ai$/.test(u.host)) throw Error('only send.sgit.ai'); await p.goto(u.href, { waitUntil: 'load' }) }
    else if (what === 'press') { const w = a.join(' '); const l = p.getByRole('button', { name: w }).or(p.getByRole('link', { name: w })).or(p.getByText(w, { exact: false })).locator('visible=true').first(); const [ch] = await Promise.all([p.waitForEvent('filechooser', { timeout: 2500 }).catch(() => null), l.click({ timeout: 6000 })]); if (ch) { await writeFile(`${dir}/chooser`, w); note += 'A window opened to choose a file. Use: choose <file>\n' } }
    else if (what === 'choose') { const w = existsSync(`${dir}/chooser`) ? await readFile(`${dir}/chooser`, 'utf8') : ''; const [ch] = await Promise.all([p.waitForEvent('filechooser', { timeout: 6000 }), w.startsWith('@') ? p.mouse.click(...w.slice(1).split(',').map(Number)) : p.getByRole('button', { name: w }).or(p.getByRole('link', { name: w })).or(p.getByText(w)).locator('visible=true').first().click()]); await ch.setFiles(await pick(a[0])) }
    else if (what === 'tap') { const [ch] = await Promise.all([p.waitForEvent('filechooser', { timeout: 1500 }).catch(() => null), p.mouse.click(+a[0], +a[1])]); if (ch) { await writeFile(`${dir}/chooser`, `@${a[0]},${a[1]}`); note += 'A window opened to choose a file. Use: choose <file>\n' } }
    else if (what === 'type') await p.keyboard.type(a.join(' ')); else if (what === 'key') await p.keyboard.press(a[0]); else if (what === 'scroll') await p.mouse.wheel(0, +a[0]); else if (what === 'wait') await p.waitForTimeout(1000 * Math.min(60, +a[0])); else if (what === 'back') await p.goBack()
    else if (what === 'drop' || what === 'paste') { const f = await pick(a[0]), data = (await readFile(f)).toString('base64'), type = /jpe?g$/.test(f) ? 'image/jpeg' : /mp4$/.test(f) ? 'video/mp4' : 'image/png'
        const taken = await p.evaluate(async ([data, name, type, how, x, y]) => { const f = new File([Uint8Array.from(atob(data), c => c.charCodeAt(0))], name, { type }), d = new DataTransfer(); d.items.add(f); if (how === 'paste') return !document.activeElement.dispatchEvent(new ClipboardEvent('paste', { bubbles: true, cancelable: true, clipboardData: d })); const to = document.elementFromPoint(x, y) ?? document.body, o = { bubbles: true, cancelable: true, dataTransfer: d, clientX: x, clientY: y }; to.dispatchEvent(new DragEvent('dragenter', o)); const over = !to.dispatchEvent(new DragEvent('dragover', o)); await new Promise(ok => setTimeout(ok, 300)); return !to.dispatchEvent(new DragEvent('drop', o)) && over }, [data, path.basename(f), type, what, +a[1] || 200, +a[2] || 300])
        if (!taken) note += what === 'paste' ? 'Nothing happened with the paste.\n' : 'The page did not take it: your browser now shows the bare picture, and the page is gone. (Go back to it.)\n' }
    else note += 'I do not know that.\n'
} catch (e) { note += `That did not work: ${String(e).split('\n')[0].slice(0, 160)}\n` }
await p.waitForTimeout(1500); await p.screenshot({ path: `${dir}/screen.png` }); const line = `${what} ${a.join(' ')} (${((Date.now() - t0) / 1000).toFixed(1)} s)`; await appendFile(`${dir}/log.txt`, line + ' -> ' + p.url() + '\n')
console.log(`${note}Now at ${p.url()}\nThe screen: ${dir}/screen.png`); process.exit(0)
