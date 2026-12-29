#!/usr/bin/env python3
"""Makes the pages of the design to click (issue 661, part 2) into site/. Plain HTML; run again after any change."""
import os, itertools

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'site')
_ids = itertools.count(1)

BAND = 'A design to click. Steps 1 and 2 work today, and so does the warning on a picture that cannot be read (branch b). Everything else is a design and is not built.'

def gate(label='Photo: a green wooden garden gate in a hedge, under a blue sky'):
    return (f'<svg class="pic" viewBox="0 0 120 80" role="img" aria-label="{label}">'
            '<rect width="120" height="80" fill="#bfe3f2"/><circle cx="100" cy="14" r="7" fill="#f6d55c"/>'
            '<rect y="52" width="120" height="28" fill="#6aa84f"/>'
            '<rect y="22" width="42" height="40" rx="8" fill="#38761d"/><rect x="78" y="22" width="42" height="40" rx="8" fill="#38761d"/>'
            '<g fill="#2e6b5e"><rect x="44" y="28" width="3" height="34"/><rect x="73" y="28" width="3" height="34"/>'
            '<rect x="51" y="32" width="3" height="30"/><rect x="58" y="32" width="3" height="30"/><rect x="65" y="32" width="3" height="30"/>'
            '<rect x="44" y="36" width="32" height="3"/><rect x="44" y="52" width="32" height="3"/></g>'
            '<path d="M52 80 L60 62 L68 80Z" fill="#c9b28a"/></svg>')

def picture(label='The picture Send made: many small coloured marks, a stamp in the corner and a red seal', sq=False, small=False):
    i = next(_ids)
    cls = '' if sq else ' class="pic"'
    blur = (f'<filter id="b{i}"><feGaussianBlur stdDeviation="1.6"/></filter>' if small else '')
    fil = f' filter="url(#b{i})"' if small else ''
    return (f'<svg{cls} viewBox="0 0 120 80" role="img" aria-label="{label}"><defs>'
            f'<pattern id="m{i}" width="8" height="8" patternUnits="userSpaceOnUse">'
            '<rect width="4" height="4" fill="#4ECDC4"/><rect x="4" width="4" height="4" fill="#8a3d8f"/>'
            '<rect y="4" width="4" height="4" fill="#E0B84E"/><rect x="4" y="4" width="4" height="4" fill="#1f5f99"/></pattern>'
            f'{blur}</defs><g{fil}><rect width="120" height="80" fill="url(#m{i})"/>'
            '<rect x="88" y="6" width="26" height="22" fill="#fff" stroke="#1A1A2E" stroke-dasharray="2 2"/>'
            '<rect x="92" y="10" width="18" height="14" fill="#2C3E6B"/>'
            '<circle cx="20" cy="62" r="11" fill="#c62828"/><circle cx="20" cy="62" r="6" fill="#e57373"/></g></svg>')

def doc(label):
    return (f'<svg viewBox="0 0 120 80" role="img" aria-label="{label}"><rect width="120" height="80" fill="#eef1f6"/>'
            '<rect x="38" y="8" width="44" height="64" fill="#fff" stroke="#8b95a7"/>'
            '<g fill="#8b95a7"><rect x="44" y="18" width="32" height="3"/><rect x="44" y="26" width="28" height="3"/>'
            '<rect x="44" y="34" width="32" height="3"/><rect x="44" y="42" width="20" height="3"/></g></svg>')

def P(label, cls='btn', note=''):
    n = f' data-pretend="{note}"' if note else ' data-pretend=""'
    return f'<button type="button" class="{cls}"{n}>{label}</button>'

def status(t, who):
    return f'<div class="status"><span>{t}</span><span>{who}, made up</span></div>'

def chat(name, av, sub, msgs):
    m = ''.join(msgs)
    return (f'<div class="app"><span class="avatar {av}" aria-hidden="true">{name[0]}</span><span>{name}<small>{sub}</small></span></div>'
            f'<div class="body">{m}</div>')

def msg(html, t, me=False):
    return f'<div class="msg{" me" if me else ""}">{html}<span class="t">{t}</span></div>'

def send(sub, body):
    return (f'<div class="app"><span class="avatar av-s" aria-hidden="true">S</span><span>Send<small>{sub}</small></span></div>'
            f'<div class="body">{body}</div>')

def att(svg, name, note):
    return f'<div class="att">{svg}<span><strong>{name}</strong><small class="small">{note}</small></span></div>'

def row(n, name, meta, tag='', tagcls=''):
    t = f' <span class="tag {tagcls}">{tag}</span>' if tag else ''
    return f'<li><span class="num" aria-label="file {n}">{n}</span><span class="f"><strong>{name}</strong>{t}<small>{meta}</small></span></li>'

def phone(who, cls, t, inner, mark=''):
    m = f'<span class="dmark">{mark}</span>' if mark else '<!--mark-->'
    return (f'<section class="phone {cls}" aria-labelledby="h-{cls}"><h2 class="who" id="h-{cls}">{who}</h2>'
            f'<div class="frame"><div class="screen" tabindex="0" role="region" aria-label="Screen of {who}">'
            f'{status(t, who.split(chr(39))[0]).replace("</div>", m + "</div>", 1)}{inner}<div class="home" aria-hidden="true"></div></div></div></section>')

def src(text):
    return f'<!--src-->{text}<!--/src-->'

def oq(n, text):
    i = text.find(' Part 1')
    q, rest = (text[:i], text[i + 1:]) if i > 0 else (text, '')
    q = q[0].upper() + q[1:]
    return (f'<p class="oq"><strong>Open question:</strong> {q} Not tried yet.</p>'
            + src(f'<p>Open question {n} of issue 661. {rest}</p>'))

