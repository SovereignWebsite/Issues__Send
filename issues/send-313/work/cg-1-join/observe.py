"""Optional read-only checks of the initial page. Serve only local files."""
import argparse
import json
import mimetypes
import os
from pathlib import Path
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright
from join import LIMIT, read, require, run

CHECKS = {
    'send-a-password': ('#secret', '#make-button', '#have-picture'),
    'for-one-person': ('#secret-text', '#their-key', '#their-picture-button'),
    'ask-for-a-secret': ('#make-key', '#my-key'),
    'between-agents': ('#secret-text', '#their-key-says .test-agent', '#crumb-open'),
}


def observe(browser, roots, name, story, row, functions):
    errors = []

    def serve(route):
        url = urlsplit(route.request.url)
        base = roots.get(url.netloc)
        if base and url.scheme == 'https' and route.request.method == 'GET':
            file = (base / url.path.lstrip('/')).resolve()
            if file.is_dir():
                file = (file / 'index.html').resolve()
            if base in file.parents and file.is_file() and file.suffix in {
                    '.html', '.css', '.js', '.mjs', '.svg', '.png', '.woff2', '.json'}:
                route.fulfill(body=file.read_bytes(), content_type=mimetypes.guess_type(str(file))[0],
                              headers={'access-control-allow-origin': '*'})
                return
        errors.append('Unserved request')
        route.abort()

    context = browser.new_context(service_workers='block', viewport={'width': 390, 'height': 844})
    context.route('**/*', serve)
    page = context.new_page()
    page.on('pageerror', lambda _: errors.append('Page error'))
    session = context.new_cdp_session(page)
    session.send('Profiler.enable')
    session.send('Profiler.startPreciseCoverage', {'callCount': True, 'detailed': True})
    page.goto('https://send.sgit.ai' + story['address'])
    for selector in CHECKS[name]:
        page.locator(selector).wait_for(state='visible', timeout=5000)
    scripts = session.send('Profiler.takePreciseCoverage')['result']
    context.close()
    require(not errors, 'Check local dependencies for ' + name)
    ran = set()
    loaded = set()
    for script in scripts:
        url = urlsplit(script['url'])
        module = 'website' + url.path
        if url.netloc != 'send.sgit.ai' or module not in row['modules']:
            continue
        code = (roots[url.netloc] / url.path.lstrip('/')).read_bytes().decode().encode('utf-16-le')
        for call in script['functions']:
            first = call['ranges'][0]
            if not first['count']:
                continue
            loaded.add(module)
            if not call['functionName']:
                continue
            line = code[:2 * first['startOffset']].decode('utf-16-le').count('\n') + 1
            ran.add((module, line, call['functionName']))
    require(set(row['entry']) <= loaded, 'Missing executed entry for ' + name)
    matches = []
    for key, fn in functions.items():
        file, _, symbol = key.partition('#')
        if (file, fn['at'], symbol.split('.')[-1]) in ran:
            matches.append([key, fn['at']])
    require(matches, 'No named function observed for ' + name)
    return dict(visible=CHECKS[name], entries=len(row['entry']), observed=matches)


def main(site, api, folder):
    run(folder, True)
    links, jobs, code = [read(folder / f) for f in ('links.json', 'jobs.json', 'code.json')]
    require(read(site / 'tools/version.json')['version'] == links['version'], 'Different site')
    roots = {'send.sgit.ai': (site / 'www').resolve(), 'api.send.sgit.ai': api.resolve()}
    with sync_playwright() as w:
        browser = w.chromium.launch(executable_path=os.environ.get('CHROME'))
        result = {'version': links['version'], 'chromium': browser.version, 'initial': {}}
        for name, row in links['stories'].items():
            report = observe(browser, roots, name, jobs['jobs'][name], row, code['functions'])
            result['initial'][name] = report
            print(name, report['entries'], 'entries,', len(report['observed']), 'named matches')
        browser.close()
    data = json.dumps(result, separators=(',', ':')).encode()
    size = len(data) + sum((folder / f).stat().st_size for f in
                           ['jobs.json', 'code.json', 'links.json', 'links.md'])
    require(size < LIMIT, 'Combined map too large')
    (folder / 'initial.json').write_bytes(data)
    print(size, 'bytes including observations')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    for arg in ['site', 'api', 'folder']:
        parser.add_argument(arg, type=Path)
    options = parser.parse_args()
    main(options.site, options.api, options.folder)
