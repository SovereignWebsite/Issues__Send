#!/usr/bin/env python3
"""Checks the rules in README.md that a program can check. Standard library only.

  python3 check_components.py <api folder> [files of the site: uses.js, *.html]
  python3 check_components.py --self-test      the good case, the bad case, and one fault at a time

A fault names the file, the rule and what is wrong. It reads the text of the code, so it finds honest
mistakes. It does not stop someone who wants to hide one: that is what the reviews are for."""
import re, shutil, sys, tempfile
from html.parser import HTMLParser
from pathlib import Path

MAY_USE = {'core': {'core'}, 'components': {'core'}, 'blocks': {'core', 'components'}, 'pages': {'blocks', 'custom'},
           'custom': {'core', 'components', 'blocks', 'custom'}}
BASE = ('components', 'base')                                        # the one component that every part builds on
MAX_LINES = 300
IMPORT = re.compile(r'''(?:\bfrom\s*|\bimport\s*\(?\s*)(['"])([^'"]+)\1''')
REACH = re.compile(r'\bdocument\.(?!createElement\b|createTextNode\b)\w+|\bwindow\b|\b(?:parentElement|parentNode|getRootNode|closest|assignedElements|assignedNodes)\b|(?<!this)\.shadowRoot\b')
QUIET = re.compile(r'\b(?:fetch|XMLHttpRequest|WebSocket|sendBeacon|EventSource|localStorage|sessionStorage|indexedDB|caches)\b|\bconsole\.\w+')
HTML_FROM_TEXT = re.compile(r'\b(?:innerHTML|outerHTML|insertAdjacentHTML|setHTMLUnsafe|eval)\b')
SECRET = re.compile(r'\b(?:value|text|_text|passphrase|password|secret|key)\s*[:,}]')
FIXED = re.compile(r'#[0-9a-f]{3,8}\b|\b(?:rgb|hsl|hwb|lab|lch|oklab|oklch|color)a?\(|(?<![\w-])(?:white|black|red|green|blue|grey|gray|yellow|orange|purple|pink|teal|navy)(?![\w-])'
                   r'|(?<![\w.-])(?!0(?:px|rem|em)\b)\d*\.?\d+(?:px|rem|em|ch|vw|vh|pt|ms|s)\b', re.I)


def no_comments(text):
    keep_lines = lambda found: '\n' * found.group().count('\n')
    return re.sub(r'(?m)(?:^|(?<=\s))//.*$', '', re.sub(r'(?s)/\*.*?\*/', keep_lines, text))


class Markup(HTMLParser):
    """Words outside a slot, things that do not belong in markup, the elements used and the files loaded."""
    def __init__(self, text):
        super().__init__()
        self.slots, self.words, self.wrong, self.tags, self.loads, self.scripts, self._script = 0, [], [], set(), [], [], False
        self.feed(text)

    def handle_starttag(self, tag, attrs):
        given = dict(attrs)
        self.slots += tag == 'slot'
        self._script = tag == 'script'
        if '-' in tag: self.tags.add(tag)
        if tag in ('style', 'script'): self.wrong.append(f'<{tag}>')
        self.wrong += [name for name in given if name == 'style' or name.startswith('on')]
        self.words += [f'{name}="{given[name]}"' for name in ('aria-label', 'title', 'placeholder', 'alt') if given.get(name)]
        self.loads += [given[name] for name in ('src', 'href') if given.get(name) and tag in ('script', 'link')]

    def handle_endtag(self, tag):
        self.slots -= tag == 'slot'
        self._script = False

    def handle_data(self, text):
        if self._script: self.scripts.append(text)
        elif text.strip() and not self.slots: self.words.append(text.strip())


