"""Test the built audience index without contacting any remote service.

Requires Playwright and Chromium. Pass an axe-core script for WCAG checks.
"""
from pathlib import Path
from urllib.parse import urlparse
import argparse
import json
import mimetypes
import os
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument("www", type=Path)
parser.add_argument("--axe", type=Path)
parser.add_argument("--screens", type=Path)
args = parser.parse_args()
root = args.www.resolve()

def route(r):
    url = urlparse(r.request.url)
    path = (root / url.path.lstrip("/")).resolve()
    if path.is_dir():
        path = path / "index.html"
    if url.hostname == "send.sgit.ai" and root in path.parents and path.is_file():
        r.fulfill(body=path.read_bytes(), content_type=mimetypes.guess_type(path)[0] or "application/octet-stream")
    else:
        r.abort()

names = ["People who hand over logins", "People who work with AI agents"]
links = ["/for/handing-over-logins/", "/for/ai-agents/"]
results = []
with sync_playwright() as w:
    browser = w.chromium.launch(executable_path=os.getenv("CHROME"))
    for width, height, text_scale in [(390,844,100),(1280,900,100),(320,568,100),(390,844,200)]:
        for theme in ["light","dark"]:
            c = browser.new_context(viewport={"width":width,"height":height},color_scheme=theme,service_workers="block")
            c.route("**/*",route)
            p = c.new_page()
            p.goto("https://send.sgit.ai/for/")
            if text_scale != 100:
                p.evaluate("(s)=>document.documentElement.style.fontSize=s+'%'", text_scale)
            cards = p.locator(".g-directory-cards a")
            assert cards.count() == 2
            bounds = []
            for i, card in enumerate(cards.all()):
                assert card.get_attribute("href") == links[i]
                assert card.locator("b").inner_text() == names[i]
                assert card.locator(".g-card-art").get_attribute("aria-hidden") == "true"
                assert card.locator(".g-card-copy").evaluate("e=>e===e.parentElement.firstElementChild")
                # Accessible name contains job and description, not miniature artwork captions.
                assert p.get_by_role("link",name=card.locator(".g-card-copy").inner_text().replace("\n"," "),exact=True).count() == 1
                box = card.bounding_box()
                assert box["width"] > 0 and box["x"] >= 0 and box["x"]+box["width"] <= width+1
                if width in (390,1280) and text_scale == 100:
                    assert box["y"] >= 0 and box["y"]+box["height"] <= height
                bounds.append([round(box["y"]),round(box["y"]+box["height"])])
            assert p.evaluate("document.documentElement.scrollWidth <= innerWidth")
            cards.first.focus()
            p.keyboard.press("Tab")
            assert cards.nth(1).evaluate("e=>document.activeElement===e")
            assert cards.nth(1).evaluate("e=>getComputedStyle(e).outlineStyle!='none'")
            p.keyboard.press("Shift+Tab")
            assert cards.first.evaluate("e=>document.activeElement===e")
            axe_count = None
            if args.axe:
                p.add_script_tag(path=str(args.axe.resolve()))
                axe = p.evaluate("async()=>await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})")
                axe_count = len(axe["violations"])
                assert axe_count == 0, [v["id"] for v in axe["violations"]]
            p.evaluate("()=>{document.activeElement.blur();scrollTo(0,0)}")
            if args.screens and text_scale == 100:
                args.screens.mkdir(parents=True,exist_ok=True)
                p.screenshot(path=str(args.screens/f"{width}-{theme}.png"))
            p.get_by_role("link",name=names[1],exact=False).click()
            assert urlparse(p.url).path == links[1]
            results.append(dict(width=width,height=height,text_scale=text_scale,theme=theme,card_y=bounds,axe_violations=axe_count))
            c.close()
    browser.close()
print(json.dumps(results,indent=2))
