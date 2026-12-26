"""Run with Python and Playwright Chromium. Uses only fictional entries."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    for width in (320, 390, 820, 900, 1280):
        page = browser.new_page(viewport={'width': width, 'height': 820}, offline=True)
        page.set_default_timeout(4000)
        page.goto(Path(__file__).with_name('index.html').resolve().as_uri())
        page.wait_for_selector('article', timeout=4000)
        assert page.locator('article').count() == 5
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.click('#add')
        page.wait_for_function("document.querySelectorAll('article').length === 9", timeout=4000)
        page.click('#refresh')
        # Compare all item names and their locations with the underlying stores.
        assert page.evaluate("""() => {
            const groups = [...document.querySelectorAll('.column')]
            const expected = [0,1,2,3].map(i => read(i).map(x => x.label))
            const visible = [[],[],[],[]]
            let location = -1
            for (const group of groups) {
                for (const el of group.children) {
                    if (el.tagName === 'SMALL') location++
                    if (el.tagName === 'ARTICLE') visible[location].push(el.querySelector('h3').textContent)
                }
            }
            return expected.every(group => group.some(s => s.startsWith('New test entry '))) &&
                JSON.stringify(expected) === JSON.stringify(visible)
        }""")
        page.get_by_role('button', name='Look inside Saved draft').click()
        assert 'Needs' in page.inner_text('#content')
        page.click('#unlock')
        page.get_by_text('Meet by the blue boat.', exact=True).wait_for(timeout=3000)
        with page.expect_download() as download:
            page.click('#save')
        assert download.value.path().read_bytes() == bytes.fromhex(page.inner_text('#bytes'))
        page.click('#move')
        page.select_option('select', '3')
        page.click('#yes')
        assert page.locator('.column').last.locator('article').count() == 3
        page.get_by_role('button', name='Look inside Saved draft').click()
        page.click('#remove')
        page.click('#yes')
        assert page.locator('article').count() == 8
        page.close()
        print(width, 'passed')
    browser.close()
