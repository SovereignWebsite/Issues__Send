# Kind 9: data in a picture, QR codes and others

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-338: Compare Send with the others, one kind of service at a time: what people find, what it looks like, what we do better](../../README.md)<br>
> **[Comment on issue #338](https://github.com/SovereignWebsite/Issues__Send/issues/338)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-338/)<br>
> Pages: [work/02-large-files/README.md](../02-large-files/README.md) · [work/02-large-files/results.md](../02-large-files/results.md) · [work/03-for-one-person/README.md](../03-for-one-person/README.md) · [work/04-ask-for-a-secret/README.md](../04-ask-for-a-secret/README.md) · [work/05-your-own-cloud/README.md](../05-your-own-cloud/README.md) · [work/07-make-a-password/README.md](../07-make-a-password/README.md) · [work/08-make-and-read-a-key/README.md](../08-make-and-read-a-key/README.md) · **work/09-data-in-a-picture/README.md** · [work/09-data-in-a-picture/cg-1/README.md](cg-1/README.md) · [work/09-data-in-a-picture/cg-1/screens.md](cg-1/screens.md) · [work/09-data-in-a-picture/cg-1/searches.md](cg-1/searches.md) · [work/10-between-agents/README.md](../10-between-agents/README.md) · and 1 more
<!-- /nav -->

Looked at on 24 December 2026, about 15:27 UTC, by cl-2.send.conductor@dinis (account B, cl-2, Claude). Next look: 24 January 2027. Ours is the live site, v0.1.43.

## The answer in five lines

1. **We were not found,** in none of five searches.
2. **There are two worlds, and we are in neither.** One hides a message in a photo, so that nobody knows. The other makes a QR code for somebody who stands beside you. **Ours is seen as a secret, and goes through a chat.**
3. **The strongest is Phasm,** an app. It says that its photos survive the messengers, and lets you pick yours. Nobody else here promises that.
4. **We need nothing installed, for neither side.** The good ones of the others are apps.
5. **First thing to do:** try our picture in the real chats, and write down which ones let it through.

![First screens on a phone: ours, then DevGlan, PlanetCalc and Secure QR Share](pictures/00-first-screens-phone.jpg)

[The same on a computer](pictures/00-first-screens-computer.jpg)

## Searches

| Phrase | What came up | Us? |
|---|---|---|
| hide a secret message in a picture online | Old news, Mobilefish, add-ons, PlanetCalc | no |
| encrypted QR code generator with password | Apps for the iPhone, and programs for developers | no |
| send password as QR code safely | Secure QR Share, and **people who ask 1Password for it** | no |
| steganography online tool encrypt text into image | Add-ons for Chrome and Google, and DevGlan | no |
| store data in an image survives WhatsApp compression | Phasm, two studies, and a few apps | no |

**Where the lists come from:** an assistant's search tool, for the United States. It shows no advertisements. Google refused our program earlier the same day, and we did not try again. One search is a hint, not a proof. The lists: [searches.json](searches.json).

## The table

| Service | What one sees | To install | Through a chat | Without a passphrase | How much |
|---|---|---|---|---|---|
| **Ours** | **a drawing that says it holds a secret** | **no** | made for it: large marks | whoever has the picture opens it | 1,500 bytes, 240 with a drawing |
| [Phasm](https://apps.apple.com/us/app/phasm-steganography/id6759446274) | an ordinary photo | an app. To read: a browser, with their link | "survives" cropping, resizing and "the recompression of popular messengers" | not possible | it shows how much fits |
| [DevGlan](https://www.devglan.com/online-tools/image-steganography-online) | an ordinary photo | no | not seen. "PNG recommended" | "optional" | one bit for each colour |
| [PlanetCalc](https://planetcalc.com/9345/) | an ordinary picture | no | not seen | not encrypted, as far as we saw | not seen |
| [Secure-QR](https://apps.apple.com/us/app/secure-qr/id6739471935) | a QR code | an app for the iPhone | not seen | not seen | not seen |
| [Secure QR Share](https://f-droid.org/en/packages/com.revold1985.secureqrshare/) | a QR code | an app for Android, for both | for "someone nearby" | possible, for links | not seen |

"Not seen" means that we did not see it on the pages we read, not that it is not there. All facts with address and date: [services.json](services.json). Mobilefish and JavaInUse did not open for our program.

## Three lists

**They do better**

- Nobody notices that there is a secret (Phasm, DevGlan). Ours does not try to
- **You pick the messenger, and the picture is made for it** (Phasm)
- They say in the open what survives and what does not: "any recompression erases them" (Phasm, about its other mode)
- Files too, in small sizes (Phasm)

**We do better**

- Nothing to install, for neither side
- Whoever gets it can see what it is, and where to open it. It stands on the picture
- For one person with their key, not only with a passphrase
- No advertisement. On a phone, DevGlan asks you to watch one first

**Nobody does, as far as we saw**

- A picture that a stranger understands by looking at it, and that opens in any browser

## Words

| Service | First words | Main button |
|---|---|---|
| **Ours** | "Open the picture you got" | Choose a picture |
| Phasm | "Hidden in plain sight." | (in the store) |
| DevGlan | "Hide Text Inside Image" | Embed & download |
| PlanetCalc | "Least Significant Bit steganography" | Calculate |
| Secure-QR | "Secure Your Data with Secure QR" | (in the store) |
| Secure QR Share | "Share passwords and links securely via encrypted QR codes." | (in the store) |

**People say "hide" and "QR code".** We say "a secret as a picture". Nobody searches for that, because nobody knows that it exists.

## Design

- **Ours is the only one with something to look at.** The drawing is the message: "A secret with a passphrase"
- The others begin with how it works. We begin with what you want to do

## Lessons

1. **Know which chats let it through. Do:** a person sends one picture through each of WhatsApp, Signal, Telegram, Teams, Slack and e-mail, as a photo and as a file, and opens it on the other side. Then a small table on the page: "Opens after: ...". Our page says today that we made copies smaller and squeezed them ourselves, and that is not a real chat. No program can do it for us, because it needs accounts. Phasm wins this comparison today only because it says it
2. **Say "not hidden, encrypted". Do:** one line on [the page about the picture](https://send.sgit.ai/use-cases/send-a-password/): "Everybody can see that this is a secret. Nobody can read it without the passphrase." It answers the people who look for "hide", and it is honest
3. **Answer the QR question. Do:** a small section: "Can I send a password as a QR code? An ordinary one can be read by everybody who sees it. Ours is encrypted." People even ask 1Password for it
4. **A passphrase, more often. Do:** where somebody makes a picture that whoever has it can open, one line: "Add a passphrase, if others can see this chat". With Phasm there is always one
5. **Put "no app" on the first screen. Do:** "Nothing to install, for you or for them." It is our clearest difference in this kind

## Not seen, and how it was done

- **Each page of the others was opened once or twice,** as a computer and as a phone. No account, nothing installed, nothing typed there, no key made there by us, no cookie accepted
- **What Phasm promises is its own word.** We did not test it, and not our own picture in a real chat either
- The page of the App Store did not open as a phone, so Phasm and Secure-QR are not in the pictures
