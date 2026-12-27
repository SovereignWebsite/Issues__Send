"""Local browser check for a Portuguese greeting-card exchange. Prints timings only."""
import os
import sys
from pathlib import Path
from time import monotonic
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright

SITE = "https://send.sgit.ai"
WWW = (Path(sys.argv[1]) / "www").resolve()
API = (Path(sys.argv[2]) / "releases").resolve()
OUT = "O barco parte cedo."
BACK = "Levo o mapa."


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
    page = browser.new_page(locale="pt-PT", viewport={"width": width, "height": 845}, service_workers="block")
    page.context.route("**/*", offline)
    page.goto(SITE + path)
    return page


def draw(page, message, kind):
    page.locator("#save:enabled").wait_for()
    assert page.locator("#languages label:has(input:checked)").inner_text().strip() == "Português"
    page.locator("#text").fill(message)
    page.locator("#save:enabled").wait_for()
    return page.locator("#card").evaluate("""async (img, kind) => {
        await img.decode()
        const c = document.createElement("canvas")
        c.width = kind === "png" ? img.naturalWidth : 960
        c.height = Math.round(img.naturalHeight * c.width / img.naturalWidth)
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height)
        return c.toDataURL("image/" + kind, .70)
    }""", kind)


def receive(page, picture, expected):
    import base64
    meta, encoded = picture.split(",", 1)
    mime = meta.split(";")[0][5:]
    f = dict(name="card." + mime.split("/")[1], mimeType=mime, buffer=base64.b64decode(encoded))
    start = monotonic()
    page.set_input_files("#open-picture", f)
    page.locator("#read-text").filter(has_text=expected).wait_for(timeout=12000)
    elapsed = round(monotonic() - start, 2)
    assert page.inner_text("#read-text").strip() == expected
    assert page.locator("html").get_attribute("lang") == "pt-PT"
    return elapsed


def exchange(browser, width, kind):
    sender = visit(browser, "/tools/cards/", width)
    reader = visit(browser, "/open/", width)
    first = receive(reader, draw(sender, OUT, kind), OUT)
    link = reader.locator('#steps a[href="/tools/cards/"]')
    assert "de volta" in link.inner_text()
    with reader.context.expect_page() as opened:
        link.click()
    maker = opened.value
    maker.wait_for_url("**/tools/cards/")
    reply = draw(maker, BACK, kind)
    for page in (reader, maker):
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    sender.goto(SITE + "/open/")
    second = receive(sender, reply, BACK)
    print(width, kind, first, second)
    sender.context.close()
    reader.context.close()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    for width in (320, 390, 1280):
        for kind in ("png", "jpeg"):
            exchange(browser, width, kind)
    browser.close()
