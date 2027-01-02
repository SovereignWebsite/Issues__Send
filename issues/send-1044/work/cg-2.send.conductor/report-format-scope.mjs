// Node 24. Run from a checkout of #1473 with a path to the original report directory.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {registerHooks} from 'node:module'
import {join,resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {runInNewContext} from 'node:vm'

const dir=resolve('issues/send-1386/work/cl-2.send.openrouter/report')
const moduleAt=(root,file)=>pathToFileURL(join(root,file)).href
// As in #1484, use the report parser but exclude PDF rendering.
const pdf=moduleAt(resolve('issues/send-1383/work/cl-2.send.tools/trial'),'make-pdf.mjs')
const hook=registerHooks({resolve(name,ctx,next){
    if(ctx.parentURL===pdf && name==='./vendor/pdfkit.standalone.js')
        return {shortCircuit:true,url:'data:text/javascript,export default class {constructor(){throw Error("No PDF")}}'}
    return next(name,ctx)
}})
const {part,MOST,whole}=await import(moduleAt(dir,'join.mjs'))
const {textOf}=await import(pdf)
hook.deregister()
const {THREE}=await import(moduleAt(dir,'pretend.mjs'))
const page=readFileSync(join(dir,'page.mjs'),'utf8')
const code=page.slice(page.indexOf('const note ='),page.indexOf('// The texts.'))+
    page.slice(page.indexOf('function list('),page.indexOf('// The pages:'))+'; list()'

function control(){
    return {children:[],append(...xs){this.children.push(...xs)},replaceChildren(...xs){this.children=xs},
        addEventListener(){},querySelector(){return this.children[0].children[0].children[0]},
        focus(){this.focused=true}}
}
for(const trial of [false,true]){
    const root=trial?dir:resolve(process.argv[2])
    const {BOTH}=await import(moduleAt(root,'words.mjs'))
    for(const [lang,W] of Object.entries(BOTH)){
        const pt=lang==='pt'
        const texts=THREE[lang].map(([name,source])=>({...part(name,source),name,source}))
        texts[0].title='Garden 7'
        for(const order of [[0,1,2],[2,0,1],[1,2,0]]){
            const fields={},$=id=>fields[id]??=control()
            const env={$,W,part,BIG:MOST,changed(){},skipped:[],plainly:false,parts:order.map(i=>texts[i]),
                el:(tag,text,extra)=>Object.assign(control(),{tag,text},extra)}
            runInNewContext(code,env)
            const panel=$('read'),button=()=>panel.querySelector('button')
            const scope=pt?'todo o relatório':'whole report'
            assert.equal(button().text.includes(scope),trial)
            assert.equal(panel.children[0].text.includes(pt?'tabelas detetadas passam a texto':'Detected tables become text'),trial)
            assert.equal(panel.children[0].text.includes('Markdown'),trial)
            const tokens=()=>env.parts.map(p=>p.tokens)
            function checkExport(){
                const output=whole('Garden',env.parts)
                const titles=output.filter(t=>t.type==='heading'&&t.depth===2).map(t=>textOf(t.tokens))
                assert.deepEqual(titles,order.map(i=>texts[i].title))
                for(const section of env.parts){
                    const old=section.source.trimStart().split('\n')[0].replace(/^# /,'')
                    const body=section.tokens.map(t=>textOf(t.tokens)).join('\n')
                    assert(!body.includes(old),'title in body: '+old)
                }
                const figures=env.parts[order.indexOf(0)].tokens.flatMap(t=>
                    t.type==='table'?t.rows.flat().map(c=>textOf(c.tokens)):[textOf(t.tokens)])
                assert.deepEqual(figures.join(' ').match(/\b\d+\b/g),['240','310','120','95','200','118','560','523'])
            }
            checkExport()
            const original=tokens(),cost=order.indexOf(0),marked=order.indexOf(1)
            assert(original[cost].some(t=>t.type==='table'))
            assert(original[marked].some(t=>t.type==='heading'))
            button().onclick()
            checkExport()
            assert(!tokens()[cost].some(t=>t.type==='table'))
            assert.deepEqual(tokens()[marked],original[marked])
            assert.equal(env.parts[cost].title,'Garden 7')
            assert.equal(button().focused,true)
            assert.equal(button().text.includes(scope),trial)
            button().onclick()
            checkExport()
            assert.deepEqual(tokens(),original)
            assert.equal(env.parts[cost].title,'Garden 7')
            assert.equal(button().focused,true)
        }
        console.log(lang,trial?'trial':'original','3 orders passed, table restored and Markdown kept')
    }
}

for(const raw of ['\n\nGarden club\n\nPlain body.','Garden club\r\n\r\nPlain body.','Garden club\n'+'Words '.repeat(25)]){
    const p=part('notes.txt',raw,true)
    assert.equal(p.title,'Garden club')
    assert(!p.tokens.map(t=>textOf(t.tokens)).join(' ').includes('Garden club'))
}
const ordinary=part('notes.txt','A complete sentence.\n\nAnother sentence.',true)
assert.equal(ordinary.title,'notes')
assert.equal(textOf(ordinary.tokens[0].tokens),'A complete sentence.')
const repeated=part('notes.txt','Garden club\n\nGarden club\n\nMore.',true)
assert.equal(textOf(repeated.tokens.find(t=>t.type==='paragraph').tokens),'Garden club')
