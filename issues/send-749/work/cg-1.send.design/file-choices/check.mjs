// Run from the patched website checkout.
import { readFileSync } from 'node:fs'
const read = path => readFileSync(path, 'utf8')
const check = (ok, msg) => { if (!ok) throw Error(msg) }
const page = read('website/pages/learn/start/index.md')
const file = page.split('{#file}\n')[1].split('\n## ')[0]
const pt = read('website/lang/pt/learn-start.json')
const words = JSON.parse(pt)
check(Buffer.byteLength(pt) <= 12288, 'dictionary size')
check(Object.keys(words).join('\n') === Object.keys(words).sort().join('\n'), 'sort dictionary')
const app = read('website/assets/app/picture-file.js')
const order = ['**In a picture.**', '**More choices**', '**Make the picture**',
    '**Save the picture**', '**Document**', '**Save the key picture**', '[Open](/open/)']
let at = -1
for (const item of order) {
    const next = file.indexOf(item)
    check(next > at, 'missing or out of order ' + item)
    at = next
}
check([...file.matchAll(/^(\d+)\. /gm)].map(x => x[1]).join('') === '123456', 'six steps')
for (const label of ['Save the picture', 'Save the key picture'])
    check(app.includes("button('" + label + "'"), 'button changed ' + label)
check(words['Save the key picture'] === 'Guardar a imagem da chave', 'key label')
const pieces = file.split('\n').filter(line => /^(3\. |6\. |The other person )/.test(line))
    .flatMap(line => line.replace(/^\d+\. /, '').split(/\*\*.*?\*\*|\[Open\]\(\/open\/\)/))
    .map(s => s.trim()).filter(Boolean)
check(pieces.length === 6 && pieces.every(s => words[s]?.trim()), 'translated text around controls')
for (const [en, pt] of [['anyone with the picture', 'quem tiver a imagem'],
    ['two different chats', 'duas conversas diferentes'], ['public key', 'chave pública'],
    ['in the other chat', 'na outra conversa'], ['they need both', 'precisa das duas']])
    check(pieces.some(s => s.includes(en) && words[s].includes(pt)), en)
console.log('File steps and Portuguese text passed')
