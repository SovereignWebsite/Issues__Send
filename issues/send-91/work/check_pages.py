#!/usr/bin/env python3
"""Check the page files and flow files of send.sgit.ai. Standard library only, no network.

    python3 check_pages.py FOLDER --users users.json --site www [--every-page]

FOLDER   read with everything under it: page.json, flow.json, and *.example.json of both
--users  the user types and modes, from issue 90
--site   the built site, to know which pages exist
--every-page  also fail when a page of the site has no page file (without it, they are only listed)

Exit code: 0 all is well, 1 something is wrong, 2 the check could not run.
"""
import argparse
import json
import sys
from pathlib import Path

PAGE = {'required': ['path', 'stories', 'goes_to', 'why'], 'optional': ['comes_from', 'messages', 'open']}
FLOW = {'required': ['id', 'stories', 'steps', 'why'], 'optional': ['mode', 'other_ways', 'new_pages', 'open']}
STORY = {'required': ['id', 'as_a', 'i_want', 'so_that', 'i_feel', 'i_expect'], 'optional': ['today']}
LINK = {'required': ['to', 'when'], 'optional': []}
MESSAGE = {'required': ['when', 'says', 'next'], 'optional': []}
STEP = {'required': ['who', 'does'], 'optional': ['page', 'outside', 'feels', 'could_stop', 'mockup']}
WAY = {'required': ['when', 'steps'], 'optional': []}
LISTS = {'stories', 'goes_to', 'steps', 'why', 'comes_from', 'messages', 'open', 'other_ways', 'new_pages'}
TEXT_LISTS = {'why', 'comes_from', 'open', 'new_pages'}


def site_pages(www):
    """The address of every page of the built site: / , /open/ , /articles/a-name.html"""
    out = set()
    for f in www.rglob('*.html'):
        rel = f.relative_to(www).as_posix()
        if rel != '404.html':
            out.add('/' + (rel[:-len('index.html')] if f.name == 'index.html' else rel))
    return out