def check(api, site=()):
    api, faults = Path(api).resolve(), []
    say = lambda path, rule, what: faults.append((str(path), rule, what))
    levels = {folder.name: level for level in MAY_USE for folder in (api / level).glob('*') if folder.is_dir()}

    def uses(path, address):
        """Which (level, name, rest) an address points to; None when it is not in our folders."""
        if re.match(r'[a-z]+:|//', address): return None
        target = api / address.removeprefix('/api/') if address.startswith('/api/') else path.parent / address
        try: parts = target.resolve().relative_to(api).parts
        except ValueError: return None
        return (parts[0], parts[1], parts[2:]) if len(parts) > 2 or parts[:1] == ('core',) and len(parts) > 1 else None

    def addresses(path, text):
        if path.suffix == '.html':
            page = Markup(text)
            return page.loads + [found[1] for script in page.scripts for found in IMPORT.findall(no_comments(script))]
        return [found[1] for found in IMPORT.findall(no_comments(text))] if path.suffix == '.js' else []

    def check_uses(path, level, own, text):
        for address in addresses(path, text):
            used = uses(path, address)
            if not used: say(path, 4, f'loads {address}, which is not in our own folders'); continue
            if used[:2] == BASE or used[:2] == (level, own): continue
            if used[0] not in MAY_USE[level]: say(path, 3, f'{level} may not use {used[0]}: {address}')
            if 'latest' in used[2] and level != 'pages': say(path, 5, f'depends on latest: {address}')
        if path.suffix == '.html':
            for tag in sorted(Markup(text).tags - {own}):
                if tag in levels and levels[tag] not in MAY_USE[level]: say(path, 3, f'{level} may not use {levels[tag]}: <{tag}>')

    def check_part(folder, name, version):
        files = {kind: folder / f'{name}.{kind}' for kind in ('js', 'html', 'css')}
        there = {file.name for file in folder.iterdir()}
        if there != {file.name for file in files.values()}: say(folder, 1, f'needs exactly {name}.js, {name}.html and {name}.css; it has {", ".join(sorted(there)) or "nothing"}')
        if not re.fullmatch(r'[a-z][a-z0-9]*(-[a-z0-9]+)+', name): say(folder, 2, f'"{name}" is not lower case with a hyphen')
        text = {kind: file.read_text('utf-8') if file.exists() else '' for kind, file in files.items()}
        code, js = no_comments(text['js']), files['js']
        if code:
            for needed in ('extends SgComponent', 'static jsUrl = import.meta.url', f"customElements.get('{name}')", f"customElements.define('{name}'"):
                if needed not in code: say(js, 1, f'has no "{needed}"')
            stated = re.search(r'@version (\S+)', text['js'])
            if version and (not stated or 'v' + stated[1] != version): say(js, 5, f'the header says {stated[1] if stated else "no version"}, the folder says {version}')
            for word in ('In:', 'Out:'):
                if not re.search(rf'(?m)^ \* {word}', text['js']): say(js, 6, f'the header has no "{word}"')
            for found in re.findall(r'''['"]([a-z0-9-]+:[a-z-]+)['"]''', code):
                if not found.startswith(name + ':'): say(js, 7, f'event {found} does not start with {name}:')
            for found in re.finditer(r'this\.emit\(\s*([^,)]+)((?:[^()]|\([^()]*\))*)\)', code):
                if not re.fullmatch(r'EVENTS\.\w+', found[1].strip()): say(js, 7, f'emit({found[1].strip()}): use a name from EVENTS')
                if SECRET.search(re.sub(r'this\.value\.trim\(\)', '', found[2])): say(js, 8, f'the event may carry what the person typed: {found[0]}')
            if 'dispatchEvent' in code: say(js, 7, 'use this.emit, not dispatchEvent')
            for pattern, rule, what in ((REACH, 9, 'reaches outside itself'), (QUIET, 10, 'asks, keeps or logs'), (HTML_FROM_TEXT, 11, 'turns text into HTML')):
                for found in sorted({found.group() for found in pattern.finditer(code)}): say(js, rule, f'{what}: {found}')
            if len(text['js'].splitlines()) > MAX_LINES: say(js, 14, f'{len(text["js"].splitlines())} lines, more than {MAX_LINES}')
            if re.search(r';[ \t]*$', code, re.M): say(js, 14, 'a line ends in a semicolon')
        markup = Markup(text['html'])
        for found in markup.words: say(files['html'], 12, f'words that a page cannot change: {found}')
        for found in markup.wrong: say(files['html'], 1, f'behaviour or style in the markup: {found}')
        css = no_comments(text['css'])
        for found in re.findall(r':root\b|@import\b|url\([^)]*\)', css): say(files['css'], 4 if found != ':root' else 13, f'{found} does not belong in a component')
        for name_, value in re.findall(r'([\w-]+)\s*:\s*([^;{}]+)(?=[;}])', css):
            for found in FIXED.findall(value): say(files['css'], 13, f'{name_}: {found} is not a named value')

    for level in MAY_USE:
        for folder in sorted((api / level).glob('*')):
            if not folder.is_dir() or (level, folder.name) == BASE: continue
            for path in sorted(folder.rglob('*')):
                if path.suffix in ('.js', '.html'): check_uses(path, level, folder.name, path.read_text('utf-8'))
                if level == 'core' and path.suffix == '.js' and re.search(r'\bdocument\.|\bHTMLElement\b|\bSgComponent\b', no_comments(path.read_text('utf-8'))): say(path, 3, 'core draws nothing, it has no page code')
            if level == 'custom' and folder.name.startswith(('send-', 'sg-')): say(folder, 2, 'send- and sg- are our names; a customer uses its own')
            if level == 'blocks': check_part(folder, folder.name, None)
            if level == 'components':
                kept = [path for path in folder.rglob('*') if path.is_dir() and not any(child.is_dir() for child in path.iterdir())] or [folder]
                for path in kept:
                    parts = path.relative_to(folder).parts
                    exact = re.fullmatch(r'(v\d+)/(\1\.\d+)/(\2\.\d+)', '/'.join(parts))
                    if parts != ('latest',) and not exact: say(path, 5, 'the folder is not v0/v0.1/v0.1.0 or latest')
                    check_part(path, folder.name, exact[3] if exact else None)
    named = {}
    for path in map(Path, site):
        for address in addresses(path.resolve(), path.read_text('utf-8')):
            used = uses(path.resolve(), address)
            if re.match(r'[a-z]+:|//', address): say(path, 4, f'loads {address}, which is not in our own folders')
            if used and used[0] == 'components': named.setdefault(used[1], set()).add('/'.join(used[2][:-1]))
    for name, versions in named.items():
        if len(versions) > 1: say('the site', 5, f'uses two versions of {name}: {", ".join(sorted(versions))}')
    return faults


