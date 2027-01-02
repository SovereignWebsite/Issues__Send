// Node 24. Two file arguments: original and patched with-voice.mjs.
import { readFileSync } from 'node:fs'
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
        player.currentTime=line.to
        events.timeupdate()
        assert(!player.playing)
    }
    return wrong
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
    const old=examine(a,data,false), current=examine(b,data,true)
    assert.equal(old,lang===langText?0:2)
    assert.equal(current,0)
    console.log(lang, langText||'unknown', 'buttons outside interface language', old, '→',current)
}
