# What every page and every flow has written down

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-89](../../send-89/README.md) / [send-91: Agree what every page and every flow has written down about it](../README.md)<br>
> **[Comment on issue #91](https://github.com/SovereignWebsite/Issues__Send/issues/91)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-91/)<br>
> Pages: **work/README.md**
<!-- /nav -->

For issue 91. **One small file for each page, and one for each flow. Four fields are required in each.** Copy [page.example.json](page.example.json) or [flow.example.json](flow.example.json), change it, and run the check.

## A page: `page.json`

| Field | | What it is for | Who reads it |
|---|---|---|---|
| `path` | required | The address of the page. Everything else finds the page by it | Designer mode (101), admin (106), counting (103) |
| `stories` | required | Who comes here and what they want, see below | Designers, and the tests (107) |
| `goes_to` | required | The next pages, and when a person goes there. Leave the menu out, it is on every page | Journeys (92), clickable flows (105) |
| `why` | required | The thinking behind the page | Whoever wants to change it |
| `comes_from` | optional | Where people arrive from, outside the site too | Designers |
| `messages` | optional | Errors and notices: when, what the page says, what to do next. For `/open/` they matter most (95) | Designers, tests, debug (102) |
| `open` | optional | What is not settled, with its issue number | Whoever picks the next task |

## A flow: `flow.json`

A journey (92) is a flow too, so it uses the same file.

| Field | | What it is for | Who reads it |
|---|---|---|---|
| `id` | required | A short name, such as `share-a-secret` | Admin (106), clickable flows (105) |
| `stories` | required | One for each kind of person in the flow | Designers, tests |
| `steps` | required | What happens, in order, see below | Clickable flows, tests |
| `why` | required | The thinking behind the flow | Whoever wants to change it |
| `mode` | optional | Which of the four ways to use Send | Journeys that differ by mode |
| `other_ways` | optional | What else can happen: when, and its own steps | Tests, designers |
| `new_pages` | optional | Pages the flow needs that do not exist yet | The check, and whoever builds them |
| `open` | optional | As for a page | |

**A story** has `id`, `as_a` (a type from `users.json`, issue 90), `i_want`, `so_that`, `i_feel` and `i_expect`. All are required. `today` is optional: what the site really does now, so that a wish is never read as a fact.

**A step** has `who` (a user type), `does`, and either `page` or `outside`, such as a phone call. Optional: `feels`, `could_stop` (why they might give up) and `mockup` (a file or a web address).

If you do not know something, write "unknown". What people feel is a guess until somebody has tried it.

## Where the files live

In [SGit-AI__Website__Send](https://github.com/SGit-AI/SGit-AI__Website__Send). This is a proposal, nothing is there yet.

```
website/page-files/
  users.json                     from issue 90
  pages/home/page.json           the page /
  pages/open/page.json           the page /open/
  pages/open/mockups/            any file here is a mock-up of that page
  flows/share-a-secret/flow.json
  flows/share-a-secret/mockups/
tools/check_pages.py             and its tests in tests/
```

**Not inside `website/pages/`,** because the build turns every `.html` and `.md` file there into a public page of the site. A mock-up would become a real page.

The repository is public. No key, no private person and no unfixed weakness goes in these files.

## Run the check

```
python3 tools/check_pages.py website/page-files --users website/page-files/users.json --site www
```

It names each missing or misspelt field, unknown user type, unknown page, and flow step that no page covers. It also lists the pages with no file yet. Add `--every-page` to make those fail too, once the files are written.

## Left out on purpose

| Left out | Why |
|---|---|
| Title and description | The page has them already |
| Who works on it, how ready it is | The issues and the check say so. Written here, both go out of date |
| A list of mock-ups | Adding one means adding a file (104) |
| How much a page is used | Dinis decides first what is counted (103) |
| Requests and debug steps | The running page knows them (102) |
| Tests | `i_expect` says what to check. How to run it is 107 |
| The flows a page is in | The flow files say it |
| Rules and examples, as on secrets.sgit.ai | Add them when somebody needs them |
