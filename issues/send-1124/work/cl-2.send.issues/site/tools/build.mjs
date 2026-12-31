#!/usr/bin/env node
/* build.mjs: writes www/ from pages/, assets/, frame/ and site.json. Node 22, nothing else.   node tools/build.mjs [folder to write]
 *
 * The bar and the foot are the frame of send.sgit.ai (Issues__Send #941), kept here in frame/<version>/. The build takes it only when each file has the hash of its manifest, and the
 * manifest the hash that site.json pins. A page says in `reach:` which addresses it may ask, by their names in site.json; its policy is made from that, and allows nothing else. */
import { createHash } from 'node:crypto'
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export const ROOT = path.resolve(import.meta.dirname, '..')
const sha = b => createHash('sha256').update(b).digest('hex'), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const once = (s, a, b) => { if (s.split(a).length !== 2) throw new Error(`the frame of Send has not exactly one ${a}`); return s.replace(a, () => b) }

/** The files of the pinned frame, or an error that says which one is not what it should be. */
export function frame(root, pin) {
    const at = path.join(root, 'frame', pin.version), m = JSON.parse(readFileSync(path.join(at, 'manifest.json'), 'utf8')), files = {}
    if (m.version !== pin.version || m.hash !== pin.hash || sha(Object.keys(m.files).sort().map(n => `${n} ${m.files[n]}\n`).join('')) !== pin.hash) throw new Error(`frame/${pin.version} is not the frame that site.json pins`)
    for (const n of ['bar.en.inc', 'foot.en.inc', 'frame.css', 'menu.js']) { files[n] = readFileSync(path.join(at, n), 'utf8'); if (sha(files[n]) !== m.files[n]) throw new Error(`frame/${pin.version}/${n} is not the one of its manifest`) }
    return files
}

/** One page: what stands between its two lines of ---, and the rest. */
function parse(text, name) {
    const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(text); if (!m) throw new Error(`${name} has no head`)
    const meta = Object.fromEntries(m[1].split('\n').map(l => { const i = l.indexOf(':'); return [l.slice(0, i), l.slice(i + 1).trim()] }))
    if (!meta.title || !meta.description || !('reach' in meta)) throw new Error(`${name} needs title, description and reach`)
    return { ...meta, reach: meta.reach.split(/\s+/).filter(Boolean), body: m[2] }
}
const list = (dir, at = '') => readdirSync(path.join(dir, at), { withFileTypes: true }).flatMap(e => e.isDirectory() ? list(dir, path.join(at, e.name)) : [path.join(at, e.name)]).sort()

