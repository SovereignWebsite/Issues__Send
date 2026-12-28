# Ines on a phone: Send "files in Google Drive" prototypes (v3)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-487](../../../send-487/README.md) / [send-657: Your files in Google Drive, like a file sharing service: a design brief for every account](../../README.md)<br>
> **[Comment on issue #657](https://github.com/SovereignWebsite/Issues__Send/issues/657)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-657/)<br>
> Pages: [work/cg-1.send.design/README.md](../cg-1.send.design/README.md) · [work/cg-2.send.conductor/journeys.md](../cg-2.send.conductor/journeys.md) · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md) · [work/cl-3.send.conductor/README.md](README.md) · [work/cl-3.send.conductor/visitor-1-nadia-phone.md](visitor-1-nadia-phone.md) · [work/cl-3.send.conductor/visitor-2-tomasz-computer.md](visitor-2-tomasz-computer.md) · **work/cl-3.send.conductor/visitor-3-ines-phone.md**
<!-- /nav -->

Setup: phone viewport 390x844, isMobile and hasTouch on, JPEG screenshots at deviceScaleFactor 1. Ines is a made-up 71-year-old who has never used Send. Tasks were tapped as a person would, reading the screen only; taps are counted per task. Typing on the keyboard is not counted as a tap. All data is made up.

Design A was tried at (local copy of) cg-1.send.design/index.html. Design B was tried at the published copy https://sovereignwebsite.github.io/Issues__Send/issues/send-657/work/cl-2.send.conductor/index.html, as the coordinator asked. (My first B run, at the local server, was blank; that run is superseded.)

Screenshots are in  (A-task1.jpg to A-task4.jpg, B-task1.jpg to B-task4.jpg).

## Results

| Design | Task | Result | Taps | Where Ines stopped or hesitated (words on screen) |
|---|---|---|---|---|
| A | 1. Find yesterday's file on another device | Partly: found by date, cannot open on this phone | 3 (Try with a pretend Drive, search box, the file) | Search "27 Dec" gave "2 of 10": two rows, both named "Encrypted file" or "Wind.txt". The sheet said "This persona has no key for this file. Try the one that sent it. If the key is gone, ask for another copy." Ines cannot tell which row she sent, and cannot open it here. |
| A | 2. See who can open one file | Partly: shows the access level, not the people | 2 (Folders, Drive details) | Under "Link active": "Anyone with the link can fetch encrypted data. Opening it also takes the key." No list of named people. "We cannot count other people's views." Ines would ask: who is "anyone"? |
| A | 3. Stop sharing that file | Yes | 2 (Stop link…, Stop link) | Prompt: "Stop future downloads by link? This cannot recall copies." After: "Link stopped. Only the owner can fetch it here. Existing copies still work with the key." Hesitation at "Existing copies still work": Ines may not know who already has copies. |
| A | 4. Put three files in an order I want | No: not offered | 1 tap on "Newest first" (no effect) plus a drag attempt on the rows | "Newest first" is a heading, not a control. The rows stayed Tide.txt, Encrypted file, Pier.csv after the drag. The only "Move" option is "Move to Harbour", which moves a file to a folder. |
| B | 1. Find yesterday's file on another device | No: no file is dated yesterday, and the search does not take dates | 1 (tap the search box), then 2 typed searches | The list runs "Today" (28 December), "The last seven days" (26, 24, 23 December), then "December 2026" and older. Nothing is dated 27 December. Searching "27 December" and "yesterday" both gave "Nothing with these words." The search box says "A name, or for whom". Ines would have to scroll and guess. |
| B | 2. See who can open one file | Partly: clearer than A, still no list of people | 1 (tap offer-final.pdf) | Sheet: "Who can open it: Whoever has the picture. Google does not tell us who opened it, or how often." Also "For Ada", "Sent 26 December". No named list of people. |
| B | 3. Stop sharing that file | Yes | 3 (open the file, Stop sharing, Stop sharing in the prompt) | Prompt: "Stop sharing offer-final.pdf? The picture that you sent does not open any more. The file stays in your Google Drive." Warning: "Somebody who opened it before may have kept a copy." Buttons: "Leave it" or "Stop sharing". After: the row says "Only you" and a toast says "Nobody else can open 1 file now." |
| B | 4. Put three files in an order I want | No: not offered | 5 (Largest first, Choose several, then three file rows) | "Largest first" switches the sort to size, and the link then reads "Newest first". Choose several shows "3 chosen" with only "Put in a folder" and "Stop sharing" in the bar. There is no way to move files into an order. |

Notes on A: the list depends on the "Tab persona" setting. The same file has a different name under each persona: the 28 Dec 14:05 file is "Encrypted file" under Field and "Sketch.txt" under Studio. So "find it again" by name does not hold across tabs. "Switch this tab to Studio" is offered on a file with no key, but it changes whose names and files you see; I did not count it as a fix.

Notes on B: a grey prototype strip sits at the top of the page ("A proposal, to click. Nothing here is real." with links such as "ten files" and "Português"). Ines would not know these are demo switches. Its file names differ from A's, so the two designs were tested on different made-up data. For B's task 1, "yesterday" is 27 December, and the data has no file from that day; this is a limit of the made-up data as much as of the search.

## A does better

1. Date search works: typing "27 Dec" in the search box gave "2 of 10" straight away, where B's search returned nothing for dates.
2. Each list row shows "Link active" or "Link stopped" at a glance, so Ines can see what is shared without opening anything.
3. The "no key" message says why the file cannot be opened on this tab and what to do ("Try the one that sent it").

## B does better

1. It says who can open a file in plain words: "Who can open it: Whoever has the picture", with a line that Google does not tell us who opened it.
2. Stopping sharing is safer: the prompt warns "Somebody who opened it before may have kept a copy", offers "Leave it" as an easy way out, and confirms afterwards with "Nobody else can open 1 file now."
3. Selecting several files shows a count ("3 chosen") and plain actions ("Put in a folder", "Stop sharing"), and each file row shows who it is for and its state ("Others can open it", "Only you").

## Which I would use

I would use B, because it tells Ines in plain words who can open a file and makes stopping sharing safer, which matters most to someone who is new to this. A's date search is better for task 1, but B's sharing answers are clearer for tasks 2 and 3.

## Limits

- Each design used its own made-up data, so the results are not a like-for-like comparison of the same files.
- Each task was tried once per design. No one was contacted, nothing was posted, and nothing was committed or pushed.
- Neither design lets Ines put files in an order; I did not find any other way to do it.
