# How Send's code is built

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-139](../../send-139/README.md) / [send-140: Agree how Send's code is built: one page of rules for components and layers](../README.md)<br>
> **[Comment on issue #140](https://github.com/SovereignWebsite/Issues__Send/issues/140)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-140/)<br>
> Pages: **work/README.md**
<!-- /nav -->

Rules for issue 140, to read before you write a line. **Proposed on 22 December 2026, for Dinis to agree.** The five levels, the versions and "no framework, no build step" were agreed before.

```
 WHO MAY USE WHAT. Nothing points back to the left.

 pages ---> blocks ---> components ---> core       core: no screen. Encryption, requests, storage
   |          ^             ^            ^         components: one job each, never use another one
   +----> custom -----------+------------+         blocks: put components together, and call core
          one customer's own parts, free           our own code never uses custom, only a page does
```

| | Rule | Why | Can a program check it? |
|---|---|---|---|
| 1 | One part is three files, `.js`, `.html`, `.css`, on the shared base | You know where to look | Yes |
| 2 | Folder, files and element share one name, such as `send-passphrase` | One search finds it all | Yes |
| 3 | Use only what the picture allows | A change has a known reach | Yes |
| 4 | Load code only from our own folders | Nobody else can change our page | Yes |
| 5 | An exact version never depends on `latest`, and never changes | An update is a choice | Yes. "Never changes" is 150 |
| 6 | The top of the `.js` says what goes in and comes out | A reader needs only that | Part |
| 7 | Events are `name:what-happened`, sent from the element | You know which one spoke | Yes |
| 8 | An event never carries what someone typed | Every script can hear it | Part |
| 9 | A component never looks outside itself | It works on any page | Part |
| 10 | Only core makes requests, stores or logs | One place to review | Part |
| 11 | Text is never turned into HTML | A file name could run as code | Yes |
| 12 | Every word is in a slot, with a default | Branding needs no code | Part |
| 13 | Every colour and size is a named value | A theme changes them all | Yes |
| 14 | 300 lines a file, 4 spaces, no semicolons | Short files get read | Lines and semicolons |
| 15 | It works by keyboard and screen reader, light and dark | Its insides are hidden | Its own browser test, and a person |

**Names.** `send-` for Send, `sg-` for all our sites, their own word for a customer. If two blocks need the same part, it becomes a component. A customer's version changes settings and custom code only, and custom code never replaces core.

**Versions.** `components/send-passphrase/v0/v0.1/v0.1.0/`, and `latest/` as a full copy of the newest. The last number is for any change that adds or repairs. The middle number is for renaming or removing something. A site lists its versions in one file, `uses.js`, one for each component, because a browser accepts a name only once.

**Goes in.** Simple settings as attributes, never a secret. Lists and typed text as properties. Words as slots.
**Comes out.** One event with facts, such as `{ on, filled, suggested }`. The block then reads `.value`.

**Named values.** The page sets them, under the names in Send's `themes.css` and `site.css`. A name says the job, `--sg-accent`, not the look. New in the example: `--sg-line`, `--sg-focus-line`, `--sg-field-width`.

## What differs from our earlier rules

| Before | Now, and why |
|---|---|
| The base comes from `dev.tools.sgraph.ai` | An exact copy in our own folder. Rule 4 |
| Each component loads the file of shared values | The page has it. We tried: inside a component it hides the page's theme |
| A spare colour each time, `var(--accent, #4ECDC4)` | None. It is a second place to change |
| Events through `document`, some named `sp-cli:` | From the element. Two on one page stay apart |
| Events carry all data before and after, for undo | Facts only. Send has no undo, and this would copy secrets |
| Three tiers, and a manifest file | Five levels, and the top of the `.js` |

## The example

[send-passphrase](example/api/components/send-passphrase/v0/v0.1/v0.1.0/): a passphrase field with a switch and suggested words. [One page](example/index.html) uses it twice, as Send and as a made-up customer.

```
 python3 check_components.py example/api example/uses.js example/index.html      (or --self-test)
 AXE=<path of axe.min.js> node example/test.cjs
```

## Still open

- **The base breaks under a strict security policy** (`style-src 'self'`, tried). The one in Website__Secrets avoids that, but sends events through `document`. For 143 to choose.
- **Picking random words** is in the component for now. For real use it belongs in core, with the real list.
- **150 and 153 write `file-upload`.** By rule 2 it is `send-file-upload`.

Sources: [coding.sgit.ai](https://coding.sgit.ai/javascript/), the [base](https://dev.tools.sgraph.ai/components/base/v1/v1.0/v1.0.0/sg-component.js), the [library brief](https://github.com/the-cyber-boardroom/SGraph-AI__Tools/blob/dev/library/dev_packs/v0.19.1__image-video-processing-tools/source-briefs/11__v0.11.08__arch-brief__tools-canonical-component-library.md), the [component rules](https://github.com/the-cyber-boardroom/SGraph-AI__Tools/blob/dev/library/dev_packs/v0.2.36__create-web-vault-components/02__guidelines__sg-component-and-ifd.md).
