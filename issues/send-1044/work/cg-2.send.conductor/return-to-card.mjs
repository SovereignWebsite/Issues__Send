// Node 24. Original and patched #1474 workshop directories.
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {runInNewContext} from 'node:vm'

for(const trial of [false,true])for(const lang of ['en','pt']){
    const dir=process.argv[trial?3:2]
    const src=readFileSync(join(dir,'page.mjs'),'utf8')
    assert.equal(createHash('sha256').update(src).digest('hex'),trial?
        'a9362ce8c16f93c5c142f2cc9b057223cd557da753e4e40a960bd264717e8cf4':
        '4e1351df3fcc55ca4929f59c841bb185cd534a5799d927513881276c2ff2d111')
    globalThis.location='https://example.invalid/?lang='+lang
    const {T}=await import(pathToFileURL(join(dir,'words.mjs')).href+'?'+lang)
    const part=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)))
    const code=part('const el =','const cents =')+part('const CHOICES =','const HAVE =')+
        part(trial?'const cardChoices':'function like(','function take(')+
        part('function choose(c)','function choices(')+
        part('async function send(v)','if (window.top')+
        'globalThis.theme=id=>choose(CHOICES.card.list.find(x=>x.id===id))'
    for(const theme of ['sea','stars','garden']){
        let focus,drawn
        const nodes={},noop=()=>{}
        function createElement(tag){
            return {tag,dataset:{},children:[],append(...c){this.children.push(...c)},
                replaceChildren(...c){this.children=c},showModal(){this.open=true},close(){this.open=false},
                focus(){focus=this}}
        }
        const $=k=>nodes[k]??=createElement(k)
        const env={$,T,document:{createElement},JOBS:[{id:'card'},{id:'photo'}],SEVEN:[],LOOKS:[],SHAPES:[],
            textTurn:0,kind:null,photo:{ours:true},take:j=>env.job=j,leave:()=>true,where:noop,usual:noop,
            choices:noop,words:noop,news:noop,show:noop,tell:noop,scrollTo:noop,who_:()=>$('name').value,
            redraw(){drawn=[...env.picked]},file:async()=>({name:'card.png',blob:{size:20},is:'this picture'}),
            missing:()=>[],title:()=>'Test'}
        runInNewContext(code,env)
        const birthday={id:'birthday',job:'card'}
        env.like(birthday)
        assert.deepEqual(drawn,['garden'])
        $('name').value='Maré'
        env.theme(theme)
        assert.deepEqual(drawn,[theme])
        async function cancel(ready){
            await env.send({round:{ready,job:env.job},pages:[{at:'local'}]})
            const back=$('send-in').children.at(-1).children.at(-1)
            const label=ready&&trial?(lang==='pt'?'Voltar ao cartão':'Back to the card'):(lang==='pt'?'Agora não':'Not now')
            assert.equal(back.textContent,label)
            focus=null;back.onclick()
            assert(!$('send').open)
            assert.equal(focus,ready&&trial?$('name'):null)
        }
        await cancel(true)
        assert.deepEqual(drawn,[theme])
        assert.equal($('name').value,'Maré')
        env.home()
        env.like(birthday)
        assert.deepEqual(drawn,[trial?theme:'garden'])
        env.home()
        env.like({id:'photo',job:'photo'})
        assert.deepEqual([...env.picked],['autumn','bag'])
        await cancel(false)
        env.home()
        env.like(birthday)
        assert.deepEqual(drawn,[trial?theme:'garden'])
        assert.equal($('name').value,'Maré')
    }
    console.log(lang,trial?'trial':'original','3 themes and photo control passed')
}
