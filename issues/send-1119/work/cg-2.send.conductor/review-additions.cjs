// Node 24. Simulated focus and markup only. No real files selected.
const assert=require('node:assert/strict')
const {readFileSync}=require('node:fs')
const {createHash}=require('node:crypto')
const ids=Array.from({length:20},(_,i)=>i+1)
const page=i=>Math.ceil(i/5)
const name=i=>'Harbour '+String(i).padStart(2,'0')+'.jpg'
function exercise(file,hash,trial){
    const html=readFileSync(file,'utf8')
    assert.equal(createHash('sha256').update(html).digest('hex'),hash)
    let focus,seen=0,linked=0
    const app={querySelector:selector=>({focus(){focus=selector}})}
    const doc={getElementById:id=>id==='app'?app:{},addEventListener(){}}
    const code=html.split('<script>')[1].split('</script>')[0]
    const ui=new Function('document',code+';return {run,get state(){return s}}')(doc)
    function tap(key){
        assert(new RegExp('<button data-k="'+key+'"(?![^>]*disabled)').test(app.innerHTML),key)
        focus=null
        ui.run(key)
    }
    function check(extra,total){
        seen++
        assert.equal(focus,'h1')
        const heading=app.innerHTML.match(/<h1[^>]*>/)[0]
        if(!trial){assert(!heading.includes('aria-describedby'));return}
        assert(heading.includes('aria-describedby="proposal"'))
        assert.equal(app.innerHTML.split('id="proposal"').length,2)
        const line=app.innerHTML.split('id="proposal">')[1].split('</div>')[0]
        assert(line.includes((extra.length===1?'Only '+name(extra[0]):extra.length)+' to add ·'))
        assert(line.includes('Total after adding: '+total+'.'))
        linked++
    }
    for(const gap of ids)for(const elsewhere of [0,1,14,15]){
        ui.run('reset')
        const p=page(gap)
        const others=ids.filter(i=>page(i)!==p).slice(0,elsewhere)
        const before=ids.filter(i=>page(i)===p?i!==gap:others.includes(i))
        for(const id of before){tap('p'+page(id));tap('f'+id)}
        tap('p'+p)
        const all=ids.filter(i=>!before.includes(i))
        tap('here');check([gap],before.length+1)
        tap('switch');check(all,20)
        tap('switch');check([gap],before.length+1)
        tap('cancel')
        assert.deepEqual(ui.state.chosen,before)
        assert(!app.innerHTML.includes('id="proposal"'))
        tap('whole');check(all,20)
        tap('add')
        assert(app.innerHTML.includes('aria-describedby="feedback"'))
        tap('undo')
        assert.deepEqual(ui.state.chosen,before)
        assert.equal(ui.state.p,p)
    }
    console.log(trial?'trial':'original',linked,'of',seen,'review headings linked to the proposal')
}
exercise(process.argv[2],'ef516f3d1b2a3942ba82438004a4b250e88264525af865c1adfef4f9ff830b3b',false)
exercise(process.argv[3],'f3d36a04b96b80db2fad344c172d2097f50a1994c694329b5b96846f728c51bb',true)
