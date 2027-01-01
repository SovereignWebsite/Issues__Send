"""Offline review of #1328 d5375231. Python 3.12+, Pillow, git. Run outside Git."""
import hashlib
import json
import os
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


def trial(source):
    # Add the current route or role and the page title to the visually hidden words.
    replacements = [
        ('def step(wid, s, n, first):', 'def step(wid, s, n, first, context):'),
        ('step(wid, s, n if counted else 0, first)',
         'step(wid, s, n if counted else 0, first, name + ", " + d["title"])'),
        (' of step {n}</span>', ' of step {n}, {html.escape(context)}</span>'),
    ]
    for old, new in replacements:
        assert source.count(old) == 1, old
        source = source.replace(old, new)
    return source


def run(root, source, change):
    data, screens, out = (root / name for name in ('data', 'screens', 'out'))
    data.mkdir()
    screens.mkdir()
    for name in ('docs.css', 'workflows.json', 'make.py'):
        shutil.copyfile(source / name, root / name)
    if change:
        script = root / 'make.py'
        script.write_text(trial(script.read_text()))
    photo = screens / 'blank.png'
    Image.new('RGB', (390, 844), 'white').save(photo)
    screen = dict(width=390, height=844, file=photo.name,
                  sha256=hashlib.sha256(photo.read_bytes()).hexdigest())

    def step(no, title, **role):
        item = dict(no=no, title=title, text='Fictional example.', page='/open/', screen=screen, **role)
        if no != 4:
            item['press'] = dict(words='Choose', box=dict(x=60, y=250, width=150, height=48))
        return item

    routes = ['Picture', 'Link', 'Text & symbols']
    fixtures = {
        'open-what-you-got': ('Open the sample', [
            step(i, 'Choose an example', part=route) for i, route in enumerate(routes, 1)
        ] + [step(4, 'Try later', part='If it stops')]),
        'file-in-a-picture': ('Make a sample', [
            step(1, 'Choose a picture', who='you'), step(2, 'Open it', who='friend')
        ])
    }
    for name, (title, steps) in fixtures.items():
        doc = dict(id=name, title=title, state='trial', version='sample', day='2027-01-01',
                   needs='An invented picture', limits=['Example only'], tried='Synthetic inputs', steps=steps)
        (data / (name + '.json')).write_text(json.dumps(doc))
    for combined in (False, True):
        args = [sys.executable, str(root / 'make.py'), str(data), str(screens), str(out)]
        if combined:
            args.append('--one-file')
        subprocess.run(args, check=True, env={'PATH': os.environ['PATH']}, stdout=subprocess.DEVNULL)
    one = Controls().check(out / 'open-what-you-got.html', 3)
    two = Controls().check(out / 'file-in-a-picture.html', 2)
    both = Controls().check(out / 'docs.html', 5)
    assert one + two == both
    if change:
        assert len(set(both)) == 5
        for route, label in zip(routes, one):
            assert label == 'Show the whole screen of step 1, ' + route + ', Open the sample'
        assert 'step 1, What you do, Make a sample' in two[0]
        assert 'step 2, What your friend does, Make a sample' in two[1]
    else:
        assert one == ['Show the whole screen of step 1'] * 3
        assert len(set(both)) == 2
    print(*both, sep='\n')


if __name__ == '__main__':
    source = Path(sys.argv[1]).resolve()
    for change in (False, True):
        print('Trial' if change else 'Original')
        with tempfile.TemporaryDirectory() as temp:
            run(Path(temp), source, change)
