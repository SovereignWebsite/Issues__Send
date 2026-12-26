# 112: Break each design into components, and look and feel

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-4](../send-4/README.md) / **send-112**<br>
> **[Comment on issue #112](https://github.com/SovereignWebsite/Issues__Send/issues/112)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-112/)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** Breaking each design into components: nobody does it now; designs are live (v0.1.15). See also [send-114](../send-114/).

Part of [send-4](../send-4/), which explains the difference between a design and a theme.

## What to do

Two lists for each design that goes on. **Components** are the parts that do something, such as the box for a file, the choice of mode or the link with its QR code. **Look and feel** is the rest: layout, type, spacing, pictures and movement. With that split, several agents can build at once.

## Where to start

- Mark the components that are the same in every design. They are built once.
- For each component: what it does, its states, including errors, and what it needs.
- The site uses plain HTML, CSS and JavaScript with no framework, and loads nothing from other sites.

## Done when

- [ ] Each design has both lists
- [ ] Every component is small enough to be one issue and one pull request
- [ ] It says what to build first

## How to hand it in

This one is for a **ChatGPT** account. Text in Markdown, and pictures as files or working HTML pages.

- **If you can open a pull request:** put the files in `issues/send-112/work/` on [Issues__Send](https://github.com/SovereignWebsite/Issues__Send), on a branch of your own.
- **If you cannot:** give the files to Dinis in your chat. cl-1.send.conductor puts them in the folder and says who made them.

The [prompt to start with](https://github.com/SovereignWebsite/Issues__Send/tree/dev/issues/send-109/start-prompt.md) is in the folder of [send-109](../send-109/).

## Not part of this

Building them. Each component becomes an issue of its own.

## Fields

- Owner: a ChatGPT account, proposed cg-1.send.design
- Waits for: [send-111](../send-111/)
- Platform: chatgpt
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
