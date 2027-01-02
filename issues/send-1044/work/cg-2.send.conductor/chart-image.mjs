// Node 24. Use --png for the extra raster check with an installed @napi-rs/canvas.
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {runInNewContext} from 'node:vm'

const engine=process.argv.includes('--png')?createRequire(import.meta.url)('@napi-rs/canvas'):null
if(engine)globalThis.Path2D=engine.Path2D
globalThis.document={createElement(tag){
    assert.equal(tag,'canvas')
    return engine?engine.createCanvas(1,1):{getContext:()=>({measureText:s=>({width:s.length*7})})}
}}
for(const trial of [false,true]){
    const dir=process.argv[trial?3:2]
    const mod=name=>import(pathToFileURL(join(dir,name+'.mjs')).href)
    const [{BOTH},{run},{table,csv},draw]=await Promise.all(['words','steps','table','draw'].map(mod))
    const html=readFileSync(join(dir,'index.html'),'utf8')
    const src=readFileSync(join(dir,'page.mjs'),'utf8')
    const lines=src.split('\n')
    const code=['const named =','const series =','const drawing =','const grid ='].map(x=>lines.find(l=>l.startsWith(x))).join('\n')+
        '\n'+src.slice(src.indexOf('function point('),src.indexOf('const move ='))+
        '\n'+lines.find(l=>l.startsWith("$('picture').addEventListener"))
    for(const [lang,W] of Object.entries(BOTH)){
        const pt=lang==='pt',t=table(W.sample,lang),now=[{do:'chart',kind:'line',along:0,up:2,each:1,how:'sum'}]
        const data=run(t,now),fields={},actions={},files={},plans=[]
        function el(tag,text=''){return {tag,text,children:[],append(...a){this.children.push(...a)},
            replaceChildren(...a){this.children=a},setAttribute(){},addEventListener(type,fn){actions[tag]=fn}}}
        const $=id=>fields[id]??=el(id)
        $('title').value=pt?'Vendas':'Sales'
        const env={...draw,el,$,W,lang,t,now,data,csv,Blob,at:-1,wide:390,
            fileName:end=>end,save:(b,end)=>files[end]=b,
            async png(plan){plans.push(plan);return engine?draw.png(plan):null}}
        runInNewContext(code,env)
        env.spots=runInNewContext('drawing(390,LIGHT)',env)
        assert.equal(html.includes('aria-describedby="image-hint"'),trial)
        if(trial){
            for(const [id,format] of [['picture','PNG'],['rows','CSV']]){
                const tag=html.match(new RegExp('<button [^>]*id="'+id+'"[^>]*>'))[0]
                assert(tag.includes('aria-describedby="image-hint"'))
                assert(tag.includes('data-w="'+id+'"'))
                assert.equal(W[id],(pt?'Guardar ':'Save ')+format)
            }
            assert.match(W.imageHint,pt?/PNG.*destaque.*CSV.*todas as linhas/:/PNG.*highlight.*CSV.*every chart row/)
            assert.match(W.more(1),/CSV/)
            assert(html.includes('id="image-hint" data-w="imageHint"'))
            assert(src.includes("'numbers', 'image-hint'"))
        }
        const shots=[]
        for(const i of [-1,1,3]){
            if(i>=0)env.point(i)
            if(i===1)assert.deepEqual($('tip').children.slice(1).map(x=>x.children[1].text),['980','720'])
            await actions.picture()
            if(engine){
                const bytes=Buffer.from(await files.png.arrayBuffer())
                assert.equal(bytes.subarray(1,4).toString(),'PNG')
                assert.equal(bytes.readUInt32BE(16),1440)
                shots.push(bytes)
            }
        }
        for(const p of plans.slice(1))assert.deepEqual(p,plans[0])
        const labels=plans[0].shapes.map(s=>s.text)
        for(const name of [$('title').value,pt?'Mercado':'Market','Online'])assert(labels.includes(name),name)
        assert(!labels.includes('980')&&!labels.includes('720'))
        if(engine)for(const shot of shots)assert(shot.equals(shots[0]))
        actions.rows()
        const rows=await files.csv.text()
        const exported=rows.trim().split(/\r?\n/).slice(1).map(r=>r.split(pt?';':','))
        assert.equal(exported.length,5)
        assert.deepEqual(exported.map(r=>r[0]),Array.from(data.names))
        assert.deepEqual(exported[1].slice(1),['980','720'])
        console.log(lang,W.picture,engine?'three identical PNGs':'three identical plans','and CSV values verified')
    }
}