def lim(n, text):
    return src(f'<p><strong>Limit {n} of part 1</strong> (cl-1.send.drive), in a visitor\'s words: {text}</p>')

def fix(text):
    return src(f'<p><strong>Where a pair stopped in part 4:</strong> {text}</p>')

def fold(text):
    return f'<details><summary>What is happening?</summary>{text}</details>'

def page(fname, title, crumb, lead, ana, rui, notes, back, nxt, today=False):
    badge = ('<p><span class="badge b-today">Works today</span> This step can be done with Send now.</p>' if today else
             '<p><span class="badge b-design">A design</span> Not built. Drawn to be tried.</p>')
    import re
    srcs = ''.join(re.findall(r'<!--src-->(.*?)<!--/src-->', notes, re.S))
    notes = re.sub(r'<!--src-->.*?<!--/src-->', '', notes, flags=re.S)
    if srcs:
        notes += f'<details class="srcs"><summary>Where this comes from</summary>{srcs}</details>'
    if not today:
        ana = ana.replace('<!--mark-->', '<span class="dmark">Design</span>')
        rui = rui.replace('<!--mark-->', '<span class="dmark">Design</span>')
    b = f'<a rel="prev" href="{back[0]}">Back: {back[1]}</a>' if back else ''
    n = f'<a rel="next" href="{nxt[0]}">Next: {nxt[1]}</a>' if nxt else ''
    html = f'''<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · Ana and Rui, a design to click</title>
<meta name="description" content="A design to click for Send: {title}. Made-up people, nothing built.">
<link rel="stylesheet" href="style.css">
<script src="switch.js"></script>
</head>
<body>
<header><p class="band">{BAND}</p><div class="top"><a href="index.html">Ana and Rui: a design to click</a><span>{crumb}</span></div></header>
<main>
<h1>{title}</h1>
<p class="lead">{lead}</p>
<div class="layout">
<div class="stage">
<div class="switch" role="group" aria-label="Which phone to show"><button type="button" data-show="ana" aria-pressed="true">Ana's phone</button><button type="button" data-show="rui" aria-pressed="false">Rui's phone</button></div>
<div class="phones" data-show="ana">
{ana}
{rui}
</div>
</div>
<aside class="notes" aria-label="Notes on this step">
<h2>About this step</h2>
{badge}
{notes}
</aside>
</div>
<nav class="steps" aria-label="Back and next">{b}{n}</nav>
</main>
<div class="toast" role="status" aria-live="polite"></div>
</body>
</html>
'''
    with open(os.path.join(OUT, fname), 'w') as f:
        f.write(html)

PRET = 'Only drawn: in this design nothing happens here. Use Next below the phones.'

# ---------------------------------------------------------------- step 1
page('step-1.html', 'Step 1: Ana sends Rui a photo, as a picture in their chat', 'Step 1 of 9',
 'Ana wants to show Rui the garden gate. She drops the photo on Send, gets a picture, and sends that picture in the chat they already use. Nobody is asked to set anything up.',
 phone("Ana's phone", 'ana', '10:02', send('Send a photo',
   '<p style="margin:0"><strong>Your photo is now a picture.</strong></p>' + picture() +
   '<p class="sub">Send puts the photo inside a picture that any chat can carry. Inside: garden-gate.jpg, 1.8 MB.</p>'
   '<p class="sub"><strong>This first picture is not locked: anyone who gets it can see the photo. Send it only to Rui.</strong></p>'
   '<div class="card warn"><p><strong>In your chat, attach it as a file, not as a photo.</strong></p><p class="sub">A chat that makes a photo smaller loses what is inside.</p></div>'
   '<div class="row-btns">' + P('Save the picture', note=PRET) + P('Share to a chat', 'btn ghost', PRET) + '</div>')),
 phone("Rui's phone", 'rui', '10:04', chat('Ana', 'av-a', 'your usual chat app, made up', [
   msg('Morning! Here is the gate I told you about', '10:03'),
   msg(att(picture(sq=True), 'garden-gate-picture.png', 'sent as a file, 214 KB') + 'To see the photo, open send.sgit.ai/open/ and choose this picture. No account needed.', '10:03'),
   msg('Oh, a picture with a photo inside? Let me try', '10:04', True)])),
 src('<p>No limit of part 1 applies yet: this step uses no Drive. send.sgit.ai/open/ is the page that opens pictures today.</p>') +
 fix('a chat that shrinks the picture breaks the first step. The hint "attach it as a file, not as a photo" stands beside Save, where Ana needs it (cg-1.send.users, change 1). What happens when it is missed is <a href="branch-b.html">branch b</a>.') +
 fold('<p>Send puts the photo inside the picture, in thousands of small coloured marks. The stamp is Ana\'s public key and the red seal her signature. This first picture is not yet locked for Rui alone: Ana does not have his key yet. That is why it says "whoever has this picture can open it".</p>'),
 ('index.html', 'the start'), ('step-2.html', 'Rui opens it'), today=True)

