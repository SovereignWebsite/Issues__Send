#!/usr/bin/env python3
"""make.py: the pages of the documentation, drawn from the walks (Issues__Send #1324).

  python3 make.py DATA SCREENS OUT [--one-file]

DATA     walks/data of cl-2.send.crm: one JSON for each workflow
SCREENS  the folder with the screens of the walks, outside Git
OUT      a folder outside Git: index.html, one page for each workflow, and screens/ as WebP
--one-file  all of it in one HTML file to look at, with the screens inside

A workflow with "hold" in workflows.json gets no page; --held makes it too, to look at.
With SCREENS_AT=<address> the pages take the screens from there (the vault), and none is written.
The program refuses when a screen is missing or is not the one of the data. It needs Pillow for the screens."""
import base64, datetime, hashlib, html, io, json, os, re, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
args = [a for a in sys.argv[1:] if not a.startswith('--')]; ONE = '--one-file' in sys.argv; AT = os.environ.get('SCREENS_AT', '').rstrip('/')
if len(args) != 3: sys.exit(__doc__)
DATA, SCREENS, OUT = map(Path, args); OUT.mkdir(parents=True, exist_ok=True)
if not AT and subprocess.run(['git', '-C', OUT, 'rev-parse', '--git-dir'], capture_output=True).returncode == 0: sys.exit(f'{OUT} is inside a Git repository. No screen goes into Git: give another folder')
LIST = json.loads((HERE / 'workflows.json').read_text()); CSS = (HERE / 'docs.css').read_text()
STATES = {'works': ('Works', 'A program walked it from start to end on this version, at the size of a phone'), 'trial': ('On trial', 'It is there, and can still change or fail'), 'not yet': ('Not yet', 'Send cannot do this today'), None: ('Page to come', 'We have not walked it yet, so we claim nothing')}
CLASS = {'works': 'works', 'trial': 'trial', 'not yet': 'notyet', None: 'tocome'}

def text(t):
    """Words for the page: safe, with curly quotes, and the addresses of Send in one piece."""
    t = re.sub(r'"([^"]*)"', r'“\1”', t); t = re.sub(r'(?:https://)?send\.sgit\.ai(?:/[a-z/-]*[a-z]/?)?', lambda m: f'<b class="at{" long" if len(m[0]) > 24 else ""}">' + (m[0].replace('/', '/<wbr>').replace('/<wbr>/<wbr>', '//') if len(m[0]) > 24 else m[0]) + '</b>', html.escape(t, quote=False))
    return re.sub(r'\b([a-z0-9]+(?:-[a-z0-9]+)+\.(?:png|jpg|pdf|webp))\b', r'<span class="name">\1</span>', t)
day = lambda d: '{0.day} {0:%B} {0.year}'.format(datetime.date.fromisoformat(d))
badge = lambda state: f'<span class="state {CLASS[state]}">{STATES[state][0]}</span>'
link = lambda wid: f'#{wid}' if ONE else f'{wid}.html'
home = '#docs' if ONE else 'index.html'

def screen(s):
    """The address of a screen, checked against the walk, and made smaller once."""
    src = SCREENS / s['file']
    if AT: return f"{AT}/{src.stem}.webp"
    if not src.exists(): sys.exit(f'The screen {src} is missing: run the walk again')
    raw = src.read_bytes()
    if hashlib.sha256(raw).hexdigest() != s['sha256']: sys.exit(f'{src.name} is not the screen of this data: run the walk again, and take its data too')
    from PIL import Image
    i = Image.open(io.BytesIO(raw)).convert('RGB').resize((s['width'] * 2, s['height'] * 2), Image.LANCZOS); b = io.BytesIO(); i.save(b, 'WEBP', quality=80, method=6)
    if ONE: return 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()
    (OUT / 'screens').mkdir(exist_ok=True); (OUT / 'screens' / f'{src.stem}.webp').write_bytes(b.getvalue()); return f'screens/{src.stem}.webp'

def say(s, n):
    num = f'<span class="n" aria-hidden="true">{n}</span>' if n else ''
    return f'<div class="say">{num}<h3>{f"<span class=vh>Step {n}: </span>" if n else ""}{text(s["title"])}</h3><p>{text(s["text"])}</p></div>'

