#!/usr/bin/env python3
"""Does each answer still stand on its page? For questions.json, in English and in Portuguese.

    python3 check.py                      asks https://send.sgit.ai, one request for each page
    python3 check.py <folder>             a built copy of the site (www/), with no request

Prints the sentences that are gone, and ends with 1 when there is one. It does not judge if an answer is right."""
import html, json, os, re, sys, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__)); where = sys.argv[1] if len(sys.argv) > 1 else None; pages = {}
def text(page):
    if page not in pages:
        t = open(os.path.join(where, page.strip('/'), 'index.html'), encoding='utf-8').read() if where else urllib.request.urlopen(urllib.request.Request('https://send.sgit.ai' + page, headers={'User-Agent': 'check of answers'}), timeout=30).read().decode()
        t = re.sub(r'<(script|style|svg|template)\b.*?</\1>', ' ', t, flags=re.S)
        t = re.sub(r'<(/?(p|li|h\d|tr|div|section|details|summary|dt|dd|td|th|br|ol|ul|table))\b[^>]*>', ' ', t)          # the others, such as a link or a strong word, take no room
        pages[page] = ' '.join(html.unescape(re.sub(r'<[^>]+>', '', t)).split())
    return pages[page]
gone = n = 0
for q in json.load(open(os.path.join(HERE, 'questions.json'), encoding='utf-8'))['questions']:
    for lang in ('en', 'pt'):
        a = q[lang]
        if not a['sentence']: continue
        n += 1
        if ' '.join(a['sentence'].split()) not in text(a['page']): gone += 1; print(f"gone: {q['id']} ({lang}), {a['page']}: {a['sentence']}")
print(f'{n - gone} of {n} sentences stand on their page.'); sys.exit(1 if gone else 0)