# ---------------------------------------------------------------- step 2
page('step-2.html', 'Step 2: Rui opens the picture and sees the photo', 'Step 2 of 9',
 'Rui drops the picture on Send. He sees the gate. There is no account and no question for a picture.',
 phone("Ana's phone", 'ana', '10:06', chat('Rui', 'av-r', 'your usual chat app, made up', [
   msg(att(picture(sq=True), 'garden-gate-picture.png', 'sent as a file') , '10:03', True),
   msg('Got it! What a gate. I have the plan for the shed, I will send it back the same way', '10:06')])),
 phone("Rui's phone", 'rui', '10:05', send('Open a picture',
   '<div class="drop">garden-gate-picture.png, dropped here</div>'
   '<p style="margin:0"><strong>From Ana\'s picture:</strong></p>' + gate() +
   '<p class="sub">garden-gate.jpg, 1.8 MB.</p>'
   '<div class="row-btns">' + P('Save the photo', note=PRET) + '</div>'
   '<div class="card"><p><strong>Answer with something?</strong></p><p class="sub">Drop a photo or a file for Ana.</p></div>')),
 fix('a pair stopped when the chat picture was taken for the file. Here the photo is shown large, with its name and size, so Rui can see it is the gate (cg-1.send.users, simulation 1).') +
 fold('<p>Rui\'s page reads the marks back into the photo and checks the seal against the stamp. It also notes the stamp, Ana\'s public key, so that next time it can say "same person as last time".</p>'),
 ('step-1.html', 'Ana sends a photo'), ('step-3.html', 'Keep this conversation going?'), today=True)

# ---------------------------------------------------------------- step 3
page('step-3.html', 'Step 3: "Keep this conversation going?"', 'Step 3 of 9',
 'Rui wants to answer with the shed plan. When he drops it, the page asks him one thing. When Ana opens his answer, her page asks her the same.',
 phone("Ana's phone", 'ana', '10:14', send('Open a picture',
   '<p style="margin:0"><strong>From Rui\'s picture:</strong></p>' + att(doc('A document: the shed plan'), 'shed-plan.pdf', '640 KB, from Rui') +
   '<div class="card soft"><p><strong>Rui would like to keep this conversation going.</strong></p>'
   '<p>Next time you drop a file on his name, it goes to him through your own Google Drive, with no server of ours in between. No more pictures to pass on, unless you want them.</p>'
   '<div class="row-btns"><a class="btn" href="step-4.html">Yes, keep it going</a><a class="btn ghost" href="branch-a.html">No, thank you</a></div></div>')),
 phone("Rui's phone", 'rui', '10:10', send('Answer Ana',
   att(doc('A document: the shed plan'), 'shed-plan.pdf', '640 KB, ready to go to Ana') +
   '<div class="card soft"><p><strong>Keep this conversation going?</strong></p>'
   '<p>If you both say yes, the next files go between you, each through your own Google Drive, with no server of ours in between. If not, you can still send pictures, as now.</p>'
   '<div class="row-btns"><a class="btn" href="step-4.html">Yes, keep it going</a><a class="btn ghost" href="branch-a.html">No, thank you</a></div></div>'
   '<p class="sub">Either way, shed-plan.pdf goes to Ana as a picture now.</p>')),
 fix('"No, thank you" is a good answer: it leads to <a href="branch-a.html">branch a</a>, where both go on with pictures and the chosen file stays chosen (cg-1.send.users, simulation 2).') +
 '<p>The question asks nothing technical. It says what changes, and that pictures stay if you say no.</p>' +
 fold('<p>Rui\'s answer picture is locked for Ana alone, because Rui\'s page now has Ana\'s key from the first picture. It carries Rui\'s key back to her. When she says yes, she sends one last picture, so that each knows where the other one\'s outbox is.</p>'),
 ('step-2.html', 'Rui opens it'), ('step-4.html', 'connect Google Drive'), today=False)

# ---------------------------------------------------------------- step 4
def mock(name):
    return ('<div class="pretend"><span class="stamp">PRETEND: not Google\'s real screen. No real account.</span>'
            f'<p style="margin:0 0 6px"><strong>A pretend sign-in to Google</strong></p><p class="sub">Signed in as: {name} (pretend account)</p>'
            '<p style="margin:8px 0 4px"><strong>Send would like to:</strong></p>'
            '<ul style="margin:0 0 8px;padding-left:18px"><li>make files in your Google Drive and change the files it made</li></ul>'
            '<p class="sub">Send should not be able to see or change your other files. That is what this permission is meant to allow; not tried yet.</p>'
            '<div class="row-btns" style="margin-top:8px">' + P('Allow (pretend)', note=PRET) + P('Cancel', 'btn ghost', 'Cancelling leads to pictures: see branch a.') + '</div></div>')
page('step-4.html', 'Step 4: each connects their own Google Drive', 'Step 4 of 9',
 'Both said yes. Each one connects their own Google Drive, on their own phone. Nobody lets the other into their Drive.',
 phone("Ana's phone", 'ana', '10:16', send('Keep going with Rui',
   '<p style="margin:0">Your files for Rui will be kept in <strong>your</strong> Google Drive. Rui will not be able to change anything there.</p>' + mock('Ana') +
   '<p class="sub">Send can add files to your Drive only while you are signed in to Google, for up to an hour at a time. Then it asks you to sign in again before it sends anything.</p>')),
 phone("Rui's phone", 'rui', '10:17', send('Keep going with Ana',
   '<p style="margin:0">Your files for Ana will be kept in <strong>your</strong> Google Drive. Ana will not be able to change anything there.</p>' + mock('Rui') +
   '<p class="sub">No Google account, or rather not? <a href="branch-a.html">Go on with pictures</a>.</p>')),
 '<p>The screen in the middle is a clearly marked mock. It stands for the real sign-in and shows the one thing Send would ask for.</p>' +
 src('<p><strong>A limit of part 1:</strong> each one can write only while signed in to Google, which lasts an hour at most. The page says so here and again on step 7. Part 1 also names the permission: Send makes and changes only the files it made.</p>') +
 fold('<p>Each one gets an outbox: a place in their own Drive where they write files for the other one. "I write only in mine, and I read yours." Ana\'s last picture tells Rui the address of her list, and Rui\'s answer told Ana the address of his.</p>'),
 ('step-3.html', 'Keep this conversation going?'), ('step-5.html', 'Ana\'s and Rui\'s files'))

