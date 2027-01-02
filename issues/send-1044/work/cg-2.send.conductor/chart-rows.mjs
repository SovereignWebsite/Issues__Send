// Node 24. Original and trial directories, each with the chart modules.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {runInNewContext} from 'node:vm'

for(const trial of [false,true]){
    const dir=process.argv[trial?3:2]
    const mod=name=>import(pathToFileURL(join(dir,name+'.mjs')).href)
    const [{BOTH},{run},{table},{numbers,digits}]=await Promise.all(['words','steps','table','draw'].map(mod))
    const src=readFileSync(join(dir,'page.mjs'),'utf8')
    const code=['const named =','const series ='].map(start=>src.split('\n').find(l=>l.startsWith(start))).join('\n')+
        '\n'+src.slice(src.indexOf('const grid ='),src.indexOf('function choices()'))
    for(const [lang,W] of Object.entries(BOTH)){
        const pt=lang==='pt',summary={textContent:W.numbers}
        const el=(tag,text)=>({tag,text,children:[],append(...items){this.children.push(...items)}})
        const details={querySelector(tag){assert.equal(tag,'summary');return summary}}
        const holder={replaceChildren(...items){this.items=items}}
        const env={W,lang,numbers,digits,el,$:id=>({numbers:details,table:holder})[id]}
        runInNewContext(code,env)
        const line={do:'chart',kind:'line',along:0,up:2,each:1,how:'sum'}
        function show(source,steps,label,count){
            env.t=table(source,lang)
            env.now=steps
            env.data=run(env.t,steps)
            env.list()
            assert.equal(summary.textContent,trial?label:W.numbers)
            const [head,body]=holder.items[0].children
            assert.equal(body.children.length,count)
            return [head.children[0],...body.children].map(tr=>tr.children.map(td=>td.text))
        }
        const all=pt?'Ver as 5 linhas do gráfico':'Check all 5 chart rows'
        const rows=show(W.sample,[line],all,5)
        assert.equal(env.t.rows.length,10)
        const [month,market,online]=rows[0]
        assert.deepEqual([month,market,online],pt?['Mês','Mercado','Online']:['Month','Market','Online'])
        const num=s=>Number(s.replace(/\D/g,''))
        for(const [i,name,margin] of [[4,pt?'abril':'April',90],[5,pt?'maio':'May',-40]]){
            assert.equal(rows[i][0],name)
            assert.equal(num(rows[i][2])-num(rows[i][1]),margin)
        }
        const keep=is=>({do:'keep',column:0,is:[is]})
        show(W.sample,[keep(rows[4][0]),line],pt?'Ver 1 linha do gráfico':'Check 1 chart row',1)
        show(W.sample,[keep('Absent'),line],W.numbers,0)
        const many=['Name\tSale',...Array.from({length:201},(_,i)=>'Item '+i+'\t'+(i+1))].join('\n')
        show(many,[{...line,up:1,each:null}],pt?'Ver as primeiras 200 de 201 linhas do gráfico':'Check the first 200 of 201 chart rows',200)
        assert.equal(holder.items[1].text,W.more(1))
        assert.deepEqual(show(W.sample,[line],all,5),rows)
        console.log(trial?'trial':'original',lang,summary.textContent,'April Online +90, May Market +40')
    }
}
