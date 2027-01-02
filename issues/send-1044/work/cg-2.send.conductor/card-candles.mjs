// Node 24. Pass the two #1474 workshop directories and optionally a third with #1477 too.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {createHash} from 'node:crypto'
import {runInNewContext} from 'node:vm'
import {setImmediate as flush} from 'node:timers/promises'

for(const [index,dir] of process.argv.slice(2).entries()){
    const src=readFileSync(join(dir,'page.mjs'),'utf8')
    assert.equal(createHash('sha256').update(src).digest('hex'),[
        '4e1351df3fcc55ca4929f59c841bb185cd534a5799d927513881276c2ff2d111',
        'fbe0e77209afd97075f89e12f3e95a3810cc6503e35e7616ab75605bafc0947c',
        '96b0723b4a32678964ed6829c2aec0dc1cd23f976b275da130e23f2805b07796'][index])
    const part=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)))
    const code=part('let dressing =','/** One question')+
        part('const fileName =','async function save(v)')+
        "let later;"+part("$('name').oninput","$('back').onclick")+
        'globalThis.output=()=>named_(ready,()=>file(ready))'
    let correct=0
    for(const lang of ['pt','en'])for(const order of ['c','cn','nc','ccn','n'])for(const wait of [false,true]){
        globalThis.location='https://example.invalid/?lang='+lang
        const {T}=await import(pathToFileURL(join(dir,'words.mjs')).href+'?'+lang)
        const timers=new Set(),nodes={},$=id=>nodes[id]??={querySelector:()=>null}
        const ready={round:{job:{id:'card'},ready:true},pages:[{raw:5}]}
        let draws=0
        const env={T,$,ready,name:'Sol',typed:true,candles:5,tint:0,all:()=>[],sendable:()=>ready,
            picked:new Set(['garden']),CHOICES:{card:{list:[{id:'garden'}]}},
            setTimeout(f,ms){assert.equal(ms,60);timers.add(f);return f},clearTimeout:f=>timers.delete(f),
            scene(theme,tint,o){assert.equal(theme,'garden');draws++;return o.candles},
            png:async n=>n,dress:async x=>{x.file=env.name+' / '+x.raw},show(){}}
        runInNewContext(code,env)
        let candles=5
        for(const key of order){
            const id=key==='c'?'candles':'name'
            $(id).value=key==='c'?String(++candles):'Maré'
            $(id).oninput({target:$(id)})
        }
        assert.equal(timers.size,1)
        if(wait){for(const f of [...timers]){timers.delete(f);f()}await flush()}
        const f=await env.output()
        assert.equal(f.name,lang==='pt'?'parabens.png':'birthday.png')
        const expected=(order.includes('n')?'Maré':'Sol')+' / '+candles
        if(f.blob===expected)correct++
        if(index){
            assert.equal(f.blob,expected)
            assert.equal(timers.size,0)
            assert.equal(draws,Number(order.includes('c')))
        }
    }
    console.log(index===2?'combined':index?'trial':'original',correct,'of 20 matched')
    assert.equal(correct,index?20:8)
}
