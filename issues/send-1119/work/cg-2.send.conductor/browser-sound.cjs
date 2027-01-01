// Playwright Chromium. All generated audio is muted during this test.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {join}=require('node:path')
const {pathToFileURL}=require('node:url')
async function run(){
 const browser=await chromium.launch()
 try{
  for(const lang of ['en','pt'])for(const [width,height] of [[320,568],[390,664],[1280,800]]){
   const page=await browser.newPage({offline:true,hasTouch:true,viewport:{width,height}})
   await page.addInitScript(()=>{
    const NativeAudio=window.Audio
    window.clips=[]
    window.Audio=class extends NativeAudio{
     constructor(url){super(url);this.muted=true;window.clips.push(this)}
    }
   })
   const url=pathToFileURL(join(__dirname,'sound-preview.html'))
   url.search='?lang='+lang
   await page.goto(url.href)
   const active=async id=>assert.equal(await page.evaluate(()=>document.activeElement.id),id)
   for(const i of [0,1]){
    await page.tap('#file'+i)
    await active('heading')
    await page.waitForFunction(()=>Math.abs(window.clips.at(-1).duration-6)<.01,null,{timeout:5000})
    assert(await page.evaluate(()=>window.clips.every(c=>c.paused)))
    await page.keyboard.press('Tab')
    await active('play')
    await page.keyboard.press('Enter')
    await page.waitForFunction(()=>window.clips.at(-1).currentTime>.1,null,{timeout:5000})
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   }
   await page.tap('#play')
   assert(await page.evaluate(()=>window.clips.every(c=>c.paused)))
   await page.keyboard.press('Escape')
   await active('file1')
   await page.close()
   console.log(lang,width,'passed')
  }
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
