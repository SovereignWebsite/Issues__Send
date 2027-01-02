// Node 24. Arguments are the original and patched #1460 workshop folders.
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {createHash} from 'node:crypto'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'

const file=text=>new Blob([text])
const pending=()=>{
    const {promise,resolve,reject}=Promise.withResolvers()
    return {size:12,arrayBuffer:()=>promise,finish:s=>resolve(file(s).arrayBuffer()),fail:()=>reject(Error('fixture'))}
}
for(const lang of ['pt','en'])for(const trial of [false,true]){
    const dir=process.argv[trial?3:2]
    const url=f=>pathToFileURL(join(dir,f)).href
    globalThis.location='https://example.invalid/?lang='+lang
    const {T,missing}=await import(url('words.mjs')+'?'+lang)
    const {read}=await import(url('file.mjs'))
    const page=readFileSync(join(dir,'page.mjs'),'utf8')
    assert.equal(createHash('sha256').update(page).digest('hex'),trial?
        'b1961d8817db26b067abc7ebf463fadf12e7b9a06e1cab3865acf1e18932f5c2':
        'e1d19f8e3e71424d30450d312b0783f9a9c44155a917235db945913b997e3660')
    function part(a,b){
        const i=page.indexOf(a),j=page.indexOf(b,i)
        assert(i>=0&&j>i)
        return page.slice(i,j)
    }
    const code=[
        part(trial?'let textTurn':'async function openText','function compared'),
        part("$('bring-words').oninput","; let later"),
        'function switchTo(id){'+part("toggle(text, have === id, () => {","})), toggle('Only free'")+'})}',
        part('function like(e,','like_ = e;')+'}'
    ].join('\n')
    function setup(){
        const box={value:'Draft'}
        const ui={have:'text',brought:{text:'Draft'},read,$:()=>box,box,
            tell:s=>ui.message=T(s),start(){},bring(){},toggle:(s,selected,f)=>f(),text:'',
            leave:()=>true,where(){},type(s){box.value=s;box.oninput({target:box})}}
        runInNewContext(code,ui)
        return ui
    }
    for(const [name,act,expected] of [
        ['typed',async u=>u.type('Café'),'Café'],
        ['undone',async u=>{u.type('More');u.type('Draft')},'Draft'],
        ['newer file',async u=>u.openText(file('Porto')),'Porto'],
        ['changed input',async u=>{u.switchTo('photo');u.switchTo('text')},'Draft'],
        ['opened job',async u=>u.like({id:'chart'}),'Draft'],
        ['newer invalid file',async u=>u.openText(file('a\0b')),'Draft']
    ]){
        const u=setup(),slow=pending(),done=u.openText(slow)
        await act(u)
        slow.finish('Old')
        await done
        assert.equal(u.brought.text,trial?expected:'Old',name)
        assert.equal(u.box.value,u.brought.text)
        if(trial&&name==='newer invalid file')assert(u.message)
    }
    const u=setup()
    await u.openText(file('Maré\n'))
    assert.equal(u.brought.text,'Maré\n')
    if(trial){
        const late=pending(),old=u.openText(late)
        await u.openText(file('New'))
        late.fail();await old
        assert.equal(u.message,'')
        const failed=pending(),current=u.openText(failed)
        failed.fail();await current
        assert.equal(u.brought.text,'New')
        assert.match(u.message,lang==='pt'?/cola o texto/:/paste the text/)
        assert.equal(missing.size,0)
    }
    console.log(lang,trial?'newer action kept':'old read won','6 cases + controls passed')
}
