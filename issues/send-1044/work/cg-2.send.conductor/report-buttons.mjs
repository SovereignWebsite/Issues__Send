// Node 24. Two report directories, before and after the patch.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {createHash} from 'node:crypto'
import {runInNewContext} from 'node:vm'

for (const trial of [false,true]) {
    const dir=process.argv[trial?3:2]
    const {BOTH}=await import(pathToFileURL(join(dir,'words.mjs')).href)
    const src=readFileSync(join(dir,'page.mjs'),'utf8')
    assert.equal(createHash('sha256').update(src).digest('hex'),trial?
        '508e1ac199bae75ae55794666357e131723de27a4f6fdc1eaf24db51016ca857':
        'da3c88ebb644a738fe8218b77064d3ecc3dd11cae1580d21226dcac1161d1578')
    const code=src.slice(src.indexOf('function list('),src.indexOf('// The pages:'))
    for(const [lang,W] of Object.entries(BOTH)){
        let focus,matched=0,checks=0
        const nodes={}
        const el=(tag,text,attrs={})=>{
            const node={tag,text,...attrs,setAttribute(k,v){this[k]=v},
                append(){},replaceChildren(){},focus(){focus=this.id},
                addEventListener(k,f){this[k]=f}}
            if(node.id)nodes[node.id]=node
            return node
        }
        const $=id=>nodes[id]??el('div','',{id})
        const parts=Array.from({length:20},(_,i)=>({title:'Visit '+i,name:'Visit-'+i+'.txt',words:10,heads:1,pictures:0}))
        const env={parts,$,el,W,BIG:{title:120},changed(){},plainly:false,skipped:[]}
        runInNewContext(code,env)
        env.list()
        for(let i=0;i<20;i++){
            const field=$('t'+i)
            field.focus()
            for(const value of ['  Maré & sol '+i+'  ','   ','Boat '+i]){
                const previous=parts[i].title
                field.value=value
                field.input()
                const expected=value.trim()||parts[i].name
                assert.equal(parts[i].title,expected)
                assert.equal(field,$('t'+i))
                assert.equal(focus,'t'+i)
                for(const action of ['up','down','off']){
                    const control=$(action+i)
                    const label=control['aria-label']
                    checks++
                    if(label===W[action](expected))matched++
                    if(trial)assert.equal(label,W[action](expected))
                    else assert.equal(label,W[action]('Visit '+i))
                    assert.notEqual(previous,expected)
                }
                field.change()
                assert.equal(field.value,expected)
            }
        }
        assert.equal(matched,trial?180:0)
        const target=parts[1]
        $('up1').onclick()
        assert.equal(parts[0],target)
        assert.equal(focus,'up0')
        assert.equal($('up0')['aria-disabled'],'true')
        $('up0').onclick()
        assert.equal(parts[0],target)
        $('down0').onclick()
        assert.equal(focus,'down1')
        assert.equal($('off1')['aria-label'],W.off(target.title))
        $('off1').onclick()
        assert.equal(parts.length,19)
        assert(!parts.includes(target))
        assert.equal(focus,'off1')
        assert.equal($('off1')['aria-label'],W.off(parts[1].title))
        console.log(lang,trial?'trial':'original',matched,'of',checks,'current labels')
    }
}
