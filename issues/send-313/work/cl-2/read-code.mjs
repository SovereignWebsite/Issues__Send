/* read-code.mjs: reads the code of the site and writes down what is connected to what. A parser does it (TypeScript 6, which reads
 * plain JavaScript too), and never a model: the same code gives the same map each time. It runs nothing of the site.
 *
 *   node read-code.mjs SITE OUT            writes OUT/code.json, the map, and OUT/stands-out.md, the first look at it
 *   node read-code.mjs SITE OUT --check    writes nothing, and fails when they are old
 *   --commit ID                            makes a link of every place, to that commit on GitHub
 *
 * code.json
 *   pages      address -> the file it comes from, the parts on it, and the modules that it loads itself
 *   parts      name -> its file
 *   modules    file -> kind (site, build, test), lines, and the modules that it imports. later: imported while it runs.
 *              byAttribute: which module it loads is written on the page, in that attribute
 *   functions  file#name -> where, how long, how many ways through it, and which functions it uses. A function in another has the
 *              name outer.inner. "file#" is what a module does by itself. A test with a name is one too, with kind "case".
 *              opens: the pages that it opens, for tests. mayOpen: one of these, and the code does not say which. A use that begins
 *              with # is in the same file. ways is left out when it is 1
 *   notFollowed  what a parser cannot know, with its place: an address or a module that is put together while the code runs */
import { createRequire } from 'node:module'
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { parseArgs } from 'node:util'
const require = createRequire(import.meta.url)
let ts; try { ts = require('typescript') } catch { ts = require('/opt/node22/lib/node_modules/typescript') }
const { SyntaxKind: K } = ts

const under = (dir, wanted) => !existsSync(dir) ? [] : readdirSync(dir).sort().flatMap(name => { const f = path.join(dir, name); return statSync(f).isDirectory() ? (name === 'vendor' ? [] : under(f, wanted)) : wanted.test(name) ? [f] : [] })
const sorted = o => Object.fromEntries(Object.entries(o).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0))
const isFunction = n => ts.isFunctionDeclaration(n) || ts.isFunctionExpression(n) || ts.isArrowFunction(n) || ts.isMethodDeclaration(n) || ts.isConstructorDeclaration(n) || ts.isAccessor(n)
const BRANCH = new Set([K.IfStatement, K.ForStatement, K.ForInStatement, K.ForOfStatement, K.WhileStatement, K.DoStatement, K.CaseClause, K.CatchClause, K.ConditionalExpression])
const CHOICE = new Set([K.AmpersandAmpersandToken, K.BarBarToken, K.QuestionQuestionToken, K.AmpersandAmpersandEqualsToken, K.BarBarEqualsToken, K.QuestionQuestionEqualsToken])
const isBranch = n => BRANCH.has(n.kind) || (ts.isBinaryExpression(n) && CHOICE.has(n.operatorToken.kind))