export function build(www, root = ROOT) {
    const site = JSON.parse(readFileSync(path.join(root, 'site.json'), 'utf8')), F = frame(root, site.frame), host = 'https://' + site.address
    rmSync(www, { recursive: true, force: true }); mkdirSync(www, { recursive: true })

    // The assets. Each address ends in the hash of the file, so that nobody has a new page with an old program
    const assets = {}, put = (name, text) => { mkdirSync(path.dirname(path.join(www, name)), { recursive: true }); writeFileSync(path.join(www, name), text); assets['/' + name] = `/${name}?v=${sha(text).slice(0, 12)}` }
    put('frame/frame.css', F['frame.css']); put('frame/menu.js', F['menu.js'])
    const all = list(path.join(root, 'assets')), loads = n => (readFileSync(path.join(root, 'assets', n), 'utf8').match(/from '\.\/[^']+'/g) ?? []).map(x => x.slice(8, -1)), done = new Set()
    const take = (n, way = []) => {
        if (done.has(n)) return; if (way.includes(n)) throw new Error(`assets load each other in a ring: ${[...way, n].join(', ')}`)
        let text = readFileSync(path.join(root, 'assets', n), 'utf8')
        for (const l of loads(n)) { if (!all.includes(l)) throw new Error(`${n} loads ${l}, which is not there`); take(l, [...way, n]); text = text.replaceAll(`from './${l}'`, `from '.${assets['/assets/' + l].replace('/assets', '')}'`) }
        put('assets/' + n, text); done.add(n)
    }
    all.forEach(n => take(n))
    const stamped = html => html.replace(/(src|href)="(\/(?:assets|frame)\/[^"?]+)"/g, (_, k, a) => { if (!assets[a]) throw new Error(`${a} is not there`); return `${k}="${assets[a]}"` })

    const line = `<div class="sf-at-site"><div class="sf-at-in"><span class="sf-at-kind">Admin</span> <b>How Send is made</b> <span class="sf-at-ad">${esc(site.address)}</span><a href="${site.send}/" aria-label="Back to Send"><span class="sf-at-all-s">Send</span><span class="sf-at-all-l">Back to Send</span></a></div></div>`          // on a phone the short word, as the frame does it for the other sites of Send
    const bar = once(once(once(once(F['bar.en.inc'], '<header class="sf-sg-header">', '<header class="sf-sg-header sf-dark">'), '<!--send:made-->', ''), '<!--send:lang-->', ''), '<!--send:site-->', line)
    const foot = once(F['foot.en.inc'], '<footer class="sf-sg-footer">', '<footer class="sf-sg-footer sf-dark">\n<p class="own">This site counts nothing, keeps nothing in your browser, and has no login.</p>\n')
    const own = l => l.href.startsWith('/'), mark = l => own(l) ? '' : ' class="a-out"'
    const menu = url => '<nav class="a-nav" aria-label="Admin"><button type="button" class="a-menu" aria-expanded="false" aria-controls="a-list" hidden>Admin menu</button><div id="a-list">' + site.menu.map(g => (g.title ? `<p>${esc(g.title)}</p>` : '') + '<ul>' + g.links.map(l => `<li><a href="${esc(l.href)}"${l.href === url ? ' aria-current="page"' : ''}${mark(l)}>${esc(l.title)}</a></li>`).join('') + '</ul>').join('') + '</div></nav>'
    const links = site.menu.flatMap(g => g.links).filter(l => l.href !== '/' && l.href !== site.send + '/'), cards = of => '<ul class="h-links">' + of.map(l => `<li><a href="${esc(l.href)}"${mark(l)}><b>${esc(l.title)}</b><span>${esc(l.note)}</span></a></li>`).join('') + '</ul>'
    const overview = `<section><h2>Here</h2>${cards(links.filter(own))}</section>\n<section><h2>Still on send.sgit.ai</h2><p>These pages move here one after the other.</p>${cards(links.filter(l => !own(l)))}</section>`

    for (const f of list(path.join(root, 'pages'))) {
        const p = parse(readFileSync(path.join(root, 'pages', f), 'utf8'), f), url = '/' + f.replace(/(^|\/)index\.html$/, '$1'), title = url === '/' ? site.name : `${p.title}, ${site.name}`
        const to = p.reach.map(n => { if (!site.reach[n]) throw new Error(`${f}: site.json has no address with the name ${n}`); return site.reach[n] })
        const policy = ["default-src 'none'", "script-src 'self'", "style-src 'self'", "img-src 'self'", ...to.length ? [`connect-src ${to.join(' ')}`] : [], "base-uri 'none'", "form-action 'none'", "require-trusted-types-for 'script'", "trusted-types 'none'"].join('; ')
        const html = `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${policy}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(p.description)}">
<meta name="robots" content="noindex">
<meta name="referrer" content="no-referrer">
${url === '/404.html' ? '' : `<link rel="canonical" href="${host}${url}">\n`}<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.address)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${host}${url}">
<meta name="twitter:card" content="summary">
<link rel="icon" href="/assets/icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/base.css">
<link rel="stylesheet" href="/frame/frame.css">
<link rel="stylesheet" href="/assets/admin.css">
<script src="/frame/menu.js" defer></script>
<script src="/assets/admin-menu.js" defer></script>
</head>
<body>
<a class="skip" href="#main">Skip to the page</a>
${bar}<div class="a-frame">
${menu(url)}
<main id="main" class="a-in" tabindex="-1">
${p.body.replace('<!-- cards -->', () => overview).trim()}
</main>
</div>
${foot}</body>
</html>
`
        mkdirSync(path.dirname(path.join(www, f)), { recursive: true }); writeFileSync(path.join(www, f), stamped(html))
    }
    writeFileSync(path.join(www, 'CNAME'), site.address + '\n'); writeFileSync(path.join(www, '.nojekyll'), '')
    writeFileSync(path.join(www, 'robots.txt'), 'User-agent: *\nDisallow: /\n')
    writeFileSync(path.join(www, 'version.json'), JSON.stringify({ version: site.version, frame: site.frame.version }) + '\n')
    return www
}

if (process.argv[1] === fileURLToPath(import.meta.url)) { const www = path.resolve(process.argv[2] ?? path.join(ROOT, 'www')); if (existsSync(www) && !existsSync(path.join(www, 'version.json'))) { console.error(`${www} is not a www/ of this site: nothing is written`); process.exit(2) } build(www); console.log(`built: ${list(www).length} files in ${path.relative(process.cwd(), www) || www}`) }