# ---------------------------------------------------------------- step 5
L1A = 'New files from Rui show here while this page is open. We cannot send you a notification, so tell each other in your chat.'
L1R = 'New files from Ana show here while this page is open. We cannot send you a notification, so tell each other in your chat.'
page('step-5.html', 'Step 5: Ana\'s files for Rui, and Rui\'s files for Ana', 'Step 5 of 9',
 'Each now has a page for the other one. On it: what I sent, kept in my Drive, and what came from you, read from yours.',
 phone("Ana's phone", 'ana', '10:20', send('Ana and Rui',
   '<p style="margin:0"><strong>To Rui</strong> <span class="small" style="display:inline">kept in your Google Drive</span></p>'
   '<ul class="list">' + row(1, 'garden-gate.jpg', 'Saturday 10:03 · by picture in your chat') + '</ul>'
   '<div class="drop">Drop a file for Rui</div>'
   '<p style="margin:0"><strong>From Rui</strong></p>'
   '<ul class="list">' + row('R1', 'shed-plan.pdf', 'Saturday 10:14 · by picture') + '</ul>'
   f'<div class="card"><p class="sub">{L1A}</p></div>'
   '<p class="sub">Who else can see this list is an open question; not tried yet.</p><p class="sub"><a href="branch-a.html">Send a picture in your chat instead</a></p>')),
 phone("Rui's phone", 'rui', '10:21', send('Rui and Ana',
   '<p style="margin:0"><strong>From Ana</strong></p>'
   '<ul class="list">' + row(1, 'garden-gate.jpg', 'Saturday 10:03 · by picture', 'saved', '') + '</ul>'
   f'<div class="card"><p class="sub">{L1R}</p></div>'
   '<p style="margin:0"><strong>To Ana</strong> <span class="small" style="display:inline">kept in your Google Drive</span></p>'
   '<ul class="list">' + row('R1', 'shed-plan.pdf', 'Saturday 10:14 · by picture') + '</ul>'
   '<div class="drop">Drop a file for Ana</div>')),
 lim(1, f'"{L1R}" It stands where the list is empty or up to date, as part 1 asks.') +
 fix('"Send a picture in chat" stays on the page after both chose to go on: a way that worked yesterday can fail today (cg-2.send.conductor, first change).') +
 oq(1, 'can Rui\'s page read a file in Ana\'s Drive with our one permission, and with no sign-in to her account? What does a list show to whoever has its address? Part 1 says yes on paper, as Send reads shared files today; it has not been tried with a real account.') +
 fold('<p>Ana\'s outbox for Rui is one small list with a fixed address, and the files. The addresses of the files and their keys are in the list, encrypted for Rui. Rui\'s page reads the list without signing in to Google; Ana\'s page writes it only while she is signed in.</p>'),
 ('step-4.html', 'connect Google Drive'), ('step-6.html', 'files 2 to 9'))

# ---------------------------------------------------------------- step 6
F = [(2, 'fence-quote.pdf', 'Mon 18:40', '220 KB'), (3, 'path-stones.jpg', 'Tue 08:12', '3.1 MB'), (4, 'seed-list.txt', 'Tue 21:05', '4 KB'),
     (5, 'pond-sketch.jpg', 'Thu 19:30', '2.4 MB'), (6, 'tool-receipts.pdf', 'Fri 12:02', '880 KB'), (7, 'bench-design.pdf', 'Sat 09:15', '1.2 MB'),
     (8, 'planting-plan-v1.pdf', 'Sun 17:44', '1.6 MB'), (9, 'planting-plan-v2.pdf', 'Sun 18:10', '1.6 MB')]
def growing(fs, rui=False):
    out = '<ul class="list grow">'
    for k, (n, nm, t, s) in enumerate(reversed(fs)):
        tag, cls = ('new', 'new') if rui and n >= 8 else ('', '')
        out += row(n, nm, f'{t} · {s}', tag, cls).replace('<li>', f'<li style="animation-delay:{(len(fs)-k)*0.35:.2f}s">')
    return out + '</ul>'
REM = 'Rui won\'t get an alert. Tell Rui to open Send.'
page('step-6.html', 'Step 6: files 2 to 9 arrive', 'Step 6 of 9',
 'Over a week Ana drops eight more files on Rui\'s name. The list grows on both phones, newest at the top. (The rows appear one by one; with reduced motion they are simply there.)',
 phone("Ana's phone", 'ana', 'Sun 18:11', send('Ana and Rui',
   '<div class="card warn"><p><strong>planting-plan-v2.pdf is in your Drive for Rui.</strong></p>'
   f'<p class="sub">{REM}</p><div class="row-btns">' + P('Copy a reminder', 'btn ghost', 'Pretend copied: "There\'s a new file for you in Send." It names no file.') + '</div></div>'
   '<p style="margin:0"><strong>To Rui</strong></p>' + growing(F) + '<p class="sub">Who else can see this list is an open question; not tried yet.</p>')),
 phone("Rui's phone", 'rui', 'Sun 18:30', send('Rui and Ana',
   '<p style="margin:0"><strong>From Ana</strong> <span class="small" style="display:inline">2 new since you last looked</span></p>' + growing(F, True) +
   f'<div class="card"><p class="sub">{L1R}</p></div>')),
 fix(f'a pair stopped when the sender took a finished upload for a notification. Beside each new file: "{REM}", with "Copy a reminder" that names no file (cg-2.send.conductor, pair 1).') +
 lim(1, 'the same sentence stays at the foot of Rui\'s list, because it is up to date.') +
 oq(2, 'how does his page hear that there is something new, without a server of ours, and how often may it look? Part 1 proposes on paper: when the page opens, when one comes back to it, and once a minute while it is in front. Not tried.') +
 oq(3, 'the list grows: what can a stranger with its address see, how many files, how large, when? Part 1 on paper: not what is in it, and not how large; when something changes stays visible to whoever looks often. Not decided.') +
 fold('<p>Each new file is encrypted for Rui and signed by Ana, then Ana\'s page writes over her list. Rui\'s page looks at Ana\'s list and fetches what is new. Nothing passes through a server of ours.</p>'),
 ('step-5.html', 'Ana\'s and Rui\'s files'), ('step-7.html', 'the receipt'))

