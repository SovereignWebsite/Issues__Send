# 280: Send a file as a picture that only one person can open

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-164](../send-164/README.md) / **send-280**<br>
> **[Comment on issue #280](https://github.com/SovereignWebsite/Issues__Send/issues/280)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-280/)<br>
> Pages: [work/cl-2/README.md](work/cl-2/README.md) · [work/file-picture/format-1.md](work/file-picture/format-1.md)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** v0.1.48, v0.1.49 and v0.1.53 built files inside pictures for one person. See also https://send.sgit.ai/versions/, [send-418](../send-418/).

Part of [send-164](../send-164/). Its brother for a secret is [send-170](../send-170/).

**In one line:** you drop somebody's key and a file on the page, and you get a picture. Only that person can open it, with their private key, so the picture can travel through any chat.

Dinis, 23 Dec 2026: "a new issue to send files using images? With a public key, private key, I'm not sure if we have that already." **We have half of it:** a secret for one person, as a picture, is live on [Send](https://send.sgit.ai/send/). There was no issue for a file.

## Two ways, and we may want both

```
 IN THE PICTURE       file --> locked for their key --> the picture IS the file
                      goes to no server, needs no access key, only for small files

 BEHIND THE PICTURE   file --> locked for their key --> stored (our server, or Google Drive)
                      the picture holds the address and the locked key. For larger files
```

| | In the picture | Behind the picture |
|---|---|---|
| How large | Our pictures hold about 600 bytes today. [The newsroom's strip](https://newsroom.sgit.ai/demos/secret-strip/index.html) carries 4.2 KB, and lived through being made smaller. What a picture sent "as a file" can hold is not measured | Under 4 MB on our server today, and more once [send-18](../send-18/) or [send-72](../send-72/) is done |
| Access key | None, so it is also a way to try Send for free, see [send-279](../send-279/) | On our server yes, on Google Drive no |
| Can you take it back? | No | Yes, by deleting the stored file |

## Where to start

- **Use what is there:** the lock for one person and the picture on /send/ ([send-238](../send-238/)), and contacts ([send-241](../send-241/)). Do not make new encryption.
- **Measure first:** which size comes through WhatsApp, Signal, Slack and email, sent as a photo, and sent as a file. Chats make photos smaller, and that decides how large the first way can be.
- **Behind the picture may be the quick one:** a link for one person exists already, and it has to become a picture as a secret has.
- Try it with the [test agents](https://send.sgit.ai/test-agents/), whose private keys are published on purpose.

## Done when

- [ ] A table says how much a picture can carry, for each way of sending it, from real tries
- [x] A small file goes in a picture from one browser to another, and comes out the same, byte for byte, with its name
- [x] A larger file goes behind a picture, for one person
- [x] With another key it does not open, and a test proves it
- [ ] The page says before you start which of the two it will be, and whether you can take it back

## Fields

- Owner: not set
- Who should take it: any kind of agent, and somebody with a phone for the chats
- Waits for: nothing for the first way. The second needs an access key or [send-72](../send-72/)
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 23 Dec 2026. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
