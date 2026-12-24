/* Navigate derived links. A page visit is not function or rule coverage. */
const by = id => document.getElementById(id);
const el = (tag, text, cls) => { const n = document.createElement(tag); if (text !== undefined)
    n.textContent = text; if (cls)
    n.className = cls; return n; };
const btn = (text, action) => { const b = el('button', text); b.type = 'button'; b.addEventListener('click', action); return b; };
const link = (label, url) => { const a = el('a', label); a.href = url; return a; };
const codeRoot = 'https://github.com/SGit-AI/SGit-AI__Website__Send/blob/dev/';
const source = (file, line) => codeRoot + file.split('/').map(encodeURIComponent).join('/') + (line ? '#L' + line : '');
const SIZE = 8;
const nodes = new Map(), edgeKeys = new Set(), incoming = new Map(), outgoing = new Map();
let level = 'story', selected = null, history = [], page = 0, backPage = 0, nextPage = 0, data;
const add = (id, type, title, desc = '', meta = {}) => { nodes.set(id, { id, type, title, desc, ...meta }); return id; };
const edge = (from, to, relation) => { const k = JSON.stringify([from, to, relation]); if (!nodes.has(from) || !nodes.has(to) || edgeKeys.has(k))
    return; const e = { from, to, relation }; edgeKeys.add(k); for (const [m, id] of [[outgoing, from], [incoming, to]]) {
    if (!m.has(id))
        m.set(id, []);
    m.get(id).push(e);
} };
const dir = file => file.slice(0, file.lastIndexOf('/'));
const fnFile = id => id.split('#')[0];
const fnName = id => id.slice(id.indexOf('#') + 1);
const idForTest = (file, line) => 'fn:' + Object.keys(data.code.functions).find(id => fnFile(id) === file && data.code.functions[id].at === line && data.code.functions[id].kind === 'case');
function makeMap({ jobs, links, code }) {
    for (const [key, s] of Object.entries(jobs.jobs))
        add('story:' + key, 'Use case', s.name, s.story, { detail: s.check, path: s.address });
    for (const [key, s] of Object.entries(jobs.jobs))
        for (const [rule, description] of Object.entries(s.rules)) {
            add('rule:' + rule, 'Proposed rule', rule, description);
            edge('story:' + key, 'rule:' + rule, 'proposes');
        }
    for (const [url, p] of Object.entries(code.pages))
        add('page:' + url, 'Page', url, p.file || 'Generated page', { file: p.file, path: url });
    for (const [name, p] of Object.entries(code.parts))
        add('part:' + name, 'Part', name, p.file, { file: p.file });
    for (const [file, m] of Object.entries(code.modules)) {
        const group = 'group:' + dir(file);
        if (!nodes.has(group))
            add(group, 'Directory', dir(file), 'Modules grouped by source directory, not a reviewed architecture boundary.');
        add('module:' + file, 'Module', file.split('/').at(-1), file, { file, metrics: [m.kind + ' module', m.lines + ' lines'] });
        edge(group, 'module:' + file, 'contains');
    }
    for (const [id, f] of Object.entries(code.functions)) {
        if (!fnName(id))
            continue;
        const file = fnFile(id);
        add('fn:' + id, f.kind === 'case' ? 'Test' : 'Function', fnName(id), file, { file, line: f.at, metrics: [f.lines + ' lines', (f.ways || 1) + ' ways through'] });
        edge('module:' + file, 'fn:' + id, 'contains');
    }
    for (const [id, f] of Object.entries(code.functions))
        for (const use of f.uses || []) {
            const target = use.startsWith('#') ? fnFile(id) + use : use;
            if (fnName(target))
                edge(fnName(id) ? 'fn:' + id : 'module:' + fnFile(id), 'fn:' + target, 'uses');
        }
    for (const [file, m] of Object.entries(code.modules)) {
        for (const p of m.imports || [])
            edge('module:' + file, 'module:' + p, 'imports');
        for (const p of m.later || [])
            edge('module:' + file, 'module:' + p, 'may import later');
    }
    for (const [url, p] of Object.entries(code.pages)) {
        for (const t of p.parts)
            edge('page:' + url, 'part:' + t, 'includes');
        for (const m of p.modules)
            edge('page:' + url, 'module:' + m, 'loads');
    }
    // Preserve the distinction between a direct page address and a possible computed address.
    for (const [id, f] of Object.entries(code.functions))
        if (f.kind === 'case') {
            for (const p of f.opens || [])
                edge('fn:' + id, 'page:' + p, 'opens page');
            for (const p of f.mayOpen || [])
                edge('fn:' + id, 'page:' + p, 'may open page');
        }
    for (const [key, r] of Object.entries(links.stories)) {
        const s = jobs.jobs[key], from = 'story:' + key;
        edge(from, 'page:' + s.address, 'shown on');
        for (const m of r.entry)
            edge(from, 'module:' + m, 'entry module');
        for (const m of r.modules)
            if (!r.entry.includes(m))
                edge(from, 'module:' + m, 'statically reachable');
        for (const [kind, refs] of Object.entries(r.tests))
            for (const [file, line] of refs)
                edge(from, idForTest(file, line), kind === 'opens' ? 'direct page visit' : 'possible page visit');
        if (r.continues)
            edge(from, 'story:' + r.continues, 'continues to');
    }
}
const matchesLevel = n => level === 'story' ? n.type === 'Use case' : level === 'architecture' ? ['Directory', 'Page', 'Part', 'Module'].includes(n.type) : ['Function', 'Test', 'Module'].includes(n.type);
function card(n, relation, action) { const b = btn(n.title, action); b.dataset.node = n.id; b.setAttribute('aria-pressed', String(n.id === selected)); b.append(el('small', [relation, n.type, n.desc && n.type !== 'Use case' ? n.desc : ''].filter(Boolean).join(' · '))); return b; }
function pager(parent, index, total, count, action) { parent.replaceChildren(); const max = Math.max(1, Math.ceil(total / count)); if (max === 1)
    return; const previous = btn('Previous', () => action(index - 1)), next = btn('Next', () => action(index + 1)); previous.disabled = index <= 0; next.disabled = index >= max - 1; parent.append(previous, el('span', `Page ${index + 1} of ${max}`), next); }
