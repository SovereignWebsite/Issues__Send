// Optional offline layout check. Requires Playwright and Chromium.
const { chromium } = require('playwright')
const { pathToFileURL } = require('node:url')
const { join } = require('node:path')
const assert = require('node:assert/strict')
async function test(){
 const browser=await chromium.launch()
 try {
  for(const [width,height] of [[320,568],[390,664],[1280,800]])for(const pt of [false,true]){
   const page=await browser.newPage({offline:true,viewport:{width,height}})
   const url=pathToFileURL(join(__dirname,'text-preview.html'))
   if(pt)url.search='?lang=pt'
   await page.goto(url.href)
   const active=async id=>assert.equal(await page.evaluate(()=>document.activeElement.id),id)
   const hit=async line=>{
    assert.equal(await page.locator('.current').getAttribute('id'),'l'+(line-1))
    const paper=await page.locator('#paper').boundingBox()
    const mark=await page.locator('mark').boundingBox()
    assert(mark.y>=paper.y-1 && mark.y+mark.height<=paper.y+paper.height+1)
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   }
   const visibleAnswer=async line=>{
    await hit(line)
    await active('find')
    assert.match(await page.innerText('#status'),new RegExp((pt?'Linha ':'Line ')+line+' '))
    for(const id of ['find','status']){
     const rect=await page.locator('#'+id).boundingBox()
     assert(rect.y>=0 && rect.y+rect.height<=page.viewportSize().height,
      JSON.stringify({id,line,rect,pt,viewport:page.viewportSize()}))
    }
   }
   await page.click('#row0')
   await active('heading')
   await page.keyboard.press('Tab')
   await active('find')
   if(width===390)await page.setViewportSize({width,height:360})
   await page.keyboard.type(pt?'chover':'rain')
   await visibleAnswer(18)
   assert.match(await page.innerText('#status'),pt?/biblioteca/:/library/)
   await page.keyboard.press('Enter')
   await visibleAnswer(21)
   await page.keyboard.press('Shift+Enter')
   await visibleAnswer(18)
   await page.keyboard.press('Shift+Enter')
   await visibleAnswer(21)
   await page.keyboard.press('Enter')
   await visibleAnswer(18)
   if(width===390)await page.setViewportSize({width,height})
   await page.keyboard.press('Escape')
   await active('row0')
   await page.keyboard.press('Tab')
   await active('row1')
   await page.keyboard.press('Enter')
   await active('heading')
   assert.equal(await page.inputValue('#find'),'')
   await page.fill('#find',pt?'chover':'rain')
   await hit(18)
   assert.match(await page.innerText('#status'),pt?/ponte/:/bridge/)
   await page.click('#close')
   await active('row1')
   console.log(width,pt?'pt':'en','passed')
   await page.close()
  }
 }finally{await browser.close()}
}
test().catch(error=>{console.error(error);process.exitCode=1})
