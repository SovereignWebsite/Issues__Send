// Node 24, original and trial directories. Exercise the report's actual input handlers.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {createHash} from 'node:crypto'
import {runInNewContext} from 'node:vm'
import {setImmediate as tick} from 'node:timers/promises'

function open(code,lang,W){
    const fields={}, events={}, prompts=[]
    const $=k=>fields[k]??={value:'',focus(){},addEventListener(type,f){events[k]=f}}
    const env={$,W,lang,prompts,accept:false,confirm(message){prompts.push(message);return env.accept},
        plain:bytes=>new TextDecoder().decode(bytes),part:name=>({title:name}),
        THREE:{[lang]:[['A','apple'],['B','berry'],['C','cherry']]},
        BIG:{texts:20,letters:20000,bytes:30000},queue:Promise.resolve(),parts:[],
        skipped:[],plainly:false,changed(){},list(){},addEventListener(type,f){events[type]=f},
        document:{querySelector:()=>({classList:{remove(){}}})}}
    runInNewContext(code,env)
    return {env,$,prompts,events,texts:()=>Array.from(env.parts,p=>p.source)}
}
for(const trial of [false,true]){
    const dir=process.argv[trial?3:2],{BOTH}=await import(pathToFileURL(join(dir,'words.mjs')).href)
    const src=readFileSync(join(dir,'page.mjs'),'utf8')
    assert.equal(createHash('sha256').update(src).digest('hex'),trial?
        '27e41081d225479d934b58c4ab41c1dad385e97cfc8a3be6921cf2499026bcb1':
        'da3c88ebb644a738fe8218b77064d3ecc3dd11cae1580d21226dcac1161d1578')
    const code=src.slice(src.indexOf('function put('),src.indexOf('/** Another list'))+
        src.slice(src.indexOf("$('file').addEventListener"))
    for(const [lang,W] of Object.entries(BOTH)){
        const sample=['apple','berry','cherry']
        const fresh=open(code,lang,W)
        fresh.events.example()
        assert.deepEqual(fresh.texts(),sample)
        assert.equal(fresh.prompts.length,0)
        const u=open(code,lang,W)
        u.$('paste').value='Garden minutes'
        u.events.add()
        assert.equal(u.$('paste').value,'')
        u.$('ask').value='Garden first'
        u.events.example()
        assert.deepEqual(u.texts(),trial?['Garden minutes']:sample)
        assert.equal(u.$('ask').value,trial?'Garden first':W.sampleAsk)
        if(trial){
            assert.match(W.replace,lang==='pt'?/Cancelar/:/Cancel/)
            assert.deepEqual(u.prompts,[W.replace])
            u.env.accept=true
            u.events.example()
            assert.deepEqual(u.texts(),sample)
            assert.equal(u.$('ask').value,W.sampleAsk)
        }
        const v=open(code,lang,W)
        const slow=Promise.withResolvers(),later=Promise.withResolvers()
        const file=(name,gate)=>({name,size:5,arrayBuffer:()=>gate.promise})
        v.$('file').files=[file('Pink.txt',slow)]
        v.events.file()
        const first=v.env.queue
        v.events.drop({preventDefault(){},dataTransfer:{files:[file('Blue.txt',later)]}})
        assert.equal(!!v.$('example').disabled,trial)
        v.events.example()
        slow.resolve(new TextEncoder().encode('Pink'))
        await first
        await tick()
        assert.equal(!!v.$('example').disabled,trial)
        later.resolve(new TextEncoder().encode('Blue'))
        await v.env.queue
        assert(!v.$('example').disabled)
        assert.deepEqual(v.texts(),[...trial?[]:sample,'Pink','Blue'])
        assert.equal(v.prompts.length,0)
        const failed=open(code,lang,W)
        failed.$('file').files=[{name:'Wet.txt',size:1,arrayBuffer(){throw Error('fixture')}}]
        failed.events.file()
        await failed.env.queue
        assert.equal(failed.env.skipped.length,1)
        assert(!failed.$('example').disabled)
        failed.events.example()
        assert.deepEqual(failed.texts(),sample)
        console.log(trial?'trial':'original',lang,'after queued reads:',v.texts().join(', '))
    }
}
