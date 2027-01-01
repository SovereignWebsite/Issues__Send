// Run in an offline checkout with Playwright and Chromium installed.
const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
const {join}=require('node:path')
const assert=require('node:assert/strict')
async function run(){
 const browser=await chromium.launch()
 try{
  const page=await browser.newPage({offline:true,hasTouch:true})
  const button=k=>page.locator('[data-act="'+k+'"]')
  for(const [width,height] of [[320,568],[390,664],[390,844],[1280,800]]){
   await page.setViewportSize({width,height})
   for(const lang of ['pt','en']){
    const url=pathToFileURL(join(__dirname,'print-choice.html'))
    url.search='?lang='+lang
    await page.goto(url.href)
    await button('earlier').tap()
    assert.ok(await page.locator('#heading').evaluate(e=>e===document.activeElement))
    for(const target of [page.locator('#heading'),button('check'),button('back')]){
     const b=await target.boundingBox()
     assert.ok(b&&b.y>=0&&b.y+b.height<=height&&b.x>=0&&b.x+b.width<=width,JSON.stringify({width,height,lang,b}))
    }
    await page.keyboard.press('Escape')
    assert.ok(await button('earlier').evaluate(e=>e===document.activeElement))
    await page.addStyleTag({content:'html{font-size:200%}'})
    await button('earlier').press('Enter')
    const h=await page.locator('#heading').boundingBox()
    assert.ok(h.y>=0&&h.y+h.height<=height)
    console.log(lang,width,height,'passed')
   }
  }
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