def step(wid, s, n, first):
    """One step: what to do, and the screen with a ring around what one presses. On a phone only that part of the screen shows, and a tick shows the rest."""
    if 'screen' not in s:
        says = f'<blockquote>{text(s["says"])}</blockquote>' if s.get('says') else ''
        return f'''<li class="step" id="{wid}-step-{s["no"]}">{say(s, n)}<div class="off-page"><p>{text(s["where"][0].upper() + s["where"][1:])}. This is not on a page of Send, so there is no screen.</p>{says}</div></li>'''
    v, p = s['screen'], s.get('press'); w, h = v['width'], v['height']; PART = 330; ring = cut = ''; top = None
    if p:
        b = p['box']; pad = 6; ring = f'<span class="ring" style="left:{(b["x"]-pad)/w:.2%};top:{(b["y"]-pad)/h:.2%};width:{(b["width"]+2*pad)/w:.2%};height:{(b["height"]+2*pad)/h:.2%}"></span>'
        top = max(0, min(h - PART, round(b['y'] + b['height'] / 2 - PART * .62)))
        cut = f'<input type="checkbox" id="{wid}-{s["no"]}-all" class="all"><label for="{wid}-{s["no"]}-all">Show the whole screen<span class="vh"> of step {n}</span></label>' if n else ''
    alt = f'The screen: {s["title"]}' + (f'. A ring is around “{p["words"]}”' if p else '')
    style = f' style="--top:{-top/w:.2%}"' if cut else ''
    return f'''<li class="step" id="{wid}-step-{s["no"]}">{say(s, n)}
<div class="shot{' part' if cut else ''}"{style}>{cut}<div class="frame"><div class="in"><img src="{screen(v)}" width="{w}" height="{h}" alt="{html.escape(re.sub(r'"([^"]*)"', r'“\1”', alt))}"{'' if first else ' loading="lazy"'}>{ring}</div></div></div></li>'''

def page(w, d, after):
    """One workflow. Steps of two people: a part at each change, counted through. When every step has a part: other ways, each counted from 1. A part where nothing is pressed is not counted."""
    wid, steps = w['id'], d['steps']; ways = all('part' in s for s in steps); parts = []
    for s in steps:
        name = s.get('part') or {'you': 'What you do', 'friend': 'What your friend does'}[s['who']]
        if not parts or parts[-1][0] != name: parts.append((name, []))
        parts[-1][1].append(s)
    body = []; n = 0; first = True; spans = []; names = []
    for i, (name, ss) in enumerate(parts):
        if ways: n = 0
        counted = 'part' not in ss[0] or any('press' in s for s in ss); out = []; begin = n + 1
        for s in ss:
            n += counted; out.append(step(wid, s, n if counted else 0, first)); first = False
        who = '' if 'part' in ss[0] else ' ' + ss[0]['who']; spans.append((f'step {n}' if begin == n else f'steps {begin} to {n}') if counted else 'what to do')
        name += ', again' if not ways and any(p[0] == name for p in parts[:i]) else ''; names.append(name)
        body.append(f'<section class="who{who}" id="{wid}-part-{i+1}"><h2>{text(name)}</h2><ol class="steps">{"".join(out)}</ol></section>')
    jump = ''.join(f'<li><a href="#{wid}-part-{i+1}"><b>{text(a)}</b><span>{b}</span></a></li>' for i, (a, b) in enumerate(zip(names, spans))); also = ' '.join(x.rstrip('.') + '.' for x in d['also'])
    near = ''.join(f'<li><a href="{link(i)}"><span>{text(when)}</span><b>{text(walked[i]["title"])}</b></a></li>' for i, when in w['see'] if i in walked)
    near = f'<section class="near"><h2>Or did you want…</h2><ul>{near}</ul></section>' if near else ''
    more = f'<p class="next"><a href="{link(after["id"])}"><span>Next</span><b>{text(after["title"])}</b></a></p>' if after else ''
    return f'''<p class="back"><a href="{home}">All the pages</a></p>
<h1>{text(d["title"])}</h1><p class="lead">{text(w["line"])}.</p>
<p class="facts">{badge(d["state"])}<span>{text(d["version"])}, {day(d["day"])}</span></p>{f'<p class="mind">{text(also)}</p>' if w.get("mind") else ""}
<div class="need"><h2>What you need</h2><p>{text(d["needs"])}.</p></div>
<nav aria-label="On this page"><h2>{w["ask"] if ways else "On this page"}</h2><ul class="jump">{jump}</ul></nav>
{"".join(body)}
<section class="know"><h2>Good to know</h2><ul>{"".join(f"<li>{text(x)}</li>" for x in d["limits"])}</ul></section>
<p class="go"><a class="button" href="https://send.sgit.ai{next(s["page"] for s in steps if s.get("page"))}">{"Open it now" if ways else "Try it now"}</a></p>{near}{more}
<p class="small">The screens are real. A program took them on {day(d["day"])}, on a copy of {text(d["version"])}, with made-up people and files.{' Keys and links are covered.' if w.get('covered') else ''} Tried: {text(d["tried"])}.{" " + text(also) if also and not w.get("mind") else ""}</p>'''

