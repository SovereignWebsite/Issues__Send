"""Three lists of words for a code that you can say, measured: python3 measure.py <folder with send-words.js, english.txt, eff_large_wordlist.txt, eff_short_wordlist_1.txt>
Needs phonemizer and espeakng-loader (a speech program that runs here). Prints Markdown."""
from lists import *
print("| List | Bits for a word | Letters, on average | Longest | Letters until the word is clear, at most | Sound the same | One letter apart | One sound apart |\n|---|---|---|---|---|---|---|---|")
for name, ws in LISTS.items():
    assert len(set(ws)) == len(ws); ph = sound(ws); same = len(ws) - len(set(ph)); s = sorted(ws); most = max(next((k for k in range(1, len(w) + 1) if sum(x.startswith(w[:k]) for x in s[max(0, i - 3):i + 4]) == 1), len(w)) for i, w in enumerate(s))
    print(f"| {name} | {math.log2(len(ws)):.1f} | {sum(map(len, ws)) / len(ws):.1f} | {max(map(len, ws))} | {most} | {same} | {len(near(ws))} | {len(near(list(set(ph))))} |")
R = random.Random(281); pick = lambda L, n: [R.choice(LISTS[L]) for _ in range(n)]; dig = lambda n: " ".join(R.choice(["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"]) for _ in range(n))
A, B, E = "Send today, 320", "New, 2,048", "EFF large, 7,776"
FORMS = [("2 words of 320, 4 digits (before)", A, 2, 4), ("3 words of 320, 6 digits", A, 3, 6), ("3 words of 2,048, 6 digits", B, 3, 6), ("4 words of 2,048, 6 digits", B, 4, 6), ("6 words of 320 (our passphrase today)", A, 6, 0), ("6 words of 2,048", B, 6, 0), ("6 words of 7,776", E, 6, 0), ("7 words of 2,048", B, 7, 0)]
SPEED = 11157200 * 999 / 600000; HOUR = .50
def span(s): return f"{s / 3600:,.1f} hours" if s < 172800 else f"{s / 86400:,.0f} days" if s < 86400 * 730 else f"{s / 31557600:,.0f} years"
def money(d): return f"{d:,.0f}" if d < 1e6 else f"{d / 1e6:,.1f} million" if d < 1e9 else f"{d / 1e9:,.1f} thousand million"
print(f"\nOne RTX 5090: {SPEED:,.0f} guesses a second at 600,000 rounds. Half of all possibilities, at {HOUR:.2f} dollars an hour for a card.\n\n| Form | Bits | One card | 1,000 cards | Dollars | Seconds to say | Keys to press |\n|---|---|---|---|---|---|---|")
for name, L, n, d in FORMS:
    bits = n * math.log2(len(LISTS[L])) + d * math.log2(10); t = 2 ** (bits - 1) / SPEED; said = seconds([", ".join(pick(L, n) + ([dig(d)] if d else [])) for _ in range(30)]); keys = sum(len(w) for w in pick(L, 6000)) / 6000 * n + d + n - 1 + (1 if d else 0)
    if d == 4: print(f"| {name} | {bits:.0f} | too few | too few | | {said:.1f} | {keys:.0f} |"); continue      # the site says so, and makes none
    print(f"| {name} | {bits:.0f} | {span(t)} | {span(t / 1000)} | {money(t / 3600 * HOUR)} | {said:.1f} | {keys:.0f} |")
