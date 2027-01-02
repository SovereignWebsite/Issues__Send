// Node 24. Pass original and patched #1459 trial directories.
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {runInNewContext} from 'node:vm'

const raw='12,50\n7,25\n0,50'
for(const trial of [false,true]){
    const dir=process.argv[trial?3:2]
    const get=f=>import(pathToFileURL(join(dir,f)).href)
    const {table,read,number,Fault}=await get('table.mjs')
    const {run,guess,fits}=await get('steps.mjs')
    const {BOTH}=await get('words.mjs')
    const src=readFileSync(join(dir,'page.mjs'),'utf8')
    assert.equal(createHash('sha256').update(src).digest('hex'),trial?
        'd1019552bec6fc6ce70206ba6834376f9512ddc39aa3e701e74e6d5e10fc947f':
        '11b15c1130c7e415d270924fb8b854f256296d363eb00731fa113b35f9adfa0f')
    const part=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)))
    const handlers=part('const $ =','\n')+ '\n'+part('const note =','const TOTAL')+
        part('const TOTAL','\n}')+'\n}\n'
    for(const lang of ['en','pt']){
        const W=BOTH[lang],nodes={}
        let focus,chart
        function createElement(tag){
            return {tag,children:[],setAttribute(k,v){this[k]=v},focus(){focus=this},
                append(...xs){this.children.push(...xs)},replaceChildren(...xs){this.children=xs},
                querySelector(key){return all(this).find(n=>n.tag===key)}}
        }
        const all=node=>[node,...node.children.flatMap(all)]
        const node=id=>nodes[id]??=createElement(id)
        const env={table,number,Fault,guess,fits,W,lang,waiting:null,t:null,now:null,data:null,
            closeOffer(){},gets(){},show(){env.data=chart=run(env.t,env.now)},
            document:{createElement,getElementById:node}}
        runInNewContext(handlers,env)
        const enter=s=>{node('text').value=s;chart=null;env.take()}
        const buttons=()=>all(node('read')).filter(n=>n.tag==='button')
        const values=()=>Array.from(chart.series[0].values)
        for(const s of [raw,read(new TextEncoder().encode('\uFEFF'+raw.replaceAll('\n','\r\n')))]){
            enter(s)
            if(!trial){assert.deepEqual(values(),[50,25,50]);continue}
            assert.equal(chart,null)
            assert(node('right').hidden && node('talk').hidden)
            assert.deepEqual(buttons().map(b=>b.textContent),lang==='pt'?['Um valor por linha','Duas colunas']:['One amount per row','Two columns'])
            buttons()[0].onclick()
            assert.equal(focus,node('chart'))
            assert.equal(node('text').value,s)
            assert.deepEqual(values(),[12.5,7.25,.5])
            assert.deepEqual(Array.from(chart.names),['1','2','3'])
            assert.equal(env.t.columns[1].name,lang==='pt'?'Valor':'Amount')
            buttons().at(-1).onclick()
            assert.equal(focus,buttons()[0])
            assert.equal(env.data,null)
            buttons()[1].onclick()
            assert.deepEqual(values(),[50,25,50])
            assert.equal(node('text').value,s)
        }
        if(trial){
            enter('-1,20\n\n+2,5\n-1,20')
            buttons()[0].onclick()
            assert.deepEqual(values(),[-1.2,2.5,-1.2])
            enter(raw);const late=buttons()[0]
            node('text').value='Changed'
            late.onclick()
            assert.equal(chart,null)
        }
        for(const s of ['Mês;Total\nJan;12,50\nFev;7,25','Month,Total\nJan,12.50\nFeb,7.25','A\tB\nJan\t12,50\nFeb\t7,25']){
            enter(s)
            assert.deepEqual(values(),[12.5,7.25])
            assert.equal(buttons().length,0)
        }
        console.log(lang,trial?'choice':'original','passed')
    }
}
