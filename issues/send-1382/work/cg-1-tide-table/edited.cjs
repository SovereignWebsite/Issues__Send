// Offline simulation with invented inputs. Run beside index.html.
const assert=require('node:assert/strict')
const code=require('node:fs').readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0]
let checks=0
for(const pt of [false,true])for(let job=0;job<10;job++)
for(const full of (job<2?[false]:[false,true]))for(const field of ([1,2,4,5,8,9].includes(job)?['caption','n1']:['caption'])){
 let click,focus
 const inputs={caption:{value:'Pier'},n0:{value:'5'},n1:{value:'7'},n2:{value:'0'}}
 const app={querySelector(q){return {focus(){focus=q}}}}
 const doc={documentElement:{},getElementById:id=>id==='app'?app:inputs[id],addEventListener:(name,cb)=>click=cb}
 const state=new Function('document',code+';return ()=>s')(doc)
 function press(k){
  const b=app.innerHTML.match(new RegExp('<button data-k="'+k+'"[^>]*>'))
  assert(b&&!b[0].includes('disabled'),k)
  click({target:{closest:()=>({dataset:{k}})}})
 }
 if(pt)press('pt')
 press('job'+job)
 assert(app.innerHTML.includes('id="'+field+'"'))
 press('make0')
 if(full)for(const k of ['make1','make0','make1'])press(k)
 const old=JSON.stringify(state().history),cost=state().spent,at=state().at
 inputs[field].value=field==='caption'?'Pier two':'15'
 press('send')
 const html=app.innerHTML
 assert.equal(focus,'#edited')
 assert.equal(state().mode,'desk')
 assert.equal(state().spent,cost)
 assert.equal(JSON.stringify(state().history),old)
 assert.equal((html.match(/id="edited"/g)||[]).length,1)
 const notice=html.split('id="edited"')[1].split('</p>')[0]
 assert(notice.includes((pt?'Editaste V':'You edited V')+(at+1)+'.'))
 assert(notice.includes(full?(pt?'saldo':'balance'):job<2?(pt?'grátis':'free'):(pt?'preço':'price')))
 assert(html.indexOf('id="edited"')<html.indexOf(full?'data-k="v0"':'data-k="make0"'))
 press(full?'v0':'make0')
 assert(!app.innerHTML.includes('id="edited"'))
 if(full){inputs.caption.value='Pier';inputs.n1.value='7'}
 press('send')
 assert.equal(state().mode,'send')
 assert.equal(state().spent,cost+(job<2||full?0:3))
 assert.equal(state().title,full||field==='n1'?'Pier':'Pier two')
 assert.equal(state().values[1],full||field==='caption'?7:15)
 checks++
}
console.log('passed',checks,'simulated edit, pause and recovery paths')
