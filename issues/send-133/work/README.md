# What "good" means for Send, and how we check it

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-124](../../send-124/README.md) / [send-133: Turn our quality guidance into checks for Send](../README.md)<br>
> **[Comment on issue #133](https://github.com/SovereignWebsite/Issues__Send/issues/133)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-133/)<br>
> Pages: **work/README.md**
<!-- /nav -->

For [send-133](../). From [coding.sgit.ai](https://coding.sgit.ai/rules/) and [nfrs.sgit.ai](https://nfrs.sgit.ai/), only what fits Send. How code is laid out has its own page, [send-140](../../send-140/work/). When each review runs is in [send-128](../../send-128/work/).

**Who checks:** *program* on every change, *agent* in a review, *person* because it is a judgement. **Today:** ✓ it is checked now, **new** the program here checks it, *partly* on some pages, ○ nothing checks it yet.

| | What we ask | Why | How it is checked | Today |
|---|---|---|---|---|
| | **You can trust it** | | | |
| 1 | No key and no token in a file | Everything here is public | Program: the gate of the site | ✓ |
| 2 | Pages load code only from us, and the encryption at a fixed version | Nobody else can change what you run | Program: the gate | ✓ |
| 3 | Nothing in a file, a name or a link runs as code | A file comes from a stranger | Program, [send-135](../../send-135/). Then an agent, [send-136](../../send-136/) | ○ |
| 4 | Our server learns only what the page says it learns | It is the promise | Agent, watching the requests in a real browser | ○ |
| | **It works** | | | |
| 5 | The whole journey is tested in a real browser | [A test should describe the system](https://nfrs.sgit.ai/testing/index.html) | Program: the browser test | ✓ |
| 6 | No mocks | A mock passes when the real thing is broken | Program: `no_mocks` | **new** |
| 7 | Tests check what the user gets, not how it is made inside | We can change the inside safely | Agent, before a change goes live | ○ |
| 8 | What is live is what we released | Green does not mean live | Program, after each release | ✓ |
| 9 | When it fails, it says what happened and what to do | People stop at an error that they do not understand | Agent playing a user, [send-210](../../send-210/) | ○ |
| 10 | We can build it all again from git, and know how long it takes | [Our guidance has no rule for backups yet](https://nfrs.sgit.ai/backups/index.html) | Agent and infra, every three months | ○ |
| | **Everybody can use it** | | | |
| 11 | Every button, link and field has a name | A screen reader reads the name | Program: `control_names` | **new** |
| 12 | Every column in a table has a title | The same | Program: `column_titles` | **new** |
| 13 | It works by keyboard, with large text, in light and dark, on a small phone | [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/) | Program: axe, in the tests of the home page and the secret page. The other pages are missing. Then an agent | partly |
| | **It is clear and true** | | | |
| 14 | Every claim is true today, or says "coming" | [If it is not on the list, it does not exist](https://nfrs.sgit.ai/documentation/index.html) | Agent, against [what works today](https://send.sgit.ai/about/reality/) | ○ |
| 15 | One thing has one name, and each fact has one home | [Two copies drift apart](https://nfrs.sgit.ai/map/index.html) | Agent | ○ |
| 16 | The same words lead to the same place | The menu should not surprise | Program: `same_words_same_place` | **new** |
| 17 | A number has a date | An old number is a false one | Agent | ○ |
| 18 | A newcomer understands the first screen | They did not choose us | Person, or an agent playing one | ○ |
| 19 | Each page has a version for agents, and is in `llms.txt` | Agents are users too | Program: the gate | ✓ |
| | **It is easy to change** | | | |
| 20 | Every colour is a named value | A theme or a brand changes them all. [Our guidance calls it the best rule to add](https://coding.sgit.ai/css/index.html) | Program: `named_colours` | **new** |
| 21 | No code inside the markup, such as `onclick` | [Changing the look cannot break it](https://coding.sgit.ai/html/index.html) | Program: `no_code_in_markup` | **new** |
| 22 | One version number, raised by every change | We can say what was live, and when | Program: the gate | ✓ |
| 23 | Checks take a minute, and live takes two | Slow checks get skipped | Program, [send-219](../../send-219/) | ○ |

**Room for Dinis:** what else is "good" for you? Each answer becomes a line here.

## The program

[good.py](good.py) makes the six checks marked **new**. It needs only Python, and takes about a second.

**What it finds on the site today** (8a60b07, v0.1.9, 22 December 2026):

| Check | Found | The ones to look at first |
|---|---|---|
| `control_names`, `no_code_in_markup`, `no_mocks` | 0 | |
| `same_words_same_place` | 3 | On the home page, "Share a secret (trial)" leads to the start of `/secret/` from the footer, and to the form from the main button |
| `column_titles` | 3 | A table on the page about prices |
| `named_colours` | 77 | 66 are in `product.css`, the drawings of the new home page. 11 are in `site.css` |

**It can start without mending everything first.** `limits.json` holds today's numbers. The check fails when a number goes **up**. When somebody mends one, they lower the limit in the same change.

**To put it in the pipeline** of the site, for an account that changes that repository: copy `good.py` and `limits.json` to `tools/`, and add this after the gate in `ci.yml`:

```
      - name: What good means for Send (send-133)
        run: python3 tools/good.py --self-test && python3 tools/good.py . --limits tools/limits.json
```

## What it cannot see

It reads the files and does not open a browser. So it does not know what a stylesheet hides, or what a script adds to the page later. Point 13 is for that. A name can be there and still be a bad one: that is for an agent.
