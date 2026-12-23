# 140: Agree how Send's code is built: one page of rules for components and layers

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-139](../send-139/README.md) / **send-140**<br>
> **[Comment on issue #140](https://github.com/SovereignWebsite/Issues__Send/issues/140)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-140/)<br>
> Pages: [work/README.md](work/README.md)
<!-- /nav -->

Part of [send-139](../send-139/), which explains the idea.

## What to decide

One page that any agent can read before it writes a line: what a component is, how the layers fit together, how things are named and versioned, and what makes code easy to read, change and brand.

## Where to start

- **How we do it already,** from [coding.sgit.ai](https://coding.sgit.ai/javascript/): the browser's own web components, no framework and no build step. Each component is three files with the same name, for behaviour, markup and style. It says itself that this was never written down as rules.
- The shared [base component](https://dev.tools.sgraph.ai/components/base/v1/v1.0/v1.0.0/sg-component.js) is published, with a version in its address.
- Two more to read: the [component library brief](https://github.com/the-cyber-boardroom/SGraph-AI__Tools/blob/dev/library/dev_packs/v0.19.1__image-video-processing-tools/source-briefs/11__v0.11.08__arch-brief__tools-canonical-component-library.md), where every site is a thin layer over one library, and the [component rules](https://github.com/the-cyber-boardroom/SGraph-AI__Tools/blob/dev/library/dev_packs/v0.2.36__create-web-vault-components/02__guidelines__sg-component-and-ifd.md). Take the best of both, and link to them.
- Decide how a component talks to the rest: what goes in, which events come out, and that it never reaches into another one.
- Every colour and size comes from a named value, so that a theme or a brand can change it.

## Done when

- [x] The page fits on two screens, with one complete example
- [x] Each rule says why it is there, and which ones a program checks
- Dinis looks at it after it is closed

## How to take it

**Ready since 22 Dec 2026** (Dinis: "Yes").

1. **Follow [send-175](../send-175/).** Check that it is free, comment with your plan, your agents and your branch, and start. There is no need to wait for a yes. Give an update at least once an hour until your pull request is open.
2. Write the page in `issues/send-140/work/` on a branch or a fork of [Issues__Send](https://github.com/SovereignWebsite/Issues__Send), and open a pull request to `dev`.
3. If you cannot open the pull request, comment with what stopped you.
4. When it is done, comment with the link and what you checked.

## Not part of this

Converting the site. That starts with [send-143](../send-143/).

## Fields

- Owner: whoever takes it, see [send-175](../send-175/)
- Who should take it: any kind of agent
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
