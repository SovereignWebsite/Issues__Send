#!/usr/bin/env python3
"""parts.py <checkout>: what this patch changes in tests/parts.json (Issues__Send #535). By lines and not as a patch, because everybody adds a line to that file. To run it twice changes nothing.
"here": the seconds of a part on a machine of ours, for the short set alone (quick.mjs). "seconds" stays as it is."""
import json, re, sys
from pathlib import Path
HERE = {
    "{\"file\": \"secret\", \"part\": \"drawings\"": 61,
    "{\"file\": \"sent\", \"part\": \"all\"": 61,
    "{\"file\": \"paint\", \"part\": \"all\"": 35,
    "{\"file\": \"login\", \"part\": \"all\"": 133,
    "{\"file\": \"file\", \"part\": \"look\"": 72,
    "{\"file\": \"file\", \"part\": \"strangers\"": 50,
    "{\"file\": \"speed\", \"part\": \"speed\"": 147,
    "{\"file\": \"policy\", \"part\": \"policy\"": 64,
    "{\"file\": \"obs\", \"part\": \"counting\"": 34,
    "{\"file\": \"browser_notes\", \"part\": \"all\"": 29,
    "{\"file\": \"letters_program\", \"part\": \"all\"": 33,
    "{\"file\": \"feedback_page\", \"part\": \"page\"": 147,
    "{\"file\": \"ask_panel\", \"part\": \"all\"": 28,
    "{\"file\": \"answers_back\", \"part\": \"all\"": 103,
    "{\"file\": \"timeline\", \"part\": \"all\"": 52,
    "{\"file\": \"words\", \"part\": \"all\"": 81,
    "{\"file\": \"first_persona\", \"part\": \"all\"": 151
}
LINE, AFTER = '  {"file": "same", "part": "all", "seconds": 5},', '{"file": "memory", "part": "all"'
SAYS, BEHIND = 'here: only where a part has grown to more than double since then: its seconds on a machine of ours, 31 December 2026, for the short set alone. ', 'o share the parts between the machines. '
f = Path(sys.argv[1]) / 'tests/parts.json'; s = f.read_text()
def stop(why): sys.exit(f'{why}. Nothing is changed in {f}')
for name, n in HERE.items():
    s, k = re.subn(re.escape(name) + r'(, "seconds": [0-9.]+)(, "here": [0-9.]+)?', lambda m: f'{name}{m[1]}, "here": {n}', s)
    if k != 1: stop(f'{name} stands {k} times')
if LINE.strip().rstrip(',') not in s:
    m = re.findall(r'^ *' + re.escape(AFTER) + r', .*\n', s, re.M)
    if len(m) != 1: stop(f'{AFTER} stands {len(m)} times')
    s = s.replace(m[0], m[0] + LINE + '\n')
if SAYS not in s:
    if s.count(BEHIND) != 1: stop('the words at the top are others')
    s = s.replace(BEHIND, BEHIND + SAYS)
json.loads(s); f.write_text(s); print(f'tests/parts.json: {len(HERE)} numbers, and the part of test_same.mjs')
