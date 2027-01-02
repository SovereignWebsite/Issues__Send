// Node 24. Supply untouched and patched page.mjs. No network requests.
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'

function open(source,pt,hold,initial=''){
    const gate=Promise.withResolvers(),started=Promise.withResolvers()
    const box={value:initial,addEventListener(type,f){this[type]=f}},says={addEventListener(){}},buttons={},looks={}
    const node=id=>id==='words'?box:says
    const document={
        querySelectorAll:()=>['letter','report'].map(example=>({dataset:{example},addEventListener(type,f){buttons[example]=f}})),
        querySelector:key=>looks[key]??={}
    }
    const wait=async part=>{if(hold===part){started.resolve();await gate.promise}}
    const env={document,URL,importURL:'https://example.invalid/',isPt:pt,$:node,
        pictures:new Map(),plainly:false,written:'',say:k=>k,make(){},dressed(){},
        allow:true,confirm:()=>env.allow,readPicture:async()=>{await wait('image');return 'picture'},
        async fetch(url){
            const name=url.pathname.slice(1)
            assert(['plan.png','report-'+(pt?'pt':'en')+'.txt','letter-'+(pt?'pt':'en')+'.txt'].includes(name))
            return {ok:true,blob:async()=>({}),text:async()=>{
                if(name.startsWith('report'))await wait('text')
                return name
            }}
        }}
    const code=source.slice(source.indexOf('const may ='),source.indexOf('const putPicture ='))+
        'globalThis.openText=openText;\n'+source.slice(source.indexOf("for (const b of document.querySelectorAll('[data-example]'))"))
    const done=runInNewContext(code.replaceAll('import.meta.url','importURL'),env)
    return {env,done,box,buttons,looks,says,release:gate.resolve,started:started.promise,
        type(s){box.value=s;box.input?.()}}
}
for(const pt of [false,true])for(const trial of [false,true]){
    const s=readFileSync(process.argv[trial?3:2],'utf8')
    assert.equal(createHash('sha256').update(s).digest('hex'),trial?
        'ea87f55520a4de443a351aa9d49c47160728c43ad9141c07c00fd16dd0599d7c':
        'ba81b5b187784187028cb6b77e1b01f1159f073e1532e4fd33235024574b1efc')
    const report=pt?'report-pt.txt':'report-en.txt'
    for(const part of ['text','image'])for(const action of ['type','clear','letter','file']){
        const u=open(s,pt,part)
        await u.started
        if(action==='type')u.type('# Café')
        if(action==='clear'){u.type('X');u.type('')}
        if(action==='letter')await u.buttons.letter()
        if(action==='file')await u.env.openText(new Blob(['# Porto\r\n']))
        const expected=u.box.value
        const previous=u.env.written
        u.release();await u.done
        assert.equal(u.box.value,trial?expected:report)
        assert.equal(u.env.written,trial?previous:report)
        assert.equal(u.env.pictures.has('plan.png'),!trial)
        assert.equal(!!u.looks['[name=look][value=report]']?.checked,!trial)
    }
    const v=open(s,pt,null)
    await v.done
    assert.equal(v.box.value,report)
    assert(v.env.pictures.has('plan.png'))
    v.type('My draft');v.env.allow=false
    await v.buttons.letter()
    assert.equal(v.box.value,'My draft')
    v.env.allow=true
    await v.buttons.letter()
    assert.equal(v.box.value,pt?'letter-pt.txt':'letter-en.txt')
    const u=open(s,pt,null,'Restored draft')
    await u.done
    assert.equal(u.box.value,trial?'Restored draft':report)
    console.log(pt?'PT':'EN',trial?'trial kept 8/8':'original kept 0/8','and controls passed')
}
