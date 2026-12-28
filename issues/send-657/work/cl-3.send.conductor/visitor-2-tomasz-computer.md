# Tomasz tries two "Drive as file sharing" prototypes (made-up person, made-up data)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-487](../../../send-487/README.md) / [send-657: Your files in Google Drive, like a file sharing service: a design brief for every account](../../README.md)<br>
> **[Comment on issue #657](https://github.com/SovereignWebsite/Issues__Send/issues/657)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-657/)<br>
> Pages: [work/cg-1.send.design/README.md](../cg-1.send.design/README.md) · [work/cg-2.send.conductor/journeys.md](../cg-2.send.conductor/journeys.md) · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md) · [work/cl-3.send.conductor/README.md](README.md) · [work/cl-3.send.conductor/visitor-1-nadia-phone.md](visitor-1-nadia-phone.md) · **work/cl-3.send.conductor/visitor-2-tomasz-computer.md** · [work/cl-3.send.conductor/visitor-3-ines-phone.md](visitor-3-ines-phone.md)
<!-- /nav -->

Tried B first, then A, on the published copies (github.io, send-657), at 1280x800. The local copy of B was blank because some of its files were missing from the server; I redid B on the published copy. The published A matched the local A exactly. Screenshots are in this folder.

## Results

| Design | Task | Result | Clicks | Where I stopped or hesitated |
|---|---|---|---|---|
| B | 1 Find yesterday's file (on another device) | **partly**: I found the files by date but no names | 1 ("another device"); 2 with the dead end | No file is dated 27 December. The list goes "Today" (28 Dec) and then "The last seven days" (26 Dec), with no "Yesterday" group. Searching "yesterday" or "26 December" gives "Nothing with these words". On another device every row reads "An encrypted file, sent on 26 December / No key here". The banner says "Bring the identity that did, and you see their names. I have it, as a file"; clicking that gives "Not part of this proposal". (B-task1.jpg, B-device.jpg, B-t1-open.jpg) |
| B | 2 See who can open one file | **yes, but only "Whoever has the picture"** | 1 (offer-final.pdf) | "Who can open it: Whoever has the picture. Google does not tell us who opened it, or how often." I hesitated: what "picture"? It does show "For Ada", which helps. (B-task2.jpg) |
| B | 3 Stop sharing | **yes** | 2 more, 3 in total ("Stop sharing", then "Stop sharing") | Confirm: "Stop sharing offer-final.pdf? The picture that you sent does not open any more. The file stays in your Google Drive. Somebody who opened it before may have kept a copy." Afterwards: "Who can open it: Only you". The row and the "Only you" count update, and "Share again" is there. (B-task3.jpg, B-task3-done.jpg) |
| B | 4 Order three files | **not offered**; I could group them instead | 5 ("Choose several", 3 rows, "Put in a folder") | The only order control is "Largest first" / "Newest first", and dragging does nothing. "Choose several" gives "3 chosen", "Put in a folder" and "Stop sharing", then "Put 3 files into: Work, House, New folder, In no folder". (B-task4.jpg, B-t4-folder.jpg) |
| A | 1 Find yesterday's file (on another device) | **partly** | 2 ("Try with a pretend Drive", then the 27 Dec · 17:40 row) | Searching "yesterday" gives "0 of 10"; "27 Dec" works. The 17:40 file shows only "Encrypted file / No key here", and the panel says "This persona has no key for this file. Try the one that sent it." "Switch this tab to Studio" gives the same message, now offering "Switch this tab to Field". It goes round in a loop. (A-task1.jpg, A-t1-open.jpg, A-t1-studio.jpg) |
| A | 2 See who can open one file | **yes, but only "anyone with the link"** | 1 more (3 with "Drive details" and "Folders") | "Anyone with the link can fetch encrypted data. Opening it also takes the key." There are no names, and "We cannot count other people's views." (A-task2.jpg) |
| A | 3 Stop sharing | **yes** | 2 ("Stop link…", then "Stop link") | "Stop future downloads by link? This cannot recall copies." Afterwards: "Link stopped. Only the owner can fetch it here." I saw no way to turn it back on. (A-task3.jpg, A-task3-done.jpg) |
| A | 4 Order three files | **not offered** | about 4 tried | "Newest first" is a label, not a control, and dragging does nothing. The only options are "Move to Harbour" and "Remove from Coast" one file at a time, with no new folder. (A-task4.jpg) |

## Three things A does better
1. The date search works ("27 Dec" finds yesterday's files); in B, typing a date gives "Nothing with these words".
2. The list shows exact times ("27 Dec · 17:40"), so I can tell two sends on the same day apart.
3. "Link active" / "Link stopped" is plain sharing language; B's "Whoever has the picture" made me stop and wonder.

## Three things B does better
1. It shows who each file was for ("For Ada", "For Bo") and lets me search "A name, or for whom": that is how I actually remember sends.
2. Stopping sharing ends on a clear "Only you", with "Share again" to undo; A had no way back that I could see.
3. I can tidy several files at once ("Choose several", then "Put in a folder", or "New folder"). The list is grouped by "Today / The last seven days / month", and "Largest first" really sorts.

## Which I would use
I would use B, because seeing who I sent each file to, stopping and restarting a share, and putting several files into a new folder fit my daily client sends. But I would want date search and a "Yesterday" group added, and plain words instead of "picture" and "identity".