# ---------------------------------------------------------------- step 7
L2 = 'Rui\'s page tells you when he opened a file. That can take until he next signs in to Google. If you see nothing here, we do not know.'
page('step-7.html', 'Step 7: the receipt, "opened with my key", never "read"', 'Step 7 of 9',
 'Ana can see which files Rui opened. Each receipt stands on the row of its own file. Rui opened planting-plan-v1 while signed out of Google, so that receipt is still waiting on his phone.',
 phone("Ana's phone", 'ana', 'Sun 19:02', send('Ana and Rui',
   '<p style="margin:0"><strong>To Rui</strong></p><ul class="list">' +
   row(9, 'planting-plan-v2.pdf', 'Sun 18:10 · 1.6 MB', 'No receipt yet', 'none') +
   row(8, 'planting-plan-v1.pdf', 'Sun 17:44 · 1.6 MB', 'No receipt yet', 'none') +
   f'<li><span class="f"><small>{L2}</small></span></li>' +
   row(7, 'bench-design.pdf', 'Sat 09:15 · opened with Rui\'s key Sat 11:40', 'Opened with Rui\'s key') +
   row(6, 'tool-receipts.pdf', 'Fri 12:02 · opened with Rui\'s key Fri 20:15', 'Opened with Rui\'s key') +
   row(5, 'pond-sketch.jpg', 'Thu 19:30 · opened with Rui\'s key Thu 21:03', 'Opened with Rui\'s key') + '</ul>'
   '<p class="sub">"Opened" is not "read": nobody can know if somebody read a file. Rui\'s key is made for him when you swap pictures; nobody types it.</p>')),
 phone("Rui's phone", 'rui', 'Sun 18:58', send('Rui and Ana',
   '<div class="card"><div class="sw"><span id="rlab"><strong>Tell Ana when I open a file</strong></span>'
   '<button type="button" class="toggle" role="switch" aria-checked="true" aria-labelledby="rlab" data-note="rnote">On</button></div>'
   '<p class="sub" id="rnote" aria-live="polite" data-on="Ana sees &quot;opened with Rui\'s key&quot; and the time, on the row of that file. It never says &quot;read&quot;." '
   'data-off="Off: Ana sees nothing when you open a file. Her page says it does not know.">Ana sees "opened with Rui\'s key" and the time, on the row of that file. It never says "read".</p>'
   '<p class="sub">Your key is made for you when you swap pictures; you never type it.</p></div>'
   '<div class="card warn"><p><strong>1 receipt is waiting</strong> for planting-plan-v1.pdf.</p><p class="sub">Ana sees it the next time you are signed in to Google. Your last sign-in was over an hour ago.</p>'
   '<div class="row-btns">' + P('Sign in again (pretend)', note=PRET) + '</div></div>'
   '<p style="margin:0"><strong>From Ana</strong></p><ul class="list">' +
   row(9, 'planting-plan-v2.pdf', 'Sun 18:10', 'new', 'new') + row(8, 'planting-plan-v1.pdf', 'Sun 17:44 · opened Sun 18:31') + '</ul>')),
 lim(2, f'"{L2}" It stands beside the files without a receipt, not in the help.') +
 fix('a receipt that arrives late must not look like a receipt for the newest file. Each receipt sits on its own row, with its time; v1 and v2 each say what is known of them (cg-2.send.conductor, pair 2).') +
 '<p>The switch is real on this page: press it to see what Rui is told when it is off.</p>' +
 src('<p>The receipt\'s words "opened with my key" are fixed by issue 661. They are the one place the word key shows without asking, so a line on each phone says where the key comes from.</p>') +
 fold('<p>Rui\'s outbox also keeps a list of what he opened: "number seven was opened with my key", signed. Ana\'s page reads it. Writing in his Drive needs his Google sign-in, which lasts an hour at most, so a receipt can wait in his browser.</p>'),
 ('step-6.html', 'files 2 to 9'), ('step-8.html', 'do you still need it?'))

