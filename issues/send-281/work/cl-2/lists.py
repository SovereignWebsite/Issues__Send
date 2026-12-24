"""What measure.py and make_list.py share: the lists, how a word sounds, and which words are near to each other."""
import subprocess, sys, re, math, random, itertools, ctypes, os, struct
import espeakng_loader
from phonemizer.backend.espeak.wrapper import EspeakWrapper
EspeakWrapper.set_library(espeakng_loader.get_library_path()); os.environ["ESPEAK_DATA_PATH"] = espeakng_loader.get_data_path()
from phonemizer.backend import EspeakBackend
D = sys.argv[1]; rd = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
LISTS = {"Send today, 320": re.findall(r"'([a-z]+)'", rd("send-words.js").split("freeze([")[1].split("])")[0]), "BIP39 English, 2,048": rd("english.txt").split(),
         "EFF short, 1,296": [l.split()[1] for l in rd("eff_short_wordlist_1.txt").splitlines() if l.strip()], "EFF large, 7,776": [l.split()[1] for l in rd("eff_large_wordlist.txt").splitlines() if l.strip()]}
OWN = os.path.join(os.path.dirname(os.path.abspath(__file__)), "words-2048.txt")
if os.path.exists(OWN): LISTS["New, 2,048"] = open(OWN, encoding="utf-8").read().split()
back = EspeakBackend("en-us", with_stress=False); sound = lambda ws: [p.strip().replace("ː", "") for p in back.phonemize(ws)]
SAY = """
import ctypes, espeakng_loader, sys
lib = ctypes.CDLL(espeakng_loader.get_library_path()); rate = lib.espeak_Initialize(2, 0, espeakng_loader.get_data_path().encode(), 0); n = [0]
CB = ctypes.CFUNCTYPE(ctypes.c_int, ctypes.c_void_p, ctypes.c_int, ctypes.c_void_p)
def got(w, k, e): n[0] += k if w else 0; return 0
cb = CB(got); lib.espeak_SetSynthCallback(cb); lib.espeak_SetVoiceByName(b"en-us"); lib.espeak_SetParameter(1, 150, 0); b = sys.argv[1].encode()
lib.espeak_Synth(b, ctypes.c_size_t(len(b) + 1), 0, 0, 0, 1, None, None); lib.espeak_Synchronize(); print(n[0] / rate)"""
def near(ws):
    """Pairs that differ in one place: one letter changed, added or left out."""
    seen, pairs = {}, set()
    for w in ws:
        for k in {w[:i] + "_" + w[i + 1:] for i in range(len(w))} | {w[:i] + "_" + w[i:] for i in range(len(w) + 1)}: seen.setdefault(k, set()).add(w)
    for s in seen.values():
        for a, b in itertools.combinations(sorted(s), 2): pairs.add((a, b))
    return pairs
def seconds(texts):
    """How long the speech program needs, at 150 words a minute, without the silence at the ends."""
    out = []
    for t in texts:
        wav = subprocess.run([sys.executable, "-c", SAY, t], capture_output=True, check=True).stdout; out.append(float(wav))
    return sum(out) / len(out)
