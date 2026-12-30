"""The thirty questions of cl-2.send.conductor against a plain search, in both languages; and do their words help other questions?
Run in www/ of a clone of SGit-AI__Website__Send: python3 -I thirty.py <questions.json>"""
import contextlib, html, io, json, pathlib, re, runpy, sys
Q = json.load(open(sys.argv[1], encoding='utf-8'))['questions']
with contextlib.redirect_stdout(io.StringIO()): F = runpy.run_path(str(pathlib.Path(__file__).with_name('find.py')))
rank, few, mine, OUT = F['rank'], F['few'], F['EN'], F['OUT']
def portuguese():
    for f in sorted(pathlib.Path('pt').rglob('index.html')):
        t = f.read_text(encoding='utf-8'); url = '/' + f.parent.as_posix() + '/'
        if url[3:].startswith(OUT) or url.startswith('/pt/admin/'): continue
        title = html.unescape(re.sub('<[^>]+>', '', (re.search(r'(?s)<h1[^>]*>(.*?)</h1>', t) or [0, ''])[1])); d = re.search(r'<meta name="description" content="([^"]*)"', t)
        yield url, title, html.unescape(d[1]) if d else '', [], ''
def score(name, pages, asked):
    r = [(rank(pages, q, 'short'), w) for q, w in asked]; print(f"{name}: first {sum(x[:1] != [] and x[0] in w for x, w in r)}/{len(r)}, first three {sum(any(u in w for u in x[:3]) for x, w in r)}/{len(r)}")
pt = list(portuguese())
en_q = [(q['question']['en'], [q['en']['page']]) for q in Q if q['en'].get('page')]; pt_q = [(q['question']['pt'], [q['pt']['page']]) for q in Q if q['pt'].get('page')]
print(len(few), 'pages in English,', len(pt), 'in Portuguese')
score('The thirty, English', few, en_q); score('The thirty, Portuguese', pt, pt_q); score('My sixteen', few, mine)
more = {}
for q in Q:
    if q['en'].get('page'): more[q['en']['page']] = more.get(q['en']['page'], '') + ' ' + q['question']['en']
score('My sixteen, with the words of the thirty added to the pages', [(u, t, d + ' ' + more.get(u, ''), h, b) for u, t, d, h, b in few], mine)
missing = [p for _, (p,) in en_q if p not in {x[0] for x in few}]; print('pages of answers that the shorter list leaves out:', missing)
