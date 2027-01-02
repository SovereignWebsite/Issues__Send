// Node 24. Two file arguments: original and patched with-voice.mjs.
import { readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { runInNewContext } from 'node:vm'
import assert from 'node:assert/strict'

async function load(path, expected) {
    const source = readFileSync(path)
    assert.equal(createHash('sha256').update(source).digest('hex'), expected)
    return (await import('data:text/javascript;base64,' + source.toString('base64'))).withVoice
}
const original = await load(process.argv[2], 'c1f1d0f5ace204119b4243884c1d4856284a004f793ab060e3a75f05ed2a371c')
const trial = await load(process.argv[3], '3f7dbbdd4ab0f9b4fe355e0dd1030759fc579f6dab0446b65b77df324c4014e2')

// Three seconds of mono 16-bit PCM silence at 8 kHz. No audio files read.
const wav = Buffer.alloc(44 + 48000)
wav.write('RIFF')
wav.writeUInt32LE(wav.length-8,4)
wav.write('WAVEfmt ',8)
wav.writeUInt32LE(16,16)
wav.writeUInt16LE(1,20)
wav.writeUInt16LE(1,22)
wav.writeUInt32LE(8000,24)
wav.writeUInt32LE(16000,28)
wav.writeUInt16LE(2,32)
wav.writeUInt16LE(16,34)
wav.write('data',36)
wav.writeUInt32LE(wav.length-44,40)
const sound = new Blob([wav],{type:'audio/wav'})
const clock = n=>'0:0'+n
function examine(html, data, patched) {
    const audio = html.match(/src="data:audio\/wav;base64,([^"]+)"/)[1]
    assert.deepEqual(Buffer.from(audio,'base64'),wav)
    assert.equal(html.match(/<html lang="([^"]+)"/)[1],data.lang)
    assert.equal(html.match(/<ul lang="([^"]*)"/)[1],data.langText)
    const events={}
    const listen=(event,fn)=>events[event]=fn
    const player={currentTime:0,playing:false,addEventListener:listen,
        play(){this.playing=true},pause(){this.playing=false}}
    const document={addEventListener:listen,querySelector:tag=>{
        assert.equal(tag,'audio')
        return player
    }}
    runInNewContext(html.match(/<script>([^]*?)<\/script>/)[1],{document})
    const rows=[...html.matchAll(/<li>(.*?)<p>(.*?)<\/p><\/li>/g)]
    assert.equal(rows.length,data.lines.length)
    let wrong=0
    for(const [index,[,control,text]] of rows.entries()) {
        const line=data.lines[index]
        assert.equal(text,line.text)
        if(line.from===undefined){assert.equal(control,'');continue}
        // In this exact template the parent li has no lang, so a button
        // without lang inherits the ul's language, including unknown ("").
        const attrs=Object.fromEntries([...control.matchAll(/([\w-]+)="([^"]*)"/g)].map(m=>m.slice(1)))
        const lang=attrs.lang??data.langText
        if(lang!==data.lang)wrong++
        if(patched)assert.equal(lang,data.lang)
        assert.equal(attrs['aria-label'],data.hear.replace('{}',clock(line.from)))
        const dataset={from:attrs['data-from'],to:attrs['data-to']}
        events.click({target:{closest:()=>({dataset})}})
        assert.equal(player.currentTime,line.from)
        assert(player.playing)
        player.currentTime=line.to-.01
        events.timeupdate()
        assert(player.playing)
        // Model a late timeupdate as well as the boundary case below.
        if(index===0){
            player.currentTime=line.to+.2
            events.timeupdate()
            assert(!player.playing)
            assert.equal(player.currentTime,1.2)
            events.click({target:{closest:()=>({dataset})}})
        }
        player.currentTime=line.to
        events.timeupdate()
        assert(!player.playing)
    }
    return wrong
}
// The optional local page observes the actual audio element. The generated
// document, its script and its policy remain unchanged in each frame.
function observe(frame) {
    const doc=frame.contentDocument
    const audio=doc.querySelector('audio')
    const report=frame.previousElementSibling
    let stage='start'
    doc.addEventListener('click',event=>{
        const button=event.target.closest('button')
        if(!button)return
        if(button.dataset.from==='1') {
            stage='last'
            report.textContent='Wait until the last passage ends.'
        } else if(stage==='ready') {
            stage='replaying'
            report.textContent='Waiting for the first passage to pause.'
        } else {
            stage='start'
            report.textContent='Start again with 0:01.'
        }
    })
    audio.addEventListener('ended',()=>{
        if(stage!=='last')return
        stage='ready'
        report.textContent='Now press Shift+Tab, then Space on 0:00.'
    })
    audio.addEventListener('pause',()=>{
        if(stage!=='replaying')return
        const stop=audio.currentTime
        const delta=(stop-1)*1000
        report.textContent='Paused at '+stop.toFixed(6)+' s. Target 1.000 s. Difference '+
            (delta>0?'+':'')+delta.toFixed(3)+' ms. Repeat from 0:01.'
        stage='start'
    })
    audio.addEventListener('error',()=>{report.textContent='Audio unavailable. No reading.'})
}
function fixture(a,b) {
    const frame=(label,html)=>'<h2>'+label+'</h2><p role="status">Start at 0:01.</p>'+
        '<iframe title="'+label+'" width="100%" height="340" srcdoc="'+
        html.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')+'"></iframe>'
    return '<!doctype html><html lang="en"><meta charset="utf-8"><title>Check the replay stop</title>'+
        '<h1>Check the replay stop</h1><p>In each copy, Tab to 0:01 and press Enter. '+
        'Wait for the prompt above the frame. Press Shift+Tab and Space to replay 0:00. '+
        'Leave the player controls alone. The sound is three seconds of silence.</p>'+
        frame('Original',a)+frame('Language trial',b)+
        '<script>window.addEventListener("load",()=>document.querySelectorAll("iframe").forEach('+
        observe.toString()+'))</script></html>'
}
for(const lang of ['pt-PT','en-GB'])for(const langText of ['en-GB','pt-PT','']){
    const pt=lang==='pt-PT'
    const [one,two,note]=langText==='pt-PT'?['Vaso azul','Barco verde','Fim']:['Blue pot','Green boat','End']
    const data={sound,clock,lang,langText,title:pt?'Palavras':'Words',
        hear:pt?'Ouvir a partir de {}':'Hear it from {}',
        lines:[{text:one,from:0,to:1},{text:two,from:1,to:3},{text:note}]}
    const a=await (await original(data)).text()
    const b=await (await trial(data)).text()
    assert.equal(b.replaceAll('type="button" lang="'+lang+'"','type="button"'),a)
    if(process.argv[4]==='--replay' && pt && langText==='en-GB'){
        writeFileSync('replay.html',fixture(a,b),{flag:'wx'})
    }
    const old=examine(a,data,false), current=examine(b,data,true)
    assert.equal(old,lang===langText?0:2)
    assert.equal(current,0)
    console.log(lang, langText||'unknown', 'buttons outside interface language', old, '→',current)
}
