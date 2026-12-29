"""Read the Send sources locally and print a Markdown list. No network or writes."""
import argparse
from collections import Counter
from html.parser import HTMLParser
import json
from pathlib import Path


def read(path):
    return json.loads(path.read_text(encoding="utf-8"))


class Pictures(HTMLParser):
    def __init__(self):
        super().__init__()
        self.files, self.outputs, self.drawings = [], [], []
        self.parts, self.generated = [], []
        self.depth = 0

    def handle_comment(self, data):
        marker = data.strip().split()
        if marker[:1] == ["part:"]:
            self.parts.append(marker[1])
        elif marker in (["letters"], ["examples"]):
            self.generated.append(marker[0])

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "img":
            if a.get("src"):
                self.files.append(a["src"].removeprefix("/assets/"))
            else:
                self.outputs.append(a.get("id", "unnamed"))
        if tag == "svg":
            if not self.depth:
                self.drawings.append(0)
            self.depth += 1
        if tag == "text" and self.depth:
            self.drawings[-1] += 1

    def handle_endtag(self, tag):
        if tag == "svg":
            self.depth -= 1


def inspect(folder, name, seen=()):
    if name in seen:
        raise ValueError("Recursive part " + name)
    src = next((folder / (name + ext) for ext in (".html", ".md")
                if (folder / (name + ext)).is_file()), None)
    if not src:
        raise FileNotFoundError(folder / name)
    data = Pictures()
    data.feed(src.read_text(encoding="utf-8"))
    data.close()
    for part in data.parts:
        # Shared inputs are listed separately. SVG numbers refer to the page file.
        sub = inspect(website / "parts", part, seen + (name,))
        data.files.extend(sub.files)
        data.outputs.extend(sub.outputs)
        if any(sub.drawings):
            raise ValueError("New labelled drawing in shared part " + part)
    return data


def names(items):
    return ", ".join(f"`{x}`" for x in items) or "-"


def assets(group):
    return read(website / "data" / (group + ".json"))


def report():
    pages = read(website / "lang/pages.json")
    config = read(website / "site.json")
    previews = {u: v["image"] for v in config["previews"] for u in v["pages"]}
    assert set(pages["whole"]) <= set(pages["pages"])
    totals = Counter()
    print("# Pictures by page\n")
    print("Paths in the image column start at website/assets/. For drawings, 3 (2) means the third SVG in the page source has two text elements. A dash means none in this scan. The last column lists image slots filled at run time.\n")
    print("| Portuguese address | Link preview | Images or list below | SVG number (labels) | Output slots |")
    print("|---|---|---|---|---|")
    for url in sorted(pages["pages"]):
        data = inspect(website / "pages", url.strip("/") + "/index" if url != "/" else "index")
        preview = previews.get(url, config["preview"]["image"]).split("/")[-1]
        totals[preview] += 1
        address = "/pt" + url if url in pages["whole"] else url + "?lang=pt"
        draws = [f"{i} ({n})" for i, n in enumerate(data.drawings, 1) if n]
        totals["drawings"] += len(draws)
        totals["labels"] += sum(data.drawings)
        totals["pages with labels"] += bool(draws)
        print(f"| `{address}` | {preview} | {names(data.files + data.generated)} | "
              f"{', '.join(draws) or '-'} | {names(data.outputs)} |")
    print("\n" + ", ".join(f"{v} {k}" for k, v in sorted(totals.items())) + ".")
    ex = assets("examples")
    print("\n## /pt/examples/\n")
    for group in ("messages", "closed", "examples"):
        stems = [entry["id"] for entry in ex[group]]
        if group == "examples":
            print("- File cards in assets/examples/ " + names("send-example-" + x + ".webp" for x in stems))
        print("- " + ("File previews" if group == "examples" else group.capitalize())
              + " in assets/examples/ " + names(x + ".webp" for x in stems))
    count = len(assets("letters")["pages"])
    print("\n## /pt/learn/letters/\n")
    print(f"Alongside the card in the table, the sequence runs from 01.webp to {count:02}.webp. "
          "01 and 02 are local in assets/letters/. Check the later slides and the PDF with the maker.")
    print("\n## Storyboards outside the Portuguese page list\n")
    print("The index uses the first scenes. /storyboards/all/ repeats the panels. Review the character labels on /storyboards/model-sheet/ separately.\n")
    for path in sorted((website / "storyboards").glob("[0-9][0-9]__*.json")):
        board = read(path)
        print(f"- `/storyboards/{board['slug']}/` has {len(board['scenes'])} panels in `{path.name}`.")
    print("\n## /admin/media/ outside the Portuguese page list\n")
    print("Preview files under assets/media/. Check the words in the original and in the preview separately.\n")
    for item in assets("media")["items"]:
        if item.get("preview"):
            print(f"- `{item['preview']}` ({item['kind']}, {item['state']})")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("site", type=Path, help="Root of a local Send site checkout")
    website = parser.parse_args().site / "website"
    report()
