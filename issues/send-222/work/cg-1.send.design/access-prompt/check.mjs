// From a patched website checkout run node /path/to/check.mjs
import { readFileSync } from 'node:fs'
const read = path => readFileSync(path, 'utf8')
const check = (ok, msg) => { if (!ok) throw Error(msg) }
const parts = read('website/parts/send.html')
const js = read('website/assets/app/send.js')
const help = read('website/pages/learn/problems/index.md')
const en = 'To send a file via the Send server, you need an access key.'
const off = 'To send a file you need an access key'
const pt = 'Para enviar um ficheiro pelo servidor do Send, precisas de uma chave de acesso.'
const dict = name => {
    const raw = read('website/lang/pt/' + name + '.json')
    const d = JSON.parse(raw)
    check(Buffer.byteLength(raw) <= 12288, name + ' size')
    check(Object.keys(d).join() === Object.keys(d).sort().join(), name + ' order')
    return d
}
const form = dict('send-box'), guide = dict('problems-send')
check(parts.includes('||' + en + '}}'), 'notice')
check(js.includes("secret || drive || pic || free ? '' : !cfg.token ? '" + en + "'"), 'route guard and status')
check(form[en] === pt, 'form translation')
const line = help.split('\n').find(l => l.startsWith('}}- "' + en + '"'))
check(line && guide[line.slice(4)]?.startsWith('"' + pt + '"'), 'help translation')
check(!Object.keys(guide).some(k => k in form && k.includes(en)), 'one dictionary per sentence')
for (const path of ['tests/test_free.mjs', 'tests/test_problems.mjs']) {
    const s = read(path)
    check(s.includes(en.slice(0,-1)) && !s.includes(off), path)
}
check(![js, parts, help, JSON.stringify(form), JSON.stringify(guide)].some(s => s.includes(off)), 'old sentence')
console.log('Server prompt, help, test expectations and Portuguese text agree')
