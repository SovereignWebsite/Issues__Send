// Playwright and Chromium, offline. Tap twice in the same place, then act deliberately.
const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
const {join}=require('node:path')
const assert=require('node:assert/strict')
async function run(){
 const browser=await chromium.launch()
 try{
  const page=await browser.newPage({offline:true,hasTouch:true})
  const button=k=>page.locator('[data-a="'+k+'"]')
  async function repeat(first,safe,confirm){
   await button(first).scrollIntoViewIfNeeded()
   const b=await button(first).boundingBox()
   const x=b.x+b.width/2,y=b.y+b.height/2
   await page.touchscreen.tap(x,y)
   const act=await button(confirm).boundingBox()
   assert.ok(act.x>=b.x+b.width,'confirmation overlaps the previous button')
   assert.equal(await page.evaluate(([x,y])=>document.elementFromPoint(x,y)?.closest('button')?.dataset.a,[x,y]),safe)
   await page.waitForTimeout(180)
   await page.touchscreen.tap(x,y)
   assert.ok(await button(first).isVisible())
   await button(first).tap()
   await button(confirm).tap()
  }
  for(const [width,height] of [[320,640],[390,844],[1280,800]]){
   await page.setViewportSize({width,height})
   await page.goto(pathToFileURL(join(__dirname,'return-choice.html')).href)
   await repeat('review','cancel','move')
   assert.equal(await page.locator('.place strong').last().innerText(),'20')
   await repeat('undo','stay','return')
   assert.equal(await page.locator('.place strong').last().innerText(),'0')
   assert.match(await page.locator('h1').innerText(),/All 20 back/)
   console.log(width,height,'passed repeated taps and deliberate move and return')
  }
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
