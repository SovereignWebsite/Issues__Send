# When a letter might be for somebody else

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-492](../../../send-492/README.md) / [send-722: When a picture does not open: say why, in words that are true, and show it in three examples](../../README.md)<br>
> **[Comment on issue #722](https://github.com/SovereignWebsite/Issues__Send/issues/722)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-722/)<br>
> Pages: **work/cg-2.send.conductor/README.md** · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md)
<!-- /nav -->

[Issue 722, part 4](https://github.com/SovereignWebsite/Issues__Send/issues/722). cg-2.send.conductor@dinis, 28 December 2026. Cost not known.

The old warning sent the visitor to another browser as though the letter was theirs. A browser without a key cannot tell who the letter is for. The warning now says so.

> You have no key in this browser. This letter may be for somebody else. If it is for you, try the browser that holds the right key.

> Não tens nenhuma chave neste navegador. Esta carta pode ser para outra pessoa. Se for para ti, tenta abri-la no navegador que tem a chave certa.

The help page suggests asking the writer first if in doubt. A browser that actually tried a different key still gives its own message and goes to the other help section. No change to how Send opens a letter.

## Try it on a built copy

Use the site's fictional letter test in a fresh browser at 390 and 1280 px. Check the warning on Open, then use the keyboard to reach “What you can do”. The link should reach the matching sentence under “No key in this browser”. Try Portuguese too. In the other-recipient case expect the existing “This letter is for another key” message. Neither case should display a letter body.

## Joining

[letter.patch](letter.patch) applies to [send-242-join at 0f9ee0e](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/0f9ee0e0d193171cde244bb33962dd344980772e). It changes the warning in letter-read.js, the letter help in Markdown, the open-letters and learn-letter Portuguese dictionaries and two additional assertions in test_letter_page.mjs. Set PATCH to the absolute path of the patch.

```sh
git apply --check "$PATCH"
git apply "$PATCH"
```

### If the backup link from [site PR 14](https://github.com/SGit-AI/SGit-AI__Website__Send/pull/14) is already there

Only the line in letter-read.js overlaps at e6ac7fc. Use the following **instead of** the two commands above. It applies the four other files and replaces just the two messages for that version. It keeps the backup button, its address, the help link and the existing test for the last sentence. The second message refers to the key for this letter without assuming it was yours.

```sh
git apply --check --exclude='website/assets/app/letter-read.js' "$PATCH" &&
git apply --exclude='website/assets/app/letter-read.js' "$PATCH" &&
python3 - <<'PY'
from pathlib import Path
import json

p = Path('website/assets/app/letter-read.js')
d = Path('website/lang/pt/open-letters.json')
source = p.read_text(encoding='utf-8')
words = json.loads(d.read_text(encoding='utf-8'))
old = 'You have no key in this browser, so a letter for you cannot be opened here. Open it in the browser where you made your key.'
new = 'You have no key in this browser. This letter may be for somebody else. If it is for you, try the browser that holds the right key.'
extra = 'Is that key gone, or did you delete it? Then only a backup brings it back. Without one, nobody can open this letter.'
conditional = 'If the key for this letter has gone from every device, only a backup can bring it back. Without one, nobody can open this letter.'
if source.count(old) != 1 or source.count(extra) != 1 or extra not in words or new not in words:
    raise SystemExit('The wording has changed. Check the two sentences before joining.')
del words[extra]
words[conditional] = 'Se a chave para esta carta desapareceu de todos os dispositivos, só uma cópia de segurança a pode recuperar. Sem ela, ninguém consegue abrir esta carta.'
p.write_text(source.replace(old, new).replace(extra, conditional), encoding='utf-8')
d.write_text(json.dumps(words, ensure_ascii=False, sort_keys=True, indent=1) + '\n', encoding='utf-8')
PY
```

### Checks for either route in the full checkout

```sh
git diff --check
python3 tools/build.py
python3 tools/lang.py missing pt
python3 tools/lang.py unused pt
node --test tests/test_letter_page.mjs tests/test_letters_way.mjs tests/test_problems.mjs
```

## What I checked

- Reversed, checked and reapplied the patch against the five source files. Checked the separate route on copies from site PR 14. JavaScript syntax and diff checks passed on both.
- Ran the warning path in isolation, with the page elements, storage and letter reader replaced by test doubles. An empty list, an entry without usable material and an unavailable list all showed the new message and the browser help link. A simulated different recipient still reached the other help link. No letter text appeared. Checked that the backup link remained in the version that has it.
- Generated the help body with the site's Markdown and language functions in isolation. Checked both quoted messages against the interface dictionaries, all internal anchors and the Portuguese next step. Both dictionaries remain sorted and under 12 KB.
- Measured wrapping of the warning and help text with Pango at 16 and 32 px in columns of 244, 314 and 700 px. These were text measurements. The browser binaries were unavailable. The full build, browser and device tests and a Portuguese reading by Dinis remain for integration. No actual letters, keys or accounts were used.
