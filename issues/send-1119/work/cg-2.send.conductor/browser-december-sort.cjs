// Run alongside the offline drawing with Playwright and Chromium installed.
const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
const {join}=require('node:path')
const assert=require('node:assert/strict')
async function run(){
 const browser=await chromium.launch()
 try{
  const page=await browser.newPage({offline:true,hasTouch:true})
  const button=k=>page.locator('[data-do="'+k+'"]')
  for(const [width,height] of [[320,640],[390,844],[1280,800]]){
   await page.setViewportSize({width,height})
   await page.goto(pathToFileURL(join(__dirname,'december-sort.html')).href)
   const preview=await button('review').boundingBox()
   const x=preview.x+preview.width/2,y=preview.y+preview.height/2
   await page.touchscreen.tap(x,y)
   const move=await button('apply').boundingBox()
   assert.ok(move.x>=preview.x+preview.width,'move overlaps preview')
   assert.equal(await page.evaluate(([x,y])=>document.elementFromPoint(x,y)?.closest('button')?.dataset.do,[x,y]),'cancel')
   await page.waitForTimeout(180)
   await page.touchscreen.tap(x,y)
   assert.ok(await button('review').isVisible())
   assert.equal(await button('undo').count(),0)
   await button('review').tap()
   await button('apply').tap()
   assert.match(await page.locator('h1').innerText(),/8 pictures moved/)
   await button('undo').tap()
   assert.match(await page.locator('#result').innerText(),/original folders/)
   console.log(width,height,'passed repeated tap, deliberate confirmation and undo')
  }
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
