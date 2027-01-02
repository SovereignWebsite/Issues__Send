// Node 24. Before and after directories. The twenty filenames are from the offline drawing.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {createHash} from 'node:crypto'

for(const trial of [false,true]){
    const html=readFileSync(join(process.argv[trial?3:2],'index.html'),'utf8')
    assert.equal(createHash('sha256').update(html).digest('hex'),trial?
        '1e73d7175722e5488efb89d1a504c4957e32402bc075c62768de20fd91ee28e9':
        '1b339a311abb2827798579b9261424de6db207e7b8fd9f50567abbf137de4405')
    const app={querySelector:()=>({focus(){}})},events={}
    const doc={getElementById:()=>app,addEventListener:(k,f)=>events[k]=f}
    const code=html.split('<script>')[1].split('</script>')[0]
    const ui=new Function('document',code+';return {plan,get state(){return s}}')(doc)
    function press(key){
        if(key!=='reset')assert(app.innerHTML.includes('data-action="'+key+'"'))
        events.click({target:{closest:()=>({dataset:{action:key}})}})
    }
    function set(mask){
        for(const [i,id] of [0,10,11,12].entries()){
            const stay=Boolean(mask&(1<<i))
            if(stay===ui.state.skip.includes(id))continue
            events.change({target:{value:stay?'stay':'move',name:'pick'+id,dataset:{id},matches:()=>true}})
        }
    }
    const location=f=>f.stay?'stay in '+f.folder:'Show / '+f.next
    let paths=0,linked=0
    for(let start=0;start<15;start++)for(let end=0;end<16;end++){
        press('reset');set(start);press('review')
        assert(!app.innerHTML.includes('new-names'))
        const before=ui.plan()
        press('arrive')
        assert(app.innerHTML.includes('A file arrived in Show'))
        const shelf=ui.state.shelf.slice()
        assert(!app.innerHTML.includes('data-action="confirm"'))
        set(end);press('review')
        const after=ui.plan()
        const changes=after.filter(f=>location(f)!==location(before[f.id]))
        assert(changes.length)
        const summary=app.innerHTML.match(/<section id="new-names"[^>]*>(.*?)<\/section>/)?.[1]
        if(summary){
            assert(app.innerHTML.includes('data-action="confirm" aria-describedby="new-names"'))
            const rows=[...summary.matchAll(/<li>(.*?)<\/li>/g)].map(m=>m[1])
            assert.equal(rows.length,changes.length)
            changes.forEach((f,i)=>{
                assert(rows[i].includes('<small>'+f.folder+' / '+f.name+'</small>'))
                assert(rows[i].includes('Before arrival · '+location(before[f.id])+'<br>'))
                assert(rows[i].includes('Now · '+location(f)+'</b>'))
            })
            linked++
        }
        press('edit');press('review')
        assert.equal(app.innerHTML.includes('id="new-names"'),trial)
        press('confirm')
        assert.deepEqual(ui.state.batch,after.filter(f=>!f.stay))
        assert(!app.innerHTML.includes('new-names'))
        press('undo')
        assert.deepEqual(ui.state.shelf,shelf)
        press('review')
        assert(!app.innerHTML.includes('new-names'))
        press('edit')
        assert.equal(app.innerHTML.includes('A file arrived in Show'),!trial,'old arrival after Undo')
        assert.deepEqual(ui.state.shelf,shelf)
        press('review')
        assert(!app.innerHTML.includes('new-names'))
        paths++
    }
    assert.equal(linked,trial?240:0)
    console.log(trial?'trial':'original',linked,'of',paths,'confirmations describe changes')
}
