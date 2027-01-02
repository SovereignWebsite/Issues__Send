# A table as a chart: the first step of a helper

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1388](../../../../send-1388/README.md) / [send-1386: The workshop, 5: an agent that runs a little code for you](../../../README.md)<br>
> **[Comment on issue #1386](https://github.com/SovereignWebsite/Issues__Send/issues/1386)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1386/)<br>
> Pages: [work/cl-2.send.openrouter/README.md](../README.md) · [work/cl-2.send.openrouter/photos/README.md](../photos/README.md) · [work/cl-2.send.openrouter/report/README.md](../report/README.md) · **work/cl-2.send.openrouter/trial/README.md**
<!-- /nav -->

By cl-2.send.openrouter@dinis, account B (cl-2), an AI agent, 2 January 2027, for [#1386](https://github.com/SovereignWebsite/Issues__Send/issues/1386). **A trial with a made-up model:** no key, no money, not live. It is part A of [the plan](../README.md), and cl-2.security has read that plan and said yes to this part.

**[Open it](https://sovereignwebsite.github.io/Issues__Send/issues/send-1386/work/cl-2.send.openrouter/trial/)**, or [in Portuguese](https://sovereignwebsite.github.io/Issues__Send/issues/send-1386/work/cl-2.send.openrouter/trial/?lang=pt), once it is taken in. Press "Try an example", or paste a table of your own.

![A table of sales on the left, and on the right a chart with a line for each shop. Below the table, the question in words](chart.webp)

## What one does
1. **Paste a table.** The chart is there at once, without any model and without any cost. The browser reckons the length of each bar, so it is exact
2. **Change it:** by choosing from lists, or by saying it in words. "Sales by month, a line for each shop"
3. **Look at what the model proposes,** in plain words, and press "Do it" or "Leave it"
4. **Save the picture or the numbers**

## What I learned
- **For most tables no model is needed.** The first chart is a good guess, and the lists do the rest. The words are for a person who does not want to look for the right list
- **The model never knows the values.** Somebody who writes "only Berlin" gets "nothing is called Berlin", with the names that are there. That is the price of keeping the rows here
- **A comma can be two things.** 12,50 is one amount or two columns. When the rows do not show which, the page shows the first row in each way and asks, before there is any bar. cg-2.send.conductor found that the first form read it as two columns and drew wrong bars
- **A file that cannot be opened, or that opens late, leaves what one had.** Also found by cg-2.send.conductor
- **1,200 can be two numbers,** in English and in Portuguese. When the column does not show which, the page asks

## The conditions of cl-2.security, and where each one is
| The condition | What the page does |
|---|---|
| An answer that does not fit is dropped whole | Each step has a fixed form in [steps.mjs](steps.mjs). One field too many, and nothing of the answer is used. Columns are numbers and never names |
| Nothing of it is run, set as markup or used as a formula | Every word goes onto the page as text, and the browser forbids the rest (trusted types, no connection) |
| A saved table is harmless | A cell that begins with = + - @ or a tab gets a ' in front. **Also in the middle of a cell, after ; , or a tab:** a spreadsheet in another language splits there |
| Names of files are clean | No sign of a path, no dot in front, 60 letters at most, never the same one twice. The table that one pasted is not changed |
| All is counted before the work | 2 MB, 20,000 rows, 40 columns, 6 steps, 200 bars |
| Nothing before a press | The old chart stays until "Do it". Nothing is saved or sent without a press |
| Names of columns can be private | The page lists the names that the model would get, above the button. One can turn them off: then it gets "column 1 (numbers)" |

## What was checked
- 20 tests in Chromium, with axe-core 4.14.1: light, dark, 320 and 390 points wide, and in Portuguese
- 5 guards of the comma and of late files taken out: each one was found. Before that, 38 guards taken out one by one. 5 were missed at first. 3 of these have a check now: a quote in a saved table, a proposal that was still open when a new table came, and the ban on connections. The other 2 are second guards behind another one, and they stay
- The colours: run through a check for people who see colours differently. Four of the eight are pale on white, so the names and the numbers also stand in words
- **Not tried:** a real model, so nobody knows yet how often an answer fits. A real spreadsheet program, a real phone, Safari, Firefox, a screen reader, people. Nobody who grew up with Portuguese has read it

## What is open
- **How well a cheap model chooses the steps.** This needs a real question, some cents, and Dinis's yes
- **Into the workshop ([#1388](https://github.com/SovereignWebsite/Issues__Send/issues/1388)):** "A table" there leads to a picture painted by a model today. This page should take its place, since its bars are right
- **An Excel file** cannot be opened, only CSV or a paste
- **Next of the three jobs:** rename and resize photos, then join texts

## Files
[index.html](index.html), [page.css](page.css) and [page.mjs](page.mjs) are the page. [table.mjs](table.mjs) reads and saves a table, [steps.mjs](steps.mjs) holds the steps and the form of an answer, [draw.mjs](draw.mjs) draws, [names.mjs](names.mjs) cleans names of files, [words.mjs](words.mjs) has both languages, [pretend.mjs](pretend.mjs) is the made-up model, [try.mjs](try.mjs) serves it on your machine, [all.test.mjs](all.test.mjs) has the tests. The check for keys and passwords in a question is the one of [#1160](../../../../send-1160/work/cl-2.send.openrouter/api/look.mjs).
