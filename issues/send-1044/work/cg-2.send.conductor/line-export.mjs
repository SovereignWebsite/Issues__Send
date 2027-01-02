// Node 24. Compare the two trial directories. Add --png with @napi-rs/canvas installed.
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
const canvas=process.argv.includes('--png')?createRequire(import.meta.url)('@napi-rs/canvas'):null
if(canvas){
    globalThis.document={createElement:()=>canvas.createCanvas(1,1)}
    globalThis.Path2D=canvas.Path2D
}

async function inspect(draw,data,lang,width,mode,trial){
    const plot=draw.plan(data,{width,title:'Club',names:data.series.map(s=>s.name),lang,up:'Sales'})
    const image=await canvas.loadImage(Buffer.from(await (await draw.png(plot)).arrayBuffer()))
    assert.equal(image.width,width*2)
    const ctx=canvas.createCanvas(image.width,image.height).getContext('2d')
    ctx.drawImage(image,0,0)
    const pixels=ctx.getImageData(0,0,image.width,image.height).data
    const grid=plot.shapes.filter(x=>x.at==='end'&&x.text!==undefined)
        .map(x=>({value:Number(x.text.replace(/\D/g,'')),y:(x.y-4)*2})).sort((a,b)=>a.value-b.value)
    assert.equal(grid[0].value,0)
    const bottom=grid[0].y,top=grid.at(-1).y,scale=(bottom-top)/grid.at(-1).value
    // Read a vertical strip through the exported point, including a dot at zero.
    function sample(x,series){
        const rgb=parseInt(draw.LIGHT.series[series].slice(1),16)
        const hits=[]
        for(let y=Math.floor(top)-6;y<=bottom+6;y++){
            const offset=4*(image.width*y+Math.round(x*2))
            const colour=pixels[offset]*65536+pixels[offset+1]*256+pixels[offset+2]
            if(colour===rgb)hits.push(y)
        }
        return hits.length?(bottom-(hits[0]+hits.at(-1)+1)/2)/scale:null
    }
    if(mode==='both'&&!trial){
        const mid=(plot.spots[0].line+plot.spots[1].line)/2
        for(const s of [0,1])assert.notEqual(sample(mid,s),null,'original bridge')
        return
    }
    const margins=[-750,-260,-420,90,-40]
    for(const [i,pos] of plot.spots.entries()){
        const values=[sample(pos.line,0),sample(pos.line,1)]
        if(i===1&&mode==='both'){assert.deepEqual(values,[null,null]);continue}
        if(i===1&&mode==='single'){assert.equal(values[1],null);assert(Math.abs(values[0]-980)<4);continue}
        if(i===1&&mode==='zero'){assert.notEqual(values[1],null);assert(Math.abs(values[1])<4);continue}
        assert(values.every(Number.isFinite))
        assert(Math.abs(values[1]-values[0]-margins[i])<6,[lang,width,i,...values])
    }
}
for(const trial of [false,true]){
    const dir=process.argv[trial?3:2]
    const mod=name=>import(pathToFileURL(join(dir,name+'.mjs')).href)
    const [{BOTH},{table},{run},draw]=await Promise.all(['words','table','steps','draw'].map(mod))
    const line={do:'chart',kind:'line',how:'sum',along:0,up:2,each:1}
    for(const [lang,W] of Object.entries(BOTH)){
        for(const mode of ['full','single','both','zero']){
            const source=W.sample.replace('\t980\n',mode==='both'?'\t\n':'\t980\n')
                .replace('\t720\n',mode==='zero'?'\t0\n':mode==='full'?'\t720\n':'\t\n')
            const t=table(source,lang),data=run(t,[line])
            assert.equal(data.names.length,mode==='both'&&!trial?4:5)
            assert.equal(data.blank,mode==='both'?2:mode==='single'?1:0)
            if(mode==='both'){
                assert.equal(run(t,[{...line,kind:'bars'}]).names.length,4)
                assert.equal(run(t,[{do:'first',n:3},line]).names[1],data.names[trial?2:1])
                assert.equal(run(t,[{do:'order',by:'size'},line]).names.length,4)
                assert.equal(run(t,[{...line,how:'count',up:null}]).names.length,5)
                const february=table(W.sample,lang).rows[2][0]
                const filter={do:'keep',column:0,is:[february]}
                assert.equal(run(t,[filter,line]).names.length,0)
                assert.equal(run(t,[{...line,each:null}]).names.length,trial?5:4)
                if(trial){
                    assert.equal(data.names[1],february)
                    assert.deepEqual(data.series.map(s=>s.values[1]),[null,null])
                    assert.deepEqual(run(t,[{...line,how:'average'}]).series.map(s=>s.values[1]),[null,null])
                }
            }
            if(mode==='full')assert.deepEqual(data.series[1].values.map((n,i)=>n-data.series[0].values[i]),[-750,-260,-420,90,-40])
            if(mode==='zero')assert.equal(data.series[1].values[1],0)
            if(mode==='single')assert.equal(data.series[1].values[1],null)
            if(canvas)for(const width of [720,960])await inspect(draw,data,lang,width,mode,trial)
        }
        console.log(trial?'trial':'original',lang,'four input cases passed',canvas?'and eight PNGs checked':'')
    }
}
