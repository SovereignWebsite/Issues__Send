// Run from the website root. Add --built after building the site.
import { readFileSync } from 'node:fs'
const read = path => readFileSync(path, 'utf8')
const check = (ok, msg) => { if (!ok) throw Error(msg) }
const en = read('website/pages/send/index.html').match(/^description: (.+)$/m)[1]
const dictionary = read('website/lang/pt/send-page.json')
const words = JSON.parse(dictionary)
const pt = words[en]
check(pt && pt !== en, 'Portuguese description missing')
check(Buffer.byteLength(dictionary) <= 12288, 'dictionary size')
check(Object.keys(words).join('\n') === Object.keys(words).sort().join('\n'), 'sort dictionary')
check(/anyone with the picture or one person with their key\. For a file, .*two pictures in separate chats\./.test(en), 'file option in English')
check(/quem tiver a imagem ou para uma só pessoa com a chave dela\. Para ficheiros, .*duas imagens em conversas separadas\./.test(pt), 'file option in Portuguese')
const send = read('website/assets/app/send.js')
check(send.includes("noPair = what() === 'secret'") && send.includes("toggle('hidden', noPair)"), 'review which items offer two pictures')
for (const [dir, copy] of [['', en], ['pt/', pt]]) {
    console.log(dir + 'send/ ' + copy.length + ' characters')
    if (!process.argv.includes('--built')) continue
    const html = read('www/' + dir + 'send/index.html')
    const tags = html.match(/<meta [^>]+>/g)
    for (const key of ['description', 'og:description', 'twitter:description']) {
        const found = tags.filter(tag => tag.includes('="' + key + '"'))
        check(found.length === 1 && found[0].includes('content="' + copy + '"'), dir + key)
    }
    for (const choice of ['open', 'pair', 'person'])
        check(html.includes('name="who" value="' + choice + '"'), dir + choice)
}
