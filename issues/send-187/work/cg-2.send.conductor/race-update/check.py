"""Check a fresh race-day export. Add --browser for Chromium with Playwright."""
import argparse
from pathlib import Path
from xml.etree import ElementTree as ET


def fields(path, entries):
    root = ET.parse(path).getroot()
    ids = [node.attrib['id'] for node in root.iter() if 'id' in node.attrib]
    assert len(ids) == len(set(ids)), path
    nodes = {node.get('id'): node for node in root.iter() if 'id' in node.attrib}
    images = [node for node in root.iter() if node.get('role') == 'img']
    assert len(images) == len(entries), path
    result = []
    for image, entry in zip(images, entries):
        assert image.get("aria-labelledby") in nodes, f"{path} needs one name reference"
        assert image.get("aria-describedby") in nodes, f"{path} needs one description reference"
        title = nodes[image.attrib['aria-labelledby']]
        detail = nodes[image.attrib['aria-describedby']]
        assert title in image and title.tag.endswith('}title'), path
        assert detail in image and detail.tag.endswith('}desc'), path
        assert title.text and detail.text and f'{title.text} {detail.text}' == entry, path
        result.append((title.text, detail.text))
    return result


def in_browser(exports):
    from playwright.sync_api import expect, sync_playwright
    with sync_playwright() as engine:
        browser = engine.chromium.launch()
        page = browser.new_page()
        for width in (390, 1280):
            page.set_viewport_size({'width': width, 'height': 900})
            for path, pairs in exports.items():
                page.goto(path.as_uri())
                images = page.locator('[role="img"]')
                expect(images).to_have_count(len(pairs))
                for i, (name, detail) in enumerate(pairs):
                    expect(images.nth(i)).to_have_accessible_name(name)
                    expect(images.nth(i)).to_have_accessible_description(detail)
            print('Chromium', browser.version, width, 'px passed')
        browser.close()


def check(folder, browser):
    entries = (folder / 'descriptions.txt').read_text(encoding='utf8').strip().split('\n\n')
    assert len(entries) == 6
    exports = {}
    for fmt in ('post', 'square', 'tall', 'wide'):
        for i, line in enumerate(entries, 1):
            path = folder / f'{fmt}-{i:02}.svg'
            exports[path] = fields(path, [line])
    proof = folder / 'proof.svg'
    exports[proof] = fields(proof, entries)
    assert exports[proof] == [exports[folder / f'post-{i:02}.svg'][0] for i in range(1, 7)]
    assert entries[1].startswith('SGit Send. 2 of 6. Choose files. Pick all three at once.')
    assert 'By default, anyone with the picture can open the files.' in entries[2]
    assert exports[proof][4][0].endswith('Attach it as a document.')
    assert exports[proof][4][1].startswith('Sending it as a photo')
    print('SVG labels and descriptions passed for 24 exports and 6 proof panels')
    if browser:
        in_browser(exports)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('folder', type=Path)
    parser.add_argument('--browser', action='store_true')
    args = parser.parse_args()
    check(args.folder.resolve(), args.browser)
