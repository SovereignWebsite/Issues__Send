"""Find one known English label in inline drawings on Portuguese pages."""
from html.parser import HTMLParser
import argparse
import json
from pathlib import Path


class FileLabel(HTMLParser):
    def __init__(self):
        super().__init__()
        self.depth = 0
        self.number = 0
        self.words = None
        self.hits = []

    def handle_starttag(self, tag, attrs):
        if tag == "svg":
            if not self.depth:
                self.number += 1
            self.depth += 1
        if tag == "text" and self.depth:
            self.words = []

    def handle_data(self, data):
        if self.words is not None:
            self.words.append(data)

    def handle_endtag(self, tag):
        if tag == "text" and self.words is not None:
            if " ".join("".join(self.words).split()) == "A file for you":
                self.hits.append(self.number)
            self.words = None
        if tag == "svg":
            self.depth -= 1


def check(urls, built):
    failed = False
    for url in sorted(urls):
        path = built / "pt" / url.strip("/") / "index.html"
        if not path.is_file():
            print(f"/pt{url} missing page")
            failed = True
            continue
        labels = FileLabel()
        labels.feed(path.read_text(encoding="utf-8"))
        labels.close()
        if labels.hits:
            print(f"/pt{url} English file label in SVG " + ", ".join(map(str, labels.hits)))
            failed = True
    return int(failed)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("site", type=Path, help="Root of the local site checkout")
    parser.add_argument("built", type=Path, help="Build folder containing pt/")
    args = parser.parse_args()
    pages = json.loads((args.site / "website/lang/pages.json").read_text(encoding="utf-8"))
    raise SystemExit(check(pages["whole"], args.built))
