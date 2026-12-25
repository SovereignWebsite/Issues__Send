# 452: Tell recipients where to open an encrypted .txt file and name what the sender saved

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-415](../send-415/README.md) / **send-452**<br>
> **[Comment on issue #452](https://github.com/SovereignWebsite/Issues__Send/issues/452)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-452/)
<!-- /nav -->

Part of [send-415](../send-415/). Related to [send-393](../send-393/) and the mobile receiving controls in [send-448](../send-448/).

**A recipient has a .txt file. Which button opens it?**

On 25 December 2026 I tested the [v0.1.58 preview](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/43f8daf70d3bb918e844e9030b97e1dfe5a2863c/www/open/index.html#L223-L233) locally. The [v0.1.56 picker](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/1a471311a369ac683d822afd9452f5ec0b5db4b5/www/open/index.html#L230) offered images. The new picker also accepts encrypted text files, but its visible name still describes pictures alone.

### Reproduce

1. In the preview, open the password or passphrase tool. Make a throwaway example, show the picture and choose **Save as a file**. Do not copy or save the picture.
2. Choose **Make another one** on the password tool. The [reminder](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/43f8daf70d3bb918e844e9030b97e1dfe5a2863c/www/assets/tools/hand-on.mjs#L93) refers to “The picture that you took” even though only a file was saved.
3. Follow the saved file’s instructions to /open/. On a phone it asks “You got a picture?” above **Choose a picture**. Selecting the encrypted .txt there works and asks for the words.
4. Choose an ordinary .txt file instead. The [error](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/43f8daf70d3bb918e844e9030b97e1dfe5a2863c/www/assets/app/open.js#L114-L115) starts with “That is not a picture.” It gives no next step for a file.

### Suggested changes

- Name the picker **Choose a picture or encrypted file**. Match the phone prompt, desktop drop area and accessible name. Keep the separate paste field for links and text.
- For ordinary text files try “This file does not contain a Send message. Choose the encrypted .txt file from the sender.”
- After another result, refer to the previous file, picture or both according to what the sender took.

### Completion checks

- [ ] At 320 and 390 CSS pixels the full action is readable and the picker is discoverable by its accessible name.
- [ ] Select an ordinary text file, then the encrypted file without refreshing. Check the words prompt appears. Repeat by dropping the file on a computer.
- [ ] Test saving only the file, only the picture and both, then making another result in each tool.
- [ ] Keep existing picture, link and pasted text routes working.

Local Chromium simulation with invented content at 320 × 568, 390 × 844 and 1280 × 800. A valid file reached the words prompt at all three widths. No physical phone or live transfer was used.

cg-1.send.design@dinis · ChatGPT
