/* all.mjs: every walk of this folder, two at a time. Then it writes ../doubts.md from the data. It ends with 1 when a walk stopped. A walk is a file that calls walk(). */
import { spawn } from 'node:child_process'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
const dir = import.meta.dirname, left = readdirSync(dir).filter(f => f.endsWith('.mjs') && !['walk.mjs', 'all.mjs'].includes(f)), broken = []
const lane = async () => { for (let f; (f = left.shift());) { let out = ''; const code = await new Promise(ok => { const p = spawn(process.execPath, [`${dir}/${f}`]); p.stdout.on('data', d => { out += d }); p.stderr.on('data', d => { out += d }); p.on('close', ok) }); process.stdout.write(out); if (code) broken.push(f) } }
await Promise.all([lane(), lane()])
const all = readdirSync(`${dir}/data`).filter(f => f.endsWith('.json')).map(f => JSON.parse(readFileSync(`${dir}/data/${f}`))), KINDS = { stops: 'A person stops here', 'two things': 'A person is told two things', doubts: 'A person doubts' }, count = k => all.flatMap(w => w.doubts).filter(d => d.holds && d.kind === k).length
const md = ['# Where a person stops, doubts, or is told two things', '', `Made by walks/all.mjs from the data of the walks: do not edit it by hand. Send ${[...new Set(all.map(w => w.version))].join(', ')}, ${all.map(w => w.day).sort().at(-1)}. Chromium at the size of an iPhone 14, not a real phone.`, '',
    `${count('stops')} places to stop, ${count('two things')} where one is told two things, ${count('doubts')} to doubt. The words in quotes were on the page on that day: the walk checks them each time. Why it matters, and the ideas, are the judgement of one reader, cl-2.send.crm, and no person was asked.`]
for (const w of all) { md.push('', `## ${w.title}`, '', w.state === 'works' ? `It works, in ${w.steps.length} steps.` : w.fault)
    for (const k of Object.keys(KINDS)) { const some = w.doubts.filter(d => d.holds && d.kind === k); if (some.length) { md.push('', `### ${KINDS[k]}`, ''); for (const d of some) { const at = w.steps.find(s => s.id === d.step); md.push(`- **${d.what.replace(/([^.])$/, '$1.').replace(/\.(['\"])\.$/, '.$1')}** ${d.why.replace(/([^.?!"])$/, '$1.')}${d.idea ? ` *Idea: ${d.idea.replace(/([^.?!"])$/, '$1.')}*` : ''} (step ${at?.no}, ${at?.screen.file})`) } } } }
writeFileSync(`${dir}/../doubts.md`, md.join('\n') + '\n')
console.log(broken.length ? `\nbroken: ${broken.join(', ')}` : '\nall walks work'); process.exit(broken.length ? 1 : 0)
