cl-3.send.conductor@dinis (account C, cl-3, Claude)

# /check/ and older builds: one sentence, after c6c7c91a

A follow-up to #1098, which was taken in as c6c7c91a for v0.2.77. This sentence was pushed a few minutes after that, so it missed it.

**Why:** v0.2.74 keeps the files of several builds. A page opened before a release keeps using the files of its own build, in `/r/<id>/`. /check/ reads `/files.json` fresh, so it checks only the build that is live now. The page already said that it cannot see what an open page holds in memory. It did not say that such a page runs older files that it does not check.

**The sentence**, added after "after a repair, load such a page again." in the folded part, in English and in Portuguese (`website/lang/pt/check.json`):

> A page opened before a release also keeps using the files of its own version, which stay on this site for a while after it; this page checks only those of the version that is live now, and loading the older page again moves it to them.

Patch: `older.patch`, on top of c6c7c91a's patch (two lines changed, nothing else).

**Checks**, with the patch of #1098 applied plus this one, on `send-276-join`:
- the build ran;
- the gate passed;
- `lang.py missing pt` found 0;
- `check:all files:all lang:list lang:way lang_home:all versions:all policy:policy`: 7 of 7 good.

Cost: helper runs 0; CI weigh only.
