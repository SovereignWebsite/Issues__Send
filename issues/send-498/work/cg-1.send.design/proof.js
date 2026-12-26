// Design harness only. Use the site's existing writers and readers in memory.
export async function card(which, art) {
  const send = await import('https://api.send.sgit.ai/v0.1.3/send/send-api.js')
  const canvas = document.createElement('canvas')
  if (which === 2) {
    const {drawMessage} = await import('/assets/secret/message-card.mjs')
    const {readCards} = await import('/assets/secret/drawn/engine.mjs')
    const {loadPicture} = await import('/assets/secret/picture.mjs')
    const {toPng} = await import('/assets/secret/drawn/png.mjs')
    const text = 'Fictional guest network demo', opens = 'open'
    const bytes = await send.secret.seal({text, opens, endsAt:null})
    drawMessage(canvas, {bytes, opens, until:'Demo only'})
    const picture = await loadPicture(await toPng(canvas))
    try {
      const read = readCards(picture.pixels(2000), {milliseconds:60000})
      if ((await send.secret.open(read.found[0])).text !== text) throw Error('Sample mismatch')
    } finally { picture.close() }
    return canvas
  }
  const {make} = await import('/assets/app/picture-file.js')
  const {openPicture} = await import('/assets/secret/file-picture.mjs')
  const file = which ? new File(['Sample contract. Two printed copies. No signature required.'],'Contract.txt',{type:'text/plain'})
    : new File([await new Promise(done=>art.toBlob(done,'image/jpeg',.9))],'Cat.jpg',{type:'image/jpeg'})
  const how = which ? {opens:'passphrase',passphrase:send.friendly.randomWords(6).join(' ')} : {opens:'open'}
  const view = {signal:new AbortController().signal, step(){}, made(){}}
  const {png} = await make({send,file,how,view})
  const result = await openPicture(send,new Uint8Array(await png.arrayBuffer()),how)
  const input = new Uint8Array(await file.arrayBuffer())
  if (result.filename !== file.name || result.bytes.length !== input.length ||
      !input.every((x,i)=>x===result.bytes[i])) throw Error('Sample mismatch')
  const picture = await createImageBitmap(png)
  canvas.width=picture.width
  canvas.height=picture.height
  canvas.getContext('2d').drawImage(picture,0,0)
  picture.close()
  return canvas
}
