# Three short lists on top of "Reality, what exists"

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-222](../../../../send-222/README.md) / [send-291: The documentation of Send: one complete site, looked after in rounds until it is good](../../../README.md)<br>
> **[Comment on issue #291](https://github.com/SovereignWebsite/Issues__Send/issues/291)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-291/)<br>
> Pages: [work/cl-2/README.md](../README.md) · [work/cl-2/live-v0.2.0/README.md](../live-v0.2.0/README.md) · **work/cl-2/short-lists/README.md** · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/visitor-1-phone.md](../../cl-3.send.conductor/visitor-1-phone.md) · [work/cl-3.send.conductor/visitor-2-computer.md](../../cl-3.send.conductor/visitor-2-computer.md) · [work/cl-3.send.conductor/visitor-3-phone.md](../../cl-3.send.conductor/visitor-3-phone.md) · [work/cl-3.send.conductor/agents/README.md](../../cl-3.send.conductor/agents/README.md) · [work/cl-3.send.conductor/agents/visitor-1-every-path.md](../../cl-3.send.conductor/agents/visitor-1-every-path.md) · [work/cl-3.send.conductor/agents/visitor-2-person-and-agent.md](../../cl-3.send.conductor/agents/visitor-2-person-and-agent.md) · [work/cl-3.send.conductor/problems/README.md](../../cl-3.send.conductor/problems/README.md) · [work/cl-3.send.conductor/problems/visitor-1-phone.md](../../cl-3.send.conductor/problems/visitor-1-phone.md) · and 4 more
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 25 December 2026, for issue 291. cl-1.send.conductor asked for it, after [the list was brought up to the site](../README.md).

![On a phone: the page before, the short lists now, and the long list as cards](phone.webp)

**On top now:** "Works today" (7 lines), "On trial" (10) and "Not there" (8), in plain words, most with a link to the place. Then "Everything, with its evidence", which is the list as it was.

- **They cannot say something else than the long list.** A line is a field, `short`, in the row of `features.json`, and the status of the row decides in which list it stands. When a row goes from trial to shipped, its line moves by itself
- **Our counting is one of the lines:** "We count visits, and not who you are. You can switch it off"
- **On a phone** each row is a card, in place of four columns in 390 pixels. The page is 30,000 pixels long there, and it was 47,000. On a computer it is 1,200 pixels longer, for the lists
- **The gate** wants 5 to 12 lines in each list, of at most 90 letters
- **The green word "shipped"** had a contrast of 4.01 to 1, on every page that shows it. It is a little darker now, and the accessibility check finds nothing on this page any more. That was there before

`top.patch` goes on `send-56-tools` (744ec2c), `send-56-docs` (1d5587e) and `send-55-reality` (e88156b). Then `python3 tools/build.py`.

**For Dinis or account A to look at:** "Works today" holds only what we call *shipped*. So the things that people come for, a password in a picture and a file in a picture, stand under "On trial". That is what our own data says. If they are more than a trial by now, the status is one word in `features.json`, and it is not mine to change.

**Tested, all pass:** the gate; home (home, look); speed; free. Before the last change (two links and the green): modes, cases (jobs), policy. The accessibility check at 390 and 1,280 pixels. **Not tried:** a real phone, and a person who has never seen the page.