function overview() { const box = by('rv-overview'); box.replaceChildren(); if (level !== 'architecture')
    return; const grid = el('div', undefined, 'rv-overview'); for (const n of [...nodes.values()].filter(n => n.type === 'Directory')) {
    const b = btn('', () => choose(n.id));
    b.append(el('strong', String((outgoing.get(n.id) || []).length)), el('span', n.title));
    grid.append(b);
} box.append(grid); }
function renderList() { const q = by('rv-search').value.trim().toLowerCase(); const matches = [...nodes.values()].filter(n => matchesLevel(n) && `${n.title} ${n.type} ${n.desc}`.toLowerCase().includes(q)); if (level === 'architecture')
    matches.sort((a, b) => Number(b.type === 'Directory') - Number(a.type === 'Directory')); page = Math.min(page, Math.max(0, Math.ceil(matches.length / SIZE) - 1)); by('rv-count').textContent = matches.length + ' matches'; const list = by('rv-results'); list.replaceChildren(); for (const n of matches.slice(page * SIZE, (page + 1) * SIZE)) {
    const li = el('li');
    li.append(card(n, '', () => choose(n.id)));
    list.append(li);
} pager(by('rv-pages'), page, matches.length, SIZE, i => { page = i; renderList(); list.querySelector('button')?.focus(); }); }
function side(title, refs, direction, index, update) { const s = el('section'); s.append(el('h3', title + ' (' + refs.length + ')')); if (!refs.length) {
    s.append(el('p', 'No connection recorded.', 'rv-empty'));
    return s;
} const ul = el('ul', undefined, 'rv-list'); for (const e of refs.slice(index * SIZE, (index + 1) * SIZE)) {
    const n = nodes.get(e[direction]);
    const li = el('li');
    li.append(card(n, e.relation, () => choose(n.id)));
    ul.append(li);
} s.append(ul); const p = el('div', undefined, 'rv-pager'); pager(p, index, refs.length, SIZE, update); s.append(p); return s; }
function detail(focus = false) { if (!selected)
    return; const n = nodes.get(selected); by('rv-detail').hidden = false; by('rv-selected').textContent = n.title; by('rv-path').textContent = n.type; by('rv-back').disabled = !history.length; const facts = by('rv-facts'); facts.replaceChildren(); if (n.metrics) {
    const m = el('p', undefined, 'rv-fact');
    for (const v of n.metrics)
        m.append(el('span', v));
    facts.append(m);
} if (n.file)
    facts.append(link('View source' + (n.line ? ' at line ' + n.line : '') + ' (dev)', source(n.file, n.line))); if (n.path)
    facts.append(el('p', n.path)); const centre = el('section', undefined, 'rv-current'); centre.append(el('h3', 'Selected: ' + n.type), el('p', n.title), el('p', n.desc, 'rv-detail-copy')); if (n.detail)
    centre.append(el('p', 'Reader check: ' + n.detail)); if (n.type === 'Test')
    centre.append(el('p', 'A recorded visit is not proof of behaviour.', 'rv-test-note')); const priority = e => ({ 'shown on': 0, 'entry module': 1, 'direct page visit': 2, 'proposes': 3, 'opens page': 4, 'continues to': 5, 'possible page visit': 6, 'statically reachable': 9 }[e.relation] ?? 7); const prev = (incoming.get(selected) || []).slice().sort((a, b) => priority(a) - priority(b)), next = (outgoing.get(selected) || []).slice().sort((a, b) => priority(a) - priority(b)); by('rv-graph').replaceChildren(centre, side('Connected from', prev, 'from', backPage, i => { backPage = i; detail(); by('rv-selected').focus(); }), side('Connects to', next, 'to', nextPage, i => { nextPage = i; detail(); by('rv-selected').focus(); })); if (focus)
    by('rv-selected').focus(); }
function choose(id) { if (selected && id !== selected)
    history.push(selected); selected = id; backPage = nextPage = 0; renderList(); detail(true); }
async function start() { try {
    data = (await import('/admin/review/graph.mjs')).default;
    if (data.jobs.version !== data.code.version || data.links.version !== data.code.version)
        throw Error('Versions differ');
    makeMap(data);
    const { links, code } = data;
    by('rv-status').textContent = `${code.version} · ${links.direct} of ${links.total} use cases have a direct test visit · ${code.notFollowed.length} unresolved parser observations`;
    by('rv-controls').hidden = false;
    by('rv-picker').hidden = false;
    for (const b of document.querySelectorAll('[data-level]'))
        b.addEventListener('click', () => { level = b.dataset.level; page = 0; by('rv-search').value = ''; for (const other of document.querySelectorAll('[data-level]'))
            other.setAttribute('aria-pressed', String(other === b)); overview(); renderList(); });
    by('rv-search').addEventListener('input', () => { page = 0; renderList(); });
    by('rv-back').addEventListener('click', () => { if (history.length) {
        selected = history.pop();
        backPage = nextPage = 0;
        renderList();
        detail(true);
    } });
    renderList();
    selected = [...nodes.values()].find(n => n.type === 'Use case')?.id;
    detail();
}
catch (e) {
    by('rv-status').textContent = 'The review map could not be loaded. Read the text or try again after the map is rebuilt.';
} }
start();
