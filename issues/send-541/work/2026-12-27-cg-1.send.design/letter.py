"""Local simulation. Two isolated browsers and a fresh bystander. No files saved."""
import base64
import os
import sys
from pathlib import Path
from time import monotonic
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright

SITE = "https://send.sgit.ai"
WWW = (Path(sys.argv[1]) / "www").resolve()
API = (Path(sys.argv[2]) / "releases").resolve()
QUESTION = "Shall we paint the boat blue?"
ANSWER = "Sim. Levo a tinta azul."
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


def new(browser, width, locale):
    page = browser.new_page(locale=locale, viewport={"width": width, "height": 844}, service_workers="block")
    page.context.route("**/*", offline)
    page.set_default_timeout(15000)
    return page


def fits(page):
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")


def picture(page, selector, kind):
    # Only public card artwork or a finished letter passes between the contexts.
    data = page.locator(selector).evaluate("""async (el, kind) => {
        if (el.decode) await el.decode()
        const src = el.naturalWidth || el.width
        const c = document.createElement("canvas")
        c.width = kind === "png" ? src : 960
        c.height = Math.round((el.naturalHeight || el.height) * c.width / src)
        c.getContext("2d").drawImage(el, 0, 0, c.width, c.height)
        return c.toDataURL("image/" + kind, .7).split(",")[1]
    }""", kind)
    return dict(name="sample." + kind, mimeType="image/" + kind, buffer=base64.b64decode(data))


def prepare(page, name):
    page.goto(SITE + "/")
    page.locator("#paste-button:not(.waits)").wait_for()
    page.click("#swap-keys")
    page.fill("#swap-first-name", name)
    page.click("#swap-make")
    page.locator("#swap-picture img").wait_for()


def write(page, message, kind):
    page.fill("#letter-write", message)
    assert not page.is_checked("#letter-names")
    page.click("#letter-make")
    page.locator("#letter-save").wait_for()
    fits(page)
    return picture(page, "#letter-picture", kind)


def receive(page, envelope, expected):
    page.goto(SITE + "/open/")
    start = monotonic()
    page.set_input_files("#open-picture", envelope)
    page.locator("#letter-text").wait_for()
    seconds = monotonic() - start
    assert page.inner_text("#letter-text") == expected
    assert page.is_visible("#letter-compare")
    fits(page)
    return round(seconds, 2)


def exchange(browser, width, kind):
    writer = new(browser, 1280, "en-GB")
    reader = new(browser, width, "pt-PT")
    other = new(browser, width, "en-GB")
    try:
        prepare(reader, "Amber Finch")
        card = picture(reader, "#swap-picture img", kind)
        prepare(writer, "Mint Kite")
        writer.goto(SITE + "/")
        writer.locator("#paste-button:not(.waits)").wait_for()
        writer.set_input_files("#file", card)
        writer.locator("#swap-kept-now").wait_for()
        writer.goto(SITE + "/contacts/")
        writer.get_by_role("button", name="Write a letter to Amber Finch", exact=True).click()
        first = write(writer, QUESTION, kind)
        out_time = receive(reader, first, QUESTION)
        reader.locator("#letter-back").filter(has_text="Responder a Mint Kite").click()
        reply = write(reader, ANSWER, kind)
        back_time = receive(writer, reply, ANSWER)
        assert "It answers your last letter" in writer.inner_text("#letter-ticks")
        receive(reader, first, QUESTION)
        assert reader.is_visible("#letter-again")
        other.goto(SITE + "/open/")
        other.set_input_files("#open-picture", first)
        other.locator("#letter-wrong").wait_for()
        assert "no key in this browser" in other.inner_text("#letter-wrong")
        assert QUESTION not in other.inner_text("body")
        print(width, kind, out_time, back_time)
    finally:
        for page in (reader, writer, other):
            page.context.close()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    for width in (390, 320, 1280):
        for kind in ("png", "jpeg"):
            exchange(browser, width, kind)
    browser.close()