def self_test():
    here, name = Path(__file__).resolve().parent, 'send-passphrase'
    good = check(here / 'example/api', [here / 'example/uses.js', here / 'example/index.html'])
    print('good case:', good or 'no fault')
    bad = check(here / 'bad/api')
    print('bad case:'); [print(f'  rule {rule}: {what}') for _, rule, what in bad]
    failed = bool(good) + ({rule for _, rule, _ in bad} != {8, 9, 13})
    part = f'components/{name}/v0/v0.1/v0.1.0/{name}'
    one_at_a_time = [                                                 # rule, file, what to replace, with what
        (1, part + '.html', '<div id="field">', '<div id="field" style="color: inherit">'), (1, part + '.js', "if (!customElements.get('send-passphrase')) ", ''),
        (1, f'components/{name}/v0/v0.1/v0.1.0/extra.js', None, ''), (2, 'custom/send-mine/send-mine.js', None, ''),
        (3, 'core/seal/seal.js', None, f"import '../../{part}.js'\n"), (3, 'blocks/send-box/send-box.html', None, '<acme-logo></acme-logo>'),
        (3, part + '.html', '<div id="field">', '<div id="field"><send-other></send-other>'), (3, 'pages/home/home.html', None, f'<send-passphrase></send-passphrase>'),
        (4, part + '.js', '../../../../base/', 'https://dev.example.com/base/'), (4, part + '.css', 'cursor: pointer', 'background: url(x.png)'),
        (5, part + '.js', '@version 0.1.0', '@version 0.1.1'), (5, f'components/{name}/v0.1.1/x.js', None, ''), (5, 'blocks/send-box/send-box.js', None, f"import '../../components/{name}/latest/{name}.js'\n"),
        (6, part + '.js', ' * Out:', ' * Gives:'), (7, part + '.js', "'send-passphrase:changed'", "'changed:now'"), (7, part + '.js', 'this.emit(EVENTS.CHANGED', "this.emit('x'"),
        (8, part + '.js', '{ on: this.on,', '{ value: this.value, on: this.on,'), (9, part + '.js', 'if (!this.isReady) return', "document.querySelector('h1')"),
        (9, part + '.js', 'if (!this.isReady) return', 'this._other.shadowRoot'), (10, part + '.js', 'if (!this.isReady) return', 'console.log(this.value)'),
        (11, part + '.js', 'if (!this.isReady) return', 'this._field.innerHTML = this._text'), (12, part + '.html', '<div id="field">', '<div id="field">Fixed words'),
        (13, part + '.css', 'var(--sg-sp-3)', '12px'), (13, part + '.css', 'var(--sg-accent)', '#0F8E86'), (13, part + '.css', 'var(--sg-bg)', 'white'), (13, part + '.css', ':host', ':root'),
        (14, part + '.js', 'super()', 'super();'), (14, part + '.js', "if (!customElements.get", '\n' * 300 + "if (!customElements.get")]
    for rule, file, old, new in one_at_a_time:
        with tempfile.TemporaryDirectory() as room:
            api = Path(room) / 'api'
            shutil.copytree(here / 'example/api', api)
            for extra in ('components/send-other', 'custom/acme-logo'): (api / extra).mkdir(parents=True)
            before = set(check(api))
            path = api / file
            path.parent.mkdir(parents=True, exist_ok=True)
            text = path.read_text('utf-8') if old else ''
            assert not old or old in text, f'nothing to replace: {old}'
            path.write_text(text.replace(old, new, 1) if old else new, 'utf-8')
            found = [what for _, number, what in set(check(api)) - before if number == rule]
            failed += not found
            print('found ' if found else 'MISSED', f'rule {rule}:', found[0] if found else (file, new))
    with tempfile.TemporaryDirectory() as room:
        page = Path(room) / 'uses.js'
        shutil.copytree(here / 'example/api', Path(room) / 'api')
        page.write_text(''.join(f"import './api/components/{name}/v0/v0.1/{version}/{name}.js'\n" for version in ('v0.1.0', 'v0.1.1')))
        found = [what for _, rule, what in check(Path(room) / 'api', [page]) if rule == 5]
        failed += not found
        print('found ' if found else 'MISSED', 'rule 5:', found)
    print('FAILED' if failed else f'all good: {len(one_at_a_time) + 1} single faults, each one found')
    return failed


if __name__ == '__main__':
    if sys.argv[1:] == ['--self-test']: sys.exit(bool(self_test()))
    if len(sys.argv) < 2: sys.exit(__doc__)
    if not Path(sys.argv[1]).is_dir(): sys.exit(f'{sys.argv[1]} is not a folder')
    if not any((Path(sys.argv[1]) / level).is_dir() for level in ('core', 'components', 'blocks', 'custom')): sys.exit(f'nothing to check: {sys.argv[1]} holds no core, components, blocks or custom folder')
    result = check(sys.argv[1], sys.argv[2:])
    for path, rule, what in result: print(f'{path}: rule {rule}: {what}')
    print(f'{len(result)} fault(s)' if result else 'no fault')
    sys.exit(bool(result))
