// Offline review of the words next to the controls. Run with original and trial directories.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {createHash} from 'node:crypto'
import {runInNewContext} from 'node:vm'

for(const trial of [false,true]){
    const html=readFileSync(join(process.argv[trial?3:2],'index.html'),'utf8')
    assert.equal(createHash('sha256').update(html).digest('hex'),trial?
        '943a699e6d97b3f1059c6a051287b4346341fb8655bf240ed961e6443f15b9f7':
        'e40a5223f3be12804fd846e170e9eae4240644baa000b5833c7ed435ea634171')
    const node=()=>({children:[],focus(){},setAttribute(k,v){this[k]=v},
        append(x){this.children.push(x)},replaceChildren(...xs){this.children=xs}})
    const ui=Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],node()]))
    runInNewContext(html.split('<script>')[1].split('</script>')[0],{
        document:{getElementById:id=>ui[id],createElement:node}
    })
    const press=label=>{
        const button=ui.actions.children.find(b=>b.textContent===label)
        assert(button,label)
        button.onclick()
    }
    const note=n=>'Pier-'+String(n).padStart(2,'0')+'.txt'
    let named=0,paths=0
    for(let n=1;n<=20;n++)for(const answer of ['yes','delay','no'])for(const finish of [false,true]){
        ui.at.value=n
        ui.case.value=answer
        ui.reset.onclick()
        assert(!ui.hint.textContent.includes('Pier-'))
        press('Move 20 files')
        assert(ui.hint.textContent.includes('Did '+note(n)+' arrive?'))
        press('Check '+note(n))
        if(answer==='delay'){
            assert(ui.hint.textContent.includes('Did '+note(n)+' arrive?'))
            assert.equal(ui.actions.children.length,1)
            press('Check again')
        }
        const moved=n-Number(answer==='no')
        const hint=ui.hint.textContent
        if(hint.includes(note(n)))named++
        if(moved===20){
            assert.equal(ui.title.textContent,'All 20 files moved')
            assert.equal(ui.actions.children.length,1)
            assert.equal(hint.includes(note(n)+' arrived in Harbour on Drive.'),trial)
        }else if(answer==='no'){
            assert.equal(ui.title.textContent,'Still in this browser')
            assert(hint.includes(note(n)+' did not move.'))
        }else{
            assert.equal(ui.title.textContent,'Already on Drive')
            assert(hint.includes(note(n)+' arrived. Skip it and start with '+note(n+1)))
        }
        if(moved){
            press('Review Undo')
            press('Keep on Drive')
            assert.equal(ui.hint.textContent,hint)
        }
        if(finish&&moved<20){
            press('Move remaining '+(20-moved))
            assert.equal(ui.hint.textContent,'The files are in Harbour on Drive.')
        }
        if(!finish&&!moved)press('Cancel move')
        else{
            press('Review Undo')
            press('Bring back '+(finish?20:moved))
        }
        assert.equal(ui.count.textContent,'20 in this browser')
        assert(!ui.hint.textContent.includes('arrived'))
        paths++
    }
    assert.equal(paths,120)
    assert.equal(named,trial?120:116)
    console.log(trial?'trial':'original',named,'of',paths,'answers name the checked file')
}
