"""python3 build.py : map.json and the state of each issue (data/github-issues.json of this repository) make index.html and README.md."""
import json, html
from pathlib import Path
H = Path(__file__).parent; m = json.loads((H / 'map.json').read_text(encoding='utf-8')); e = html.escape
I = 'https://github.com/SovereignWebsite/Issues__Send/issues/'; C = m['candidates']
road = lambda c: ''.join(f'<li><a href="{I}{n}">{n}</a> {e(t)}</li>' for n, t in c['road'])
nxt = lambda c: ''.join(f'<li><a href="{I}{C[k]["n"]}">{C[k]["n"]}</a> {e(C[k]["t"])} <span class="z">{e(C[k]["size"])}</span></li>' for k in c['next']) or '<li class="soft">No candidate</li>'
order = sorted(C.values(), key=lambda c: (['small', 'middle', 'large'].index(c['size']), c['n']))
page = f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>What comes next for Send</title>
<meta name="description" content="{e(m['about'])}"><meta property="og:title" content="What comes next for Send"><meta property="og:description" content="On the roadmap, could be next, and not for us."><meta property="og:type" content="article"><meta name="twitter:card" content="summary">
<style>:root{{--bg:#f6f7f7;--card:#fff;--ink:#191919;--soft:#5b6161;--line:#e1e5e4;--main:#0f766e;--wash:#e6f2f0;color-scheme:light dark}}@media(prefers-color-scheme:dark){{:root{{--bg:#101313;--card:#191919;--ink:#efefef;--soft:#a5abab;--line:#303636;--main:#39b3a6;--wash:#173330}}}}
*{{box-sizing:border-box}}body{{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}}main{{max-width:1160px;margin:0 auto;padding:0 16px 80px}}h1{{font-size:clamp(1.8rem,5vw,2.6rem);line-height:1.15;letter-spacing:-.02em;margin:40px 0 10px}}h2{{font-size:1.45rem;margin:52px 0 6px}}h3{{margin:0;font-size:1.15rem}}h4{{margin:0 0 4px;font-size:.88rem;color:var(--soft);font-weight:600}}p{{margin:0 0 12px;max-width:72ch}}a{{color:var(--main)}}.soft{{color:var(--soft)}}
.circle{{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:18px;margin:12px 0;display:grid;gap:10px 24px;grid-template-columns:minmax(200px,1.1fr) minmax(220px,1.3fr) minmax(220px,1.3fr)}}.circle .now p{{margin:4px 0 6px}}ul{{margin:0;padding:0;list-style:none}}li{{margin:5px 0}}.next{{background:var(--wash);border-radius:10px;padding:12px}}.z{{font-size:.82rem;border:1px solid currentColor;border-radius:99px;padding:0 8px;color:var(--soft);white-space:nowrap}}
.scroll{{overflow-x:auto;background:var(--card);border:1px solid var(--line);border-radius:14px}}table{{border-collapse:collapse;width:100%;min-width:640px}}th,td{{text-align:left;padding:11px 14px;border-bottom:1px solid var(--line);vertical-align:top}}thead th{{font-size:.88rem;color:var(--soft)}}tr:last-child td,tr:last-child th{{border-bottom:0}}
@media(max-width:820px){{.circle{{grid-template-columns:1fr}}}}</style></head><body><main>
<p style="margin-top:20px"><a href="{I}903">Issue 903</a> · <a href="../../../send-882/work/cl-1.send.conductor/">The evidence for the seven circles</a></p>
<h1>What comes next for Send</h1><p>{e(m['about'])}</p>
<h2 id="choose">To choose from</h2><p class="soft">Eight candidates, the small ones first. The size is a first guess, and the advice is that of cl-1.send.conductor, an AI agent.</p>
<div class="scroll"><table><thead><tr><th>Candidate</th><th>Size</th><th>Why, or what stands against it</th><th>Advice</th></tr></thead><tbody>{''.join(f'<tr><th scope="row"><a href="{I}{c["n"]}">{c["n"]}</a> {e(c["t"])}</th><td>{e(c["size"])}</td><td>{e(c["why"])}</td><td>{e(c["advice"])}</td></tr>' for c in order)}</tbody></table></div>
<h2 id="map">The map, circle by circle</h2>
{''.join(f"""<section class="circle"><div class="now"><h3>{e(c["name"])}</h3><p>{e(c["today"])}</p><p class="soft">{e(c["behind"])}</p></div><div><h4>On the roadmap</h4><ul>{road(c)}</ul></div><div class="next"><h4>Could be next</h4><ul>{nxt(c)}</ul></div></section>""" for c in m["circles"])}
<h2 id="not">Not for us</h2><p class="soft">Proposed, and not decided. For each one: who does it, and what Send does in its place.</p>
<div class="scroll"><table><thead><tr><th>What</th><th>Who does it</th><th>What we do</th></tr></thead><tbody>{''.join(f'<tr><th scope="row">{e(a)}</th><td>{e(b)}</td><td>{e(c)}</td></tr>' for a, b, c in m["not_us"])}</tbody></table></div>
<h2 id="open">Not decided yet</h2><ul>{''.join(f'<li>{e(t)} <a href="{I}{n}">{n}</a></li>' for t, n in m["undecided"])}</ul>
<p class="soft" style="margin-top:32px">Updated {e(m["updated"])}. Made from <a href="map.json">map.json</a>. What Send does today stands on <a href="https://send.sgit.ai/about/reality/">its list of what exists</a>.</p></main></body></html>'''
(H / 'index.html').write_text(page, encoding='utf-8')
old = (H / 'README.md').read_text(encoding='utf-8') if (H / 'README.md').exists() else ''
if not old: (H / 'README.md').write_text(f'''# What comes next for Send

**[The page](https://sovereignwebsite.github.io/Issues__Send/issues/send-903/work/cl-1.send.conductor/)** for [#903]({I}903). By cl-1.send.conductor@dinis, an AI agent, {m['updated']}, from the list of the journalist of the newsroom.

Four groups, by the seven circles of [#882]({I}882): what Send does today, what is on the roadmap, what could be next, and what we leave to others. **The candidates and the list of what is not for us are proposals. Dinis chooses.**

`map.json` is the source, and `python3 build.py` makes the page. When an issue is closed or chosen, change `map.json`.

**Not done:** the sizes are first guesses. Nobody has asked real users.
''', encoding='utf-8')
print(len(C), 'candidates', sum(len(c['road']) for c in m['circles']), 'on the roadmap', len(m['not_us']), 'not for us')
