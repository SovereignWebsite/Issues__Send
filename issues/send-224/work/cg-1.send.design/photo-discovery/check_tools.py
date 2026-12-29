"""After building Send, run from the site root with Python Playwright."""
from pathlib import Path
import os
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright

ROOT = Path('www').resolve()
HOST = 'https://send.sgit.ai'


def serve(route):
    url = urlsplit(route.request.url)
    target = (ROOT / url.path.lstrip('/')).resolve()
    if target.is_dir():
        target = target / 'index.html'
    if url.netloc == 'send.sgit.ai' and target.is_relative_to(ROOT) and target.is_file():
        route.fulfill(path=target)
    else:
        route.abort()


with sync_playwright() as runner:
    browser = runner.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    for prefix, word in [('', 'photo'), ('/pt', 'fotografia')]:
        url = HOST + prefix + '/tools/'
        for width, height in [(320, 640), (390, 844), (820, 1180), (1366, 768)]:
            page = browser.new_page(viewport={'width': width, 'height': height},
                                    service_workers='block')
            page.route('**/*', serve)
            page.goto(url)
            page.evaluate('document.fonts.ready')
            assert word in page.title().lower()
            assert word in page.locator('h1').inner_text().lower()
            for field in ('name=description', 'property="og:title"', 'property="og:description"',
                          'name="twitter:title"', 'name="twitter:description"'):
                content = page.locator(f'meta[{field}]').get_attribute('content')
                assert word in content.lower(), (field, content)
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            links = page.locator('.h-links a')
            assert links.count() == 8
            photo = links.first
            assert photo.get_attribute('href') == prefix + '/tools/photo-data/'
            box = photo.bounding_box()
            bottom = box['y'] + box['height']
            print(prefix or "en", width, 'photo bottom', round(bottom), 'of', height)
            assert bottom <= height
            photo.click()
            assert page.url == url + 'photo-data/'
            assert word in page.locator('h1').inner_text().lower()
            page.close()
    browser.close()
