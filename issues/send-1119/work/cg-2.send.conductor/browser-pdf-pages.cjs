// Run with Playwright and Chromium beside the offline drawing.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const {join}=require('node:path')
async function test(){
 const browser=await chromium.launch()
 try{
  for(const [width,height] of [[320,568],[390,664],[1280,800]])for(const lang of ['en','pt']){
   const page=await browser.newPage({viewport:{width,height},offline:true,hasTouch:true})
   const url=pathToFileURL(join(__dirname,'pdf-pages.html'))
   url.search='?lang='+lang
   await page.goto(url.href)
   const active=async id=>{
    assert.equal(await page.evaluate(()=>document.activeElement.id),id)
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    const r=await page.locator('#'+id).boundingBox()
    assert(r.y>=-1 && r.y+r.height<=height+1,JSON.stringify({width,height,lang,id,r}))
   }
   await page.tap('#file1')
   await active('heading')
   await page.selectOption('#jump','2')
   await active('jump')
   assert.equal(await page.locator('#sheet strong').first().innerText(),'17:00')
   await page.tap('#other')
   await active('heading')
   assert.equal(await page.inputValue('#jump'),'0')
   await page.tap('#size')
   await active('size')
   await page.tap('#next')
   await active('next')
   await page.keyboard.press('Enter')
   await active('next')
   assert.equal(await page.locator('#sheet strong').first().innerText(),'17:30')
   await page.keyboard.press('Tab')
   assert.equal(await page.evaluate(()=>document.activeElement.id),'sheet')
   await page.keyboard.press('ArrowLeft')
   assert.equal(await page.inputValue('#jump'),'1')
   await page.keyboard.press('Escape')
   await active('file0')
   await page.keyboard.press('Tab')
   await page.keyboard.press('Enter')
   await active('heading')
   assert.equal(await page.inputValue('#jump'),'2')
   assert.equal(await page.locator('#sheet strong').first().innerText(),'17:00')
   await page.tap('#close')
   await active('file1')
   await page.close()
   console.log(width,lang,'passed')
  }
 }finally{await browser.close()}
}
test().catch(e=>{console.error(e);process.exitCode=1})
