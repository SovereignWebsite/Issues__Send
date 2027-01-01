// Optional Playwright check for the standalone drawing.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {join}=require('node:path')
const {pathToFileURL}=require('node:url')
async function run(){
 const browser=await chromium.launch()
 try{
  for(const lang of ['en','pt'])for(const [width,height] of [[320,568],[390,664],[1280,800]]){
   const page=await browser.newPage({offline:true,hasTouch:true,viewport:{width,height}})
   const url=pathToFileURL(join(__dirname,'picture-contents.html'))
   url.search='?lang='+lang
   await page.goto(url.href)
   const active=async id=>{
    assert.equal(await page.evaluate(()=>document.activeElement.id),id)
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    const b=await page.locator('#'+id).boundingBox()
    assert(b.y>=-1&&b.y+b.height<=height+1,JSON.stringify({id,b,width,height}))
   }
   await page.tap('#row0')
   await active('heading')
   for(const id of ['back','item0','item1']){
    await page.keyboard.press('Tab')
    await active(id)
   }
   await page.keyboard.press('Enter')
   await active('heading')
   assert.match(await page.innerText('.note'),lang==='pt'?/20h15/:/20:15/)
   await page.keyboard.press('Escape')
   await active('item1')
   await page.keyboard.press('Escape')
   await active('row0')
   await page.tap('#row0')
   await page.tap('#item2')
   assert(await page.isVisible('.warn'))
   await page.tap('#back')
   await active('item2')
   await page.tap('#back')
   await active('row0')
   await page.tap('#row1')
   assert.equal(await page.locator('.item').count(),0)
   await page.close()
   console.log(lang,width,'passed')
  }
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
