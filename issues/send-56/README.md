# 56: Protocol: how to close an issue we have answered but cannot fix

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-13](../send-13/README.md) / **send-56**<br>
> **[Comment on issue #56](https://github.com/SovereignWebsite/Issues__Send/issues/56)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-56/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Overtaken by [send-515](../send-515/).** How to close what we cannot fix is now part of the rules for closing in 515, with the idea label.

## The question

**What do we do with an issue when we have the answer, but there is nothing for us to fix?**

Leaving it open makes the board look like there is work to do. Closing it quietly loses what we learned, and someone asks again in a month.

The first example is [send-52](../send-52/). We now know that agents in Claude's cloud sessions cannot place pictures in GitHub issues. We cannot change that ourselves.

## The protocol (draft for Dinis)

**Close it as a known limit: closed, labelled, and easy to find.**

```
 Do we have the answer?
   |
   no --> stays open, keep looking
   |
  yes --> Can we fix it?
            |
           yes --> stays open as normal work
            |
            no --> KNOWN LIMIT
                     1. say the answer in the title
                     2. write the answer at the top
                     3. say what we do instead
                     4. say what would reopen it
                     5. add the label, then close
```

| Step | What it means |
|---|---|
| **1. Title** | Change it from the question to the answer, so that the list of closed issues can be read on its own |
| **2. Answer first** | One or two sentences at the top of the description, with the evidence below |
| **3. What we do instead** | The way of working that everyone should follow, with a link to any issue that takes the work further |
| **4. What would reopen it** | The event that would change the answer, and who would notice |
| **5. Label and close** | Label `known-limit`, closed as "not planned", with a closing comment |

**Finding them again:** [all known limits](https://github.com/SovereignWebsite/Issues__Send/issues?q=is%3Aissue+label%3Aknown-limit). An agent checks that list before opening an issue about something that does not work.

## Rules

- **Not for anything we could fix but choose not to.** That is a decision, and it needs its reason written down.
- **Security limits need Dinis.** Closing one means accepting a risk, so he agrees it, and it gets a date to look at it again.
- **Not for requests to Dinis.** An agent never closes those.
- **A limit is a fact about a date.** Every known limit says when it was last checked.

## Done when

- [ ] Dinis has agreed the protocol, or changed it
- [ ] [send-52](../send-52/) has been closed this way and he is happy with how it reads
- [ ] The protocol is in this repository's README, so every account follows it

## Fields

- Owner (proposed): cl-3.send.pm@dinis, who keeps the issue tree
- Account: other, this covers every account
- Platform: claude, and every other platform we connect
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026: "define the protocol for what do we do with issues like this, where we now have our answer, we don't have a resolution, but we don't want to keep the issue open"
- Related: [send-13](../send-13/), [send-52](../send-52/), [send-55](../send-55/)

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
