"""Apply the service edits to a disposable v0.1.27 checkout."""
from pathlib import Path
import json
import sys

HERE = Path(__file__).resolve().parent


def replace(source, old, new, count=1):
    if source.count(old) != count:
        raise ValueError('Unexpected source layout. Check the website revision.')
    return source.replace(old, new)


def apply(site):
    if json.loads((site / 'tools/version.json').read_text())['version'] != 'v0.1.27':
        raise ValueError('Expected website v0.1.27')
    app = site / 'website/assets/app'
    service = app / 'service-requests.js'
    google = app / 'google-request.js'
    if google.exists() or service.exists():
        raise FileExistsError(service)
    api, drive, callback = [app / file for file in ('api.js', 'google.js', 'google-return.js')]
    marker = 'export async function loadApi() {'
    api_text = replace(api.read_text(), marker, marker + '\n    installSend()')
    api_text = "import { installSend } from './service-requests.js'\n" + api_text
    drive_text = replace(drive.read_text(), 'fetch(', "google('fetch', ", 5)
    drive_text = replace(drive_text, 'window.open(', "google('open', ")
    drive_text = "import { google } from './google-request.js'\n" + drive_text
    # Keep the first script synchronous. Bundle the same Google function
    # inside its closure so returning a permission never waits on an import.
    back = replace(callback.read_text(), 'return fetch(', "return google('fetch', ")
    back = replace(back, '    function giveBack()', '    /* GOOGLE_TRANSPORT */\n    function giveBack()')
    builder = site / 'tools/sitekit.py'
    marker = "        shutil.copytree(self.root / 'website' / 'assets', out / 'assets')"
    bundle = """
        # The Google pop-up can close at once. No second request to load the transport.
        app = out / 'assets' / 'app'
        callback = app / 'google-return.js'
        transport = (app / 'google-request.js').read_text(encoding='utf-8')
        source = callback.read_text(encoding='utf-8')
        if source.count('/* GOOGLE_TRANSPORT */') != 1 or transport.count('export function google(') != 1:
            raise ValueError('Check Google callback and transport')
        callback.write_text(source.replace('/* GOOGLE_TRANSPORT */',
                            transport.replace('export function google(', 'function google(')), encoding='utf-8')"""
    build = replace(builder.read_text(), marker, marker + bundle)
    builder.write_text(build)
    google.write_bytes((HERE / google.name).read_bytes())
    service.write_bytes((HERE / service.name).read_bytes())
    api.write_text(api_text)
    drive.write_text(drive_text)
    callback.write_text(back)


if __name__ == '__main__':
    apply(Path(sys.argv[1]))
