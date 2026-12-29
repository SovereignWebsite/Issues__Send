// From a patched website checkout run node /path/to/check.mjs
import { readFileSync } from 'node:fs'
const read = path => readFileSync(path, 'utf8')
const check = (ok, msg) => { if (!ok) throw Error(msg) }
const words = name => {
    const text = read('website/lang/pt/' + name + '.json')
    const dict = JSON.parse(text)
    const keys = Object.keys(dict)
    check(keys.join('\n') === [...keys].sort().join('\n'), 'sort ' + name)
    check(Buffer.byteLength(text) <= 12288, 'size ' + name)
    return dict
}
const shared = words('tools-hand')
const personal = words('tools-passphrase')
const hand = read('website/assets/tools/hand-on.mjs')
check(hand.includes("radio('person', 'One person'") && hand.includes("radio('open', 'Anyone who has it'"), 'recipient choices')
const pages = JSON.parse(read('website/lang/pages.json')).pages
for (const tool of ['password', 'passphrase']) {
    const page = read('website/pages/tools/' + tool + '/index.html')
    const modules = pages['/tools/' + tool + '/']
    check(modules.includes('tools-hand'), tool + ' shared translations')
    const copy = page.split('<h2>Send or save it</h2>')[1].trim().split('<div class="h-btns"')[0].trim()
    const en = copy.match(/^<p>([^<]+)<\/p>$/)?.[1] ?? ''
    const pt = shared[en] ?? ''
    check(en.includes('anyone with the picture or file') && en.includes('“One person”'), tool + ' English')
    check(pt.includes('quem tiver a imagem ou o ficheiro') && pt.includes('«Uma pessoa»'), tool + ' Portuguese')
    if (tool === 'passphrase') {
        check(modules.includes('tools-passphrase'), 'tool translations')
        const fragment = page.split('Six words are about 50 bits.</strong> ')[1].split(' <a')[0]
        check(personal[fragment] && !fragment.includes('on Send') && !personal[fragment].includes('no Send'), 'wording')
    }
}
console.log('Both handovers and the Portuguese entries passed.')
