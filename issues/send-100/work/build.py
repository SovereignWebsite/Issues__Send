"""Build a local guide from public styles or a directory of checked CSS files."""
import argparse, html, re, subprocess
from pathlib import Path
from datetime import datetime, timezone

site = 'https://send.sgit.ai/assets/'
sources = {
    'themes.css': site + 'themes.css',
    'site.css': site + 'site.css',
    'product.css': site + 'product.css',
    'secret.css': site + 'secret/secret.css',
    'storyboard.css': 'https://api.storyboards.sgit.ai/v0/v0.1/v0.1.0/storyboard.css'
}

def build(folder):
    styles, links = [], []
    for name, url in sources.items():
        css = (folder/name).read_text(encoding='utf8') if folder else subprocess.check_output(
            ['curl','-q','--fail','--silent','--show-error','--max-time','30',url]).decode()
        if '{' not in css or re.search(r'</?style|@import|url\s*\(|</?html|data:',css,re.I):
            raise ValueError(f'Check {name} before including it')
        styles.append(f'<style data-source="{name}">{css}</style>')
        links.append(f'<a href="{html.escape(url)}">{name}</a>')
    template = Path(__file__).with_name('guide.html').read_text(encoding='utf8')
    stamp = datetime.now(timezone.utc).strftime('%d %B %Y')
    source = 'Local styles' if folder else 'Public styles'
    output = template.replace('<!--styles-->', '\n'.join(styles)).replace('<!--links-->', ' · '.join(links))
    Path('index.html').write_text(output.replace('<!--stamp-->',source+' · '+stamp),encoding='utf8')

if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--assets',type=Path, help='Directory containing the five stylesheets by filename')
    build(parser.parse_args().assets)
