const fs=require('node:fs'),assert=require('node:assert/strict')
const html=fs.readFileSync(__dirname+'/index.html','utf8')
assert(!/https?:|<(img|svg|form|input)|fetch\(|XMLHttpRequest|(local|session)Storage|indexedDB|cookie/i.test(html))
const code=html.split('<script>')[1].split('</script>')[0]
let focus
const events={},theme={}
const app={querySelector(q){
 assert(app.innerHTML.includes(q==='h1'?'<h1':q.slice(1,-1)))
 return {focus(){focus=q}}
}}
const doc={getElementById:id=>id==='app'?app:theme,addEventListener:(k,f)=>events[k]=f}
const ui=new Function('document',code+';return {get s(){return s},act}')(doc)
const has=k=>app.innerHTML.includes('data-k="'+k+'"')
function tap(k){
 assert(has(k),k)
 focus=null
 events.click({target:{closest:()=>({dataset:{k}})}})
 assert(focus)
 assert(!app.innerHTML.includes('undefined'))
}
const go=i=>{tap('p'+Math.ceil(i/5));tap('f'+i)}
const escape=()=>events.keydown({key:'Escape',preventDefault(){}})
const equal=a=>assert.deepEqual([...ui.s.chosen].sort((a,b)=>a-b),[...a].sort((a,b)=>a-b))
let pairs=0,cross=0,undo=0,full=0
for(let a=1;a<=20;a++)for(let b=1;b<=20;b++){
 if(a===b)continue
 tap('reset')
 const prior=[...new Set([1,10,20,a,b])]
 prior.forEach(go)
 tap('begin');go(a)
 assert(app.innerHTML.includes('Selected · Start'))
 tap('f'+a)
 assert.equal(ui.s.mode,'end')
 go(b)
 assert.equal(focus,'h1')
 const range=[]
 for(let i=Math.min(a,b);i<=Math.max(a,b);i++)range.push(i)
 const shown=[...app.innerHTML.matchAll(/<b>Harbour (\d+)\.jpg<\/b>/g)].map(m=>Number(m[1]))
 assert.deepEqual(shown,range)
 const added=range.filter(x=>!prior.includes(x))
 assert.equal((app.innerHTML.match(/>To add</g)||[]).length,added.length)
 const review=app.innerHTML
 tap('back')
 assert.equal(app.innerHTML,review)
 tap('edit');assert.equal(focus,'[data-k="f'+b+'"]')
 tap('f'+b);assert.equal(app.innerHTML,review)
 escape();equal(prior)
 tap('begin');go(a);go(b)
 if(added.length){
  tap('add');equal([...prior,...added])
  tap('p1');tap('undo');equal(prior);undo++
 }else{
  assert(!has('add'));tap('cancel');equal(prior);full++
 }
 pairs++
 if(Math.ceil(a/5)!==Math.ceil(b/5))cross++
}
tap('reset');tap('begin');go(4);go(17);tap('edit');go(9);tap('add')
equal([4,5,6,7,8,9]);tap('undo');equal([])
tap('begin');go(1);go(20);tap('add')
assert.equal(ui.s.chosen.length,20)
tap('undo');equal([])
console.log('passed',pairs,'ordered pairs,',cross,'across pages,',undo,'undo cases,',full,'already selected, changed end and full range')

tap('reset');go(2);tap('begin');go(4);go(17)
assert(app.innerHTML.includes('14 to add'))
tap('add');assert.equal(ui.s.chosen.length,15)
tap('undo');equal([2])
tap('reset');go(10);go(15);tap('begin');go(15);go(10)
assert(app.innerHTML.includes('4 to add'))
tap('add');equal([10,11,12,13,14,15]);tap('undo');equal([10,15])
console.log('passed the three README journeys')

tap('reset');go(20);go(2);go(8);tap('begin');go(4);go(17);tap('add');tap('undo')
assert.equal(focus,'h1')
assert(app.innerHTML.includes('aria-describedby="feedback"'))
assert(!app.innerHTML.includes('role="status"'))
assert(app.innerHTML.includes('3 selected on pages 1, 2, 4.'))
assert.deepEqual([...app.innerHTML.matchAll(/<li>Harbour (\d+)\.jpg<\/li>/g)].map(m=>Number(m[1])),[2,8,20])
tap('p1')
assert(!app.innerHTML.includes('feedback'))
assert(app.innerHTML.includes('See selected files by page'))
tap('reset');go(2);tap('begin');go(4);go(17);tap('add');tap('undo')
assert.equal(ui.s.p,4)
assert(app.innerHTML.includes('Only Harbour 02.jpg is selected, on page 1.'))
assert(!app.innerHTML.includes('<details>'))
tap('reset');go(1);tap('undo')
assert(app.innerHTML.includes('No files selected.'))
console.log('passed heading description, page changes, restored names and empty selection')
