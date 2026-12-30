"""Makes ask-send.html, one file with nothing from outside: python3 -I build.py <clone of SGit-AI__Website__Send, on the branch to draw on>"""
import html, json, pathlib, re, sys
here, site = pathlib.Path(__file__).parent, pathlib.Path(sys.argv[1])
css = lambda f: f'/* website/assets/{f} */\n' + re.sub(r'url\([^)]*\)', 'none', (site / 'website/assets' / f).read_text(encoding='utf-8'))
page = (site / 'www/sent/index.html').read_text(encoding='utf-8')
header = re.search(r'(?s)<header.*?</header>', page)[0].replace('<a class="nl sign" href="/login/">User area</a>', '<a class="nl sign" href="/login/">Ana</a>').replace('sl here', 'sl').replace('href="/', 'href="https://send.sgit.ai/')
version = json.loads((site / 'www/version.json').read_text(encoding='utf-8')).get('version', '')
src = (here / 'ask-send.src.txt').read_text(encoding='utf-8')
out = src.replace('/*SITE*/', '\n'.join(css(f) for f in ('themes.css', 'site.css', 'sent.css', 'feedback/drawer.css'))).replace('<!--HEADER-->', header).replace('VERSION', version)
(here / 'ask-send.html').write_text(out, encoding='utf-8'); print(len(out), 'letters', version)