walked = {f.stem: json.loads(f.read_text()) for f in sorted(DATA.glob('*.json'))}
every = [LIST['first']] + [w for g in LIST['groups'] for w in g['list']]; known = {w['id'] for w in every}
if set(walked) - known: sys.exit(f'Not in workflows.json: {sorted(set(walked) - known)}')
for w in every:          # a link to a page that is not there yet is left out; one to a page that nobody knows stops here
    if not w.get('see') or any(i not in known or i == w['id'] for i, _ in w['see']): sys.exit(f'{w["id"]}: "see" in workflows.json names no page, itself, or one that is not in the list')
held = [w['id'] for w in every if w.get('hold') and w['id'] in walked and '--held' not in sys.argv]
for i in held: del walked[i]; print(f'{i}: no page yet, {next(w for w in every if w["id"] == i)["hold"]}')
for w in every:
    if w.get('covered') and w['id'] in walked and not any(s.get('screen', {}).get('covered') for s in walked[w['id']]['steps']): sys.exit(f'{w["id"]}: no key is covered on its screens. Take the walks of commit d4d5d26b or later')
for i, d in walked.items():
    if d['state'] not in STATES: sys.exit(f'{i}: the state of its walk is "{d["state"]}", so there is no page to draw. Run the walk again')

def row(w, tag='h3', cls='row'):
    d = walked.get(w['id']); inside = f'<{tag}>{text((d or w)["title"])}</{tag}><p>{text(w["line"])}</p>{badge(d["state"] if d else None)}'
    return f'<a class="{cls}" href="{link(w["id"])}">{inside}</a>' if d else f'<div class="{cls} off">{inside}</div>'
used = {walked[w['id']]['state'] if w['id'] in walked else None for w in every}; latest = max(walked.values(), key=lambda d: d['day'])
index = f'''<h1>How do I…?</h1><p class="lead">Each page shows one thing that you can do with <b class="at">send.sgit.ai</b>, press by press, with the real screens.</p>
<div class="first"><p>Did somebody send you something?</p>{row(LIST["first"], "h2", "row big")}</div>
{"".join(f'<section><h2>{text(g["title"])}</h2><div class="rows">{"".join(row(w) for w in g["list"])}</div></section>' for g in LIST["groups"])}
<section class="know"><h2>What the signs mean</h2><dl>{"".join(f"<div><dt>{badge(s)}</dt><dd>{STATES[s][1]}.</dd></div>" for s in STATES if s in used or s)}</dl></section>
<p class="small">{len(walked)} of {len(every)} pages are there. Version {latest["version"]}, {day(latest["day"])}.</p>'''

def whole(title, main): return f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{html.escape(title)} - SGit Send, how to</title>
<style>{CSS}</style></head><body><a class="skip" href="#main">Go to the page</a><header><a href="{home}"><b>SGit Send</b> how to</a><a href="https://send.sgit.ai/">Go to Send</a></header>
<main id="main">{main}</main></body></html>'''
there = [w for w in every if w['id'] in walked]; after = lambda w: there[(there.index(w) + 1) % len(there)] if len(there) > 1 else None
pages = {w['id']: page(w, walked[w['id']], after(w)) for w in there}
if ONE:
    (OUT / 'docs.html').write_text(whole('How do I', f'<div class="page" id="docs">{index}</div>' + ''.join(f'<div class="page" id="{i}">{p}</div>' for i, p in pages.items()))); print(OUT / 'docs.html', (OUT / 'docs.html').stat().st_size // 1024, 'KB')
else:
    (OUT / 'index.html').write_text(whole('How do I', index))
    for w in there: (OUT / f'{w["id"]}.html').write_text(whole(walked[w['id']]['title'], pages[w['id']]))
    print(OUT, len(pages) + 1, 'pages')
