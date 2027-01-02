// Node 24, original and trial index.html. No images or network.
const {readFileSync}=require('node:fs')
const assert=require('node:assert/strict')
const {createHash}=require('node:crypto')
const vm=require('node:vm')
function code(i,hash){
    const html=readFileSync(process.argv[i],'utf8')
    assert.equal(createHash('sha256').update(html).digest('hex'),hash)
    function part(a,b){
        const start=html.indexOf('  function '+a+'(')
        const end=html.indexOf('  '+b,start)
        assert(start>0 && end>start)
        return html.slice(start,end)
    }
    return new vm.Script([part('tt','var WAYS'),part('photoResult','function download'),
        part('fileName','function render'),html.split('\n').find(x=>x.includes('function lines('))].join('\n'))
}
const base=code(2,'eb577ce12267876c07678759b2db1ec20c26370622858fd541423642ca73cf23')
const trial=code(3,'8d62c7187256cb1c14096abf984bce151c9f746e38300ee45955c2abb4d0231c')
function page(script,lang,id,st){
    let cv,image,focus,scroll
    const ids={}
    function element(tag){
        const e={tag,children:[],setAttribute(k,v){if(k==='id')ids[v]=this;this[k]=v},
            addEventListener(k,f){this[k]=f},appendChild(c){this.children.push(c)},
            focus(){focus=this},scrollIntoView(){scroll=this},
            showModal(){this.open=true},close(){this.open=false},
            getContext(){return {drawImage(){},fillRect(){}}}}
        if(tag==='canvas')cv=e
        return e
    }
    const d=ids.send=element('dialog')
    const env={M:{j:{id,free:true},st},S:{lang,own:{photo:{name:'Boat.png'}}},
        Image:class {constructor(){image=this}},
        document:{getElementById:k=>ids[k],createElement:element,querySelector:q=>q==='canvas.out'?cv:null,
            createTextNode:text=>({textContent:text})}}
    script.runInNewContext(vm.createContext(env))
    const flat=e=>[e,...(e.children||[]).flatMap(flat)]
    if(id==='photo')env.photoResult(element('div'),st)
    env.openSend()
    const nodes=flat(d)
    return {cv,image,d,ids,text:()=>nodes.map(e=>e.textContent||'').join(' '),
        buttons:nodes.filter(e=>e.tag==='button'),back(){
            this.buttons[0].click()
            assert(!d.open && focus===cv && scroll===cv)
        }}
}
let count=0
for(const lang of ['en','pt']){
    const pt=lang==='pt'
    const covers=pt?['Sem cobertura','Cobertura à esquerda','Cobertura ao meio','Cobertura à direita']:
        ['No cover','Cover on the left','Cover in the middle','Cover on the right']
    for(const id of ['birthday','pdf','deck','letter','voice','info','season','chart','shop']){
        const st={cur:0,vers:[{data:{notes:'Boat'}}],md:'Boat'}
        assert.equal(page(base,lang,id,st).text(),page(trial,lang,id,st).text())
    }
    for(const [w,h] of [[2400,1600],[900,2100],[640,480]])
    for(const crop of ['square','asis'])for(const size of ['smaller','full'])
    for(const [i,cover] of ['none','left','middle','right'].entries()){
        const st={crop,size,cover}
        const old=page(base,lang,'photo',st), p=page(trial,lang,'photo',st)
        assert.match(p.text(),pt?/A carregar/:/Loading/)
        for(const x of [old,p]){
            Object.assign(x.image,{naturalWidth:w,naturalHeight:h})
            x.image.onload()
            assert(x.text().includes(pt?'Boat-pronta.jpg':'Boat-ready.jpg'))
        }
        const frame=crop==='square'?(pt?'Quadrado':'Square'):(pt?'Foto inteira':'Full frame')
        const dims=p.cv.width+' × '+p.cv.height+' px'
        assert.equal(old.cv.width,p.cv.width)
        assert.equal(old.cv.height,p.cv.height)
        assert(!old.text().includes(dims))
        assert(p.text().includes([frame,covers[i],dims].join(' · ')))
        assert.equal(p.buttons.length,2)
        assert.equal(p.buttons[0].textContent,pt?'Conferir a foto':'Check the picture')
        p.ids['open-send'].click()
        assert.match(p.text(),pt?/nada foi enviado/:/nothing was sent/)
        p.back()
        count++
    }
    const failed=page(trial,lang,'photo',{})
    failed.image.onerror()
    assert.match(failed.text(),pt?/não abriu/:/could not be opened/)
    assert(!failed.text().includes(' px'))
}
console.log(count,'photo comparisons, 2 failed loads, 18 other job comparisons passed')
