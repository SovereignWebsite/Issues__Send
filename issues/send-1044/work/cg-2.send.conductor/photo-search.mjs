// Node 24. Read the two local drawings and run the input listener only.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {runInNewContext} from 'node:vm'

const tasks={
    'smaller-photo':['make a photo smaller','foto menor','resize photos','comprimir fotografia','shrink photo','redimensionar foto'],
    'crop-a-photo':['crop a photo','crop photos','cropping a photo','cortar uma fotografia','cortar uma foto','rotate a photo','rodar fotografia'],
    'cover-part-of-a-picture':['blur faces','cover a face','cobrir uma cara','blur a face','tapar matrícula','tapar matricula'],
    'photo-data':['remove photo gps','tirar localização','gps','apagar metadados']
}
function search(dir,lang){
    const read=file=>readFileSync(join(dir,file),'utf8')
    const html=read('new-'+lang+'.html')
    const items=[...html.matchAll(/<li data-words="([^"]+)">([\s\S]+?)<\/li>/g)].map(([,words,body])=>({
        dataset:{words},textContent:body.replace(/<[^>]+>/g,' '),
        path:body.match(/href="([^"]+)"/)[1].split('/').at(-2)
    }))
    assert.equal(items.length,14)
    const events={},field={value:'',addEventListener(type,f){events[type]=f}},says={}
    const fields={'find-in':field,'find-says':says,find:{addEventListener(){}},tools:{classList:{toggle(){}}}}
    runInNewContext(read('find.mjs'),{document:{getElementById:id=>fields[id],
        querySelectorAll:selector=>selector==='#tools li'?items:[]},window:{PT:lang==='pt'}})
    return phrase=>{
        field.value=phrase
        events.input()
        return [items.filter(x=>!x.hidden).map(x=>x.path),says.textContent]
    }
}
for(const lang of ['en','pt']){
    const before=search(process.argv[2],lang),after=search(process.argv[3],lang)
    const singular=lang==='pt'?'1 ferramenta':'1 tool'
    const all=after('')
    assert.equal(all[0].length,14)
    assert.equal(all[1],'')
    if(lang==='pt')assert.deepEqual(before('crop photos')[0],['cover-part-of-a-picture','see-inside'])
    assert.deepEqual(after('crop photos'),[['crop-a-photo'],singular])
    assert.deepEqual(after(''),all,'Clearing restores the original order and status')
    let old=0,total=0,missing=0
    for(const [path,phrases] of Object.entries(tasks))for(const phrase of phrases){
        const [hits,words]=before(phrase)
        if(hits.length===1&&hits[0]===path&&words===singular)old++
        if(!hits.includes(path))missing++
        assert.deepEqual(after(phrase),[[path],singular],lang+' '+phrase)
        total++
    }
    for(const phrase of ['photo','foto','fotografia'])assert.equal(after(phrase)[0].length,5)
    for(const phrase of ['screen recorder','gravar ecrã','fotos','gps',''])assert.deepEqual(after(phrase),before(phrase))
    console.log(lang,old,'of',total,'exact before,',missing,'excluded the intended tool,',total,'exact after')
}