# ---------------------------------------------------------------- step 8
page('step-8.html', 'Step 8: "Do you still need it, or shall it go?"', 'Step 8 of 9',
 'Once a file has arrived, Ana\'s page asks her whether it should stay in her Drive. Only for files with a receipt: no receipt is not a reason to delete.',
 phone("Ana's phone", 'ana', 'Mon 08:30', send('Ana and Rui',
   '<div class="card soft"><p><strong>Rui opened path-stones.jpg</strong> with his key, last Tuesday.</p>'
   '<p>Do you still need it in your Drive, or shall it go?</p>'
   '<div class="row-btns">' + P('Keep it', note=PRET) + P('Let it go', 'btn ghost', PRET) + '</div>'
   '<p class="sub">If Rui saved it, his copy stays with him.</p></div>'
   '<div class="card"><p><strong>planting-plan-v1.pdf</strong> <span class="tag none">No receipt yet</span></p>'
   '<p class="sub">We do not know whether Rui opened it. Keep it until you hear from him.</p></div>'
   '<div class="row-btns">' + P('End this conversation', 'btn ghost', 'Ending is open question 4 of the issue: not drawn yet.') + '</div>')),
 phone("Rui's phone", 'rui', 'Mon 09:10', send('Rui and Ana',
   '<div class="card"><p><strong>Ana let path-stones.jpg go</strong> from her Drive.</p><p class="sub">You saved it on Tuesday, so you still have it on this phone.</p></div>'
   '<p style="margin:0"><strong>From Ana</strong></p><ul class="list">' +
   row(9, 'planting-plan-v2.pdf', 'Sun 18:10 · not saved yet') + row(8, 'planting-plan-v1.pdf', 'Sun 17:44 · saved') +
   row(3, 'path-stones.jpg', 'Tue 08:12 · saved · gone from Ana\'s Drive') + '</ul>'
   '<p class="sub">Save the files you want to keep. Ana may take a file out of her Drive once you have opened it.</p>')),
 fix('silence was taken as a reason to delete. The question comes only with a receipt; without one the page says "we do not know" and advises keeping it (cg-1.send.users, simulation 3).') +
 oq(4, 'what happens when one of them ends the conversation? Part 1 on paper: Ana stops sharing the list and the files, and Rui\'s page cannot tell "she ended it" from "she deleted it by mistake" unless her last list says so. The button is drawn; what follows is not.') +
 fold('<p>"Let it go" takes the encrypted file out of Ana\'s Drive and off her list. Rui\'s page then finds it gone. A copy Rui saved is his and does not change.</p>'),
 ('step-7.html', 'the receipt'), ('step-9.html', 'the tenth file'))

# ---------------------------------------------------------------- step 9
page('step-9.html', 'Step 9: the tenth file', 'Step 9 of 9',
 'Ana drops the final planting plan on Rui\'s name. From a photo in a chat to ten files, and they never had to type a key.',
 phone("Ana's phone", 'ana', 'Mon 18:05', send('Ana and Rui',
   '<div class="card warn"><p><strong>planting-plan-final.pdf is in your Drive for Rui.</strong></p>'
   f'<p class="sub">{REM}</p><div class="row-btns">' + P('Copy a reminder', 'btn ghost', 'Pretend copied: "There\'s a new file for you in Send."') + '</div></div>'
   '<ul class="list grow">' + row(10, 'planting-plan-final.pdf', 'Mon 18:05 · 1.7 MB', 'No receipt yet', 'none') +
   f'<li><span class="f"><small>{L2}</small></span></li>' +
   row(9, 'planting-plan-v2.pdf', 'Sun 18:10 · opened with Rui\'s key Mon 07:55', 'Opened with Rui\'s key') +
   row(8, 'planting-plan-v1.pdf', 'Sun 17:44 · opened with Rui\'s key Sun 18:31', 'Opened with Rui\'s key') + '</ul>'
   '<p class="sub">10 files to Rui since Saturday. <a href="branch-a.html">Send a picture in your chat instead</a></p>')),
 phone("Rui's phone", 'rui', 'Mon 18:20', chat('Ana', 'av-a', 'your usual chat app, made up', [
   msg('There\'s a new file for you in Send.', '18:06'),
   msg('Opening it now', '18:20', True)]) +
   '<div class="body" style="padding-top:0"><div class="card soft"><p><strong>Send: 1 new from Ana</strong></p>' +
   att(doc('A document: the final planting plan'), '10 · planting-plan-final.pdf', 'Mon 18:05 · 1.7 MB · same person as all the others') +
   '<div class="row-btns">' + P('Open', note=PRET) + P('Save', 'btn ghost', 'Only drawn: Save does nothing in this design. Use Next below the phones.') + '</div></div></div>'),
 '<p>The tenth file travels the same way as the second. The reminder went through the chat, because the page cannot notify.</p>' +
 lim(1, 'Rui found the file because Ana told him in the chat, as the page asked her to.') +
 lim(2, 'the tenth file shows "No receipt yet" with the sentence beside it.') +
 oq(4, 'Ana has a laptop too. If her phone and her laptop both send a tenth file, which is the tenth? Part 1 on paper: both write the same list, the page looks just before it writes, and a short gap is left. Part 4 proposes "Still checking whether this was sent." No screen is drawn for it here.') +
 '<h2>Other ways the story goes</h2><ul><li><a href="branch-a.html">a) One says no to Drive</a></li><li><a href="branch-b.html">b) The chat changes the picture</a></li><li><a href="branch-c.html">c) A new phone without the old key</a></li></ul>' +
 fold('<p>File 10 is encrypted for Rui and signed by Ana, like the others. "Same person as all the others" is Rui\'s page checking that the signature is from the key it has known since the first picture.</p>'),
 ('step-8.html', 'do you still need it?'), ('branch-a.html', 'branch a, no to Drive'))

