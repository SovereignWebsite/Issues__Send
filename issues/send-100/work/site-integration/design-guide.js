// The guide previews existing styles. It has no send, storage or network code.
const by = id => document.getElementById('dg-' + id);
const root = document.documentElement;
const guide = by('guide');
const names = new Set(), rules = [];
const add = (parent, tag, text = '') => {
    const n = document.createElement(tag);
    n.textContent = text;
    parent.append(n);
    return n;
};
const samples = ['Small labels','Supporting text','Body copy','Lead paragraph','Section title','Page title'];
function collect(sheet, source, condition = '') {
    for (const rule of sheet.cssRules) {
        if (rule.selectorText && rule.style) {
            for (const prop of rule.style) if (prop.startsWith('--sg-')) names.add(prop);
            rules.push([source + condition, rule.selectorText, rule.style.cssText]);
        } else if (rule.cssRules) {
            collect(rule, source, condition + ' ' + rule.cssText.split('{')[0].trim());
        }
    }
}
function paint() {
    const product = by('context').value === 'product';
    root.classList.toggle('product',product);
    document.getElementById('main').classList.toggle('h',product);
    by('stage').classList.toggle('h-stage',product);
    by('primary').className = product ? 'h-btn' : 'btn';
    by('secondary').className = product ? 'h-btn h-btn--two' : 'btn secondary';
    const style = getComputedStyle(root);
    const value = k => style.getPropertyValue(k).trim();
    for (const id of ['tokens','palette','type','space','pattern']) by(id).replaceChildren();
    for (const k of [...names].sort()) {
        const v = value(k);
        if (!v) continue;
        const item = add(by('tokens'),'li');
        add(item,'code',k); add(item,'span',' ' + v);
        if (k.startsWith('--sg-sp-')) {
            const line = add(by('space'),'div');
            add(line,'i').style.width = v; add(line,'span',k + ' · ' + v);
        }
    }
    for (const [index,k] of ['xs','small','base','lg','xl','xxl'].entries()) {
        const key = '--sg-fs-' + k;
        const line = add(by('type'),'div',samples[index]);
        line.style.fontSize = value(key);
        add(line,'div',key + ' · ' + value(key)).className = 'dg-sample';
    }
    for (const k of ['bg','text','accent','on-accent','border','text-muted','danger','control-border','stage','glow','cream','amber']) {
        const name = '--sg-' + k, v = value(name);
        if (!v) continue;
        const card = add(by('palette'),'li');
        card.className = 'dg-chip';
        const swatch = add(card,'i');
        swatch.setAttribute('aria-hidden','true');
        swatch.style.background = v;
        add(card,'b',name); add(card,'span',v);
    }
    const colours = product ? ['stage','glow','amber','stage-line'] : ['text','accent','border','text-muted'];
    for (let i=0;i<48;i++) add(by('pattern'),'i').style.background = value('--sg-' + colours[(i*7+Math.floor(i*i/9))%4]);
}
function setTheme(theme) {
    root.dataset.theme = theme;
    for (const b of document.querySelectorAll('[data-theme-pick]')) {
        b.setAttribute('aria-pressed',String(b.dataset.themePick === theme));
    }
}
by('context').addEventListener('change',paint);
by('theme').addEventListener('change',() => { setTheme(by('theme').value); paint(); });
// The site's own header controls can also change the current theme.
new MutationObserver(() => {
    if (['day','night'].includes(root.dataset.theme) && root.dataset.theme !== by('theme').value) {
        by('theme').value = root.dataset.theme; paint();
    }
}).observe(root,{attributes:true,attributeFilter:['data-theme']});
by('preview').addEventListener('click',() => {
    by('demo').textContent = guide.querySelector('[name=dg-choice]:checked').parentElement.textContent + '.txt';
});
by('clear').addEventListener('click',() => { by('demo').textContent = ''; });
by('validate').addEventListener('click',() => {
    const good = !!by('example').value;
    by('feedback').className = good ? 'sg-note' : 'error';
    by('feedback').textContent = good ? 'Picnic list.txt is selected.' : 'Choose a file from the list, then check again.';
    by('example').setAttribute('aria-invalid',String(!good));
    by('example').setAttribute('aria-describedby','dg-feedback');
    if (!good) by('example').focus();
});
function reset() {
    by('feedback').className = ''; by('feedback').textContent = '';
    by('example').removeAttribute('aria-invalid'); by('example').removeAttribute('aria-describedby');
}
by('example').addEventListener('change',reset);
by('remove').addEventListener('click',() => {
    by('example').selectedIndex = 0; reset(); by('feedback').className = 'sg-note';
    by('feedback').textContent = 'Selection removed.';
});
let matches = [], shown = 0, missing = [];
function more() {
    for (const [source,label,css] of matches.slice(shown,shown+12)) {
        const details = add(add(by('rules'),'li'),'details');
        add(details,'summary',label); add(details,'span',source); add(details,'code',css); shown++;
    }
    by('count').textContent = shown + ' of ' + matches.length + ' matching rules' +
        (missing.length ? ' · ' + missing.length + ' stylesheet(s) could not be read' : '');
    by('more').hidden = shown === matches.length;
}
function filter() {
    const q = by('filter').value.trim().toLowerCase();
    matches = rules.filter(row => row.join(' ').toLowerCase().includes(q));
    by('rules').replaceChildren(); shown = 0; more();
}
by('filter').addEventListener('input',filter);
by('more').addEventListener('click',more);
function start() {
    by('theme').value = root.dataset.theme === 'night' ? 'night' : 'day';
    for (const link of document.querySelectorAll('link[rel=stylesheet]')) {
        try {
            const url = new URL(link.href);
            if (url.origin !== location.origin) continue;
            if (!link.sheet) throw Error('Stylesheet unavailable');
            collect(link.sheet,url.pathname);
        } catch {
            missing.push(link.getAttribute('href'));
        }
    }
    paint(); filter();
}
if (document.readyState === 'complete') start();
else window.addEventListener('load',start,{once:true});
