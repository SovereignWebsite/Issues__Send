"""Check the static first view of a local Send build. No outgoing requests."""
import argparse
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

WIDTHS = (320, 360, 361, 375, 390, 414, 620, 759, 760, 768, 820, 880, 881, 900, 960, 1024, 1280, 1440)
SCALES = (100, 150, 200)
parser = argparse.ArgumentParser()
parser.add_argument("www", type=Path, help="root of the built site")
parser.add_argument("--chromium", help="optional Chromium executable path")
args = parser.parse_args()
root = args.www.resolve()

def local(route):
    url = urlsplit(route.request.url)
    path = (root / url.path.strip("/")).resolve()
    if url.hostname != "send.sgit.ai" or not path.is_relative_to(root):
        return route.abort()
    if path.is_dir():
        path = (path / "index.html").resolve()
    if path.is_relative_to(root) and path.is_file() and path.suffix in (".html", ".css"):
        return route.fulfill(path=path, content_type=("text/css" if path.suffix == ".css" else "text/html") + "; charset=utf-8")
    route.abort()

measure = """scale => {
  document.documentElement.style.fontSize = scale + '%'
  const steps = document.querySelector('.h-ts')
  const prices = document.querySelector('.h-price')
  const last = steps.lastElementChild
  if (steps.children.length !== 3 || prices.children.length !== 3 ||
      last.querySelector('p b').textContent !== 'send.sgit.ai/open/' ||
      getComputedStyle(steps).display !== 'grid' ||
      getComputedStyle(prices).display !== 'grid') throw Error('Unexpected markup or missing styles')
  const extra = el => el.scrollWidth - el.clientWidth
  const spill = el => Math.max(0, ...[...el.children].map(child =>
    Math.round(child.getBoundingClientRect().right - el.getBoundingClientRect().right)))
  return {
    page: document.documentElement.scrollWidth - innerWidth,
    steps: Math.max(extra(steps), spill(steps), ...[...steps.children].map(extra)),
    prices: Math.max(extra(prices), spill(prices), ...[...prices.children].map(extra)),
    heading: extra(document.querySelector('#safe .h-sec__head'))
  }
}"""

failures = total = 0
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=args.chromium)
    print("Chromium", browser.version)
    for path in ("/", "/pt/"):
        page = browser.new_page(java_script_enabled=False, service_workers="block")
        page.route("**/*", local)
        page.goto("https://send.sgit.ai" + path)
        if not page.evaluate("Array.from(document.querySelectorAll('link[rel=stylesheet]')).every(l=>l.sheet && l.sheet.cssRules.length)"):
            raise RuntimeError("Missing CSS in local build")
        print(path, page.locator("[data-version]").first.get_attribute("data-version"))
        for width in WIDTHS:
            page.set_viewport_size({"width": width, "height": 840})
            for scale in SCALES:
                result = page.evaluate(measure, scale)
                total += 1
                if max(result.values()) > 1:
                    failures += 1
                    print(path, width, str(scale) + "%", result)
        page.close()
    browser.close()
print(f"{failures} failures in {total} layouts")
raise SystemExit(int(failures > 0))
