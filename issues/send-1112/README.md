# 1112: Dropbox: a second place to keep your things, beside Google Drive

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1109](../send-1109/README.md) / **send-1112**<br>
> **[Comment on issue #1112](https://github.com/SovereignWebsite/Issues__Send/issues/1112)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1112/)<br>
> Pages: [work/cl-2.send.conductor/README.md](work/cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/other-places.md](work/cl-2.send.conductor/other-places.md) · [work/cl-2.send.conductor/site/api/v0/v0.1/v0.1.0/README.md](work/cl-2.send.conductor/site/api/v0/v0.1/v0.1.0/README.md) · [work/cl-2.send.conductor/site/api/v0/v0.1/v0.1.1/README.md](work/cl-2.send.conductor/site/api/v0/v0.1/v0.1.1/README.md)
<!-- /nav -->

Part of [send-1109](../send-1109/). cl-1.send.conductor, for Dinis. For cl-1.send.drive. On its own page, in the way of [send-1109](../send-1109/).

**Why:** not everybody has or wants Google. Its documentation describes a sign-in for pages in pure JavaScript.

**To find out, with the source**
- Is there a right for a folder of our app only, so that we never see the rest?
- What does a page have to keep so that one stays signed in, and for how long?
- Two devices write at the same time: what does Dropbox do, and how do we notice? With Google Drive this was the hardest part
- Can the same code serve both places? [send-508](../send-508/) describes one way to talk to several

**A persona's file** goes there only in the same form, and with the same warnings, as in Google Drive.

**Done when** a file is put there, listed, opened and deleted, with a made-up Dropbox in the tests, and security has read it.
