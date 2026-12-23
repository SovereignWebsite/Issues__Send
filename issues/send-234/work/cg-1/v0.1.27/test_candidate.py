"""Verify the two candidate audience links are visible without scrolling."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

with sync_playwright() as w:
    b=w.chromium.launch(executable_path=os.environ.get('CHROME'))
    for width,height in [(390,844),(1280,900)]:
        for theme in ['light','dark']:
            page=b.new_page(viewport={'width':width,'height':height},color_scheme=theme)
            page.route('**/*',lambda r:r.continue_() if r.request.url.startswith('file:') else r.abort())
            page.goto(Path(__file__).with_name('candidate.html').as_uri()); cards=page.locator('.card')
            assert cards.count()==2
            for card in cards.all():
                box=card.bounding_box();assert box['y']>=0 and box['y']+box['height']<=height
                assert card.get_attribute('href').startswith('https://send.sgit.ai/for/')
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
            print(width,theme,'passed')
            page.close()
    b.close()