# ---------------------------------------------------------------- branch a
page('branch-a.html', 'Branch a: one says no to Drive, and they go on with pictures', 'Branch a, from step 3 or 4',
 'Rui has no Google account, or would rather not. He says "No, thank you". The shed plan still goes as a picture, and Ana can still send.',
 phone("Ana's phone", 'ana', '10:20', send('Ana and Rui',
   '<div class="card"><p><strong>Rui goes on with pictures.</strong></p><p class="sub">That works as it does today.</p></div>'
   + att(doc('A document: the fence quote'), 'fence-quote.pdf', 'still chosen, 220 KB') +
   '<div class="row-btns">' + P('Make a picture for Rui', note=PRET) + '</div>'
   '<p class="sub">Attach the picture in your chat as a file, not as a photo.</p>')),
 phone("Rui's phone", 'rui', '10:19', send('Answer Ana',
   '<div class="card soft"><p><strong>Fine: you go on with pictures.</strong></p><p class="sub">You can say yes later, any time.</p></div>'
   + att(picture(sq=True, label='The picture for Ana, with the shed plan inside'), 'shed-plan-picture.png', 'for Ana, 690 KB') +
   '<div class="row-btns">' + P('Save the picture', note=PRET) + P('Share to a chat', 'btn ghost', PRET) + '</div>')),
 fix('a pair stopped when the sender could not tell whether the other would get the next file. Ana is told plainly that Rui goes on with pictures, and the file she had chosen stays chosen. Rui is not asked why (cg-1.send.users, simulation 2).') +
 '<p>A conversation could perhaps also go one way: Ana\'s files by Drive, Rui\'s by picture. That is not drawn here; it is not decided.</p>' + src('<p>Part 1 notes that somebody without Google can read the other\'s files and cannot keep their own.</p>') +
 fold('<p>Without Drive there is no outbox. Each picture is locked for the other person, as today, and carries the file inside.</p>'),
 ('step-3.html', 'Keep this conversation going?'), ('branch-b.html', 'branch b, a changed picture'))

# ---------------------------------------------------------------- branch b
page('branch-b.html', 'Branch b: the chat makes the picture smaller', 'Branch b, from step 1',
 'Ana attached the picture as a photo. The chat made it smaller on the way, and what was inside is lost. The page says what happened and what to send back.',
 phone("Ana's phone", 'ana', '10:03', chat('Rui', 'av-r', 'your usual chat app, made up', [
   msg(picture(small=True, label='The picture as the chat sent it: blurred and smaller') + '<span class="small">sent as a photo · 96 KB</span>', '10:03', True),
   msg('Could you send the picture again as a file (document), not as a photo? The chat made it smaller.', '10:07'),
   msg('<strong>Attach</strong><br>Photo · <strong>File</strong> &larr; this one', '10:08', True)])),
 phone("Rui's phone", 'rui', '10:06', send('Open a picture',
   '<div class="drop">garden-gate-picture.jpg, dropped here</div>'
   '<p class="small"><span class="tag">Works today</span> Send says when a dropped picture cannot be read.</p>'
   '<p class="small"><span class="tag none">A design</span> The words below: the cause, and a sentence to send back.</p>'
   '<div class="card warn"><p><strong>This picture was changed on the way, so what was inside it is lost.</strong></p>'
   '<p class="sub">It is not your fault: some chats make photos smaller. It looks like the right picture, but the photo inside cannot be read.</p></div>'
   '<p style="margin:0"><strong>Ask Ana for the original, sent as a file:</strong></p>'
   '<div class="card"><p>"Could you send the picture again as a file (document), not as a photo? The chat made it smaller."</p>'
   '<div class="row-btns">' + P('Copy this', note='Pretend copied. Paste it in your chat.') + '</div></div>'), mark='Partly a design'),
 fix('a pair stopped when the recipient saw artwork and not the gate, and had no other way. The page names the cause and gives the sentence to send back (cg-1.send.users, simulation 1 and change 1; cl-1.send.design point 1).') +
 '<p><span class="badge b-today">Works today</span> Sending the picture as a photo, the chat making it smaller, and Send saying the picture cannot be read.</p>'
 '<p><span class="badge b-design">A design</span> The words that name the cause and the sentence to copy. Also a design, and not drawn: what the page says when it is not sure the picture was changed.</p>' +
 src('<p>Today, a failed drop says "open the picture large, and save it" (cl-1.send.design, from issue 652); the sentence to send back is the second way it proposes.</p>') +
 fold('<p>The coloured marks carry the photo bit by bit. A chat that recompresses the picture changes the marks, so the page can no longer read them, and the seal does not check. Cards and letters are made to survive this; a picture with a whole photo inside is not.</p>'),
 ('branch-a.html', 'branch a, no to Drive'), ('branch-c.html', 'branch c, a new phone'), today=True)

