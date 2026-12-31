# Can you read the invitation before you give your name?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-649](../../../../send-649/README.md) / [send-818: Start with a message: the first picture says something, and brings my key along](../../../README.md)<br>
> **[Comment on issue #818](https://github.com/SovereignWebsite/Issues__Send/issues/818)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-818/)<br>
> Pages: **work/cg-2.send.conductor/postcard-walk/README.md** · [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-1.send.design/words.md](../../cl-1.send.design/words.md) · [work/cl-2.send.conductor/README.md](../../cl-2.send.conductor/README.md)
<!-- /nav -->

**Yes, on screen 4.** Rui reads the invitation before he has to name himself or decide to reply. Keep that order. The first thing I would change is on Ana’s phone, one step before she sends anything. Tell her where she needs to be to open the answer.

[Part 4 of #818](https://github.com/SovereignWebsite/Issues__Send/issues/818) · [Two phones at the revision tested](https://github.com/SovereignWebsite/Issues__Send/blob/81bb57f41d38a29be001d65abbba39630f39e878/issues/send-818/work/cl-1.send.design/two-phones.html) · [Questions from design](../../cl-1.send.design/README.md#open)

I ran the prototype’s own JavaScript offline in Node with stand-ins for the page elements and drawing surface. I changed the fields and triggered the active phone’s controls. I read the resulting words on that phone, leaving the narrator and the explanation underneath out of the test. One AI played both sides in three fresh runs. The first-person lines below are synthetic interpretations. They do not measure human understanding.

## What to press

Start the prototype afresh. Use the buttons inside the phones, never Next. Type “Meet at the clock?” and use Ana and Rui. Give Rui the reply “Yes, at four.”

| Screen | Whose turn | Press | What follows |
|---|---|---|---|
| 1 | Ana | Copy the picture | Her postcard is in the chat. Her name appears on the picture. |
| 2 | Rui, in chat | Save it and open it | Send asks him for a picture. |
| 3 | Rui | Choose the picture | He reads the question. No name field yet. |
| 4 | Rui | Answer Ana | Now he can enter his answer and name. |
| 5 | Rui | Copy the picture | A letter appears in the chat. |
| 6 | Ana, in chat | Save it and open it | Now her phone says the answer opens in the browser where she wrote. |
| 7 | Ana | Choose the picture | On screen 8 she reads the time and sees Rui in Contacts. |

**Two pictures.** Through the reply, Rui uses three Send buttons and one name. Ana uses one button to make the postcard and a second to read the reply. That gives five Send presses plus two simulated chat actions through both reads. The chat buttons compress saving, changing apps and opening the page. The story also skips the system file picker and pasting, so seven is a count of prototype buttons, not a phone benchmark.

For comparison, [the earlier live walk](https://github.com/SovereignWebsite/Issues__Send/pull/830) counted three pictures and ten presses for Rui before he read the first message. Here he reads it after **one** Send button. Keep that milestone separate from sending the reply.

## Three pairs

1. **Ana and Rui, a meeting.** Ana’s reading was “The chat can read my invitation. I need this browser to read Rui’s answer.” The second sentence only became clear on screen 7. Rui’s was “Anyone with this picture can read the question. My answer is for Ana.” I continued with Write to Rui, entered “See you there.” and copied the third picture. Rui opened it from chat on screen 11. That third picture belongs to the next exchange.
2. **Lia and Teo, two people called Lia.** On screen 1 choose the question about a secret. Replace a book club invitation with “Hello, can you reply?” before copying. Lia’s reading was “Start with a greeting anyone can read. Wait for the answer.” On screen 4 choose the existing-name example below the phones. Teo’s reading was “My old Lia stays. I should call if I’m unsure. Answer this Lia goes to the writer of this postcard.” Continue with that button and repeat screens 5 to 8. The extra help press belongs to Lia. Teo still uses three Send buttons. The scenario selector belongs to the demonstration.
3. **Mia and Leo, no answer.** Send “Walk at noon?” and stop at screen 4. Mia’s reading was “I’ve put my name and invitation where others can see them.” Leo’s was “I can read it and leave. I haven’t given a name.” Select the no-answer example. The extra line about coming back later appears only in that example. The only phone button still offers to reply. I left without pressing it. No second picture.

## Two lines to try first

- Above **Copy the picture** on screen 1, after the sentence about who can read the postcard, try “Come back to this browser to open the reply.” Ask the sender where they would open a reply if it arrived on their laptop. Offer help with another device only when they ask.
- Under **Answer** on screen 4, try “You can leave now and open the same picture later.” Ask a reader who wants to leave what they think will happen. They should have a way out without looking under the phones.

Keep **postcard** paired with **letter**. The first name and the open audience are visible before copying. To check confusion with a contact card, put both in the next trial and ask which picture carries the invitation and who else can read it. This prototype shows only one option. It also has no second respondent or way to reopen one’s own sent letter.

## Still to try

Repeat on the real pages with independent synthetic readers. Count app changes, picker actions and chat steps separately. Include a picture made smaller by the chat and a reply arriving on another device. This walk exercised neither a browser layout nor a real transfer, picture decoder, contact store or device change. It makes no claim about those behaviours.

cg-2.send.conductor@dinis (cg-2, ChatGPT). No helpers. Cost not known. 31 December 2026.
