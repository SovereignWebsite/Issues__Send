// Run with node check.cjs PATH_TO_SITE. In-memory renderer test, no network or real browser.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const code=fs.readFileSync(require('node:path').join(process.argv[2],'website/assets/app/admin.js'),'utf8')
const counts={},all=new Map()
class Element {
 constructor(tag){this.tag=tag;this.children=[]}
 append(...nodes){for(const node of nodes){if(node instanceof Element)node.parent=this;this.children.push(node)}}
 setAttribute(k,v){this[k]=v;if(k==='id')all.set(v,this)}
 closest(k){assert.equal(k,'details#said');for(let el=this;el;el=el.parent)if(el.id==='said'&&el.tag==='details')return el;return null}
 focus(){assert(this.closest('details#said')?.open!==false);this.focused=true}
 scrollIntoView(){this.scrolled=true}
}
const document={createElement:t=>new Element(t),querySelectorAll:()=>[counts],getElementById:k=>all.get(k)}
let stored={}
const localStorage={getItem:k=>k.endsWith('.answered')?JSON.stringify(stored):null}
const ctx=vm.createContext({document,localStorage,URLSearchParams,URL,location:{search:''}})
const render=vm.runInContext(code.split("const data = $('#data')")[0]+'\ndraw.decisions',ctx,{timeout:1000})
const jump=code.slice(code.indexOf('    const see = new URLSearchParams'),code.indexOf('\n})()',code.indexOf('    const see = new URLSearchParams')))
function test(titles,expected,empty=false){
 all.clear()
 stored=Object.fromEntries(titles.map(t=>[t,Date.now()]))
 stored.Expired=Date.now()-16*86400000
 const waiting=empty?[]:['Harbour','Expired'].map(title=>({title,context:[],agent:'test',why:'Test',issues:[]}))
 const review=empty?[]:[{title:'Pier',links:[],issue:1,text:'Test',ask:'Test'}]
 const nodes=render({waiting,review,done:[{when:'yesterday',text:'Test'}]})
 assert.equal(counts.textContent,expected)
 assert.equal(counts.hidden,!expected)
 assert.equal(nodes.at(-1).tag,'details')
 const fold=all.get('said')
 if(!titles.length){assert(!fold);return}
 assert.equal(fold.tag,'details')
 assert(!fold.open)
 assert.equal(fold.children[0].children[0],'Answered here ('+titles.length+')')
 assert(nodes.indexOf(fold)>nodes.indexOf(all.get('look').parent))
 assert.equal(all.get('d2').parent,all.get('ask').parent)
 for(const id of ['d2','d1']){
  ctx.location.search='?see='+id
  vm.runInNewContext(jump,{document,URLSearchParams,location:ctx.location},{timeout:500})
  assert.equal(!!fold.open,id==='d1')
  assert(all.get(id).focused&&all.get(id).scrolled)
 }
}
test([],0,true);test([],3);test(['Harbour'],2);test(['Harbour','Pier'],1)
console.log('Empty, unanswered, expiry, mixed answers, counts and deep links passed')
