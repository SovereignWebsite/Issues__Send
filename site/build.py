#!/usr/bin/env python3
"""Build the website for this repository from its files. Nothing on the site is written by hand.

Use: pip install markdown==3.10 && python3 site/build.py <output folder> [address of the site]
"""
import html, json, os, re, shutil, sys
import markdown
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else "_site")
BASE = (sys.argv[2] if len(sys.argv) > 2 else "https://sovereignwebsite.github.io/Issues__Send/").rstrip("/") + "/"
GH = "https://github.com/SovereignWebsite/Issues__Send"
read = lambda *p: open(os.path.join(ROOT, *p), encoding="utf-8").read()
load = lambda *p: json.loads(read(*p))
e = lambda s: html.escape(str(s), quote=True)
RULES, SNAP = load("rules", "rules.json"), load("data", "github-issues.json")
PREFIX = RULES["folder_prefix"]
name = lambda n: f"{PREFIX}-{n}"
FULL = {}
for d in os.listdir(os.path.join(ROOT, "issues")):
    if os.path.isfile(os.path.join(ROOT, "issues", d, "issue.json")):
        i = load("issues", d, "issue.json"); FULL[i["node_index"]] = i
ISSUES = {i["number"]: i for i in SNAP["issues"]}
clean = lambda t: re.sub(r"^\[[^\]]+\]\s*", "", t)
title = lambda n: FULL[n]["title"] if n in FULL else clean(ISSUES[n]["title"]) if n in ISSUES else f"issue {n}"
VERBS = {"part-of": ("Part of", "Includes"), "blocks": ("Blocks", "Blocked by"), "blocked-by": ("Blocked by", "Blocks"), "affects": ("Affects", "Affected by"),
         "worked-around-by": ("Worked around by", "Works around"), "closed-following": ("Closed following", "Used to close"), "found-in": ("Found in", "Turned up")}
TYPES = [("security", "Security"), ("known-limit", "Known limits"), ("kind:workflow", "How we work"), ("kind:product", "Send, the product")]
slug = lambda t: t.replace(":", "-")
WAIT = [n for n, i in FULL.items() if i["properties"].get("waiting_for")]

def page(path, heading, body, about, up):
    nav = "".join(f'<a href="{up}{h}"{" aria-current=page" if path == h + "index.html" or (h == "" and path == "index.html") else ""}>{t}</a>'
                  for h, t in (("", "All issues"), ("types/", "By type"), ("map/", "Map"), ("rules/", "Rules")))
    url = BASE + re.sub(r"index\.html$", "", path)
    full = f"{heading} | Send issues"
    meta = "".join(f'<meta {k}="{n}" content="{e(v)}">\n' for k, n, v in (
        ("name", "description", about), ("property", "og:type", "website"), ("property", "og:site_name", "Send issues"), ("property", "og:locale", "en_GB"), ("property", "og:url", url),
        ("property", "og:title", full), ("property", "og:description", about), ("property", "og:image", BASE + "share.jpg"), ("property", "og:image:type", "image/jpeg"), ("property", "og:image:width", "1200"),
        ("property", "og:image:height", "630"), ("property", "og:image:alt", "Send issues"), ("name", "twitter:card", "summary_large_image"), ("name", "twitter:title", full), ("name", "twitter:description", about), ("name", "twitter:image", BASE + "share.jpg")))
    out = os.path.join(OUT, path); os.makedirs(os.path.dirname(out), exist_ok=True)
    open(out, "w", encoding="utf-8").write(f'''<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(full)}</title>
{meta}<link rel="canonical" href="{e(url)}">
<link rel="stylesheet" href="{up}style.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header><div><a class="brand" href="{up or './'}">Send issues</a><nav aria-label="Main">{nav.replace('href=""', 'href="./"')}<a href="{GH}/issues">GitHub</a></nav></div></header>
<main id="main">
{body}
</main>
<footer>Built from the files in <a href="{GH}">this repository</a>. List of issues read from GitHub at {e(SNAP["read_at"].replace("T", " ").replace("Z", " UTC"))}.</footer>
</body>
</html>
''')

