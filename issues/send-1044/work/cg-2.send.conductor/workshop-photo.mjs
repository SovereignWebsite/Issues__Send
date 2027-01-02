// Node 24. Compare two copies of the offline workshop using made-up colour names.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {createHash} from 'node:crypto'
import {runInNewContext} from 'node:vm'
import {setImmediate as tick} from 'node:timers/promises'

function setup(code,lag){
    const fields={},gate=Promise.withResolvers(),errors=[],closed=[]
    let scrolls=0
    const $=id=>fields[id]??={replaceChildren(...a){this.children=a},focus(){},scrollIntoView(){scrolls++}}
    const pause=(name,step)=>name==='Red'&&lag===step?gate.promise:Promise.resolve()
    function el(tag,attrs,...children){
        if(tag!=='canvas')return {tag,...attrs,children}
        let name
        return { ...attrs,getContext:()=>({drawImage(bitmap){name=bitmap.name}}),
            toBlob(ok){pause(name,'encode').then(()=>ok(name))}}
    }
    const file=name=>({name,size:3,type:'image/png',slice:()=>({async arrayBuffer(){
        await pause(name,'header')
        if(name==='Broken')throw Error('fixture')
        return [1]
    }})})
    const noop=()=>{}
    const env={$,el,LARGE:100,SIDE:100,busy:false,about:h=>h[0]===1,photo:null,
        async createImageBitmap({name}){
            await pause(name,'decode')
            if(name==='Red'&&lag==='error'){await gate.promise;throw Error('fixture')}
            return {name,width:50,height:30,close(){closed.push(name)}}
        },
        URL:{createObjectURL:name=>name},tell:m=>{if(m)errors.push(m)},choices:noop,say:noop,
        have:'photo',free:false,brought:{text:''},HAVE:{photo:'Photo',text:'Text'},lang:'en',
        EXAMPLES:[],WORKS:[{id:'crop',need:'photo',href:'crop',title:'Crop'}],COMING:[],
        T:x=>x,put:(id,...xs)=>$(id).replaceChildren(...xs),toggle:(text,on,press)=>({text,press}),
        showing:noop,away:noop,p:noop,b:noop,where:noop,forms:noop,job:{},scrollTo:noop}
    runInNewContext(code,env)
    return {env,$,errors,closed,go:name=>env.takePhoto(file(name)),finish:()=>gate.resolve(),
        get scrolls(){return scrolls}}
}
for(const trial of [false,true]){
    const src=readFileSync(join(process.argv[trial?3:2],'page.mjs'),'utf8')
    assert.equal(createHash('sha256').update(src).digest('hex'),trial?
        '330cba77e47135366dbc4e874cd5123aac53c526086af756c2cce7d9bbbbe4fa':
        '4c6d7409d6b3019be96eba51f9923da1da3ad56f492d6bfd81caee2087607c17')
    const code=src.slice(src.indexOf('function start()'),src.indexOf('async function openText'))+
        src.split('\n').find(x=>x.startsWith('function home('))+'\n'+src.split('\n').find(x=>x.startsWith('function take(j,'))+'\n'+
        src.slice(src.indexOf('async function takePhoto'),src.indexOf('async function takeLogo'))
    let kept=0
    for(const lag of ['header','decode','encode','error']){
        const u=setup(code,lag)
        const pending=u.go('Red')
        await tick()
        await u.go('Blue')
        assert.equal(u.$('bring-seen').children[0].src,'Blue')
        u.finish()
        await pending
        const winner=trial||lag==='error'?'Blue':'Red'
        assert.equal(u.env.photo.blob,winner)
        assert.equal(u.$('bring-seen').children[0].src,winner)
        assert.equal(u.$('gallery').children[0].ariaLabel,'With this photo')
        assert.equal(u.scrolls,winner==='Blue'?1:2)
        assert.equal(u.errors.length,!trial&&lag==='error'?1:0)
        assert(u.closed.includes('Blue'))
        if(lag==='decode'||lag==='encode')assert(u.closed.includes('Red'))
        if(lag!=='error'&&winner==='Blue')kept++
    }
    for(const route of ['home','text','job']){
        const u=setup(code,'encode')
        u.env.start()
        const pending=u.go('Red')
        await tick()
        if(route==='home'){u.$('start').hidden=true;u.env.home()}
        else if(route==='job')u.env.take({},[])
        else u.$('have').children.find(x=>x.text==='Text').press()
        u.finish()
        await pending
        assert.equal(u.env.photo?.blob,trial?undefined:'Red')
        assert.equal(u.scrolls,trial?0:1)
    }
    if(trial){
        const u=setup(code,'none')
        await u.go('Broken')
        assert.match(u.errors[0],/cannot open/)
        await u.go('Green')
        assert.equal(u.env.photo.blob,'Green')
    }
    console.log(trial?'trial':'original',kept,'of 3 delayed successes kept Blue')
}
