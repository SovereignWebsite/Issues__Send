# 311: Run the whole site on digital twins: a switch that replaces the Send server and Google, and keeps the data in this browser

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../send-220/README.md) / **send-311**<br>
> **[Comment on issue #311](https://github.com/SovereignWebsite/Issues__Send/issues/311)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-311/)<br>
> Pages: [work/cg-1/README.md](work/cg-1/README.md) · [work/cg-1-drive-tests/README.md](work/cg-1-drive-tests/README.md) · [work/cg-1-requests/README.md](work/cg-1-requests/README.md) · [work/cg-1-send-tests/README.md](work/cg-1-send-tests/README.md) · [work/cg-1-switch/README.md](work/cg-1-switch/README.md) · [work/cl-2/README.md](work/cl-2/README.md) · [work/cl-2-copy/README.md](work/cl-2-copy/README.md) · [work/cl-2-copy/address/README.md](work/cl-2-copy/address/README.md) · [work/cl-2-copy/address/google.md](work/cl-2-copy/address/google.md)
<!-- /nav -->

> **Not used (31 Dec 2026):** twin.patch of PR [475](https://github.com/SovereignWebsite/Issues__Send/pull/475), the test of PR [472](https://github.com/SovereignWebsite/Issues__Send/pull/472) and the request functions of PR [342](https://github.com/SovereignWebsite/Issues__Send/pull/342) are taken in and not on the site, and they stay out: the trial copy now works another way (tools/twin/first.js, door.mjs). [The audit](https://github.com/SovereignWebsite/Site__Agent__Programme-Manager/blob/dev/site/factory/dinis-cruz/cl-1/send-pm/lost-work-2026-12-31.md).

Part of [send-220](../send-220/). The idea of a twin is on [twins.sgit.ai](https://twins.sgit.ai/what-is-a-twin/index.html): "an interface to reality, not a simulation of it". The one that works there is a copy of S3, and its test is that the program that uses it cannot tell the difference. This task asks for the same.

Dinis, 23 Dec 2026: "it's a refactoring of the code so that the code does not know if it's working with Google ... or not, and basically the twin replaces a live server. ... a twin in this case for SG send and a twin for Google, which basically replicates the exact functionality based on parameters that we give the twin, and that should be a feature of the website. So ... we can basically run the whole website using the digital twin as a feature toggle, and in this case, it should use local storage as the place to store the data."

```
 the pages        one door for each service        switch OFF: the real one
 of Send    -->   send(request) --> answer   --->  send.sgraph.ai, Google Drive
 (no page         google(request) --> answer
  knows which)                              --->   switch ON: the twin, in this browser,
                                                   data in local storage, with your settings
```

## Why

- **Anybody can try all of Send,** with no access key, no account and no cost: a file, a vault, Google Drive
- **We can test what we cannot reach.** No agent can sign in to Google, and nobody has sent a file through the real one yet
- **We can show what goes wrong:** a full Drive, a key that is used up, a slow server, a link that has ended
- **Films, screenshots and invented users** get the whole product, and leave nothing on a server

## What we have today

| | Today | What is missing |
|---|---|---|
| The Send server | A copy in memory, in the tests of the API (`tests/server.mjs`) | It needs Node, and a visitor cannot use it |
| Google | A pretend Google in `tests/test_google.mjs`: sign-in, upload in parts, a full Drive, a refusal | The same. The page accepts it only on a developer's machine |
| The door | Google: one file, `google.js`, makes nearly all requests. Send: the release of the API makes them, to an address that can be chosen | One small door for each, that every request goes through |

## The settings of a twin

- **Send:** how many uses the access key has left, a limit for the day ([send-279](../send-279/)), the largest file, a clock that can be moved forward (so that a link ends now), slow, not reachable, an error for one address
- **Google:** the sign-in is accepted, refused or closed, a wider permission than we asked for, the Drive is full, the connection drops in the middle, the file was removed

## Small tasks, one pull request each

1. **The doors.** Every request to the Send server and to Google goes through one function for each. Nothing changes for a visitor, and all tests stay green
2. **The twin of Send:** the 24 addresses for transfers first, vaults after that. Storage is a part that can be changed: local storage on the site, memory in the tests
3. **The twin of Google:** sign-in, upload, permission, download, remove, revoke
4. **Tests that run twice:** the same list of requests goes to the twin and to the real service, and the answers are compared. That is what keeps a twin honest. For Send this exists between the old server and the new one ([send-287](../send-287/): 27 of 27 the same). For Google it needs one signed-in run by a person
5. **The switch and the settings,** on Settings and in Admin, and an address that turns it on, for a film or a test
6. **Our own tests use the twins,** and the two pretend servers go away

## Rules

1. **Nobody can mistake it.** While the switch is on, every page says so at the top, with a button that turns it off. A link made with a twin says that it opens only in this browser
2. **Never a mix.** With the switch on, nothing goes to the real services, and the security policy of the page holds it. A real access key and a real Google sign-in are never given to a twin
3. **Nobody can switch it on for somebody else without them seeing it.** An address that turns it on asks first
4. **The twin has the limits of the real one,** and never does something that the real one cannot

## Take care

- **Local storage holds about 5 MB** in most browsers, and bytes written as text take a third more. So files stay small, about 3 MB together. The browser's database (IndexedDB) holds much more: start with local storage, as Dinis asked, and leave the door open
- **It is one browser.** Sending from one tab and opening in another works. Another phone does not see it
- **Two more copies of a service to look after.** Without task 4 they drift, and then the tests prove nothing

## Done when

- [ ] With the switch on and the internet off, somebody sends a file, opens it, makes a vault, and sends through Google Drive
- [ ] No page of Send names the twin in its own code: only the two doors know
- [ ] The same list of requests gives the same answers from the twin and from the real Send server
- [ ] Each setting above can be chosen, and the page shows the right words for it
- [ ] A security review has read the switch

## Fields

- Owner: not set
- Who should take it: an agent that knows the code of the site. Task 1 first, alone. Then 2 and 3 can go side by side
- Waits for: the release v0.1.22, because task 1 touches the same files
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 23 Dec 2026. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
