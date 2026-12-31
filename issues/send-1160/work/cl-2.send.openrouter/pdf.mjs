/* pdf.mjs: a PDF with one picture on each page, and a list of the pages beside it. pages: [{ jpeg: Uint8Array, width, height, title }]. It answers with the bytes. Nothing else is written into the file: no program, no person, no day. */
export function pdf(pages, title = '') {
    if (!pages.length) throw new Error('There are no pages')
    const text = new TextEncoder(), out = [], at = []; let size = 0; const put = x => { const b = typeof x === 'string' ? text.encode(x) : x; out.push(b); size += b.length }
    const words = s => `<FEFF${[...Array(s.length).keys()].map(i => s.charCodeAt(i).toString(16).padStart(4, '0')).join('')}>`          // UTF-16, so that every language works
    const object = (n, dict, stream) => { at[n] = size; put(`${n} 0 obj\n${dict}\n`); if (stream) { put('stream\n'); put(stream); put('\nendstream\n') } put('endobj\n') }
    const page = i => 5 + i * 4, N = pages.length; put('%PDF-1.4\n'); put(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]))
    object(1, `<< /Type /Catalog /Pages 2 0 R /Outlines 3 0 R /PageMode /UseNone /ViewerPreferences << /DisplayDocTitle true >> >>`)
    object(2, `<< /Type /Pages /Count ${N} /Kids [${pages.map((_, i) => `${page(i)} 0 R`).join(' ')}] >>`)
    object(3, `<< /Type /Outlines /Count ${N} /First ${page(0) + 3} 0 R /Last ${page(N - 1) + 3} 0 R >>`); object(4, `<< /Title ${words(title)} >>`)
    pages.forEach((p, i) => {
        const n = page(i), w = 960, h = +(960 * p.height / p.width).toFixed(2), draw = text.encode(`q ${w} 0 0 ${h} 0 0 cm /P Do Q`)
        object(n, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${w} ${h}] /Contents ${n + 1} 0 R /Resources << /XObject << /P ${n + 2} 0 R >> >> >>`); object(n + 1, `<< /Length ${draw.length} >>`, draw)
        object(n + 2, `<< /Type /XObject /Subtype /Image /Width ${p.width} /Height ${p.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.jpeg.length} >>`, p.jpeg)
        object(n + 3, `<< /Title ${words(p.title)} /Parent 3 0 R /Dest [${n} 0 R /Fit]${i ? ` /Prev ${page(i - 1) + 3} 0 R` : ''}${i < N - 1 ? ` /Next ${page(i + 1) + 3} 0 R` : ''} >>`)
    })
    const began = size, all = at.length; put(`xref\n0 ${all}\n0000000000 65535 f \n${at.slice(1).map(a => `${String(a).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size ${all} /Root 1 0 R /Info 4 0 R >>\nstartxref\n${began}\n%%EOF\n`)
    const b = new Uint8Array(size); let o = 0; for (const x of out) { b.set(x, o); o += x.length } return b
}
