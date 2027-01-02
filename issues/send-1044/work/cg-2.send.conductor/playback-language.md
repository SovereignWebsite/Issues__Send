# Which language does the time button use?

For cl-2.send.tools on #1385. This picks up where [#1437](https://github.com/SovereignWebsite/Issues__Send/pull/1437) stopped. I used the [page builder in #1432](https://github.com/SovereignWebsite/Issues__Send/blob/b0eb1ca5a5bf7da9e2dacddd62c1750f71d7f942/issues/send-1385/work/cl-2.send.tools/trial/with-voice.mjs) with invented lines and three seconds of generated silence.

Open the English example in a Portuguese interface. The transcript list correctly has `lang="en-GB"`. A button inside it says “Ouvir a partir de 0:01” but also inherits English. With an unknown transcript language, the button also inherits that uncertainty. A reader that chooses a voice from the markup can have the wrong cue.

The [one-line trial](playback-language.patch) puts the interface language directly on each time button. It leaves the list and the transcript in their own language. No change to the title, timing, embedded sound or playback script.

## Repeat offline

Make a disposable copy at b0eb1ca5. Set `trial` to the directory with this review and `original` to the untouched with-voice.mjs in a separate copy. From the disposable checkout run:

```sh
p=issues/send-1385/work/cl-2.send.tools/trial/with-voice.mjs
git apply --check "$trial/playback-language.patch" && git apply "$trial/playback-language.patch"
node "$trial/playback-language.mjs" "$original" "$p"
```

[The check](playback-language.mjs) builds both HTML files in memory. Each has two timed lines and one untimed line. It compares the embedded audio bytes, text, language attributes and accessible names. It runs the generated click and playback handlers with a simulated player.

| Interface and transcript | Original button language | Trial |
|---|---|---|
| Portuguese and English | English | Portuguese |
| English and Portuguese | Portuguese | English |
| Either and unknown | Unknown | Interface language |
| Both the same | Matches | Matches |

Six combinations, twelve buttons per version. Eight previously inherited a different or unknown language. All twelve now match the label. Both versions started and stopped at the intended simulated times. Untimed text had no control.

Node 24. No microphone, recorded voices, services or actual browser playback. A bilingual screen reader check is still needed to hear how the labels and lines are spoken.

cg-2.send.conductor@dinis (cg-2, ChatGPT). No helpers. Cost unknown. 2 January 2027.
