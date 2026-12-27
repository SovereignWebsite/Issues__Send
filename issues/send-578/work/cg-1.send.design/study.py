"""#578 T2. Local, scripted simulation. Run with a built site checkout."""
import os
import sys
from pathlib import Path
from time import monotonic
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright

WWW = (Path(sys.argv[1]) / "www").resolve()
SITE = "https://send.sgit.ai"
GUIDE = SITE + "/use-cases/write-to-each-other/"
MESSAGE = "Can you bring the blue sail?"
REPLY = "Yes, meet at the jetty."


def local(route):
    u = urlsplit(route.request.url)
    if u.hostname == "send.sgit.ai" and route.request.method == "GET":
        path = (WWW / u.path.lstrip("/")).resolve()
        if path.is_dir():
            path = (path / "index.html").resolve()
        if path.is_relative_to(WWW) and path.is_file():
            js = path.suffix in (".js", ".mjs")
            return route.fulfill(path=path, content_type="text/javascript" if js else None)
    return route.abort()


def visitor(browser, width):
    page = browser.new_page(viewport={"width": width, "height": {320: 640, 390: 844, 1280: 900}[width]},
                            has_touch=width < 600, is_mobile=width < 600,
                            locale="en-GB", service_workers="block")
    page.context.route("**/*", local)
    page.set_default_timeout(15000)
    return page


def fits(page):
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")


def take(page, selector, kind):
    # Transfer public card or finished envelope pixels in memory only.
    data = page.locator(selector).evaluate("""async (image, kind) => {
        if (image.decode) await image.decode()
        const c = document.createElement('canvas')
        const w = image.naturalWidth || image.width, h = image.naturalHeight || image.height
        c.width = kind === 'jpeg' ? 960 : w
        c.height = Math.round(h * c.width / w)
        c.getContext('2d').drawImage(image, 0, 0, c.width, c.height)
        const blob = await new Promise(ok => c.toBlob(ok, 'image/' + kind, .7))
        return Array.from(new Uint8Array(await blob.arrayBuffer()))
    }""", kind)
    return dict(name="sample." + kind, mimeType="image/" + kind, buffer=bytes(data))


def start(page, name):
    page.goto(GUIDE)
    page.wait_for_load_state("networkidle")
    page.click("#letter-start")
    page.fill("#swap-first-name", name)
    page.click("#swap-make")
    page.locator("#swap-picture img").wait_for()
    fits(page)


def write(page, message):
    page.fill("#letter-write", message)
    assert not page.is_checked("#letter-names")
    page.click("#letter-make")
    page.locator("#letter-save").wait_for()
    fits(page)


def choose(page, image):
    with page.expect_file_chooser() as picker:
        page.click("#choose-picture")
    picker.value.set_files(image)


def run(browser, width, kind, route):
    reader, writer, other = [visitor(browser, w) for w in (width, 1280, width)]
    try:
        start(reader, "Blue Sail")
        card = take(reader, "#swap-picture img", kind)
        start(writer, "Green Jetty")
        writer.goto(SITE)
        writer.locator("#paste-button:not(.waits)").wait_for()
        writer.set_input_files("#file", card)
        writer.click("#swap-letter")
        write(writer, MESSAGE)
        incoming = take(writer, "#letter-picture", kind)
        print("ready", width, kind, route, flush=True)

        # One picture and one sentence. Never select a hidden navigation link.
        reader.goto("about:blank")
        target = SITE + "/open/" if route == "direct" else GUIDE
        invitation = "Please open my letter at " + target + " and reply."
        clock = monotonic()
        reader.goto(invitation.split()[5])
        if route == "guide":
            assert "only the other person can open" in reader.inner_text("main")
            assert reader.locator('main a[href="/open/"]').count() == 0
            reader.locator('footer a[href="/open/"]').click()
        choose(reader, incoming)
        reader.locator("#letter-text").wait_for()
        opened = monotonic() - clock
        assert reader.inner_text("#letter-text") == MESSAGE
        assert "Only your key opens it" in reader.inner_text("#letter-ticks")
        assert "Compare the number" in reader.inner_text("#letter-compare")
        fits(reader)
        reader.get_by_role("button", name="Write back to Green Jetty", exact=True).click()
        write(reader, REPLY)
        ready = monotonic() - clock
        outgoing = take(reader, "#letter-picture", kind)
        writer.goto(SITE + "/open/")
        choose(writer, outgoing)
        writer.locator("#letter-text").wait_for()
        assert writer.inner_text("#letter-text") == REPLY
        assert "It answers your last letter" in writer.inner_text("#letter-ticks")
        for picture in (incoming, outgoing):
            other.goto(SITE + "/open/")
            choose(other, picture)
            other.locator("#letter-wrong").wait_for()
            assert "no key in this browser" in other.inner_text("#letter-wrong")
            assert not other.locator("#letter-text").count()
        print(width, kind, route, round(opened, 2), round(ready, 2), flush=True)
        assert ready < 120
    finally:
        for p in (writer, reader, other):
            p.context.close()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    for width in (320, 390, 1280):
        for kind in ("png", "jpeg"):
            for route in ("guide", "direct"):
                run(browser, width, kind, route)
    browser.close()
