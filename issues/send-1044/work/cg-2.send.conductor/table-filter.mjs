// node table-filter.mjs original-directory patched-directory
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {createHash} from 'node:crypto'
function read(dir,file,hash) {
    const src=readFileSync(join(dir,file+'.mjs'),'utf8')
    assert.equal(createHash('sha256').update(src).digest('hex'),hash,file+' revision')
    return src
}
function open(dir,patched,pt,comparison){
    const page=read(dir,'page',patched?'8ca61ffe8c39b568984504a02fa81c2fb4fb7ce8f539ebd3b14398466e623917':'179c300af75de40417160915bbda5248c3db26f729fe6115728fee8b71c7470e')
    const words=read(dir,'words',patched?'9696b2acb07917a3b1e3aec5b8b99db8da192ce32cb809962faa976f4a911ca6':'eac154cdcdd2c35037f2bad68d6e049d143897eaa8fa6a315eb53fb0be484f56')
    let data=read(dir,'examples','32e634691a2211fd2fbdba4226d39e5979f56b48edabc954186c9a9c9838dd4e')
    if(!comparison)data=data.replace('BAKE_OFF = true','BAKE_OFF = false')
    const examples=new Function(data.replaceAll('export ','')+'\nreturn {EXAMPLES,WORKS,COMING}')()
    const {T,filling}=new Function('location','URL',words.replaceAll('export ','')+'\nreturn {T,filling}')('https://example.invalid/?lang='+(pt?'pt':'en'),URL)
    const line=prefix=>page.split('\n').find(l=>l.startsWith(prefix))
    const start=page.slice(page.indexOf('function start()'),page.indexOf('function compared()'))
    const nodes={},node=()=>({dataset:{},children:[],append(...children){this.children.push(...children)},replaceChildren(...children){this.children=children}})
    const $=id=>nodes[id]??=node()
    const walk=e=>[e,...(e.children??[]).flatMap(walk)]
    const put=(id,...items)=>$(id).replaceChildren(...items.filter(Boolean))
    const picked=[]
    // Keep the real filter callbacks and translated labels. Stop at like(e).
    const run=new Function('catalog','T','document','$','put','like',[
        'const {EXAMPLES,WORKS,COMING}=catalog;let have=null, free=false',
        'const price=()=>"",model=()=>({name:"Example"}),showing=()=>null',
        line('const HAVE ='), line('const el ='),line('const p ='),line('const toggle ='),start,'start()'
    ].join('\n'))
    run(examples,T,{createElement:node},$,put,e=>picked.push([e.id,filling(e)]))
    const press=label=>walk($('have')).find(x=>x.textContent===T(label)).onclick()
    const gallery=()=>walk($('gallery'))
    const state=()=>({
        cards:gallery().filter(x=>x.id?.match(/^(like|tool)-/)).map(x=>x.id),
        note:$('gallery').children.filter(x=>x.textContent).map(x=>x.textContent),
        next:$('coming').hidden?[]:$('coming-in').children.map(x=>x.textContent)
    })
    return {press,state,picked,chart:()=>gallery().find(x=>x.textContent===T('Numbers as a chart')).onclick()}
}
for(const pt of [false,true])for(const comparison of [true,false]){
    let count=0
    for(const label of [null,'A photo','A text','A voice note','A table'])for(const free of [false,true]){
        const old=open(process.argv[2],false,pt,comparison),trial=open(process.argv[3],true,pt,comparison)
        for(const ui of [old,trial]){
            if(label)ui.press(label)
            if(free)ui.press('Only free')
            assert.deepEqual(ui.picked,[])
        }
        const a=old.state(),b=trial.state()
        if(free&&['A table','A voice note'].includes(label)){
            assert.equal(a.next.length,0)
            assert.match(a.note[0],pt?/seguir:/:/next:/)
            assert.deepEqual(b.cards,[])
            assert.match(b.note[0],pt?/Desativa «Só grátis»/:/Turn off Only free/)
            trial.press('Only free')
            assert.equal(trial.state().next.length,1)
            trial.press('Only free')
            assert.deepEqual(trial.state(),b)
        }else if(label==='A table'&&!free&&comparison){
            assert.deepEqual(a.cards,[])
            assert.deepEqual(b.cards,['like-chart'])
            assert.deepEqual(b.next,a.next)
            assert.equal(b.next.length,1)
            assert.match(b.note[0],pt?/números que escreves/:/typed numbers/)
            trial.chart()
            assert.equal(trial.picked.length,1)
            assert.equal(trial.picked[0][0],'chart')
            assert.match(trial.picked[0][1],pt?/662 elementos/:/662 items/i)
        }else assert.deepEqual(a,b)
        count++
    }
    console.log(pt?'PT':'EN','comparison examples',comparison,count,'filter states passed')
}
