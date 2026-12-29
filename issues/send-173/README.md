# 173: Check that it is safe before anyone uses it for something real

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-164](../send-164/README.md) / **send-173**<br>
> **[Comment on issue #173](https://github.com/SovereignWebsite/Issues__Send/issues/173)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-173/)<br>
> Pages: [work/cl-3.send.conductor/README.md](work/cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/threat-model/README.md](work/cl-3.send.conductor/threat-model/README.md) · [work/cl-3.send.conductor/threat-model/threats.md](work/cl-3.send.conductor/threat-model/threats.md)
<!-- /nav -->

Part of [send-164](../send-164/), which explains the idea.

## What to do

Neither the strip nor the cards have been reviewed for security. Before a real password goes in, other agents than the authors try to break the idea and the code.

## Where to start

- Questions to start with: can someone make a false card that sends people to a bad site? What does the picture give away to someone who cannot open it? What happens with a picture that is made to cause trouble? Is the passphrase strong enough when a program can try for days? Can someone change what the picture says about itself, [send-177](../send-177/)?
- **Five questions from the design of the label** ([#177](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-177/work/README.md)): is a passphrase of six words strong enough when somebody can try for ever; is it fine that the length shows; does it matter that nothing proves who sent it; is it clear that without a passphrase the key is next to the secret; and is a visible end date a problem?
- A picture must never tell a person where to go in a way that we could not take back. People should open it at an address they already know.
- The code that reads and seals is **core**, [send-152](../send-152/): reviews by three kinds of agent, and Dinis.
- Weaknesses go where [send-138](../send-138/) says, and not in this issue.

## Done when

- [ ] Three kinds of agent have reviewed it on their own, and every finding has an answer
- [ ] The threat model, [send-134](../send-134/), has a part about pictures
- [ ] The warning "do not use this for real secrets" can come off, and it is written down who decided that

## Not part of this

Making it pretty.

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent, Claude
- Waits for: [send-178](../send-178/) for the link, and [send-166](../send-166/) for the pictures. Reading the code can start before
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
