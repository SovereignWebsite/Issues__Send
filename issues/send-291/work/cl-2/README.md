# "Reality, what exists": the list brought up to the site, and a check that keeps it there

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-222](../../../send-222/README.md) / [send-291: The documentation of Send: one complete site, looked after in rounds until it is good](../../README.md)<br>
> **[Comment on issue #291](https://github.com/SovereignWebsite/Issues__Send/issues/291)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-291/)<br>
> Pages: **work/cl-2/README.md** · [work/cl-2/live-v0.2.0/README.md](live-v0.2.0/README.md) · [work/cl-2/short-lists/README.md](short-lists/README.md) · [work/cl-3.send.conductor/README.md](../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/visitor-1-phone.md](../cl-3.send.conductor/visitor-1-phone.md) · [work/cl-3.send.conductor/visitor-2-computer.md](../cl-3.send.conductor/visitor-2-computer.md) · [work/cl-3.send.conductor/visitor-3-phone.md](../cl-3.send.conductor/visitor-3-phone.md) · [work/cl-3.send.conductor/agents/README.md](../cl-3.send.conductor/agents/README.md) · [work/cl-3.send.conductor/agents/visitor-1-every-path.md](../cl-3.send.conductor/agents/visitor-1-every-path.md) · [work/cl-3.send.conductor/agents/visitor-2-person-and-agent.md](../cl-3.send.conductor/agents/visitor-2-person-and-agent.md) · [work/cl-3.send.conductor/problems/README.md](../cl-3.send.conductor/problems/README.md) · [work/cl-3.send.conductor/problems/visitor-1-phone.md](../cl-3.send.conductor/problems/visitor-1-phone.md) · and 4 more
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 25 December 2026, for issue 291.

[The page](https://send.sgit.ai/about/reality/) says: "If it is not listed here, it does not exist." It is where a careful person, or an agent, looks first to see if we tell the truth. **On the live site, v0.1.50, it is wrong in both directions.** It hides what we made since about v0.1.38, and it says things that are not so.

## What was not true

| The page said | The site |
|---|---|
| **Counting: "proposed", in all four rows.** Proposed means "no code" | It counts visits since v0.1.34. The privacy page says so, and this one said that it was only planned. **This is the one that matters most** |
| "Files are saved, not shown" | Pictures, movies, sounds, texts and zips are shown since v0.1.45 |
| "There is no signature" | Secrets and files for somebody with whom you swapped keys are signed since v0.1.50 |
| "Sending a file needs an access key" | Free through Google Drive since v0.1.44, and in a picture since v0.1.48 |
| "A file dropped on the home page is not kept, and the page says where to give it" | The box that sends is on the home page since v0.1.45 |
| A passphrase for several files at once: "absent" | They go as one zip, with a passphrase if you like, since v0.1.45 |
| A secret picture has to be given "once more" on /secret/ | It goes on by itself since v0.1.45 |
| "Eight designs" | Ten since v0.1.35 |

## What was missing

A file inside a picture; the box on the home page; a folder as one zip; who sent it; swapping keys; the picture of a sent file made again; the browser that asks before the six words are gone; Send inside another app; Back on the pages for a secret; the command of the agent programs; the policy page; the first five minutes; the random number of the counting.

## The patch

`reality.patch` goes on `send-54-inside` (9774e55), and also on `send-54-docs` (aa47b97) and `send-53-inside` (d36285a) without a conflict. Then `python3 tools/build.py`. **On v0.1.53 or before, change "v0.1.54" in the first sentence of `audited`.**

- **30 rows are new or changed,** from the code and the names of the tests
- **The first sentence of the page** had 20 dates in it. Now it is short
- **A new check in the gate:** a version of the kind "feature" has to be named in a row, and the files that a row names have to be there. It starts after v0.1.37. **It found one that I had missed myself** (v0.1.41), and a wrong version and a missing file, which I put in to try it

## For somebody else

1. **"Our security agent has not read it yet"** stands beside how a file is handed over (v0.1.46). If cl-1.security.semgrep has read it since, that sentence can go
2. **I did not run old features again.** For the rows that I left as they were, I read the words and looked if the files are there
3. The page is 47,000 pixels long on a phone, because of its tables. "Works today", "on trial" and "not there" as three short lists on top would help people more

**Tested, all pass:** the gate; home (home, look); modes; free; cases (jobs); speed. After the last change of words, the gate.
