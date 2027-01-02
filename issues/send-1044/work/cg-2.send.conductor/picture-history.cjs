// Node 24. Supply the original and patched index.html from #1363.
const fs=require('node:fs')
const assert=require('node:assert/strict')
const {createHash}=require('node:crypto')
function read(file,hash) {
    const html=fs.readFileSync(file,'utf8')
    assert.equal(createHash('sha256').update(html).digest('hex'),hash)
    const source=html.split('<script>')[1].split('const app=document.')[0]
    return new Function(source+';return {view,act}')
}
const original=read(process.argv[2],'94895e8b046113a83a40dc8ca96fded11316d5e64cc56920c228ad5db1ff6d84')
const trial=read(process.argv[3],'2c860bc7869984f0a7e2abe8e9aee7c20386dd1e7e078887bee3b19e8638c4a3')
function press(ui,key) {
    assert(ui.view().includes('data-a="'+key+'"'),key)
    ui.act(key)
    return ui.view()
}
let cases=0
for(const pt of [false,true])for(const day of [2,3])for(const page of ['home','send'])for(const simple of [false,true]){
    const old=original(),next=trial()
    const both=key=>[press(old,key),press(next,key)]
    if(pt)both('pt')
    assert.equal(old.view(),next.view())
    assert(!next.view().includes('data-a="history"'))
    both('send')
    const [a,b]=both('preview')
    assert.equal(a,b)
    assert(b.includes(pt?'Até já na baía!':'See you by the bay!'))
    both('close')
    both('day'+day)
    both(page)
    if(simple)both('simple')
    const before=next.view()
    assert(before.includes(pt?'Ver exemplo de histórico':'See example history'))
    if(day===2){
        assert(before.includes(pt?'poderia listar':'could list'))
        if(!simple)assert(before.includes(pt?'Proposta ·':'Proposed change ·'))
    }
    const [was,now]=both('history')
    const heading=pt?'Histórico de imagens · Proposta':'Picture history · Proposal'
    assert(was.includes('Bay.png')&&!was.includes(heading))
    assert(now.includes(heading)&&now.includes('Bay.png'))
    assert(now.includes(pt?'mostraria o nome':'would show the name'))
    both('you')
    assert(!next.view().includes('Bay.png'))
    both('close')
    assert.equal(next.view(),now)
    both('close')
    assert.equal(next.view(),before)
    if(page==='send'){
        const [x,y]=both('preview')
        const panel=html=>html.split('<section class="panel">').at(-1).split('</section>')[0]
        assert(panel(x).includes('data-a="close"'))
        assert.equal(panel(x),panel(y))
    }
    cases++
}
console.log(cases,'history paths marked as proposals, with returns through You')
