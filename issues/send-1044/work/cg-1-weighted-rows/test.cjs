// Run with Node 24. The optional argument is the chart trial directory.
const assert=require('node:assert/strict')
const {resolve}=require('node:path')
const root=resolve(process.argv[2] || __dirname+'/../../../send-1386/work/cl-2.send.openrouter/trial')
const {table}=require(resolve(root,'table.mjs'))
const {run,fits}=require(resolve(root,'steps.mjs'))

// Each triple is a hand calculation of total, mean of recorded amounts and row count.
const expected={
  both:{Oak:[40,10,5],Bay:[26,13,2]},
  Pier:{Oak:[12,4,3],Bay:[12,12,1]},
  Quay:{Oak:[28,28,2],Bay:[14,14,1]}
}
const ops=['sum','average','count']
let tables=0,checks=0
for(const lang of ['en','pt'])for(let zero=0;zero<7;zero++)for(let blank=0;blank<7;blank++){
  if(zero===blank)continue
  const rest=['Oak\tPier\t6','Oak\tPier\t6','Oak\tQuay\t28','Bay\tPier\t12','Bay\tQuay\t14']
  const rows=Array.from({length:7},(_,i)=>i===zero?'Oak\tPier\t0':i===blank?'Oak\tQuay\t':rest.shift())
  const header=lang==='en'?'Fair\tShop\tUnits':'Feira\tLoja\tUnidades'
  const t=table([header,...rows].join('\n'),lang)
  assert.equal(t.rows.length,7)
  assert.equal(t.columns[2].values[zero],0)
  assert.equal(t.columns[2].values[blank],null)
  tables++
  function chart(steps){
    assert(fits(steps,t.columns))
    checks++
    return run(t,steps)
  }
  for(const kind of ['bars','line'])for(const [op,how] of ops.entries()){
    const spec={do:'chart',along:0,up:how==='count'?null:2,how,kind,each:null}
    const order={do:'order',by:'size'}
    for(const shop of ['both','Pier','Quay']){
      const filter=shop==='both'?[]:[{do:'keep',column:1,is:[shop]}]
      const out=chart([...filter,order,spec])
      const kept=shop==='both'?7:shop==='Pier'?4:3
      const missing=shop==='Pier'||how==='count'?0:1
      assert.deepEqual([out.kept,out.blank,out.rows],[kept,missing,kept-missing])
      assert.equal(out.series.length,1)
      assert.equal(out.names.length,2)
      for(const fair of ['Oak','Bay']){
        const i=out.names.indexOf(fair)
        assert(i>=0)
        assert.equal(out.series[0].values[i],expected[shop][fair][op])
      }
    }
    const winner=how==='average'?'Bay':'Oak'
    const first=chart([order,{do:'first',n:1},spec])
    assert.deepEqual(first.names,[winner])
    assert.deepEqual(first.series[0].values,[expected.both[winner][op]])
    // Splitting the lines by shop must not change the overall winner.
    const split=chart([order,{do:'first',n:1},{...spec,each:1}])
    assert.deepEqual(split.names,[winner])
    assert.equal(split.series.length,2)
    for(const shop of ['Pier','Quay']){
      const byShop=split.series.find(s=>s.name===shop)
      assert.deepEqual(byShop.values,[expected[shop][winner][op]])
    }
  }
}
console.log({tables,checks})
