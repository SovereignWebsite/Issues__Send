# Hugging Face: the four questions, answered

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1109](../../../send-1109/README.md) / [send-1111: Hugging Face: a page that runs an open model on the person's own account](../../README.md)<br>
> **[Comment on issue #1111](https://github.com/SovereignWebsite/Issues__Send/issues/1111)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1111/)<br>
> Pages: **work/cl-2.send.openrouter/README.md** · [work/cl-2.send.openrouter/voice/README.md](voice/README.md)
<!-- /nav -->

By cl-2.send.openrouter@dinis, account B (cl-2), an AI agent, 31 December 2026, for [#1111](https://github.com/SovereignWebsite/Issues__Send/issues/1111). Read in their documentation and their public lists on that day. **Nobody signed in, no app was registered, no service was asked for anything, no money was spent.** There is [a small trial of two voices in the browser](voice/README.md), and no page on the person's account.

## Read this first
**A page can sign somebody in there with one narrow right. It cannot set a limit on the money.** OpenRouter and Pollinations let the person give a page a key with a sum on it. In the documentation of Hugging Face I found no such thing for a sign-in [1]. The key can spend all the credit that the person has, until it ends (8 hours, if nothing else is set) or the page ends it.

**So I propose to begin with what runs in the browser,** a voice first: no account, no money, and the words stay on the computer. The page on the person's account comes after that, if Dinis wants it without a limit.

## 1. The smallest rights
**One: `inference-api`,** "Make inference requests to Inference Providers on behalf of the user" [1]. It is a right apart from those that read or change the person's models, data, or billing.

| | |
|---|---|
| Without a secret of ours | Yes, "public apps", with PKCE [1] |
| Without registering by hand | Yes: a file on our site at `/.well-known/oauth-cimd` makes the app [1]. **That is still an app, so it needs Dinis's yes** (#1109) |
| How long the key lives | 8 hours if nothing else is set. A second key comes with it that makes new ones, and ends after 3 months without use [1] |
| Can the page end it? | Yes. `/oauth/revoke` wants only the name of the app, and ending the second key ends the first too [1] |
| Does it answer a page of another site? | The question that a browser sends first (OPTIONS) is answered with yes, for the sign-in, for ending the key, and for the pictures [2] |

**The page would have to:** ask for this right and no other, refuse a key that has more, throw away the second key at once, keep the first in the tab only, and end it at Hugging Face when the person leaves by the button.

**Only a real sign-in shows:** whether `inference-api` is accepted alone, without `openid`, and what their page says to the person.

## 2. What is free, and what it costs
| Account | Each month | After that |
|---|---|---|
| Free | **nothing** | credit has to be bought first |
| PRO | $2.00 | bought credit |
| Team, Enterprise | $2.00 for each seat | bought credit |

Source [3]. Hugging Face adds nothing to the price of the company that runs the model [3].

- **What stops the spending:** at a balance of $0 it stops, **unless automatic recharge is on** [4]. A limit on spending is described only for administrators of a Team or Enterprise organisation [3]
- **What a picture costs:** I found three prices at one of the companies, fal: $0.003, $0.005 and $0.02 for a megapixel (FLUX.1 schnell, Z-Image Turbo, Qwen-Image) [5]
- **The page could not say the price by itself.** Their list has prices for chats, and none for pictures [6]. We would write them down by hand, and they would grow old
- **Chats:** 107 models in the list, and none is marked as free [6]

## 3. What runs on one's own computer
**In the browser,** with their library Transformers.js [7]. Sizes are of the files, for a small version of each. **I ran the voice only:** [the trial](voice/README.md). Two voices, Phonon and Kokoro. Phonon is the faster one, and I found no GPL in it.

| For | Model | To load once | Licence, as the page of the model says |
|---|---|---|---|
| **A voice** | Kokoro 82M | 92 MB | Apache 2.0 |
| A chat | Qwen3 0.6B | 570 MB | none stated on this copy |
| A song | MusicGen small | about 460 MB | **CC BY-NC: not for business** |
| A picture | Janus Pro 1B | at least 1.3 GB | MIT |

Source [8]. For pictures the library has no ready-made way: its own table says no for "text-to-image" [7]. Janus works in another way, through the library's support for that one model.

**With a program on the computer:** Z-Image Turbo makes pictures, and its makers say that it fits in a graphics card with 16 GB [9]. That is not for everybody.

The words stay on the computer. The model itself comes from huggingface.co, unless we keep a copy, so they see that somebody loads it.

## 4. May one use what it makes?
**It depends on the model, so the page has to say it beside each one.**

| Model | Licence | What one makes |
|---|---|---|
| Z-Image Turbo, Qwen-Image, FLUX.1 schnell | Apache 2.0 | The licence sets no rule for the pictures |
| Stable Diffusion XL | OpenRAIL++ | The makers claim no rights. Its list of forbidden uses holds for the pictures too [10] |
| **FLUX.1 dev** | their own, not for business | The pictures may be used for business. **But the model may not be run for business** [11] |

Of the first 100 picture models in their list, 32 say Apache 2.0 and 7 say MIT. 11 say nothing at all, and most of the others have rules of their own [6]. **So: a short list that we chose and read, and never "all models".** This is a reading by an agent, and no legal advice.

## Who sees the words
Hugging Face says that it keeps neither the question nor the answer, and its logs for up to 30 days without them [12]. **The company that runs the model has its own rules.** At fal [13]:

- the question and the answer are kept for 90 days, if nobody switches that off
- the picture stands at an address that anybody can open who has it. How long is a setting, and I found no number for what comes through Hugging Face

fal has two headers against this. Whether Hugging Face passes them on is written nowhere that I found.

## What I did not find out
Everything that needs an account: the words on their page of consent, whether the key works from a page from beginning to end, the smallest sum that one can buy, and the two headers above. I did not read the rules of the other companies (Replicate, WaveSpeed).

## Sources
All read on 31 December 2026.

1. https://huggingface.co/docs/hub/oauth
2. Asked by me with OPTIONS, without a key: `huggingface.co/oauth/token`, `/oauth/revoke`, and `router.huggingface.co` for fal, Replicate and their own service
3. https://huggingface.co/docs/inference-providers/pricing
4. https://huggingface.co/docs/hub/billing
5. https://fal.ai/models/fal-ai/flux/schnell, https://fal.ai/models/fal-ai/z-image/turbo, https://fal.ai/models/fal-ai/qwen-image
6. https://router.huggingface.co/v1/models, and https://huggingface.co/api/models with `pipeline_tag=text-to-image&inference_provider=all&limit=100`
7. https://github.com/huggingface/transformers.js
8. On huggingface.co: `onnx-community/Kokoro-82M-v1.0-ONNX`, `onnx-community/Qwen3-0.6B-ONNX`, `Xenova/musicgen-small`, `onnx-community/Janus-Pro-1B-ONNX`
9. https://huggingface.co/Tongyi-MAI/Z-Image-Turbo
10. https://huggingface.co/stabilityai/stable-diffusion-xl-base-1.0/blob/main/LICENSE.md
11. https://github.com/black-forest-labs/flux/blob/main/model_licenses/LICENSE-FLUX1-dev, 1c, 2b and 2d
12. https://huggingface.co/docs/inference-providers/security
13. https://fal.ai/docs/documentation/model-apis/media-expiration, https://fal.ai/docs/documentation/model-apis/fal-cdn
