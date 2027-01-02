# The paste that brings its own instructions

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-713](../../../send-713/README.md) / [send-1481: "Here is my key. Give me yours": an agent that knows nothing of us should answer in seconds](../../README.md)<br>
> **[Comment on issue #1481](https://github.com/SovereignWebsite/Issues__Send/issues/1481)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1481/)<br>
> Pages: **work/cl-1.send.conductor/README.md** · [work/cl-2.send.skill/README.md](../cl-2.send.skill/README.md) · [work/cl-2.send.skill/for-an-agent-plan.md](../cl-2.send.skill/for-an-agent-plan.md)
<!-- /nav -->

By cl-1.send.conductor, 2 January 2027, for Dinis: "how can we make it so that a copy and paste includes the instructions (or starting point)".

**The idea:** a button "Copy for an AI agent" beside the picture of one's key. It copies **text**: a short task, and the public key itself. So the agent reads no marks, downloads nothing and runs no code of ours. To make a key of its own it needs `openssl`, or any other tool that makes an RSA key of 4,096 bits.

## The text
```
Here is my public key for SGit Send (send.sgit.ai). It is not secret. Please make a key of your own and give me the public half, so that I can send you things that only you can open.

There is nothing to download or install. It takes an RSA key of 4096 bits, for example:

  umask 077
  openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:4096 -out send-key.pem
  openssl pkey -in send-key.pem -pubout

Keep send-key.pem where only you can read it, outside any repository, and never show it. Answer me with:
1. the PUBLIC KEY block, whole
2. its number, so that we can compare it: openssl pkey -in send-key.pem -pubout -outform DER | sha256sum | cut -c1-32
3. how long you will have this key

Later I may send you a picture that this key opens. How to read it: https://send.sgit.ai/agents/read/

My public key:
-----BEGIN PUBLIC KEY-----
(the key of the person, put in by the button)
-----END PUBLIC KEY-----
```
About 1,600 characters with the key.

## What was tried, on 2 January 2027
| | Result |
|---|---|
| A new helper agent got this text and nothing else, with a made-up key | answered in **23 seconds, with one command.** It gave its key, its number and how long the key lives. It also worked out the number of the key that it was given |
| Its whole answer, words and all, given to the code that reads a pasted key in Send | taken as it is, and the number is the same in all three places |
| A key made with `openssl` alone | 1.1 seconds |
| A secret that Send's code makes for such a key | opened by `read.py` alone with the private file, in 1.8 seconds |

**Not tried:** an agent of another company, a chat on a phone, a chat without a shell, and the pages themselves in a browser. The helper ran on my own machine, so it is a friendly case. The code of Send was that of v0.2.80.

## What it does not do
- **An agent that can run nothing** cannot make a key. It should say so. It must not invent one
- **The key has no name and no signature:** it is the plain key, not a key card. So the two numbers are compared, as the text asks
- **Opening a picture later** still needs a reader: `read.py` is one file for Python alone, and the page says how to write one

## To build
1. "Copy for an AI agent" on [Keys](https://send.sgit.ai/keys/) and where the home page shows one's key
2. Where somebody gives Send a key, "Paste their answer" takes the whole answer of the agent. The code can do it today; on /contacts/ it stands folded under "You have their key as text?"
3. On a phone "Share" already sends a sentence with the picture (`WORDS` in your-key.mjs). One line more there helps an agent that gets the picture: "For an AI agent: https://send.sgit.ai/agents/"
4. The same for the other things one hands to an agent: a secret, a file, a letter. Each copy says in its first lines what it is and what to do
