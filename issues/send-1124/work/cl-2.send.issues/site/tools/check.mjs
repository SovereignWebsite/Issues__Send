#!/usr/bin/env node
/* check.mjs: the gate. It reads www/ as it would be published, and the files that it is made from.   node tools/check.mjs [www]
 *
 * REACH is written by hand, and says a second time what each page may ask. So a page gets a new address only when two files change, site.json and this one, and security reads it first. */
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { ROOT, frame } from './build.mjs'

export const REACH = {
    'index.html': [],
    '404.html': [],
    'issues/index.html': ['https://sovereignwebsite.github.io/Issues__Send/', 'https://api.github.com/repos/SovereignWebsite/Issues__Send/issues/'],
    'activity/index.html': ['https://maestro.agent.sovereignweb.site/observatory/data/activity.json']
}
const FIXED = ["default-src 'none'", "script-src 'self'", "style-src 'self'", "img-src 'self'", "base-uri 'none'", "form-action 'none'", "require-trusted-types-for 'script'", "trusted-types 'none'"]
/** What a program here may not use: it keeps nothing, it makes no markup from text, and it sends nothing. */
const NEVER = [[/\b(localStorage|sessionStorage|indexedDB|caches|cookieStore)\b|document\.cookie|serviceWorker/, 'keeps something in the browser'], [/\b(innerHTML|outerHTML|insertAdjacentHTML|createContextualFragment|srcdoc|DOMParser)\b|document\.write/, 'makes markup from text'], [/\beval\s*\(|new Function|\bimport\s*\(/, 'runs text as a program, or loads one later'], [/sendBeacon|XMLHttpRequest|WebSocket|EventSource|RTCPeerConnection|method:/, 'can send something']]
const SECRET = [[/-----BEGIN [A-Z ]*PRIVATE KEY/, 'a private key'], [/\bgh[pousr]_[A-Za-z0-9]{36}|\bgithub_pat_[A-Za-z0-9_]{22}/, 'a token of GitHub'], [/\bsk-[A-Za-z0-9_-]{20}/, 'a key of a model'], [/\b(AKIA|ASIA)[0-9A-Z]{16}\b/, 'a key of AWS'], [/\bsgit_(private|vk1|rk1)[A-Za-z0-9_:]{8}/, 'a key of a vault'], [/"d"\s*:\s*"[A-Za-z0-9_-]{40}/, 'the private half of a key']]
const walk = (dir, at = '') => existsSync(dir) ? readdirSync(path.join(dir, at), { withFileTypes: true }).flatMap(e => ['node_modules', '.git', 'www'].includes(e.name) ? [] : e.isDirectory() ? walk(dir, path.join(at, e.name)) : [path.join(at, e.name)]) : []

export function faults(www, root = ROOT) {
    const out = [], say = (f, what) => out.push(`${f}: ${what}`), files = walk(www), site = JSON.parse(readFileSync(path.join(root, 'site.json'), 'utf8')), read = f => readFileSync(path.join(www, f), 'utf8')
    let F; try { F = frame(root, site.frame) } catch (e) { say('frame', e.message) }
    if (F) for (const n of ['frame.css', 'menu.js']) if (!files.includes('frame/' + n) || read('frame/' + n) !== F[n]) say('frame/' + n, 'is not the one of the pinned frame')
    const pages = files.filter(f => f.endsWith('.html')); for (const f of Object.keys(REACH)) if (!pages.includes(f)) say(f, 'is in REACH and not in www/')
    if (!files.includes('CNAME') || read('CNAME').trim() !== site.address) say('CNAME', 'is not the address of site.json')

    for (const f of pages) {
        const html = read(f), head = html.slice(0, html.indexOf('</head>')), url = '/' + f.replace(/(^|\/)index\.html$/, '$1')
        const all = [...html.matchAll(/http-equiv="?content-security-policy"? content="([^"]*)"/gi)].map(m => m[1])
        if (!REACH[f]) say(f, 'is not in REACH of tools/check.mjs')
        else {
            const want = [...FIXED, ...REACH[f].length ? ['connect-src ' + REACH[f].join(' ')] : []].sort(), have = (all[0] ?? '').split('; ').sort()
            if (all.length !== 1) say(f, `has ${all.length} policies, and not one`)
            if (JSON.stringify(want) !== JSON.stringify(have)) say(f, `the policy is not the one of REACH: ${have.filter(x => !want.includes(x)).join('; ') || 'something is missing'}`)
        }
        if (all.length && html.indexOf('Content-Security-Policy') > Math.min(...['<script', '<link'].map(x => html.indexOf(x)).filter(i => i >= 0))) say(f, 'something loads before the policy')
        if (/<script(?![^>]*\ssrc=)/i.test(html) || /<style|<[^>]*\s(style|on[a-z]+)=/i.test(html)) say(f, 'has a script or a style in the page')
        if (/<(iframe|object|embed|form|base)\b/i.test(html)) say(f, 'has a frame, a form or a base')
        for (const m of html.matchAll(/<(script|link|img|source|video|audio)\b[^>]*?\s(?:src|href)="([^"]*)"/gi)) if (!/^\/(?!\/)/.test(m[2]) && !/rel="canonical"/.test(m[0])) say(f, `loads ${m[2]} from somewhere else`)
        for (const m of html.matchAll(/\s(?:src|href)="(\/[^"]*)"/g)) { const to = m[1].split(/[?#]/)[0].slice(1); if (!files.includes(to) && !files.includes(path.join(to, 'index.html'))) say(f, `leads to ${m[1]}, which is not there`) }
        for (const m of html.matchAll(/\shref="([a-z][a-z0-9+.-]*:[^"]*)"/gi)) if (!/^https:\/\//.test(m[1])) say(f, `leads to ${m[1]}, which is not https`)
        for (const m of html.matchAll(/\shref="#([^"]+)"/g)) if (!html.includes(`id="${m[1]}"`)) say(f, `leads to #${m[1]}, which is not there`)
        for (const [what, re] of [['its language', /<html lang="en-GB">/], ['a title', /<title>[^<]+<\/title>/], ['a description', /<meta name="description" content="[^"]+">/], ['noindex', /<meta name="robots" content="noindex">/], ['no-referrer', /<meta name="referrer" content="no-referrer">/], ['its preview', /<meta property="og:title" content="[^"]+">/]]) if (!re.test(head)) say(f, `has not ${what}`)
        if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) say(f, 'has not exactly one h1')
        const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]); for (const i of new Set(ids)) if (ids.filter(x => x === i).length > 1) say(f, `has the id ${i} more than once`)
        const here = [...html.matchAll(/<a href="([^"]*)" aria-current="page"/g)].map(m => m[1]); if (f !== '404.html' && (here.length !== 1 || here[0] !== url)) say(f, 'is not marked in the menu')
        if (/<!--/.test(html)) say(f, 'has a mark that the build did not fill')
    }
    for (const f of files.filter(f => /\.m?js$/.test(f))) for (const [re, what] of NEVER) if (re.test(read(f))) say(f, what)
    const own = walk(root).filter(f => !f.startsWith('frame' + path.sep))
    for (const [dir, fs] of [[www, files], [root, own]]) for (const f of fs) { const text = readFileSync(path.join(dir, f), 'latin1'); for (const [re, what] of SECRET) if (re.test(text)) say(f, `looks as if it has ${what} in it`); if (!f.startsWith('frame') && /\u00e2\u0080\u0094/.test(text)) say(f, 'has a long dash') }
    return [...new Set(out)]
}

if (process.argv[1] === fileURLToPath(import.meta.url)) { const all = faults(path.resolve(process.argv[2] ?? path.join(ROOT, 'www'))); for (const f of all) console.error(f); console.log(all.length ? `the gate is red: ${all.length}` : 'the gate is green'); process.exit(all.length ? 1 : 0) }