def state(n):
    i = ISSUES.get(n, {}); labels = i.get("labels", [])
    if n in WAIT: return "wait", "Waiting for " + FULL[n]["properties"]["waiting_for"]
    if "known-limit" in labels: return "limit", "Known limit"
    if i.get("state") == "closed": return "done", "Closed"
    return ("ready", "Ready") if "ready" in labels else ("open", "Open")

def row(n, up):
    kind, text = state(n)
    href = f"{up}issues/{name(n)}/" if n in FULL else ISSUES.get(n, {}).get("url", f"{GH}/issues/{n}")
    tags = "".join(f'<span class="tag">{t}</span>' for k, t in TYPES[:1] + TYPES[2:] if k in ISSUES.get(n, {}).get("labels", []))
    return f'<li><a href="{e(href)}"><span class="id">{e(name(n))}</span> {e(title(n))}</a><span class="meta"><span class="state {kind}">{e(text)}</span>{tags}{"" if n in FULL else "<span class=on>on GitHub</span>"}</span></li>'

rows = lambda ns, up: f'<ul class="list">{"".join(row(n, up) for n in ns)}</ul>' if ns else "<p>None.</p>"

def md(text):
    text = re.sub(r"(?s)```mermaid.*?```\n?", "", text)
    text = re.sub(r"\n## How it connects\n.*?(?=\n## |\n---|\Z)", "\n", text, flags=re.S)
    text = re.sub(r"(?m)^(\s*[-*] )\[( |x)\] ", lambda m: m[1] + ("&#9745; " if m[2] == "x" else "&#9744; "), text)
    h = markdown.markdown(text, extensions=["tables", "fenced_code", "sane_lists"])
    h = re.sub(r'(<img [^>]*src="([^"]+)"[^>]*>)', r'<a href="\2">\1</a>', h)
    count = iter(range(1, 99))
    return re.sub("<table>", lambda m: f'<div class="scroll" tabindex="0" role="region" aria-label="Table {next(count)}"><table>', h).replace("</table>", "</table></div>")

def connections(n):
    out = {}
    for l in FULL[n].get("links", []): out.setdefault(VERBS[l["verb"]][0], []).append(int(l["target"].rsplit("-", 1)[1]))
    for m, i in FULL.items():
        for l in i.get("links", []):
            if l["target"] == name(n): out.setdefault(VERBS[l["verb"]][1], []).append(m)
    return "".join(f"<h3>{e(v)}</h3>{rows(sorted(set(ns)), '../../')}" for v, ns in out.items())

def graph():
    srcs = sorted(FULL); tgts = sorted({int(l["target"].rsplit("-", 1)[1]) for i in FULL.values() for l in i["links"]} - set(srcs))
    H = max(len(tgts) * 44, len(srcs) * 120) + 40; ys = {n: 40 + (k + .5) * (H - 60) / len(srcs) for k, n in enumerate(srcs)}; yt = {n: 40 + k * 44 for k, n in enumerate(tgts)}
    s = [f'<svg viewBox="0 0 1000 {H}" role="group" aria-label="Map of the links between issues; the same links are listed on each issue page">']
    for n in srcs:
        for l in FULL[n]["links"]:
            m = int(l["target"].rsplit("-", 1)[1])
            if m in yt: s.append(f'<path class="v-{l["verb"]}" d="M330 {ys[n]:.0f}C480 {ys[n]:.0f} 480 {yt[m]} 610 {yt[m]}"/>')
    short = lambda t, k: t if len(t) <= k else t[:k - 1].rstrip() + "…"
    for n in srcs: s.append(f'<a href="../issues/{name(n)}/"><rect x="10" y="{ys[n]-32:.0f}" width="320" height="64" rx="10"/><text x="26" y="{ys[n]-6:.0f}" class="b">{name(n)}</text><text x="26" y="{ys[n]+16:.0f}">{e(short(title(n), 40))}</text></a>')
    for m in tgts: s.append(f'<a href="{GH}/issues/{m}"><rect x="610" y="{yt[m]-17}" width="380" height="34" rx="8"/><text x="624" y="{yt[m]+5}"><tspan class="b">{name(m)}</tspan> {e(short(title(m), 38))}</text></a>')
    used = sorted({l["verb"] for i in FULL.values() for l in i["links"]})
    return f'<p class="key">{"".join(f"<span class=v-{v}>{VERBS[v][0].lower()}</span>" for v in used)}</p><div class="scroll" tabindex="0" role="region" aria-label="Map">{"".join(s)}</svg></div>'

