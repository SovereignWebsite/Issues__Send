// Node 24. Original and patched photos directories. No image files.
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {runInNewContext} from 'node:vm'
import {setImmediate as flush} from 'node:timers/promises'

const photo=name=>({name,size:1,arrayBuffer:async()=>new ArrayBuffer(1)})
const samples=Array.from({length:6},(_,i)=>photo('Example-'+i))
const chosen=[photo('Blue'),photo('Yellow')]
for(const trial of [false,true]){
    const dir=process.argv[trial?3:2]
    const {BOTH}=await import(pathToFileURL(join(dir,'words.mjs')).href)
    const src=readFileSync(join(dir,'page.mjs'),'utf8')
    assert.equal(createHash('sha256').update(src).digest('hex'),trial?
        '37750cae135689ef9594f1445e736f10991730e301b42faf12360b3c3abca9a2':
        '64ca823dc0ad06ddd2a91579feb94b4bed9ad3e71bc4ab2561fda8fef440017f')
    const part=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)))
    const js=part('let photos =','/** Small pictures')+part('function report()', 'const step =')+
        part("$('make').addEventListener('click'", "$('save').addEventListener")+
        part("$('file').addEventListener('change'",'\n')+
        '\nglobalThis.state=()=>({photos,skipped,ready})'
    for(const [lang,W] of Object.entries(BOTH)){
        function setup(){
            const nodes={},actions={},gate=Promise.withResolvers()
            const $=id=>nodes[id]??={hidden:false,addEventListener(k,f){actions[id]=f},focus(){},children:[],replaceChildren(...rows){this.children=rows}}
            const env={$,W,AbortController,START:[],six:()=>gate.promise,
                el:()=>({append(){}}),choices(){},thumbs(){},offer(){},
                LIMITS:{files:100,bytes:100,all:1000,easy:400,side:100,source:400},
                head:()=>({width:10,height:10,kind:'png'}),taken:()=>({at:'sample'}),Trouble:class extends Error{},
                will:photos=>photos.map(photo=>({photo,name:photo.name,kind:'png',width:10,height:10})),
                open:async()=>({close(){}}),make:async()=>({blob:new Blob(['sample'])}),
                TYPES:{png:'image/png'},weight:()=>'-'}
            runInNewContext(js,env)
            return {env,actions,gate,$,names:()=>Array.from(env.state().photos,p=>p.name)}
        }
        const x=setup()
        const starting=x.actions.example()
        await x.env.take(chosen)
        x.gate.resolve(samples);await starting;await flush()
        assert.deepEqual(x.names(),(trial?chosen:samples).map(f=>f.name))
        const y=setup()
        await y.env.take(chosen)
        await y.actions.make()
        assert.equal(y.env.state().ready.length,2)
        const wait=Promise.withResolvers(),old=y.env.take([{...photo('Earlier'),arrayBuffer:()=>wait.promise}])
        assert.equal(y.$('save').hidden,trial)
        const next=Promise.withResolvers(),fresh=y.env.take([{...photo('Today'),arrayBuffer:()=>next.promise}])
        wait.reject(Error('fixture'));await old
        next.resolve(new ArrayBuffer(1));await fresh
        assert.deepEqual(y.names(),['Today'])
        assert.equal(y.env.state().skipped.length,trial?0:1)
        const z=setup()
        const delayed=Promise.withResolvers()
        const previous=z.env.take([{...photo('First'),arrayBuffer:()=>delayed.promise}])
        z.gate.resolve(samples);await z.actions.example();await flush()
        delayed.resolve(new ArrayBuffer(1));await previous
        assert.deepEqual(z.names(),samples.map(f=>f.name))
        if(trial){
            const again=setup()
            await again.env.take(samples)
            const rows=()=>again.$('list').children.length
            assert.equal(rows(),6)
            const nextExample=again.actions.example()
            assert.equal(rows(),0,'old rows still signal readiness')
            again.gate.resolve(samples)
            await nextExample
            assert.equal(rows(),6)
            const making=again.actions.make()
            again.actions.halt()
            await making
            assert.equal(again.$('news').textContent,W.stopped)
            assert.equal(again.env.state().ready,null)
            assert(again.$('save').hidden)
            const failed=setup()
            failed.gate.reject(Error('fixture'))
            await failed.actions.example()
            assert(failed.$('read').textContent)
            assert.equal(failed.$('read').textContent,W.exampleFailed)
            const batch=setup()
            const one=Promise.withResolvers(),two=Promise.withResolvers()
            batch.env.open=f=>f.name==='Past'?one.promise:two.promise
            await batch.env.take([photo('Past')])
            const build=batch.actions.make()
            await batch.env.take([photo('Current')])
            const second=batch.actions.make()
            one.resolve({close(){}});await build
            assert.equal(batch.$('halt').hidden,false)
            two.resolve({close(){}});await second
            assert.equal(batch.env.state().ready[0].name,'Current')
        }
        console.log(lang,trial?'trial':'original',x.names(),y.env.state().skipped.length,'old notices')
    }
}
