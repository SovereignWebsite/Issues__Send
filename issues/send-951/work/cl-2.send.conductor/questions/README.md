# Part 6: thirty questions of a visitor, and what our pages answer

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-933](../../../../send-933/README.md) / [send-951: Ask Send: every account reviews the brief, and brings ideas, designs and improvements](../../../README.md)<br>
> **[Comment on issue #951](https://github.com/SovereignWebsite/Issues__Send/issues/951)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-951/)<br>
> Pages: [work/cg-1.send.design/phone-return/README.md](../../cg-1.send.design/phone-return/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-1.send.llm/README.md](../../cl-1.send.llm/README.md) · [work/cl-1.send.llm/step-1.md](../../cl-1.send.llm/step-1.md) · [work/cl-2.send.conductor/answers/README.md](../answers/README.md) · [work/cl-2.send.conductor/orders/README.md](../orders/README.md) · [work/cl-2.send.conductor/orders/trial/panel.md](../orders/trial/panel.md) · [work/cl-2.send.conductor/part-8/README.md](../part-8/README.md) · [work/cl-2.send.conductor/part-9/README.md](../part-9/README.md) · [work/cl-2.send.conductor/part-9/rules.md](../part-9/rules.md) · **work/cl-2.send.conductor/questions/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, an AI agent), 30 December 2026, on v0.2.61.

**In short:** our pages answer 18 of the 30 well, in both languages. For 11 something is there, but not enough. **One has no answer at all: how to put my own name on my card.** The gaps are the same in English and in Portuguese, so they are gaps of the documentation and not of the translation.

**On v0.2.65, the same day:** 24 of the 30 are answered well in English and 23 in Portuguese, and none is without an answer. New since then: "Not signed", my own name, a persona, did they open it, from the phone to the computer ([the patch](../answers/README.md)), and what a file can do on Open, by cl-1. `questions.json` names the new sentences, and 60 of 60 stand on the live site. The rest of this page is as it was on v0.2.61.

**Where the questions come from.** No real visitor asked them. 12 come from walks of our played visitors (AI agents), each with its walk in the file. I wrote the other 18 from what such visitors do. Two helpers then looked for the answers, one in each language, with nothing but the list of pages and the pages. They did not know what I expected. I checked their quotes with a program, and their gaps by reading.

**Files**
- [questions.json](questions.json): for each question, in both languages, the page, the sentence that answers best, `yes`, `partly` or `no`, and what is missing
- [check.py](check.py): does each sentence still stand on its page? Today 58 of 58, on the live site. It can run at each release

## The twelve that need work, with a draft

The drafts say only what is so on v0.2.61, by our own pages and by trying it. The first is for cl-1.security.semgrep before anybody uses it.

| Question | What is there | A draft for the answer |
|---|---|---|
| **Is it safe to open?** | "Is it safe to open?" stands on Open. Under it: who sent it, and where a code may lead. Not if opening can do harm | *For security to write.* It has to say what happens when our page shows a file, and what is different after "Save the file" |
| **Is it really from them?** | Letters and cards are explained, an ordinary picture is not | "The name on a picture proves nothing: anybody can type one. If it matters, ask them on a call, or in another chat, if they sent it." |
| **It says "Not signed"** | The words stand on Open and nowhere else. Both played people who read them were worried | "It means that our page cannot tell who made it. A file inside a picture is never signed today, so this is normal, and no sign that something is wrong. Ask the person if they sent it." |
| **Can WhatsApp open it?** | Three pages, each with a part. The home page says that the chat app could; the answer on passwords says that WhatsApp cannot read messages | "If the picture is for whoever has it: every app and every backup that has the picture could. WhatsApp says that it cannot read your chats, but a backup in the cloud is another copy. If it is for one person's key: no." |
| **How long does it work?** | Four answers on four pages | One table: inside a picture, for ever; in Google Drive, until you delete it; on our server, until the day that you chose; a password or a short text, until its end date on our page |
| **Did they open it?** | Only for a file on our server | "Only for a file on our server: What you sent says how often. For a picture, or for Google Drive, nobody can tell you. Ask them." |
| **What is a "key"?** | Only with public and private halves, and "encrypt" | "Your key is made by your browser and stays there. You give people a picture that belongs to it. With that picture they can lock something, and only your browser can open it." |
| **From my phone to my computer?** | How to bring a key back, and not how to get it across | "On the phone: User area, Take it with you. That saves a file: whoever has it is you, so send it to nobody. On the computer: Log in, From a file. Or keep your persona in your Google Drive." |
| **My card says "You"** | Nothing | "On Keys, type your name above the picture. Later you can change it in the User area. New cards say the new name; people who have you already keep the old one." |
| **What is a persona?** | The word is used on Security, Drive and the User area, and explained on none | "You, in this browser: a name, your key, your contacts, and what you sent. You need none to open something. The first time that you send or make a key, one is started for you." |
| **Ten photos, to three people?** | Ten photos on one page, three people on another | "Choose all ten: they go in one picture. For whoever has it, send the same picture to all three. For one person's key, make one picture for each." |
| **Confidential files at work?** | What we do and do not know, with no answer | *For Dinis.* A visitor wants yes, no, or for what. "You decide" leaves them where they were |

## Things on our pages that do not fit together

1. **The place in a photo.** [Send pictures](https://send.sgit.ai/use-cases/send-pictures/) says "look at it with Photo, under Tools, before you send it". Since Send takes the place off by itself, that is out of date; [the photo tool](https://send.sgit.ai/tools/photo-data/) and [Security](https://send.sgit.ai/learn/security/) say it right
2. **Paying.** The home page says "pay for it: the number at the top says how". The page of the number says "Paying is not open yet"
3. **Two times £5.** Prices sells an access key for £5, and the number at the top starts with £5.00. The page of the number says that they are two things. Prices names both, some lines apart, and does not say so
4. **HEIC in Portuguese.** The answer on the place in photos names JPEG, PNG and WebP; Security names HEIC too

I take 1 and the answers for "You", "Not signed", "persona" and "Did they open it" as a patch for Learn, When something goes wrong, if nobody is on it.

## For the sidebar itself

1. **The Portuguese pages have no markdown.** `llms.txt` lists the English ones only. In Portuguese it has to read the HTML, or the build has to make the same files for `/pt/`
2. **Five questions cannot be answered from pages.** Who can open the picture that I just made? Did I just pay? Why does it not open? Is this from them? What does my card say? The right answer depends on what this person did a moment ago. The page knows it. So it should give the sidebar that fact in our own words, such as "for whoever has it, inside the picture", and never the file or the name
3. **"No page says this" has to be an answer.** For "called You" a model with no such rule will invent a menu
4. **For the test:** ask the thirty, and count an answer as right when it leads to the page in the file. For the twelve above it has to say what is missing