class Check:
    def __init__(self, folder, users, site):
        self.folder, self.site = folder, site
        self.types = {t['id'] for t in users['types']}
        self.modes = {m['id'] for m in users['modes']}
        self.problems = []
        self.pages, self.flows, self.seen = [], [], {}

    def bad(self, where, text):
        self.problems.append(f'{where}: {text}')

    def shape(self, where, item, fields):
        """Name each missing, empty, misspelt or wrongly shaped field. False when item is not an object."""
        if not isinstance(item, dict):
            self.bad(where, 'should be an object with named fields')
            return False
        for name in fields['required']:
            if name not in item:
                self.bad(where, f'missing field "{name}"')
        for name, value in item.items():
            if name not in fields['required'] + fields['optional']:
                self.bad(where, f'unknown field "{name}"')
            elif name in LISTS:
                if not isinstance(value, list):
                    self.bad(where, f'"{name}" should be a list')
                elif not value and name in fields['required']:
                    self.bad(where, f'"{name}" is empty')
                elif name in TEXT_LISTS and not all(isinstance(v, str) and v.strip() for v in value):
                    self.bad(where, f'"{name}" should be a list of texts')
            elif not isinstance(value, str) or not value.strip():
                self.bad(where, f'"{name}" should be a text, and not empty. Write "unknown" if you do not know')
        return True

    def items(self, where, data, name, fields):
        """Each well formed entry of a list, with a name for it that a person can find."""
        value = data.get(name)
        for n, item in enumerate(value if isinstance(value, list) else [], 1):
            label = f'{where}, {name} {n}'
            if self.shape(label, item, fields):
                yield label, item

    @staticmethod
    def texts(data, name):
        value = data.get(name)
        return [v for v in value if isinstance(v, str)] if isinstance(value, list) else []

    def user(self, where, value):
        if isinstance(value, str) and value.strip() and value not in self.types:
            self.bad(where, f'unknown user type "{value}"')

    def once(self, where, what, value):
        if not isinstance(value, str):
            return
        if (what, value) in self.seen:
            self.bad(where, f'{what} "{value}" is already used in {self.seen[(what, value)]}')
        self.seen.setdefault((what, value), where)

    def stories(self, where, data):
        for label, story in self.items(where, data, 'stories', STORY):
            self.user(label, story.get('as_a'))
            self.once(label, 'story id', story.get('id'))

    def load(self):
        files = sorted(f for f in self.folder.rglob('*.json')
                       if f.name in ('page.json', 'flow.json') or f.name.endswith(('page.example.json', 'flow.example.json')))
        if not files:
            self.bad(self.folder, 'no page file or flow file found')
        for f in files:
            where = f.relative_to(self.folder).as_posix()
            try:
                data = json.loads(f.read_text(encoding='utf-8'))
            except ValueError as e:
                self.bad(where, f'cannot be read as JSON: {e}')
                continue
            if not isinstance(data, dict):
                self.bad(where, 'should be an object with named fields')
                continue
            (self.pages if 'page' in f.name else self.flows).append((where, f, data))

    def page(self, where, data, known):
        self.shape(where, data, PAGE)
        self.once(where, 'path', data.get('path'))
        if isinstance(data.get('path'), str) and data['path'] not in known:
            self.bad(where, f'unknown page "{data["path"]}": it is not on the site, and no flow lists it in new_pages')
        self.stories(where, data)
        for label, link in self.items(where, data, 'goes_to', LINK):
            to = link.get('to')
            if isinstance(to, str) and not to.startswith('https://') and to.split('#')[0] not in known:
                self.bad(label, f'unknown page "{to}"')
        for _ in self.items(where, data, 'messages', MESSAGE):
            pass

    def steps(self, where, folder, data, covered, used):
        for label, step in self.items(where, data, 'steps', STEP):
            self.user(label, step.get('who'))
            page, mockup = step.get('page'), step.get('mockup')
            if ('page' in step) == ('outside' in step):
                self.bad(label, 'needs "page" for a page of Send, or "outside" for any other place, and not both')
            if isinstance(page, str):
                used.add(page)
                if page not in covered:
                    self.bad(label, f'no page covers this step: "{page}" is not on the site, and not in new_pages')
            if isinstance(mockup, str) and not mockup.startswith('https://') and not (folder / mockup).is_file():
                self.bad(label, f'the mock-up "{mockup}" is not there')

    def flow(self, where, f, data):
        self.shape(where, data, FLOW)
        self.once(where, 'flow id', data.get('id'))
        if isinstance(data.get('mode'), str) and data['mode'] not in self.modes:
            self.bad(where, f'unknown mode "{data["mode"]}"')
        self.stories(where, data)
        new, used = self.texts(data, 'new_pages'), set()
        covered = self.site | set(new)
        self.steps(where, f.parent, data, covered, used)
        for label, way in self.items(where, data, 'other_ways', WAY):
            self.steps(label, f.parent, way, covered, used)
        for path in new:
            if path in self.site:
                self.bad(where, f'"{path}" is on the site now: take it out of new_pages')
            elif path not in used:
                self.bad(where, f'"{path}" is in new_pages, but no step uses it')

    def run(self):
        self.load()
        known = self.site | {p for _, _, d in self.flows for p in self.texts(d, 'new_pages')}
        for where, _, data in self.pages:
            self.page(where, data, known)
        for where, f, data in self.flows:
            self.flow(where, f, data)
        have = {d['path'] for _, _, d in self.pages if isinstance(d.get('path'), str)}
        return sorted(known - have)


def main():
    ap = argparse.ArgumentParser(description='Check page files and flow files.')
    ap.add_argument('folder', type=Path)
    ap.add_argument('--users', type=Path, required=True)
    ap.add_argument('--site', type=Path, required=True)
    ap.add_argument('--every-page', action='store_true')
    a = ap.parse_args()
    try:
        users = json.loads(a.users.read_text(encoding='utf-8'))
        site = site_pages(a.site)
        if '/' not in site:
            raise ValueError(f'{a.site} has no index.html, so it is not the built site')
        if not a.folder.is_dir():
            raise ValueError(f'{a.folder} is not a folder')
        check = Check(a.folder, users, site)
    except (OSError, ValueError, KeyError, TypeError) as e:
        print(f'The check could not run: {e!r}')
        return 2
    missing = check.run()
    for p in missing:
        if a.every_page:
            check.bad(p, 'this page has no page file')
        else:
            print(f'to do: {p} has no page file' + ('' if p in site else ' (a new page, not on the site yet)'))
    for p in check.problems:
        print(f'PROBLEM: {p}')
    print(f'{len(check.pages)} page file(s), {len(check.flows)} flow file(s), {len(missing)} page(s) without a file, '
          f'{len(check.problems)} problem(s)')
    return 1 if check.problems else 0


if __name__ == '__main__':
    sys.exit(main())
