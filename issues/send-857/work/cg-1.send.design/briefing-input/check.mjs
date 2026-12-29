import { readFileSync } from 'node:fs'

// A preflight for this fictional example, not a general schema for debriefs.
function check(p) {
    const require = (ok, field) => { if (!ok) throw Error(field) }
    const fits = (v, n) => typeof v === 'string' && v.trim().length > 0 && v.length <= n
    require(p.number === 9001 && p.previous === null && p.version === '1.0', 'identity')
    require(p.class === 'public' && p.status === 'waits' && Number.isFinite(Date.parse(p.at)), 'metadata')
    require(fits(p.headline, 160) && p.headline.startsWith('Simulation.'), 'headline')
    require(p.cover.images.length === 0 && p.cover.lines.every(row =>
        Array.isArray(row) && row.length === 2 && row.every(x => fits(x, 70))), 'cover')
    require(p.slides.length === 3 && p.slides.every(s =>
        !s.image && fits(s.title, 90) && s.tag === 'Simulation' &&
        s.says.length === 3 && s.says.every(x => fits(x, 110))), 'slides')
    require(p.needs.length === 2 && new Set(p.needs.map(q => q.id)).size === 2, 'questions')
    // Only slide bullets and know entries carry the choices into the plain text.
    const text = [...p.slides.flatMap(s => s.says), ...p.know]
    for (const q of p.needs) {
        require(fits(q.id, 30) && fits(q.title, 160) && fits(q.why, 140), 'question')
        require(q.options.length === 2 && new Set(q.options).size === 2 &&
            q.options.every(o => fits(o, 60)), 'options')
        require(q.options.every(o => text.some(t => t.startsWith(o + ': '))), 'text fallback')
    }
    require(p.know.some(x => x.includes('both decisions open')), 'receipt')
}
function test(plan) {
    check(plan)
    const reject = (field, change) => {
        const copy = JSON.parse(JSON.stringify(plan))
        change(copy)
        try { check(copy) } catch (e) { if (e.message === field) return; throw e }
        throw Error('Accepted invalid ' + field)
    }
    reject('cover', p => p.cover.lines[0] = 'Ready')
    reject('slides', p => p.slides[0].title = 'x'.repeat(91))
    reject('questions', p => p.needs[1].id = p.needs[0].id)
    reject('options', p => p.needs[0].options[0] = 'x'.repeat(61))
    reject('text fallback', p => p.slides[1].says[0] = 'Another layout')
    reject('receipt', p => p.know = [])
}

test(JSON.parse(readFileSync(new URL('./plan.json', import.meta.url), 'utf8')))
console.log('Simulation checked. Six altered plans rejected.')
