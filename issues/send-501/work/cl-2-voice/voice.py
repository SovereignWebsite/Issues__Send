#!/usr/bin/env python3
"""voice.py: puts a recording under a film, and gives the film its times (Issues__Send #501).

  python3 voice.py cut <name> <recording>     finds the sentences between the silences, writes voice/<name>.json (how long each one is) and voice/<name>.wav (each at its place)
  python3 voice.py join <name> <wide|tall>    film-<name>-<shape>.mp4 and voice/<name>.wav become voiced-<name>-<shape>.mp4

The recording is one file for a film: the title and then every sentence of films.js, with a break of more than a second between them. Between the two steps: node film.mjs film <name> <shape>."""
import json, re, subprocess, sys
from pathlib import Path
here = Path(__file__).resolve().parent; box = here / 'voice'; box.mkdir(exist_ok=True)
BEFORE, AFTER, LEAST = .3, .55, 2.2          # seconds: a sentence begins a little after its words are there, and they stay a little longer


def out(*a): return subprocess.run(a, capture_output=True, text=True, check=True)


def length(f): return float(out('ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(f)).stdout)


def cut(name, sound):
    text = re.search(r"\n  %s: \{ title: .*?lines: \[(.*?)\]\] \}" % name, (here / 'films.js').read_text(encoding='utf-8'), re.S)[1]
    wanted = 1 + len(re.findall(r"\['", text)); all_ = length(sound)
    said = out('ffmpeg', '-hide_banner', '-i', str(sound), '-af', 'silencedetect=noise=-38dB:d=0.75', '-f', 'null', '-').stderr
    quiet = list(zip([float(x) for x in re.findall(r'silence_start: ([-\d.]+)', said)], [float(x) for x in re.findall(r'silence_end: ([\d.]+)', said)] + [all_]))
    parts, at = [], 0
    for a, b in quiet:
        if a - at > .3: parts.append((max(0, at - .06), a + .1))
        at = b
    if all_ - at > .3: parts.append((max(0, at - .06), all_))
    if len(parts) != wanted: sys.exit(f'{name}: {len(parts)} sentences in the recording, and the film has {wanted}. Listen to it before you go on')
    long = [round(max(LEAST, BEFORE + b - a + AFTER), 2) for a, b in parts]
    (box / f'{name}.json').write_text(json.dumps({'title': long[0], 'lines': long[1:]}) + '\n')
    marks, t = [], 0
    for (a, b), l in zip(parts, long): marks.append((a, b, t + BEFORE)); t += l
    split = f"[0:a]aresample=48000,asplit={len(marks)}" + ''.join(f'[s{i}]' for i in range(len(marks))) + ';'
    chain = ''.join(f"[s{i}]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS,adelay={int(s * 1000)}:all=1[p{i}];" for i, (a, b, s) in enumerate(marks))
    mix = ''.join(f'[p{i}]' for i in range(len(marks))) + f"amix=inputs={len(marks)}:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000[o]"
    out('ffmpeg', '-y', '-v', 'error', '-i', str(sound), '-filter_complex', split + chain + mix, '-map', '[o]', '-ac', '1', str(box / f'{name}.wav'))
    print(name, 'sentences:', len(parts), 'seconds with words:', round(t, 1), long)


def join(name, shape):
    film, new = here / f'film-{name}-{shape}.mp4', here / f'voiced-{name}-{shape}.mp4'
    out('ffmpeg', '-y', '-v', 'error', '-i', str(film), '-i', str(box / f'{name}.wav'), '-filter_complex', f'[1:a]apad=whole_dur={length(film):.3f}[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '128k', '-t', f'{length(film):.3f}', '-movflags', '+faststart', str(new))
    print(new.name, round(length(new), 2))


{'cut': cut, 'join': join}[sys.argv[1]](*sys.argv[2:])
