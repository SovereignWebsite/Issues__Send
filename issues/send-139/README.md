# 139: Build Send from versioned web components: easy to read, change, share and brand

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../send-1/README.md) / **send-139**<br>
> **[Comment on issue #139](https://github.com/SovereignWebsite/Issues__Send/issues/139)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-139/)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** Versioned web components: thought through, nobody builds it now; kept for white label in 116. See also [send-116](../send-116/).

## The idea

**Everything a person sees on Send is a small part with a version: a web component.** We can share a part between our sites, and a customer can swap it for their own. That is what makes a customised version cheap to make and cheap to keep up to date.

From Dinis, by voice, 22 Dec 2026: code that is "easy to read, easy to maintain, easy to change, and easy to customize". And: "the code reusability and the components and the ability to inject components and to recycle components is super critical".

## Why it matters

**White label is not a side idea.** Dinis: "it's one of the core commercialization angles that we have". See [send-116](../send-116/). If every customer's version is a copy that someone changed by hand, each update costs more than the last. If it is our release plus a few parts of their own, an update is one pull request.

```
 A CUSTOMER'S REPOSITORY (may be private)     settings, text, pictures, their own components
          |  names one release of ours
          v
 SCREENS          web components, each with a version, shared by our sites
          |  contract
 SENDING AND OPENING    the steps, and which features are on (#64)
          |  contract                      |  contract
 ENCRYPTION                          WHERE FILES ARE KEPT
 api.send.sgit.ai, pinned today      this tab, this device, Google, SG/Send, or their own
```

## Where we are, checked 22 Dec 2026

| Piece | State |
|---|---|
| Encryption as a pinned, versioned release | **Works today**, at [api.send.sgit.ai](https://api.send.sgit.ai/) |
| A shared base for web components, with a version in its address | **Published**, at [dev.tools.sgraph.ai](https://dev.tools.sgraph.ai/components/base/v1/v1.0/v1.0.0/sg-component.js) |
| Web components on a site of ours | secrets.sgit.ai and others use them |
| Web components on send.sgit.ai | **None.** Its pages are seven plain files that mix what is shown with what is done |
| Folders for `latest` and for each version | Not on Send yet: [send-150](../send-150/) |
| Written rules for components | None in one place. [coding.sgit.ai](https://coding.sgit.ai/javascript/) describes the habit, and says that nobody wrote it down |

## Small tasks

- [send-140](../send-140/) Agree how Send's code is built: one page of rules for components and layers
- [send-141](../send-141/) Map today's code of send.sgit.ai into components and layers (after [send-140](../send-140/))
- [send-142](../send-142/) Design the APIs between the layers, so that each layer can be replaced (after [send-140](../send-140/))
- [send-143](../send-143/) Make the first component: the box where a file is dropped (after [send-140](../send-140/), [send-141](../send-141/))
- [send-150](../send-150/) Lay out the code as an API: one folder for the latest, one for each version (after [send-140](../send-140/))
- [send-152](../send-152/) Decide which code is locked down and which can change freely (after [send-140](../send-140/))
- [send-153](../send-153/) Give mature components a version of their own (after [send-150](../send-150/), [send-152](../send-152/), [send-143](../send-143/))
- [send-154](../send-154/) Make the levels real: a check that stops a change without the right sign-offs (after [send-152](../send-152/))
- [send-144](../send-144/) Use the same release on several sites: Send, the examples, and one more (after [send-143](../send-143/), [send-142](../send-142/), [send-150](../send-150/))
- [send-151](../send-151/) Let any website send a file or a secret, with one line of HTML (after [send-144](../send-144/))
- [send-145](../send-145/) Let a customer replace or add a component, without touching our code (after [send-144](../send-144/))
- [send-146](../send-146/) Show how a customer's private repository stays up to date with ours (after [send-145](../send-145/))
- [send-147](../send-147/) A page that shows every component, with examples to try (after [send-143](../send-143/))
- [send-148](../send-148/) Make the code easy to read and change, and prove it (after [send-143](../send-143/))

## Not all code is the same

Some code we want "to do it once, do it right, and very rarely change". Other code should change every day. So each part has a level, and the level decides who has to sign off a change. Dinis agreed the five levels on 22 Dec 2026, see [send-152](../send-152/). A page is a stack of blocks.

```
 LOCKED DOWN                                                         FREE TO CHANGE
 core            components           blocks          pages           custom
 encryption,     mature parts, each   screens,        which blocks    one customer's
 keys, uploads   with its version     steps, text     go where        own parts
 many reviews,   one review by        tests, and a    tests           the customer
 and Dinis       another agent        quick look                      decides
```

Mature components get a version of their own, [send-153](../send-153/), so that a change to the site does not touch them.

## Who uses it

send.sgit.ai itself, every example in [send-117](../send-117/), every customer's version, and any other website that wants people to send a file or a secret there. All of them load the same code from `/api/`. Each one names an exact version, such as v0.5.105, or uses `latest` (Dinis, 22 Dec 2026).

## To decide

1. **Which address?** The encryption is at api.send.sgit.ai today. Proposed: keep that host, and put `latest` and the version folders there, so that there is one place.

## One rule that no customer can change

The parts that encrypt a file, and that show who can open it, are always ours and always the same. A brand can change how Send looks and what is around it, never its promise.

## Done when

- [ ] send.sgit.ai is made of components, and people notice no difference
- [ ] Two of our sites share a component from the same release
- [ ] A made-up customer has its own version with a component of its own, and moves to our next release with one pull request

## Fields

- Owner: not set
- Account: any
- Platform: every one we connect
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026
- Related: [send-62](../send-62/), [send-64](../send-64/), [send-112](../send-112/), [send-114](../send-114/), [send-116](../send-116/), [send-117](../send-117/), [send-133](../send-133/)

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
