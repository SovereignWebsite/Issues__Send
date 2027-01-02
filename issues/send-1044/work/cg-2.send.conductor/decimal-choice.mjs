// Node 24. Arguments are the original and patched workshop directories.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {createHash} from 'node:crypto'
import {runInNewContext} from 'node:vm'

const amounts='12,50\n7,25\n0,50', split='12: 50\n7: 25\n0: 50'
const chart={id:'chart',job:'infographic',need:'text'}
const noop=()=>{}
for(const lang of ['en','pt'])for(const trial of [false,true]){
    const dir=process.argv[trial?3:2]
    const url=file=>pathToFileURL(join(dir,file)).href
    globalThis.location='https://example.invalid/?lang='+lang
    const {T,missing}=await import(url('words.mjs')+'?'+lang)
    const {lines,read}=await import(url('table.mjs'))
    const source=readFileSync(join(dir,'page.mjs'),'utf8')
    const hash=createHash('sha256').update(source).digest('hex')
    assert.equal(hash,trial?'c52c4daf4435ec3fdb792257ef221c174f248a43558f23c91a0efad1fefb7acb':'36267c1b818e4ce9715944cc4d363e627a847e50e8c8a83dd30a9a4f491f39cd')
    const part=(a,b)=>source.slice(source.indexOf(a),source.indexOf(b,source.indexOf(a)))
    const handlers=part('const el =','\n')+'\n'+part('const p =','\n')+'\n'+
        part('async function openText','function compared')+
        part(trial?'function numericPair':'function like(','function home(')
    function setup(have='table'){
        const nodes={}, $=id=>nodes[id]??={focus:noop}
        let dialog,output,visited=0
        function createElement(tag){
            return {tag,dataset:{},children:[],append(...xs){this.children.push(...xs)},
                showModal(){dialog=this},close(){this.onclose()},remove(){dialog=null}}
        }
        const env={$,T,lines,read,have,brought:{text:'',table:''},document:{createElement,body:createElement('body')},
            leave:()=>true,where:()=>visited++,kind:null,SEVEN:[],LOOKS:[],JOBS:[{id:chart.job}],
            BEGIN:{},SHAPES:[],CHOICES:{},job:chart,usual:noop,take:noop,news:noop,show:noop,
            scrollTo:noop,start:noop,tell:noop,words:value=>output=value,filling:()=>'sample'}
        runInNewContext(handlers,env)
        return {env,open:()=>env.like(chart),get dialog(){return dialog},get output(){return output},
            get visits(){return visited},press:i=>dialog.children.at(-1).children[i].onclick()}
    }
    for(const file of [false,true]){
        const ui=setup()
        if(file)await ui.env.openText(new Blob([amounts]))
        else ui.env.brought.table=amounts
        ui.open()
        if(!trial){assert.equal(ui.output,split);continue}
        assert.equal(ui.output,undefined)
        assert.equal(ui.visits,0)
        assert.equal(ui.dialog.ariaLabel,lang==='pt'?'Uma coluna ou duas?':'One column or two?')
        assert.equal(ui.dialog.children[1].value,amounts)
        assert(ui.dialog.children[1].readOnly)
        ui.press(2)
        assert(!ui.dialog)
        assert.equal(ui.visits,0)
        ui.open();ui.press(0)
        assert.equal(ui.output,amounts)
        ui.open();ui.press(1)
        assert.equal(ui.output,split)
        assert.equal(ui.env.brought.table,amounts)
        assert.equal(ui.visits,2)
    }
    for(const [raw,last] of [['Mês;Total\nJan;12,50','Jan: 12,50'],['Month,Total\nJan,12.50','Jan: 12.50'],
        ['Jan\t12,50','Jan: 12,50'],['','sample']]){
        const ui=setup()
        ui.env.brought.table=raw
        ui.open()
        assert(!ui.dialog)
        assert.equal(ui.output.split('\n').at(-1),last)
    }
    const text=setup('text')
    text.env.brought={text:'Three boats',table:amounts}
    text.open()
    assert.equal(text.output,'Three boats')
    if(trial){
        const ui=setup()
        ui.env.brought.table='-1,02\r\n\r\n+3,25'
        ui.open();ui.env.brought.table='4,30';ui.press(0)
        assert.equal(ui.visits,0)
    }
    assert.deepEqual([...missing],[])
    console.log(lang,trial?'choice':'automatic split','passed')
}