export function readCode(root) {
    root = path.resolve(root)
    const rel = f => path.relative(root, f).split(path.sep).join('/'), text = f => readFileSync(f, 'utf8')
    const code = [...under(path.join(root, 'website/assets'), /\.m?js$/), ...under(path.join(root, 'tools'), /\.m?js$/), ...under(path.join(root, 'tests'), /\.m?js$/)]
    const kindOf = f => rel(f).startsWith('website/') ? 'site' : rel(f).startsWith('tools/') ? 'build' : 'test', notFollowed = []

    // --- the pages and their parts --------------------------------------------------------------------------------
    const parts = Object.fromEntries(under(path.join(root, 'website/parts'), /\.(html|md)$/).map(f => [path.basename(f).replace(/\.\w+$/, ''), { file: rel(f) }]))
    const pages = {}, marks = {}, www = path.join(root, 'www')
    const asset = src => { const f = path.join(root, 'website', new URL(src, 'https://site/').pathname); return new URL(src, 'https://site/').host === 'site' && existsSync(f) ? rel(f) : null }
    for (const f of under(www, /^index\.html$/)) {
        const address = ('/' + path.relative(www, path.dirname(f)).split(path.sep).join('/') + '/').replace('//', '/'), html = text(f)
        const source = ['index.html', 'index.md'].map(n => path.join(root, 'website/pages', address, n)).find(existsSync)
        const scripts = [...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)].map(m => asset(m[1])).filter(Boolean)
        marks[address] = Object.fromEntries([...html.matchAll(/\s(data-[a-z-]+)="([^"]*)"/g)].map(m => [m[1], m[2]]))
        pages[address] = { file: source ? rel(source) : null, parts: source ? [...text(source).matchAll(/^<!-- part: ([\w-]+)/gm)].map(m => m[1]) : [], modules: [...new Set(scripts)] }
    }

    // --- the program: every file at once, so that a name leads to the place where it was made -----------------------
    const options = { allowJs: true, checkJs: false, noEmit: true, target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, allowImportingTsExtensions: true, types: [], skipLibCheck: true, maxNodeModuleJsDepth: 0 }
    const host = ts.createCompilerHost(options)
    /** A build program or a test can serve a module from an address of its own, such as /strip.mjs: then it is the one file with that name. */
    const only = name => { const all = code.filter(f => path.basename(f) === path.basename(name)); return all.length === 1 ? all[0] : null }
    const find = (name, from) => name.startsWith('.') ? path.resolve(path.dirname(from), name) : name.startsWith('/assets/') ? path.join(root, 'website', name) : /^\/[\w.-]+$/.test(name) ? only(name) : null
    host.resolveModuleNameLiterals = (names, from) => names.map(n => { const f = find(n.text, from); return { resolvedModule: f && existsSync(f) ? { resolvedFileName: f, extension: path.extname(f) === '.mjs' ? ts.Extension.Mjs : ts.Extension.Js, isExternalLibraryImport: false } : undefined } })
    const program = ts.createProgram(code, options, host), types = program.getTypeChecker(), files = code.map(f => program.getSourceFile(f))
    const lineOf = (file, at) => file.getLineAndCharacterOfPosition(at).line + 1
    const skip = (node, why) => notFollowed.push(`${rel(node.getSourceFile().fileName)}:${lineOf(node.getSourceFile(), node.getStart())} ${why}`)
    const original = symbol => symbol && symbol.flags & ts.SymbolFlags.Alias ? types.getAliasedSymbol(symbol) : symbol
    const made = node => { const s = original(ts.isShorthandPropertyAssignment(node.parent) ? types.getShorthandAssignmentValueSymbol(node.parent) : types.getSymbolAtLocation(node)) ?? inOneOf(node); return (s?.declarations ?? []).flatMap(taken) }
    /** x.a, where x is one of two modules and only one of them has a. */
    const inOneOf = node => { if (!ts.isPropertyAccessExpression(node.parent) || node.parent.name !== node) return; const t = types.getTypeAtLocation(node.parent.expression); return t.isUnion() ? original(t.types.map(x => types.getPropertyOfType(x, node.text)).find(Boolean)) : undefined }
    /** const { a } = await import('./b.js') makes a name of its own. This is the one in b.js. */
    const taken = d => { if (!ts.isBindingElement(d) || !ts.isObjectBindingPattern(d.parent) || d.dotDotDotToken) return [d]; const all = original(types.getPropertyOfType(types.getTypeAtLocation(d.parent), (d.propertyName ?? d.name).text ?? ''))?.declarations; return all?.length ? all : [d] }

    // --- which functions have a name --------------------------------------------------------------------------------
    /** The function that a declaration makes, or null. */
    const functionOf = d => isFunction(d) ? d : (ts.isVariableDeclaration(d) || ts.isPropertyAssignment(d) || ts.isPropertyDeclaration(d)) && d.initializer && isFunction(d.initializer) ? d.initializer : null
    const nameOf = d => d.name && (ts.isIdentifier(d.name) || ts.isStringLiteral(d.name) || ts.isPrivateIdentifier(d.name)) ? d.name.text : ts.isConstructorDeclaration(d) ? 'constructor' : null
    const inObject = d => ts.isPropertyAssignment(d) || (ts.isObjectLiteralElementLike(d) && ts.isObjectLiteralExpression(d.parent))
    const walk = (node, visit) => ts.forEachChild(node, n => { visit(n); walk(n, visit) })
    const used = new Set()                                                     // a function in an object has a name of its own only when somebody uses it by that name: onclick is not one
    for (const file of files) walk(file, n => { if (ts.isIdentifier(n)) for (const d of made(n)) if (d.name !== n && inObject(d) && functionOf(d)) used.add(d) })
    const named = new Map()                                                    // the function -> what we write about it
    const testing = call => ts.isCallExpression(call) && ts.isIdentifier(call.expression) && ['test', 'it', 'describe'].includes(call.expression.text) && call.arguments.length > 1
    const words = n => n && (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) ? n.text : n && ts.isTemplateExpression(n) ? n.head.text + n.templateSpans.map(s => '…' + s.literal.text).join('') : null
    const functions = {}
    for (const file of files) {
        const own = rel(file.fileName) + '#'
        const note = (id, node, at, more) => { let free = id; for (let i = 2; functions[free]; i++) free = `${id}~${i}`; const f = { at: lineOf(file, at.getStart()), lines: 0, ways: 1, uses: new Set(), opens: new Set(), mayOpen: new Set(), ...more }; f.lines = lineOf(file, node.end) - lineOf(file, node.getStart()) + 1; functions[free] = f; named.set(node, free); return free }
        note(own, file, file, {}); functions[own].lines = 0
        const go = (node, outer) => ts.forEachChild(node, n => {
            const f = functionOf(n), name = f && nameOf(n), about = testing(n) ? n.arguments.findLast(isFunction) : null
            let id = outer
            if (about && words(n.arguments[0]) !== null) { named.set(about, null); id = note(own + words(n.arguments[0]), about, n, { kind: 'case' }) }
            else if (f && name && !named.has(f) && (!inObject(n) || used.has(n))) id = note((outer === own ? own : outer + '.') + (ts.isClassLike(n.parent) && n.parent.name ? n.parent.name.text + '.' : '') + name, f, n, {})
            go(n, id)
        })
        go(file, own)
    }
    const homeOf = node => { for (let n = node; n; n = n.parent) if (named.get(n)) return named.get(n) }

    // --- who uses whom, which way, and which page ----------------------------------------------------------------------
    const modules = Object.fromEntries(files.map(f => [rel(f.fileName), { kind: kindOf(f.fileName), lines: f.text.trimEnd().split('\n').length, imports: [], later: [] }]))
    const known = f => f && existsSync(f) && modules[rel(f)] ? rel(f) : null
    /** The functions that hand one of their own words to goto: a test that calls one of them opens a page too. page and v are the browser's page in these tests, and never an address. */
    const openers = new Set(), given = n => { const all = []; const look = x => { if (ts.isIdentifier(x)) all.push(x); ts.forEachChild(x, look) }; look(n); return all }
    const opens = call => (ts.isPropertyAccessExpression(call.expression) && call.expression.name.text === 'goto') || (ts.isIdentifier(call.expression) && made(call.expression).some(d => openers.has(functionOf(d))))
    for (let before = -1; before !== openers.size;) { before = openers.size; for (const file of files) if (kindOf(file.fileName) === 'test') walk(file, n => { if (ts.isCallExpression(n) && opens(n)) for (const x of n.arguments.flatMap(given)) for (const d of made(x)) if (ts.isParameter(d) && isFunction(d.parent) && functions[named.get(d.parent)]?.kind !== 'case' && !['page', 'v'].includes(d.name.text)) openers.add(d.parent) }) }
    /** What an expression can be, as far as the code says it: '…' stands for what it does not say. */
    const texts = (n, deep = 0) => {
        const next = x => texts(x, deep + 1), each = (a, b) => a.flatMap(x => b.map(y => (x + y).replace(/……+/g, '…')))
        if (!n || deep > 8) return ['…']
        if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) return [n.text]
        if (ts.isParenthesizedExpression(n)) return next(n.expression)
        if (ts.isTemplateExpression(n)) return n.templateSpans.reduce((all, s) => each(each(all, next(s.expression)), [s.literal.text]), [n.head.text])
        if (ts.isBinaryExpression(n) && n.operatorToken.kind === K.PlusToken) return each(next(n.left), next(n.right))
        if (ts.isConditionalExpression(n)) return [...next(n.whenTrue), ...next(n.whenFalse)]
        if (ts.isCallExpression(n) && ts.isIdentifier(n.expression)) { const f = made(n.expression).map(functionOf).find(Boolean); return f?.body && !ts.isBlock(f.body) ? next(f.body) : ['…'] }
        if (ts.isIdentifier(n)) for (const d of made(n)) if (ts.isVariableDeclaration(d) && d.parent.flags & ts.NodeFlags.Const) {
            if (d.initializer) return next(d.initializer)
            if (ts.isForOfStatement(d.parent.parent)) { let list = d.parent.parent.expression; if (ts.isIdentifier(list)) list = made(list).find(ts.isVariableDeclaration)?.initializer; if (list && ts.isArrayLiteralExpression(list)) return list.elements.flatMap(next) }
        }
        return ['…']
    }
    /** The pages that an address leads to: one when the code says it, several when a piece of it is not known. */
    const pagesAt = s => { const at = s.replace(/^…(?=\/)/, '').replace(/^https?:\/\/[^/]+/, '').replace(/[#?].*$/s, ''); if (!/^\/([\w….-]+\/)*$|^\/([\w….-]+\/)*…$/.test(at) || !/\w|^\/$/.test(at)) return []; const like = new RegExp('^' + at.replace(/[.]/g, '\\.').replace(/…/g, '[^/]*') + '/?$'); return Object.keys(pages).filter(p => at.includes('…') ? like.test(p) && p !== '/' : p === at) }
    const unknown = []                                                         // a call that opens some page, and the function that it calls: toSend(page, '#...') opens /send/ whatever comes after
    for (const file of files) {
        const me = modules[rel(file.fileName)]
        walk(file, n => {
            const home = functions[homeOf(n)]
            if (isBranch(n)) home.ways++
            if ((ts.isImportDeclaration(n) || ts.isExportDeclaration(n)) && n.moduleSpecifier) { const to = known(find(n.moduleSpecifier.text, file.fileName)); if (to) me.imports.push(to) }
            if (ts.isCallExpression(n) && n.expression.kind === K.ImportKeyword) {
                const [a] = n.arguments, to = words(a), hole = ts.isTemplateExpression(a) && a.templateSpans.length === 1 ? a.templateSpans[0].expression : null
                if (hole && ts.isPropertyAccessExpression(hole) && hole.expression.name?.text === 'dataset') me.byAttribute = { attribute: 'data-' + hole.name.text.replace(/[A-Z]/g, c => '-' + c.toLowerCase()), module: path.posix.join(path.posix.dirname(rel(file.fileName)), to.replace('…', '*')) }
                else if (to !== null && !to.includes('…')) { const f = known(find(to, file.fileName)); if (f) me.later.push(f) }
                else if (me.kind === 'site') skip(n, 'imports a module whose name is not in the code')
            }
            if (ts.isIdentifier(n) && !ts.isImportSpecifier(n.parent) && !ts.isExportSpecifier(n.parent) && !ts.isImportClause(n.parent)) for (const d of made(n)) {
                const f = d.name !== n && functionOf(d), id = f && named.get(f)
                if (id && functions[id] !== home) home.uses.add(id)
            }
            if (me.kind === 'test' && ts.isCallExpression(n) && opens(n)) {
                const said = n.arguments.flatMap(a => texts(a)), sure = said.filter(s => !pagesAt(s)[1]).flatMap(pagesAt), maybe = said.filter(s => pagesAt(s)[1]).flatMap(pagesAt)
                sure.forEach(p => home.opens.add(p)); maybe.forEach(p => home.mayOpen.add(p))
                if (!sure.length && !maybe.length && !said.includes('about:blank') && !n.arguments.flatMap(given).some(x => made(x).some(d => ts.isParameter(d) && openers.has(d.parent)))) unknown.push([n, ts.isIdentifier(n.expression) ? made(n.expression).map(d => named.get(functionOf(d))).filter(Boolean) : []])
            }
        })
        functions[rel(file.fileName) + '#'].lines = me.lines - [...named].filter(([node, id]) => id && node !== file && node.getSourceFile() === file && homeOf(node.parent) === rel(file.fileName) + '#').reduce((n, [, id]) => n + functions[id].lines, 0)
        me.imports = [...new Set(me.imports)].sort(); me.later = [...new Set(me.later)].sort(); if (!me.later.length) delete me.later
    }
    for (const [n, calls] of unknown) if (!calls.some(id => functions[id].opens.size)) skip(n, 'opens an address that is not in the code')
    for (const [address, page] of Object.entries(pages)) for (const src of [...page.modules]) {
        const by = modules[src]?.byAttribute, to = by && marks[address][by.attribute] && by.module.replace('*', marks[address][by.attribute])
        if (to && modules[to]) page.modules.push(to)
    }
    for (const f of Object.values(functions)) { f.mayOpen = f.mayOpen.difference(f.opens); for (const k of ['uses', 'opens', 'mayOpen']) f[k] = [...f[k]].sort(); for (const k of ['uses', 'opens', 'mayOpen']) if (!f[k].length) delete f[k] }
    const { version } = JSON.parse(text(path.join(root, 'tools/version.json')))
    const alike = {}                                                            // where the name of something that nobody uses stands as a word, because code can take a function by its name
    const spoken = files.flatMap(file => { const all = []; walk(file, n => { const w = words(n); if (w) all.push([w, `${rel(file.fileName)}:${lineOf(file, n.getStart())}`]) }); return all }).sort((a, b) => a[1] < b[1] ? -1 : 1)
    const usedAt = new Set(Object.entries(functions).filter(([id]) => modules[id.split('#')[0]].kind === 'site').flatMap(([, f]) => f.uses ?? []))
    for (const id of Object.keys(functions)) { const name = id.split('#')[1]; if (!name || name.includes('.') || usedAt.has(id) || functions[id].kind) continue; const hit = spoken.find(([w, at]) => w === name && !at.startsWith('tests/')); if (hit) alike[id] = hit[1] }
    for (const [id, at] of Object.entries(alike)) functions[id].namedAt = at
    return { schema: 'send-code-map/v1', version, parser: 'typescript ' + ts.version, pages: sorted(pages), parts: sorted(parts), modules: sorted(modules), functions: sorted(functions), notFollowed: notFollowed.sort() }
}

/** For the file: without what can be worked out. whole gives it back. */
export const light = map => ({ ...map, functions: Object.fromEntries(Object.entries(map.functions).map(([id, { uses, ways, ...f }]) => { const own = id.split('#')[0] + '#'; return [id, { ...f, ...(ways > 1 && { ways }), ...(uses && { uses: uses.map(u => u.startsWith(own) ? u.slice(own.length - 1) : u) }) }] })) })
export const whole = map => ({ ...map, functions: Object.fromEntries(Object.entries(map.functions).map(([id, f]) => [id, { ways: 1, ...f, ...(f.uses && { uses: f.uses.map(u => u.startsWith('#') ? id.split('#')[0] + u : u) }) }])) })

/** Everything that can be reached from some starting points. next: what is one step away. */
export function reach(from, next) { const seen = new Set(from), todo = [...seen]; while (todo.length) for (const n of next(todo.pop()) ?? []) if (!seen.has(n)) { seen.add(n); todo.push(n) } return seen }

/** The questions that a reader has first. Each answer is a list, the most striking first. */
export function standsOut(map) {
    const { modules, functions, pages, parts } = map, kind = id => modules[id.split('#')[0]].kind, all = Object.entries(functions).map(([id, f]) => ({ id, ...f })), site = all.filter(f => kind(f.id) === 'site')
    const usedBy = {}; for (const f of all) for (const u of f.uses ?? []) (usedBy[u] ??= []).push(f.id)
    const users = id => (usedBy[id] ?? []).filter(u => u !== id && !u.startsWith(id + '.')), next = m => [...modules[m].imports, ...modules[m].later ?? []]
    const loaded = reach(Object.values(pages).flatMap(p => p.modules).filter(m => modules[m]), next)
    const opened = reach(all.filter(f => kind(f.id) === 'test').map(f => f.id), id => functions[id].uses), seen = new Set([...opened].flatMap(id => [...functions[id].opens ?? [], ...functions[id].mayOpen ?? []]))
    const own = p => pages[p].modules.filter(m => modules[m] && Object.values(pages).filter(q => q.modules.includes(m)).length < Object.keys(pages).length / 2)
    const main = site.filter(f => !f.id.endsWith('#'))
    return {
        longest: main.toSorted((a, b) => b.lines - a.lines || (a.id < b.id ? -1 : 1)).slice(0, 10),
        ways: main.toSorted((a, b) => b.ways - a.ways || (a.id < b.id ? -1 : 1)).slice(0, 10),
        busy: Object.keys(modules).filter(m => modules[m].kind === 'site').map(id => ({ id, knows: next(id).length, known: Object.keys(modules).filter(m => modules[m].kind === 'site' && next(m).includes(id)).length })).toSorted((a, b) => b.knows - a.knows || b.known - a.known || (a.id < b.id ? -1 : 1)).slice(0, 10),
        nobody: main.filter(f => !users(f.id).length && !f.namedAt && !f.id.endsWith('constructor')), byName: main.filter(f => f.namedAt), onlyTests: main.filter(f => users(f.id).length && !f.namedAt && users(f.id).every(u => kind(u) !== 'site')),
        notLoaded: Object.keys(modules).filter(m => modules[m].kind === 'site' && !loaded.has(m)), noPage: Object.keys(parts).filter(p => !Object.values(pages).some(x => x.parts.includes(p))),
        notOpened: Object.keys(pages).filter(p => own(p).length && !seen.has(p)),
    }
}

function report(map, commit) {
    const s = standsOut(map), { functions, modules, pages, parts } = map, at = id => { const f = functions[id], [file, name] = id.split('#'); const place = `\`${file.replace('website/assets/', '')}:${f.at}\``; return `**${name}**, ${commit ? `[${place}](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/${commit}/${file}#L${f.at})` : place}` }
    const table = (head, rows) => [`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...rows.map(r => `| ${r.join(' | ')} |`)].join('\n'), list = (items, none = 'None') => items.length ? items.map(x => '- ' + x).join('\n') : none
    const count = k => Object.values(modules).filter(m => m.kind === k).length
    return `# What stands out in the code of Send ${map.version}

Made by \`read-code.mjs\`. Do not edit. **A number is a reason to look, and not a reason to change.**

${Object.keys(pages).length} pages, ${Object.keys(parts).length} parts, ${count('site')} modules of the site, ${count('build')} that build it, ${count('test')} of tests, ${Object.keys(functions).filter(f => !f.endsWith('#') && functions[f].kind !== 'case').length} functions with a name, ${Object.values(functions).filter(f => f.kind === 'case').length} tests with a name.

## The longest functions

${table(['Function', 'Lines', 'Ways through it'], s.longest.map(f => [at(f.id), f.lines, f.ways]))}

## The most ways through

One more for each if, loop, case, catch, ? :, and, or. A function inside another with a name of its own is counted by itself.

${table(['Function', 'Ways through it', 'Lines'], s.ways.map(f => [at(f.id), f.ways, f.lines]))}

## Modules that know the most others

${table(['Module', 'Knows', 'Is known by'], s.busy.map(m => [`\`${m.id.replace('website/assets/', '')}\``, m.knows, m.known]))}

## Functions that nobody uses by name

${list(s.nobody.map(f => at(f.id)))}

## Functions that are taken by a name in quotation marks

Used, most likely. The parser cannot follow it.

${list(s.byName.map(f => `${at(f.id)}, see \`${f.namedAt}\``))}

## Functions that only tests or the build use

${list(s.onlyTests.map(f => at(f.id)))}

## Modules that no page loads

${list(s.notLoaded.map(m => `\`${m}\``))}

## Parts that are on no page

${list(s.noPage)}

## Pages with code of their own that no test opens by its address

A test that comes there by a link is not seen here.

${list(s.notOpened)}

## What the parser could not follow

${map.notFollowed.length} places, listed in \`code.json\` under \`notFollowed\`.
`
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const { values: { check, commit }, positionals: [site, out] } = parseArgs({ allowPositionals: true, options: { check: { type: 'boolean' }, commit: { type: 'string' } } }); if (!out) { console.error('node read-code.mjs SITE OUT [--commit ID] [--check]'); process.exit(2) }
    const map = readCode(site), files = { 'code.json': JSON.stringify(light(map)).replace(/("(?:pages|parts|modules|functions|notFollowed)":[{[])/g, '\n$1').replace(/(?<=[}\]"]),(?="[^"]+":\{)/g, ',\n') + '\n', 'stands-out.md': report(map, commit) }
    JSON.parse(files['code.json']); mkdirSync(out, { recursive: true })
    for (const [name, body] of Object.entries(files)) {
        const f = path.join(out, name)
        if (!check) writeFileSync(f, body); else if (!existsSync(f) || readFileSync(f, 'utf8') !== body) { console.error('Old: ' + name + '. Make it again.'); process.exitCode = 1 }
    }
    console.log(`${Object.keys(map.functions).length} functions in ${Object.keys(map.modules).length} modules, ${Math.round(files['code.json'].length / 1024)} KB`)
}