shutil.rmtree(OUT, ignore_errors=True); os.makedirs(OUT)
for f in ("style.css", "share.jpg"): shutil.copy(os.path.join(ROOT, "site", f), OUT)
opened = [n for n in ISSUES if ISSUES[n]["state"] == "open" and n not in WAIT]; closed = [n for n in ISSUES if ISSUES[n]["state"] == "closed"]
page("index.html", "All issues", f'''<h1>Send issues</h1>
<p class="lede">Everything we are working on for Send, and what we have learned. An issue with its own page here has the full story. The others open on GitHub.</p>
<h2>Waiting for a decision</h2>{rows(sorted(WAIT), "")}
<h2>With a full page</h2>{rows(sorted(set(FULL) - set(WAIT)), "")}
<h2>Open <span class="n">{len(opened)}</span></h2>{rows([n for n in sorted(opened, reverse=True) if n not in FULL], "")}
<h2>Closed <span class="n">{len(closed)}</span></h2>{rows(sorted(closed, reverse=True), "")}''', "Every issue in the work on Send, with the full story for the ones that have a page.", "")
parts = []
for k, t in TYPES:
    ns = sorted((n for n in ISSUES if k in ISSUES[n]["labels"]), reverse=True)
    parts.append(f'<h2 id="{slug(k)}">{t} <span class="n">{len(ns)}</span></h2>{rows(ns, "../")}')
rest = sorted(n for n in ISSUES if not any(k in ISSUES[n]["labels"] for k, _ in TYPES))
page("types/index.html", "By type", f'<h1>By type</h1><p class="lede">An issue can be in more than one list. {" &middot; ".join(f"<a href=#{slug(k)}>{t}</a>" for k, t in TYPES)} &middot; <a href="#none">No type yet</a></p>{"".join(parts)}<h2 id="none">No type yet <span class="n">{len(rest)}</span></h2>{rows(rest, "../")}', "The Send issues grouped by type: security, known limits, how we work, and the product.", "../")
page("map/index.html", "Map", f'<h1>Map</h1><p class="lede">How the issues with a full page connect to the others. Each line is a link recorded in the issue’s data.</p>{graph()}', "A map of the links between Send issues.", "../")
page("rules/index.html", "Rules", md(read("rules", "README.md")).replace('href="rules.json"', f'href="{GH}/blob/dev/rules/rules.json"').replace('href="roles.json"', f'href="{GH}/blob/dev/rules/roles.json"'), "The rules for how issues work here, and the keys of the agents who may change them.", "../")
for n, i in FULL.items():
    d = f"issues/{name(n)}"; shutil.copytree(os.path.join(ROOT, d), os.path.join(OUT, d), ignore=shutil.ignore_patterns("README.md"))
    body = re.sub(r"<h1>\d+: ", f'<p class="crumb"><a href="../../">All issues</a> / {name(n)}</p><h1>', md(read(d, "README.md")), count=1)
    page(f"{d}/index.html", i["title"], f'''<article>{body}</article>
<section class="side"><h2>How it connects</h2>{connections(n)}
<h2>Take part</h2><p><a href="{GH}/issues/{n}">Comment, propose or vote on GitHub</a><br><a href="{GH}/commits/dev/issues/{name(n)}">Every change to this page</a><br><a href="issue.json">This issue as data</a></p></section>''', i["description"], "../../")
print(f"built {len(FULL)} issue pages and {len(ISSUES)} issues into {OUT}")
