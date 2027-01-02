// Node 24. Original #1459 trial directory, patched directory, optional directory with #1462 too.
import {readFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {join} from 'node:path'
import {createHash} from 'node:crypto'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'

const first='Day,Count\nMon,2\nTue,4', second='Day,Count\nWed,6\nThu,8'
const file=s=>new Blob([s])
const later=()=>{
    const {promise,resolve,reject}=Promise.withResolvers()
    return {size:32,arrayBuffer:()=>promise,fail:()=>reject(Error('fixture')),finish:s=>resolve(file(s).arrayBuffer())}
}
for(const [index,dir] of process.argv.slice(2).entries()){
    const get=f=>import(pathToFileURL(join(dir,f)).href)
    const {table,read,number,Fault,MOST:BIG}=await get('table.mjs')
    const {guess,run}=await get('steps.mjs')
    const {BOTH}=await get('words.mjs')
    const html=readFileSync(join(dir,'index.html'),'utf8')
    if(index)assert.match(html,/id="file-note" role="status"/)
    const source=readFileSync(join(dir,'page.mjs'),'utf8')
    const hashes=['11b15c1130c7e415d270924fb8b854f256296d363eb00731fa113b35f9adfa0f',
        'aa589f4c06cfd051c3a452b1bdd6527bc22c4e59499071001d825a9a5ae50cad',
        'f6d74fb401af99da008df3a37a0af0ce87794696bd4b56220abc53f3766c6a7e']
    assert.equal(createHash('sha256').update(source).digest('hex'),hashes[index])
    const part=(a,b)=>source.slice(source.indexOf(a),source.indexOf(b,source.indexOf(a)))
    const script=part('function take(','const TOTAL')+part('let pause','new ResizeObserver')
    for(const lang of ['en','pt']){
        const W=BOTH[lang],nodes={},events={}
        const $=id=>nodes[id]??={value:'',replaceChildren(...xs){this.children=xs},
            append(x){this.children.push(x)},focus(){},addEventListener(type,f){events[id+type]=f}}
        const env={$,lang,W,table,read,number,Fault,BIG,guess,t:null,now:null,waiting:null,
            report(){$('read').replaceChildren()},gets(){},closeOffer(){},
            note:(text,names,actions)=>({text,names,actions}),show(){env.data=run(env.t,env.now)},
            clearTimeout(){env.timer=null},setTimeout(fn){env.timer=fn}}
        runInNewContext(script,env)
        const open=f=>{$('file').files=[f];return events.filechange()}
        const type=text=>{$('text').value=text;events.textinput()}
        const seed=()=>{type(first);env.timer()}
        for(const [f,previousResult] of [[{size:BIG.bytes+1},''],[file('\0'),''],[file(' '),' '],[file('one\ncolumn'),'one\ncolumn']]){
            seed()
            const old=env.data
            await open(f)
            assert.equal($('text').value,index?first:previousResult)
            if(index){
                assert.equal(env.data,old)
                assert(!$('right').hidden)
                assert($('file-note').textContent.includes(W.keptText))
            } else assert($('right').hidden)
        }
        seed()
        await open(file(second))
        assert.equal($('text').value,second)
        assert.deepEqual(Array.from(env.data.series[0].values),[6,8])
        if(index){
            const failed=later(),waiting=open(failed)
            failed.fail();await waiting
            assert.equal($('text').value,second)
            assert($('file-note').textContent.startsWith(W.faults.file))
            for(const which of ['edit','example','file']){
                const slow=later(),pending=open(slow)
                if(which==='edit'){type(first);env.timer()}
                if(which==='example')events.exampleclick()
                if(which==='file')await open(file(first))
                slow.finish(second);await pending
                assert.equal($('text').value,which==='example'?W.sample:first)
                assert.equal($('file-note').textContent,'')
            }
            type(first)
            await open(file(second))
            assert.equal(env.timer,null)
            if(index===2){
                await open(file('12,50\n7,25\n0,50'))
                assert($('right').hidden)
                $('read').children[0].actions[0]()
                assert.deepEqual(Array.from(env.data.series[0].values),[12.5,7.25,.5])
            }
        }
        console.log(lang,['original discarded input','draft retained','combined with #1462'][index])
    }
}
