const fs=require('node:fs'),assert=require('node:assert/strict')
const code=fs.readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0]
new Function(code)
const ui=new Function(code.split('const app=document')[0]+';return {get s(){return s},act,view}')()
function tap(...ids){
 for(const id of ids){
  assert(id==='reset'||ui.view().includes('data-a="'+id+'"'),id)
  ui.act(id)
  assert(!ui.view().includes('undefined'))
 }
}

for(let locale=0;locale<2;locale++){
 ui.act('reset')
 if(locale)tap('pt')
 tap('share');assert.equal(ui.s.step,'share')
 assert(!ui.view().includes('class="sea"'))
 tap('home','wait','send');assert.equal(ui.s.step,'send')
 assert(ui.view().includes('class="sea"'))
 tap('home','failed');assert(!ui.view().includes('data-a="share"'))
 ui.act('share');assert.equal(ui.s.step,'home')
 tap('retry');assert.equal(ui.s.state,'wait')
 tap('finish','side','dark','tone','share','pt')
 assert.equal(ui.s.step,'share');assert(ui.s.side&&ui.s.dark)
}
console.log('Both languages, two previews, failure, retry and study switches passed')
const html=fs.readFileSync(__dirname+'/index.html','utf8')
const fallback=html.split('<main id="app">')[1].split('</main>')[0]
assert(fallback.includes('How it works')&&fallback.includes('Como funciona'))
assert(!fallback.includes('<button'))
const app={innerHTML:'',querySelector:()=>({focus(){}})}
let listener
const document={getElementById:id=>id==='app'?app:null,documentElement:{classList:{toggle(){}}},addEventListener:(_,fn)=>listener=fn}
new Function('document',code)(document)
for(const a of ['pt','side','dark','failed','retry','finish','share']){
 assert(app.innerHTML.includes('data-a="'+a+'"'))
 listener({target:{closest:()=>({dataset:{a}})}})
}
assert(app.innerHTML.includes('O meu cartão público'))
console.log('No-script content and click handling passed')
