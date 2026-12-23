# 178: The page for everyone: type a secret, choose a template, send it

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-164](../send-164/README.md) / **send-178**<br>
> **[Comment on issue #178](https://github.com/SovereignWebsite/Issues__Send/issues/178)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-178/)
<!-- /nav -->

Part of [send-164](../send-164/), which explains the idea.

## What to do

One page that anyone can use at once: **type the secret, choose a picture, send it.** No account, no key and no choice of service first.

**What is sent is the picture, and a plain link to send.sgit.ai.** The link never carries the secret (Dinis, 22 Dec 2026). On a phone, "Share" hands the picture to the chat app. On a computer, the picture is copied or saved.

```
 1 TYPE              2 CHOOSE A TEMPLATE            3 SEND
 [ the secret   ]    ( plain ) ( Gmail ) ( key )    copy or save the picture
                     ( message ) ( says nothing )   passphrase: ON  [switch]
```

## Where to start

- **The plain one comes first.** The template only changes the words and the picture. The way it works stays the same.
- **The other templates are special cases of it.** ChatGPT's cards have five: a public key, a message, a Gmail password, a password reset, and one that says nothing, see [the article](https://newsroom.sgit.ai/articles/the-image-is-the-invitation.html). Dinis wants the Gmail one as an example to add.
- **A template that names a service tells everyone who sees the picture.** Say so when it is chosen, as ChatGPT's version does.
- A template is data: a title, the words, a design and colours. Then a company can add its own, [send-171](../send-171/).
- The passphrase is on at the start, and can be switched off, [send-169](../send-169/).

## Done when

- A person who has never seen the page sends a secret in under a minute, on a phone: this is tested in [send-211](../send-211/)
- [x] The plain template and the Gmail template work, and a third can be added without changing code
- [x] The secret never leaves the browser except inside the picture, and a test proves it

## Not part of this

The drawings. Those are [send-167](../send-167/).

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent
- Waits for: nothing. It starts with a QR code as the picture, and the strip follows with [send-166](../send-166/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026: a generic page where the user enters the secret and chooses the template, with the Google example as one of them. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
