// Give the original and patched drawing folders, in that order. No file moves.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {runInNewContext} from 'node:vm'

for(const trial of [false,true]){
    const html=readFileSync(join(process.argv[trial?3:2],'index.html'),'utf8')
    function node(){
        return {children:[],append(child){child.parentNode=this;this.children.push(child)},
            replaceChildren(...list){this.children.forEach(c=>c.parentNode=null);this.children=[];list.forEach(c=>this.append(c))},
            focus(){}}
    }
    const ui=Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],node()]))
    runInNewContext(html.split('<script>')[1].split('</script>')[0],{
        document:{getElementById:id=>ui[id],createElement:node}
    })
    const press=i=>ui.actions.children[i].onclick()
    const only={taken:['Breakwater.jpg','Anchor.jpg','Compass.jpg'],sent:['Lantern.jpg','Ferry.jpg','Map.jpg']}
    function check(rule){
        const other=rule==='taken'?'sent':'taken'
        const names=list=>list.children.map(x=>x.innerHTML.split('<b>')[1].split('</b>')[0])
        const yes=names(ui.move),no=names(ui.stay)
        assert.equal(yes.length,7)
        assert(only[rule].every(x=>yes.includes(x)))
        assert(only[other].every(x=>no.includes(x)))
        if(!trial){assert(!ui.difference);return}
        assert.equal(ui.difference.hidden,false)
        assert.equal(ui.included.textContent,'Move only by date '+rule+': '+only[rule].join(', ')+'.')
        assert.equal(ui.excluded.textContent,'Stay here (would move by date '+other+'): '+only[other].join(', ')+'.')
        assert(html.indexOf('id="difference"')<html.indexOf('id="actions"'))
        assert(html.includes('aria-describedby="difference"'))
    }
    let cases=0
    for(const start of ['taken','sent'])for(let changes=0;changes<4;changes++)for(const cancel of [false,true]){
        let rule=start
        ui[start].onchange()
        check(rule)
        for(let i=0;i<changes;i++){
            press(1)
            rule=rule==='taken'?'sent':'taken'
            check(rule)
        }
        press(0)
        check(rule)
        if(!cancel){
            press(1)
            if(trial){
                assert(ui.difference.hidden)
                assert.equal(ui.included.textContent+ui.excluded.textContent,'')
            }
        }
        press(0)
        check(rule)
        cases++
    }
    console.log(trial?'trial':'original',cases,'paths, summary before actions:',!!ui.difference)
}
