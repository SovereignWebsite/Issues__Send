"""From the site root after generating the use cases and building both languages."""
from pathlib import Path
import re

for prefix, sent, sample, reminder in [
    ('', 'What you sent', 'Open an example', 'Anyone who saved a copy keeps it.'),
    ('/pt', 'O que enviaste', 'Abrir um exemplo', 'Quem guardou uma cópia fica com ela.'),
]:
    root = Path('www' + prefix)
    film = (root / 'use-cases/send-a-film/index.html').read_text(encoding='utf8')
    faq = film.split('id="help"', 1)[1].split('</section>', 1)[0]
    answers = re.findall(r'<details\b[^>]*>(.*?)</details>', faq, re.S)
    for phrase, url, label in [(reminder, '/sent/', sent), ('harbour' if not prefix else 'porto inventado', '/examples/#x-film', sample)]:
        answer, = [a for a in answers if phrase in a]
        link = f'<a href="{prefix}{url}">{label}</a>'
        if answer.count(link) != 1:
            raise ValueError(f'Expected exactly one {link} in the matching answer')
        path, _, anchor = url.partition('#')
        target = (root / path.strip('/') / 'index.html').read_text(encoding='utf8')
        if anchor and target.count(f'id="{anchor}"') != 1:
            raise ValueError('Missing or repeated sample')
    print(prefix or '/en', 'both answers passed')