# ---------------------------------------------------------------- branch c
page('branch-c.html', 'Branch c: a new phone without the old key', 'Branch c, after step 9',
 'Ana\'s phone was lost. On her new phone Send says who she is here, and what this phone cannot do, before she sends anything.',
 phone("Ana's phone", 'ana', 'Wed 09:00', send('On this phone',
   '<div class="card warn"><p><strong>On this phone you are: Ana, new today.</strong></p>'
   '<p>This phone cannot open the earlier files. Swap pictures with Rui again to start here.</p></div>'
   '<div class="row-btns">' + P('Make a picture for Rui', note=PRET) + P('I kept a copy of who I am', 'btn ghost', PRET) + '</div>'
   '<p class="sub">"I kept a copy of who I am" is for a saved backup of your key from the old phone. With it, this phone can open the earlier files. How it is kept is not drawn.</p>'
   '<div class="card"><p><strong>Your old phone</strong></p><p class="sub">Your files for Rui are still in your Google Drive. After you sign in, Send could find them and stop them, so your old phone cannot add to them. Not tried.</p>'
   '<div class="row-btns">' + P('Stop the old phone (pretend)', 'btn ghost', PRET) + '</div></div>')),
 phone("Rui's phone", 'rui', 'Wed 09:40', send('Rui and Ana',
   '<div class="card warn"><p><strong>Ana is on a new phone, so her earlier files can no longer be opened here. Save any you want first.</strong></p>'
   '<p>Swap pictures again to go on.</p>'
   '<p class="sub">Not sure it is her? Compare this number with Ana on a call: <strong>4821 7730</strong> (made up).</p></div>'
   '<p style="margin:0"><strong>From Ana</strong> <span class="small" style="display:inline">kept on this phone</span></p><ul class="list">' +
   row(10, 'planting-plan-final.pdf', 'Mon 18:05 · saved') + row(9, 'planting-plan-v2.pdf', 'Sun 18:10 · not saved: can no longer be fetched') + '</ul>')),
 fix('a pair stopped before sending under an unfamiliar name. The new phone says which person it is, and that earlier files cannot be opened here, before anybody sends (cg-1.send.users, simulation 3; cl-1.send.design point 3).') +
 oq(4, 'what happens when one of them loses the device? Part 1 on paper: after a sign-in Send can find the old list by its mark and stop it; without her key Ana cannot write in it any more, so the two swap again. Not tried.') +
 '<p>The number to compare is made up. Where the real page shows it, and when, is not decided.</p>' +
 fold('<p>Ana\'s private key lived only on the lost phone. Her new phone makes a new key, so Rui\'s earlier files, encrypted for the old key, cannot be opened here. Stopping the old list tells Rui\'s page not to trust anything new written with the old key.</p>'),
 ('branch-b.html', 'branch b, a changed picture'), ('index.html', 'back to the start'))

# ---------------------------------------------------------------- index
STEPS = [('step-1.html', 'Ana sends Rui a photo, as a picture in their chat', 'works today'),
         ('step-2.html', 'Rui opens the picture and sees the photo', 'works today'),
         ('step-3.html', '"Keep this conversation going?"', 'design'),
         ('step-4.html', 'Each connects their own Google Drive (a pretend screen)', 'design'),
         ('step-5.html', 'Ana\'s files for Rui, and Rui\'s files for Ana', 'design'),
         ('step-6.html', 'Files 2 to 9 arrive', 'design'),
         ('step-7.html', 'The receipt: "opened with my key", never "read"', 'design'),
         ('step-8.html', '"Do you still need it, or shall it go?"', 'design'),
         ('step-9.html', 'The tenth file', 'design')]
BR = [('branch-a.html', 'One says no to Drive, and they go on with pictures', 'design'),
      ('branch-b.html', 'The chat makes the picture smaller', 'works today, with new words'),
      ('branch-c.html', 'A new phone without the old key', 'design')]
li = lambda xs: ''.join(f'<li><a href="{h}">{t}</a> <span style="color:var(--muted)">({s})</span></li>' for h, t, s in xs)
with open(os.path.join(OUT, 'index.html'), 'w') as f:
    f.write(f'''<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ana and Rui: from the first photo to the tenth file, a design to click</title>
<meta name="description" content="A design to click for Send: two made-up people, two phones, from a photo in a chat to ten files through their own Google Drives. Nothing built.">
<link rel="stylesheet" href="style.css">
<script src="switch.js"></script>
</head>
<body>
<header><p class="band">{BAND}</p><div class="top"><a href="index.html">Ana and Rui: a design to click</a><span>The start</span></div></header>
<main>
<h1>From the first photo to the tenth file, on two phones</h1>
<p class="lead">Ana and Rui are made up, and so are their files. Ana sends Rui a photo as a picture in their chat, which works today. Then they keep the conversation going, each with a place in their own Google Drive, until the tenth file. Everything after step 2 is a design for Send, drawn so that it can be tried and argued over. Nothing of it is built.</p>
<div class="layout">
<div>
<h2>The story, one step per page</h2>
<ol class="toc">{li(STEPS)}</ol>
<h2>When it goes another way</h2>
<ul class="toc">{li(BR)}</ul>
<nav class="steps" aria-label="Start"><a rel="next" href="step-1.html">Start: step 1</a></nav>
</div>
<aside class="notes" aria-label="How to use these pages">
<h2>How to use it</h2>
<ul>
<li>Each page shows Ana\'s phone and Rui\'s phone side by side. On a narrow screen you see one at a time: use the buttons "Ana\'s phone" and "Rui\'s phone".</li>
<li>Go on with "Next" and go back with "Back", at the foot of each page. Everything works by keyboard: Tab to move, Enter or Space to press.</li>
<li>Buttons inside a phone are mostly only drawn; pressing one says so. Some lead to a branch.</li>
<li>Beside the phones: the limits that are known (in the words a visitor would read), the places where earlier paper trials stopped, and the <strong>open questions</strong>, marked in amber. They are open: nothing on these pages answers them.</li>
<li>"What is happening?" opens the technical side, with the words key, outbox and signature. The phones never need them, except the receipt\'s "opened with my key".</li>
</ul>
<details class="srcs"><summary>Where this comes from</summary>
<p>Issue 661 of Send, part 2, from the article "Two people start with a picture" of 28 December 2026; the limits of part 1 (an outbox in one\'s own Google Drive, on paper) and the pairs of part 4. Links: <a href="https://github.com/SovereignWebsite/Issues__Send/issues/661">issue 661</a>, <a href="https://newsroom.sgit.ai/articles/two-people-start-with-a-picture.html">the article</a>.</p></details>
</aside>
</div>
</main>
</body>
</html>
''')
print('ok')
