// From an Issues__Send checkout at 18cfa5ab, run with Node. No DOM or storage.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
function trial(folder) {
  const html = fs.readFileSync(path.join(__dirname,'../../..',folder,'index.html'),'utf8')
  const source = html.split('<script>')[1].split('const app=document')[0]
  const ui = vm.runInNewContext(source+';({act,view,get state(){return s}})',{}, {timeout:500})
  const actions = () => Array.from(ui.view().matchAll(/<button data-a="([^"]+)"/g),x=>x[1])
  function press(...keys) {
    for (const key of keys) {
      assert.ok(actions().includes(key),key+' absent from the current panel')
      ui.act(key)
    }
  }
  return {ui,actions,press}
}
const files = () => trial('send-1119/work/cg-1-return-files')
const history = () => trial('send-1120/work/cg-1-version-preview')
{
  const {ui,actions,press} = files()
  press('try2','review','move','undo','stay')
  assert.equal(ui.state.rows.filter(r=>r.place==='away').length,20)
  press('undo','return')
  assert.equal(ui.state.rows.filter(r=>r.place==='back').length,19)
  const away = ui.state.rows.find(r=>r.place==='away')
  assert.equal(away.name,'Bay.pdf')
  assert.ok(away.changed)
  assert.match(ui.view(),/keep the edit on the drive/)
  console.log('Actions when only the edited file remains:',actions())
  assert.deepEqual(actions(),['latest']) // records the gap in this revision
  press('latest')
  assert.equal(away.place,'back')
  assert.ok(away.changed)
}
{
  const {ui,press} = files()
  press('try1','review','move','undo','return')
  const snapshot = JSON.stringify(ui.state.rows)
  assert.equal(ui.state.rows.filter(r=>r.place==='away').length,13)
  press('offline','offline')
  assert.equal(JSON.stringify(ui.state.rows),snapshot)
  press('resume')
  assert.equal(ui.state.rows.filter(r=>r.place==='back').length,20)
}
for (const pair of [['low','edit'],['edit','low']]) {
  const {ui,press} = history()
  const first = JSON.stringify(ui.state.versions)
  press('view2','unlock','review',...pair,'save')
  assert.equal(ui.state.step,'changed')
  assert.equal(ui.state.versions.length,4)
  press('again')
  assert.match(ui.view(),/lighthouse at four/)
  assert.match(ui.view(),/Bring a coat/)
  press('review','save')
  assert.equal(ui.state.step,'short')
  assert.equal(ui.state.versions.length,4)
  press('list','view2','unlock','review','save')
  assert.equal(ui.state.step,'short')
  press('recheck','review','save')
  const v = ui.state.versions
  assert.equal(v.length,5)
  assert.equal(v[0].text,v[3].text)
  assert.equal(v[1].id,4)
  assert.equal(JSON.stringify(v.slice(2)),first)
  assert.equal(ui.state.room,4)
}
console.log('Checked the single exit, offline retry and both orders of space loss and another edit.')
