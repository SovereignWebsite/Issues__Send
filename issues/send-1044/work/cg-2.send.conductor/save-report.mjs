// Node 24. Original and patched report directories, in that order.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {createHash} from 'node:crypto'
import {runInNewContext} from 'node:vm'
import {setImmediate as flush} from 'node:timers/promises'

function open(code,W,lang){
    const fields={},actions={},timers=new Map(),files=[]
    let id=0
    const $=k=>fields[k]??={value:'',replaceChildren(){},addEventListener(type,handler){actions[k]=handler}}
    $('language').value=lang==='pt'?'pt-PT':'en-GB'
    const env={$,W,parts:[{}],made:null,drawn:0,drawing:null,wait:0,
        setTimeout(f,ms){if(ms===10000)return;timers.set(++id,f);return id},
        clearTimeout(i){timers.delete(i)},
        whole:title=>title,SHOWN:12,fontFile(){},paper(){},given:new Set(),
        async makePdf({tokens}){
            if(env.hold)await env.hold.promise
            if(env.fail)throw Error('fixture')
            return {bytes:'pdf '+tokens,title:tokens,pages:[{}],lost:[]}
        },
        clean:x=>x,unlike:(name,end)=>name+'.'+end,webPage:({title})=>'web '+title,
        Blob,URL:{createObjectURL:b=>b},el:(tag,a,{href,download})=>({click(){files.push({href,download})}})}
    runInNewContext(code,env)
    return {env,files,$,actions,type(value){$('title').value=value;actions.title()},
        async fire(){
            assert.equal(timers.size,1)
            const [i,f]=timers.entries().next().value
            timers.delete(i);f();await flush()
        }}
}
for(const trial of [false,true]){
    const dir=process.argv[trial?3:2],{BOTH}=await import(pathToFileURL(join(dir,'words.mjs')).href)
    const src=readFileSync(join(dir,'page.mjs'),'utf8')
    assert.equal(createHash('sha256').update(src).digest('hex'),trial?
        'a7ac5ae2c26c0faabcb796c6c9901f31eae20c8b9b8b2e2292eafbbbfab8ee25':
        'da3c88ebb644a738fe8218b77064d3ecc3dd11cae1580d21226dcac1161d1578')
    const part=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)))
    const code=part(trial?'let releaseTimer':'function later','/** The pages on the screen')+
        part('const save =','// The question')
    let interrupted=0
    for(const [lang,W] of Object.entries(BOTH))for(const format of ['pdf','web']){
        for(const mode of ['ordinary','once','twice','running','failure','empty']){
            const u=open(code,W,lang)
            u.type('Porto')
            if(mode==='running'){u.env.hold=Promise.withResolvers();await u.fire()}
            let done=false
            u.actions[format]().then(()=>{done=true})
            if(mode==='once'||mode==='twice'||mode==='running'){
                u.type('Maré')
                if(mode==='twice')u.type('Jardim')
            }
            if(mode==='empty'){u.env.parts=[];u.env.later(0)}
            if(mode==='failure')u.env.fail=true
            assert.equal(u.files.length,0)
            if(mode==='running'){u.env.hold.resolve();u.env.hold=null;await flush();assert(!done)}
            await u.fire()
            const changed=mode==='once'||mode==='twice'
            if(changed&&done)interrupted++
            const abandoned=!trial&&(changed||mode==='empty')
            assert.equal(done,!abandoned,mode)
            if(mode==='failure')assert.equal(u.$('news').textContent,W.wrong)
            if(mode==='empty'||mode==='failure'||abandoned){assert.equal(u.files.length,0);continue}
            assert.equal(u.files.length,1)
            const entry=u.files[0],title=u.$('title').value
            assert.equal(entry.download,title+(format==='pdf'?'.pdf':'.html'))
            assert.equal(await entry.href.text(),format+' '+title)
            assert.equal(u.$('news').textContent,W.saved(entry.download))
        }
    }
    console.log(trial?'trial':'original',interrupted,'of 8 saves finished after replacing a timer')
}
