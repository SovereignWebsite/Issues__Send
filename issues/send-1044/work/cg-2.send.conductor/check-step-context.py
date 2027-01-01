"""Offline review of #1328 8402eec0. Python 3.12+, Pillow, git. Run outside Git."""
import hashlib
import json
import os
import re
from html.parser import HTMLParser
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

from PIL import Image


class Controls(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.inputs, self.labels, self.links = [], [], {}, []
        self.current = None

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if 'id' in a:
            self.ids.append(a['id'])
        if tag == 'input' and a.get('type') == 'checkbox':
            self.inputs.append(a['id'])
        if tag == 'label':
            self.current = a['for']
            assert self.current not in self.labels
            self.labels[self.current] = ''
        if tag == 'a' and a['href'].startswith('#'):
            self.links.append(a['href'][1:])

    def handle_data(self, text):
        if self.current:
            self.labels[self.current] += text

    def handle_endtag(self, tag):
        if tag == 'label':
            self.current = None

    def check(self, path, count):
        self.feed(path.read_text(encoding='utf8'))
        self.close()
        assert len(self.ids) == len(set(self.ids))
        assert len(self.inputs) == count
        assert set(self.labels) == set(self.inputs)
        assert not set(self.links).difference(self.ids)
        names = list(self.labels.values())
        assert all(s.startswith('Show the whole screen of step ') for s in names)
        print(path.name, len(names), 'controls,', len(set(names)), 'distinct labels')
        return names


def run(root, source, change):
    data, screens, out = (root / name for name in ('data', 'screens', 'out'))
    data.mkdir()
    screens.mkdir()
    for name in ('docs.css', 'workflows.json', 'make.py'):
        shutil.copyfile(source / name, root / name)
    if change:
        patch = Path(__file__).resolve().with_name('step-context.patch')
        subprocess.run(['git', 'apply', '-p6', str(patch)], cwd=root, check=True)
    photo = screens / 'blank.png'
    Image.new('RGB', (390, 844), 'white').save(photo)
    screen = dict(width=390, height=844, file=photo.name,
                  sha256=hashlib.sha256(photo.read_bytes()).hexdigest())

    def step(no, title, **role):
        item = dict(no=no, title=title, text='Fictional example.', page='/open/', screen=screen, **role)
        if role.get('part') != 'If it stops':
            item['press'] = dict(words='Choose', box=dict(x=60, y=250, width=150, height=48))
        return item

    routes = ['Picture', 'Link', 'Text & symbols']
    fixtures = {
        'open-what-you-got': ('Open the sample', [
            step(i, 'Choose an example', part=route) for i, route in enumerate(routes, 1)
        ] + [step(4, 'Try later', part='If it stops')]),
        'file-in-a-picture': ('Make a sample', [
            step(1, 'Choose a picture', who='you'),
            dict(no=2, title='Tell your friend', text='Fictional example.', where='in a chat', who='you'),
            step(3, 'Open it', who='friend'),
            step(4, 'Check the reply', who='you')
        ])
    }
    for name, (title, steps) in fixtures.items():
        doc = dict(id=name, title=title, state='trial', version='sample', day='2027-01-01',
                   also=[], needs='An invented picture', limits=['Example only'], tried='Synthetic inputs', steps=steps)
        (data / (name + '.json')).write_text(json.dumps(doc))
    for combined in (False, True):
        args = [sys.executable, str(root / 'make.py'), str(data), str(screens), str(out)]
        if combined:
            args.append('--one-file')
        subprocess.run(args, check=True, env={'PATH': os.environ['PATH']}, stdout=subprocess.DEVNULL)
    one = Controls().check(out / 'open-what-you-got.html', 3)
    two = Controls().check(out / 'file-in-a-picture.html', 3)
    both = Controls().check(out / 'docs.html', 6)
    assert one + two == both
    if change:
        assert len(set(both)) == 6
        for route, label in zip(routes, one):
            assert label == 'Show the whole screen of step 1, ' + route + ', Open the sample'
        assert 'step 1, What you do, Make a sample' in two[0]
        assert 'step 3, What your friend does, Make a sample' in two[1]
        assert 'step 4, What you do, again, Make a sample' in two[2]
    else:
        assert one == ['Show the whole screen of step 1'] * 3
        assert len(set(both)) == 3
    return [(name, (out / name).read_text()) for name in
            ('index.html', 'open-what-you-got.html', 'file-in-a-picture.html', 'docs.html')]


if __name__ == '__main__':
    source = Path(sys.argv[1]).resolve()
    before = {}
    for change in (False, True):
        print('Trial' if change else 'Original')
        with tempfile.TemporaryDirectory() as temp:
            for name, markup in run(Path(temp), source, change):
                if not change:
                    before[name] = markup
                else:
                    restored = re.sub(r'(<span class="vh"> of step [0-9]+), [^<]+</span>', r'\g<1></span>', markup)
                    assert before[name] == restored, name
    print('All four outputs match outside the hidden label text.')
