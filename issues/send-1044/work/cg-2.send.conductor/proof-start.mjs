// Node 24. Original and trial folders. Optional --browser uses an installed Playwright Chromium.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {runInNewContext} from 'node:vm'
import {createRequire} from 'node:module'

const file=dir=>resolve(dir,'proof-choices.html')
const variants=['aa','ba','bb','ab']
const expected=id=>id[0]==='b'?'Check the day and time before sharing.':'2 texts that you have not looked at.'
function read(dir,id,support){
    const script=readFileSync(file(dir),'utf8').split('<script>')[1].split('</script>')[0]
    const ui={},get=id=>ui[id]??={focus(){this.focused=true}}
    let change,offset=0,reload
    const history=support?{scrollRestoration:'auto'}:{}
    const window={history,scrollTo(x,y){offset=y},addEventListener(type,fn){assert.equal(type,'hashchange');change=fn}}
    const location={hash:'#'+id,reload(){reload={offset,mode:history.scrollRestoration}}}
    runInNewContext(script,{location,window,document:{getElementById:get}})
    assert.equal(ui.hint.textContent,expected(id))
    const first=ui.lines.innerHTML
    ui.compare.onclick()
    assert(ui.title.focused&&ui.compare.hidden)
    const second=ui.lines.innerHTML
    offset=700
    location.hash=id==='aa'?'#ba':'#aa'
    change()
    return {first,second,reload}
}
for(const id of variants)for(const support of [false,true]){
    const a=read(process.argv[2],id,support),b=read(process.argv[3],id,support)
    assert.equal(a.first,b.first)
    assert.equal(a.second,b.second)
    assert.deepEqual(a.reload,{offset:700,mode:support?'auto':undefined})
    assert.deepEqual(b.reload,{offset:0,mode:support?'manual':undefined})
}
console.log('Four starts, with and without scroll restoration support. Same words, top requested before reload.')
if(process.argv.includes('--browser')){
    const browser=await createRequire(import.meta.url)('playwright').chromium.launch()
    try{
        for(const width of [390,1280]){
            const page=await browser.newPage({viewport:{width,height:844}})
            await page.route(/^https?:/,r=>r.abort())
            await page.addInitScript(()=>{
                document.addEventListener('DOMContentLoaded',()=>{document.documentElement.style.fontSize='32px'})
            })
            await page.goto(pathToFileURL(file(process.argv[3])).href+'#aa')
            for(const id of ['ba','bb','ab','aa']){
                await page.keyboard.press('Tab')
                await page.keyboard.press('Enter')
                await page.waitForSelector('#compare',{state:'hidden'})
                await page.keyboard.press('End')
                await page.waitForFunction(()=>window.scrollY>0)
                const loaded=page.waitForEvent('load')
                await page.evaluate(id=>{location.hash=id},id)
                await loaded
                await page.waitForSelector('#compare',{state:'visible'})
                assert.equal(await page.locator('#hint').textContent(),expected(id))
                for(const selector of ['#title','#hint']){
                    const box=await page.locator(selector).boundingBox()
                    assert(box.y>=0&&box.y+box.height<=844,width+' '+id+' '+selector)
                }
            }
            await page.close()
        }
        console.log('Keyboard reuse at double text passed at 390 and 1280 px')
    }finally{await browser.close()}
}
