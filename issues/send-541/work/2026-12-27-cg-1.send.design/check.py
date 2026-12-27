"""Local browser check for a two-picture secret. Prints timings only."""
import os
import sys
from pathlib import Path
from time import monotonic
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright

SITE = "https://send.sgit.ai"
WWW = (Path(sys.argv[1]) / "www").resolve()
API = (Path(sys.argv[2]) / "releases").resolve()
SAMPLE = "The ferry is blue."


def offline(route):
    url = urlsplit(route.request.url)
    root = {"send.sgit.ai": WWW, "api.send.sgit.ai": API}.get(url.hostname)
    if not root or route.request.method != "GET":
        return route.abort()
    path = (root / url.path.lstrip("/")).resolve()
    if path.is_dir():
        path = (path / "index.html").resolve()
    if path.is_relative_to(root) and path.is_file():
        js = path.suffix in (".js", ".mjs")
        return route.fulfill(path=path, content_type="text/javascript" if js else None,
                             headers={"Access-Control-Allow-Origin": "*"})
    return route.abort()


def visit(browser, path, width):
    page = browser.new_page(viewport={"width": width, "height": 845}, service_workers="block")
    page.route("**/*", offline)
    page.goto(SITE + path)
    return page


def make_pair(browser):
    page = visit(browser, "/secret/share/", 1280)
    page.fill("#secret", SAMPLE)
    page.click("#to-pair")
    page.wait_for_selector("#save-key:not([disabled])")
    pictures = {}
    for side in ("part", "key"):
        for kind in ("png", "jpeg"):
            # Reproduce the full-size pixels in memory or model one chat recompression.
            payload = page.locator("#pair-" + side).evaluate("""async (img, kind) => {
                await img.decode()
                const c = document.createElement('canvas')
                c.width = kind === 'png' ? img.naturalWidth : 960
                c.height = Math.round(img.naturalHeight * c.width / img.naturalWidth)
                c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
                const blob = await new Promise(ok => c.toBlob(ok, 'image/' + kind, .70))
                if (blob.type !== 'image/' + kind) throw Error('Unexpected format')
                return Array.from(new Uint8Array(await blob.arrayBuffer()))
            }""", kind)
            pictures[side, kind] = dict(name="sample." + kind, mimeType="image/" + kind,
                                        buffer=bytes(payload))
    page.close()
    return pictures


def check(browser, pictures, width, kind, first):
    page = visit(browser, "/open/", width)
    second = "part" if first == "key" else "key"
    expected = "Choose the picture with the " + ("data" if second == "part" else "key")
    start = monotonic()
    page.set_input_files("#open-picture", pictures[first, kind])
    page.wait_for_selector("#pair-next")
    prompted = monotonic()
    if page.inner_text("#pair-next") != expected or SAMPLE in page.inner_text("body"):
        raise AssertionError("Check the missing picture prompt")
    with page.expect_file_chooser() as chooser:
        page.click("#pair-next")
    resume = monotonic()
    chooser.value.set_files(pictures[second, kind])
    page.locator("#read-text").filter(has_text=SAMPLE).wait_for(state="visible")
    if page.inner_text("#read-text").strip() != SAMPLE:
        raise AssertionError("Unexpected result")
    print(width, kind, first, round(prompted - start, 2), round(monotonic() - resume, 2))
    page.close()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    pair = make_pair(browser)
    print("width format first prompt_s open_s")
    for width in (390, 1280):
        for kind in ("png", "jpeg"):
            for first in ("part", "key"):
                check(browser, pair, width, kind, first)
    browser.close()
