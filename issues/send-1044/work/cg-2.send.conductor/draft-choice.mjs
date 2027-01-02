// Node 24. Two offline drawings and the same invented edits in both.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {runInNewContext} from 'node:vm'

function open(dir,pt){
    const source=readFileSync(join(dir,'index.html'),'utf8').split('<script>')[1].split('</script>')[0]
    const nodes={},timers=[],events={}
    let focus
    const node=()=>({children:[],selectedIndex:0,setAttribute(k,v){this[k]=v},
        focus(){focus=this},append(...more){this.children.push(...more)},replaceChildren(...all){this.children=all}})
    const get=id=>id==='draft'?get('details').children[0].children[2]:nodes[id]??=node()
    get('messages').firstElementChild=node()
    const document={getElementById:get,createElement:node,documentElement:node(),addEventListener(k,f){events[k]=f}}
    runInNewContext(source,{document,location:{search:pt?'?lang=pt':''},Option:function(){},setTimeout:f=>timers.push(f)})
    return {get,arrive:()=>timers.shift()(),click:id=>get(id).onclick(),get focus(){return focus}}
}
for(const trial of [false,true]){
    let paths=0
    for(const pt of [false,true])for(const late of [false,true])for(let mask=0;mask<4;mask++){
        const u=open(process.argv[trial?3:2],pt)
        const source=[pt?'Este navegador':'This browser','Google Drive']
        const changed=pt?'Editado aqui, por guardar':'Edited here, unsaved'
        const expected=i=>!!(mask&(1<<i))
        const original=[]
        function badge(label,i,on){
            assert(label.includes(['09:10','09:24'][i]))
            assert.equal(label.includes(changed),trial&&on)
            assert(!label.includes('Edit number'))
        }
        if(!late)u.arrive()
        for(const i of late?[0,1]:[1,0]){
            u.click(i?'other':'resume')
            const field=u.get('draft')
            original[i]=field.value
            assert(field['aria-label'].includes(source[i]))
            if(expected(i)){
                field.value='Edit number '+i
                field.oninput()
            }
            if(late&&!i)u.arrive()
            assert.equal(u.focus,field)
            badge(u.get('details').children[0].children[0].textContent,i,expected(i))
            u.click('cover')
            assert.equal(u.get('details').children.length,0)
        }
        const home=edits=>['localTime','status'].forEach((id,i)=>badge(u.get(id).textContent,i,edits&&expected(i)))
        home(true)
        u.click('lang');home(false)
        u.click('lang');home(true)
        for(const i of [0,1]){
            u.click('compare')
            const card=u.get('details').children[i]
            badge(card.children[0].textContent,i,expected(i))
            assert(card.children[0].textContent.includes(source[i]))
            card.children[3].onclick()
            const field=u.get('draft')
            assert.equal(field,u.focus)
            assert.equal(field.value,expected(i)?'Edit number '+i:original[i])
            field.value=original[i]
            field.oninput()
            badge(u.get('details').children[0].children[0].textContent,i,false)
            u.click('cover')
        }
        home(false)
        paths++
    }
    console.log(trial?'trial':'original',paths,'arrival, language, edit and revert paths passed')
}
