// Node 24. Evaluate the drawing functions offline, before and after the trial.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {createHash} from 'node:crypto'
import {runInNewContext} from 'node:vm'

function drawing(dir,digest){
    const html=readFileSync(join(dir,'index.html'),'utf8')
    assert.equal(createHash('sha256').update(html).digest('hex'),digest)
    const code=html.split('<script>')[1].split('  function menu(')[0]
    return runInNewContext(code+'return {send,home};})()')
}
const before=drawing(process.argv[2],'e26d58b3bd2b6ccefcfadfc2527ec1b8329e0d9944ec7fba30959aca772a6c26')
const after=drawing(process.argv[3],'18905aec2b19d04226e8a1ad8762c5ff0a36b5545da610dad96293f84f79a399')
let duplicate=0,total=0
for(const opt of ['a','b','ab'])for(const width of [390,1280]){
    for(const level of [1,2,3]){
        assert.equal(after.send(width,level,opt),before.send(width,level,opt))
        for(const first of [false,true])
            assert.equal(after.home(width,level,opt,null,first),before.home(width,level,opt,null,first))
    }
    for(const pt of [false,true]){
        const without=pt?'en-GB':'pt-PT'
        const inLanguage=markup=>markup.replace(new RegExp('<span lang="'+without+'">.*?</span>','g'),'')
        const words=markup=>markup.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ')
        const google=pt?'Iniciar sessão com o Google':'Sign in with Google'
        const primary=google+(pt?' e enviar':' and send')
        const film=d=>inLanguage(d.send(width,1,opt,true))
        const old=film(before),next=film(after)
        const count=markup=>words(markup).split(google).length-1
        assert.equal(count(old),opt==='b'?2:1)
        if(count(old)===2)duplicate++
        if(opt!=='b')assert.equal(old,next)
        else{
            assert(!next.includes('f-door-in'))
            assert(next.includes('f-line-txt'))
            assert(next.includes(pt?'Sem iniciar sessão.':'No sign-in.'))
        }
        assert.equal(count(next),1)
        assert.equal(next.includes('w1280'),width===1280)
        for(const text of [primary,'90 MB','100 MB',pt?'Escolher outro ficheiro':'Choose another file',
            pt?'o filme fica na tua Drive':'the film stays in your Drive',pt?'Fazer e enviar':'Make and send'])
            assert(words(next).includes(text),text)
        const small=inLanguage(after.send(width,1,opt))
        assert.equal(count(small),1)
        assert(!words(small).includes(primary))
        assert(small.includes('f-btn main'))
        assert(words(small).includes(pt?'Pô-lo numa imagem':'Put it in a picture'))
        total++
    }
}
console.log(duplicate,'of',total,'film variants had two Google actions, now zero. Small pictures and home pages unchanged.')
