// Pass the path to the original #1295 index.html. No browser history is used.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const code=fs.readFileSync(process.argv[2],'utf8').split('<script>')[1].split('</script>')[0]
let click,focus
const has=key=>app.innerHTML.includes('data-a="'+key+'"')
const app={querySelector(selector){
 const key=selector.match(/data-a="(.*?)"/)?.[1]
 if(key&&!has(key))return null
 if(selector==='section:nth-of-type(2) h2')assert.ok(app.innerHTML.includes('<h2>What would appear?</h2>'))
 return {tagName:key?'BUTTON':selector==='h1'?'H1':'H2',focus(){focus=key||this.tagName}}
}}
const document={getElementById:id=>id==='app'?app:{},addEventListener(type,fn){if(type==='click')click=fn}}
vm.runInNewContext(code,{document},{timeout:500})
function tap(...keys){
 for(const key of keys){
  assert.ok(has(key),key)
  focus=null
  click({target:{closest:()=>({dataset:{a:key}})}})
  assert.ok(focus)
 }
}
const status=()=>app.innerHTML.match(/<p role="status">(.*?)<\/p>/)[1]
const tiles=()=>Array.from(app.innerHTML.matchAll(/<span class="tile">([^<]+)<\/span>/g),m=>m[1]).slice(2)
const day=n=>{for(let i=0;i<n;i++)tap('day')}
tap('preview')
assert.equal(focus,'H2')
tap('show')
assert.equal(focus,'H1')
assert.deepEqual(tiles(),['Tools','How it works','Cards'])
day(1)
assert.deepEqual(tiles(),['Tools','Cards','Recorder'])
day(5)
assert.deepEqual(tiles(),['Tools','Cards','Recorder'])
day(21)
assert.deepEqual(tiles(),['Tools','Cards'])
day(1)
assert.deepEqual(tiles(),[])
assert.match(status(),/No page qualifies/)
assert.ok(has('hide'))
console.log('Day 29:',status())
tap('visit','visit','visit')
assert.deepEqual(tiles(),[])
tap('day','visit')
assert.deepEqual(tiles(),['Letters']) // day 1 still counts on day 30
day(1)
assert.deepEqual(tiles(),[]) // day 1 just expired
tap('visit')
assert.deepEqual(tiles(),['Letters'])
console.log('Day 31 after one earlier opt-in:',tiles())
tap('hide','preview')
assert.deepEqual(tiles(),[])
assert.ok(has('show'))
assert.match(app.innerHTML,/<b>Letters<\/b> 3 days/)
tap('show','history')
assert.deepEqual(tiles(),[])
assert.ok(!has('preview')&&!has('hide')&&!has('show'))
assert.match(status(),/list is off/)
console.log('Off-state hint:',app.innerHTML.match(/<p class="m">(.*?)<\/p>/)[1])
tap('history')
assert.deepEqual(tiles(),[])
tap('preview')
assert.ok(has('show'))
tap('show','clear','preview')
assert.ok(!has('show'))
assert.deepEqual(tiles(),[])
assert.equal((app.innerHTML.match(/<\/b> 0 days/g)||[]).length,5)
console.log('Changing membership, expiry, return, off, re-enable and clear passed.')
