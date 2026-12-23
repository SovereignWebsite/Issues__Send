"""Run the Drive simulation in two offline tabs with invented bytes."""
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

ORIGIN = 'https://simulation.invalid/'
UPLOAD = """async () => {
    const post = { method: 'POST' }
    await request('/sign-in', post)
    const start = await request('/upload/files?uploadType=resumable', {
        ...post, body: JSON.stringify({ name: 'demo', mimeType: 'application/octet-stream' })
    })
    const put = (range, body) => request(start.headers.get('Location'), {
        method: 'PUT', headers: { 'Content-Range': 'bytes ' + range + '/2097153' }, body
    })
    try {
        await put('0-2097151', new Blob([new Uint8Array(2097152)]))
        throw Error('Expected a drop')
    } catch (error) {
        if (!error.message.includes('Simulated')) throw error
    }
    if ((await put('*')).headers.get('Range') !== 'bytes=0-2097151') throw Error('Wrong range')
    const result = await put('2097152-2097152', new Blob([Uint8Array.of(98)]))
    return '/drive/files/' + (await result.json()).id
}"""
READ = """async file => {
    const result = await request(file + '?alt=media')
    if (!result.ok) return result.status
    const bytes = new Uint8Array(await result.arrayBuffer())
    return [bytes.length, bytes.at(-1)]
}"""
SHARE = """async file => (await request(file + '/permissions', {
    method: 'POST',
    body: JSON.stringify({type: 'anyone', role: 'reader', allowFileDiscovery: false})
})).status"""
WITHDRAW = """async file => (await request(file + '/permissions/anyoneWithLink',
    { method: 'DELETE' })).status"""


def check(browser):
    context = browser.new_context(service_workers='block')
    unexpected = []

    def serve(route):
        if route.request.url == ORIGIN:
            return route.fulfill(body='<title>Simulation</title>', content_type='text/html')
        if route.request.url == ORIGIN + 'drive.mjs':
            source = Path(__file__).with_name('drive.mjs').read_text()
            return route.fulfill(body=source, content_type='text/javascript')
        unexpected.append(route.request.resource_type)
        route.abort()

    context.route('**/*', serve)
    sender, reader = context.new_page(), context.new_page()
    for page in (sender, reader):
        page.goto(ORIGIN)
        page.evaluate("""async () => {
            window.sim = (await import('/drive.mjs')).drive({ dropOnce: true })
            window.request = sim.request
            window.fetch = () => { throw Error('Unexpected fetch') }
        }""")
    context.set_offline(True)
    file = sender.evaluate(UPLOAD)
    assert reader.evaluate(READ, file) == 404
    assert sender.evaluate(SHARE, file) == 200
    assert reader.evaluate(READ, file) == [2097153, 98]
    assert sender.evaluate(WITHDRAW, file) == 204
    assert reader.evaluate(READ, file) == 404
    sender.evaluate('() => sim.reset()')
    assert reader.evaluate('() => localStorage.length') == 0
    assert not unexpected
    print(browser.version, 'Offline resume, permissions and reset passed in two tabs.')


if __name__ == '__main__':
    with sync_playwright() as playwright:
        chrome = playwright.chromium.launch(executable_path=os.environ.get('CHROME'))
        check(chrome)
        chrome.close()
