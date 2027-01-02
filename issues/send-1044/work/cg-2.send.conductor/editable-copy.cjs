// Node 24. Arguments are original and patched page.mjs from #1418.
const assert=require('node:assert/strict'), fs=require('node:fs'), vm=require('node:vm')
const {createHash}=require('node:crypto')
function read(n,hash){
    const source=fs.readFileSync(process.argv[n],'utf8')
    assert.equal(createHash('sha256').update(source).digest('hex'),hash)
    const part=(start,end)=>source.slice(source.indexOf(start),source.indexOf(end,source.indexOf(start)))
    return [part('const PT =','if (isPt)'),part('const faces =','\n'),
        part(source.includes('let savedWords')?'let savedWords':'async function make()','function tell('),part('let wait =',"$('signs-in')"),
        'globalThis.render=make'].join('\n')
}
const old=read(2,'6a42b5a66192b485aa5431982f9e74148c7178b1b77bb8dfcaa08abfc301a84c')
const trial=read(3,'8d3f5fc02bd614b1f79459dad3f542f48fac71783c6d3dbea44fee134131d8df')
function open(code,pt){
    const nodes={}, events={}, saves=[]
    const node=id=>nodes[id]??={value:'',disabled:false,replaceChildren(){},
        addEventListener(type,f){events[id+type]=f}}
    const heading=()=>node('words').value.split('\n')[0].replace(/^# /,'')
    const env={
        document:{getElementById:node,body:{append(){}},createElement:()=>({
            click(){saves.push({file:this.download,blob:this.href})},remove(){}
        })},
        location:{search:pt?'?lang=pt':''}, URLSearchParams, Blob, URL:{createObjectURL:b=>b},
        addEventListener(type,f){events[type]=f}, setTimeout(f,ms){if(ms===250)env.pending=f;return ms},
        clearTimeout(id){if(id===250)delete env.pending},
        options:()=>({look:'letter',tokens:[{type:'heading',tokens:heading()}]}),
        textOf:x=>x??'', found:()=>null,fontFile(){}, show(){},tell(){},little(){},
        calls:0,fail:false,
        makePdf:async()=>{env.calls++;if(env.fail)throw Error('example');return {bytes:'stand-in',pages:[{}]}}
    }
    vm.runInNewContext(code,env)
    return {env,node,saves,edit(text){node('words').value=text;events.wordsinput()},
        async press(id){if(!node(id).disabled)await events[id+'click']()},
        dirty(){let d=false;events.beforeunload({preventDefault(){d=true}});return d}}
}
async function run(){
 for(const pt of [false,true])for(const code of [old,trial]){
    const fixed=code===trial, title=pt?'# Maré':'# Tide', first=title+'\n01', edited=title+'\n02\n**Café**\n'
    const initial=open(code,pt)
    await initial.env.render()
    assert(initial.node('md').disabled)
    initial.env.fail=true
    initial.edit(first)
    await initial.env.render()
    await initial.press('md')
    assert.equal(initial.saves.length,Number(fixed))
    const u=open(code,pt)
    u.edit(first)
    await u.env.render()
    await u.press('send')
    assert.match(u.node('said').textContent,pt?/nada foi enviado/:/nothing was sent/)
    assert.equal(u.saves.length,0)
    await u.press('pdf')
    assert.equal(u.saves[0].blob.type,'application/pdf')
    assert(u.dirty())
    await u.press('md')
    assert.equal(u.saves[1].file,pt?'mare.md':'tide.md')
    assert.equal(await u.saves[1].blob.text(),first)
    assert(!u.dirty())
    u.edit(edited)
    u.env.fail=true
    await u.env.render()
    assert(u.node('send').disabled&&u.node('pdf').disabled)
    if(fixed)assert.match(u.node('told').textContent,pt?/Mais → Guardar como Markdown/:/More → Save as Markdown/)
    const calls=u.env.calls
    await u.press('md')
    assert.equal(u.saves.length,fixed?3:2)
    assert.equal(u.dirty(),!fixed)
    if(fixed){
        assert.equal(u.env.calls,calls)
        assert.equal(u.saves[2].blob.type,'text/markdown')
        assert.equal(await u.saves[2].blob.text(),edited)
        assert.equal(u.saves[2].file,pt?'documento.md':'document.md')
        u.edit(' \n')
        await u.press('md')
        assert.equal(u.saves.length,3)
        for(const fail of [false,true]){
            const queued=open(code,pt)
            queued.edit(first)
            queued.env.fail=fail
            await queued.press('md')
            const message=queued.node('said').textContent
            assert(message.includes(queued.saves[0].file))
            await queued.env.pending()
            assert.equal(queued.env.calls,1)
            assert.equal(queued.node('said').textContent,message)
            assert.equal(queued.saves.length,1)
            queued.edit(edited)
            assert.equal(queued.node('said').textContent,'')
            assert(queued.dirty())
            await queued.press('md')
            await queued.env.pending()
            assert.equal(await queued.saves[1].blob.text(),edited)
            assert(queued.node('said').textContent.includes(queued.saves[1].file))
            if(!fail){
                await queued.press('pdf')
                assert.match(queued.node('said').textContent,/\.pdf$/)
                await queued.env.render()
                assert.equal(queued.node('said').textContent,'')
            }
        }
        const early=open(code,pt)
        early.edit(first)
        await early.env.render()
        early.edit('# Porto\n03')
        await early.press('md')
        assert.equal(early.env.calls,1)
        assert.equal(await early.saves[0].blob.text(),'# Porto\n03')
        assert.equal(early.saves[0].file,pt?'documento.md':'document.md')
    }
    console.log(pt?'PT':'EN',fixed?'trial':'original','Markdown after PDF failure:',u.saves.length-2)
 }
}
run().catch(e=>{console.error(e);process.exitCode=1})
