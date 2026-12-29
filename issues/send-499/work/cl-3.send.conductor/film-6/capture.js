// #499 film 6, "A password in a picture": the run that makes every frame.
// Playwright Chromium, no options. Run from this folder:  node capture.js   then   node capture.js board
// Two browser contexts that share nothing but one picture: the sender on a phone (390 x 844, touch) and the
// receiver on a computer (1280 x 800). The password is made up (a Wi-Fi that does not exist).
// Before every screenshot a filled, opaque bar (never a blur) goes over the password box, any passphrase field,
// the site's own example words, and the code part of every drawing that holds the password (with no passphrase,
// the picture is the whole secret, as the site says). The run checks each bar's box at once; after
// the run it checks each bar's pixels in the saved JPEG, and gives every frame to /open/ in a new browser,
// which must NOT open it. The picture the run makes goes in run/, which is deleted at the end.
const { chromium } = require('playwright'); const fs = require('fs');
const SITE = 'https://send.sgit.ai'; const OUT = 'shots/', RUN = 'run/';
const SECRET = 'Wi-Fi FILM-DEMO-NET, password Made-Up-0000';   // made up; never readable in a frame, never written to a file
const PHONE = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, acceptDownloads: true };
const DESK = { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1, acceptDownloads: true };
const BAR = '#2b2b2b'; const checks = [];
const hide = (t) => String(t).split(SECRET).join('[PASSWORD]');
const say = (t) => console.log(hide(t));
const text = async (p, s = 'main') => (await p.innerText(s)).replace(/\n\s*/g, ' | ').slice(0, 1600);
async function cover(p, drawings) {
  return p.evaluate(([secret, bar, drawings]) => {
    document.querySelectorAll('.f499-bar').forEach((e) => e.remove());
    const els = new Set(['#secret', '#start-text', '#secret-text', '#read-text', '#words', '#phrase', '#words-line', 'input[type=password]'].flatMap((s) => [...document.querySelectorAll(s)]));
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) if (n.nodeValue.includes(secret) || /maple river candle orbit velvet stone/.test(n.nodeValue)) els.add(n.parentElement);
    document.querySelectorAll('input,textarea').forEach((e) => { if (e.value && e.value.includes(secret)) els.add(e); });
    const out = []; const put = (what, r) => {
      const d = document.createElement('div'); d.className = 'f499-bar';
      d.style.cssText = `position:absolute;left:${r.left + scrollX - 6}px;top:${r.top + scrollY - 4}px;width:${r.width + 12}px;height:${r.height + 8}px;background:${bar};opacity:1;z-index:2147483647;border-radius:6px;pointer-events:none`;
      document.body.append(d); const b = d.getBoundingClientRect();
      out.push({ what, el: [r.left, r.top, r.right, r.bottom], inside: b.left <= r.left && b.top <= r.top && b.right >= r.right && b.bottom >= r.bottom });
    };
    const seen = (e, r) => r.width && r.height && e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) && !(r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth);
    for (const e of els) { const r = e.getBoundingClientRect(); if (!seen(e, r)) continue;
      e.style.setProperty('color', 'transparent', 'important'); e.style.setProperty('-webkit-text-fill-color', 'transparent', 'important'); e.style.setProperty('caret-color', 'transparent', 'important');
      put(e.tagName + (e.id ? '#' + e.id : ''), r); }
    // The drawing: from under its title to above its legend (17% to 86% of its height) is the code that holds the password.
    for (const s of drawings) for (const e of document.querySelectorAll(s)) { const r = e.getBoundingClientRect(); if (!seen(e, r)) continue;
      put('drawing ' + s, { left: r.left, right: r.right, width: r.width, top: r.top + r.height * 0.17, height: r.height * 0.69, bottom: r.top + r.height * 0.86 }); }
    return out;
  }, [SECRET, BAR, drawings]);
}
async function shot(p, n, sel, off = 80, drawings = []) {
  if (sel) { await p.evaluate(([s, off]) => { const e = [...document.querySelectorAll(s)].find((e) => e.checkVisibility()); if (e) { window.scrollTo(0, 0); const r = e.getBoundingClientRect(); window.scrollTo(0, Math.max(0, r.top - off)); } }, [sel, off]); await p.waitForTimeout(600); }
  const boxes = await cover(p, drawings); if (!boxes.every((b) => b.inside)) throw new Error(`${n}: a bar does not cover its box, so no screenshot was taken`);
  const vp = p.viewportSize(); const file = `${OUT}${n}.jpg`;
  await p.screenshot({ path: file, type: 'jpeg', quality: 70 }); checks.push({ file, boxes, vp });
  say(`FRAME ${file} (${(fs.statSync(file).size / 1024).toFixed(0)} KB): bars over ${boxes.map((b) => b.what + ' at y ' + Math.round(b.el[1])).join(', ') || 'nothing'}`);
}
async function verify(b) {   // 1. every bar: the pixels of the box it covers are all the bar's colour (a JPEG step of at most 30)
  const p = await (await b.newContext()).newPage(); let ok = true;
  for (const { file, boxes, vp } of checks) for (const x of boxes) {
    const [l, t, r, bo] = x.el.map(Math.round), cl = Math.max(0, l), ct = Math.max(0, t), cr = Math.min(vp.width, r), cb = Math.min(vp.height, bo);
    if (cr <= cl || cb <= ct) continue;
    const dev = await p.evaluate(async ([src, cl, ct, cr, cb]) => { const i = new Image(); i.src = src; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d'); g.drawImage(i, 0, 0); const d = g.getImageData(cl, ct, cr - cl, cb - ct).data; let m = 0; for (let k = 0; k < d.length; k += 4) m = Math.max(m, Math.abs(d[k] - 43), Math.abs(d[k + 1] - 43), Math.abs(d[k + 2] - 43)); return m; }, ['data:image/jpeg;base64,' + fs.readFileSync(file).toString('base64'), cl, ct, cr, cb]);
    const good = x.inside && dev <= 30; ok = ok && good; say(`  ${file}: bar over ${x.what}, ${cr - cl} x ${cb - ct}, largest step from the bar colour ${dev}: ${good ? 'covered' : 'NOT COVERED'}`);
  }
  // 2. every frame, given to /open/ in a new, empty browser: it must not open, and the password must not be on the page.
  for (const { file } of checks) {
    const q = await (await b.newContext(DESK)).newPage(); await q.goto(SITE + '/open/', { waitUntil: 'networkidle' });
    await q.setInputFiles('#open-picture', file); await q.waitForTimeout(4000);
    const t = await q.innerText('main'); const opened = t.includes(SECRET) || /It is open/.test(t);
    ok = ok && !opened; say(`  ${file} given to /open/: ${opened ? 'IT OPENS' : 'does not open (' + t.split('\n')[0] + ')'}`);
    await q.context().close();
  }
  return ok;
}
async function board() {   // small copies for storyboard.html: phone 200 x 433, computer 384 x 240, JPEG quality 60
  const b = await chromium.launch(); const p = await (await b.newContext()).newPage(); fs.mkdirSync('board', { recursive: true });
  for (const f of fs.readdirSync('board')) fs.rmSync('board/' + f);
  for (const f of fs.readdirSync(OUT)) {
    const src = 'data:image/jpeg;base64,' + fs.readFileSync(OUT + f).toString('base64');
    const url = await p.evaluate(async (src) => { const i = new Image(); i.src = src; await i.decode(); const [w, h] = i.width < 600 ? [200, 433] : [384, 240]; const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(i, 0, 0, w, h); return c.toDataURL('image/jpeg', 0.6); }, src);
    fs.writeFileSync('board/' + f, Buffer.from(url.split(',')[1], 'base64'));
  }
  await b.close(); console.log('board: ' + fs.readdirSync('board').length + ' pictures');
}
(async () => {
  if (process.argv[2] === 'board') return board();
  fs.mkdirSync(OUT, { recursive: true }); for (const f of fs.readdirSync(OUT)) fs.rmSync(OUT + f);
  fs.rmSync(RUN, { recursive: true, force: true }); fs.mkdirSync(RUN);
  const b = await chromium.launch();
  const sender = await b.newContext(PHONE), receiver = await b.newContext(DESK);
  const p = await sender.newPage(), q = await receiver.newPage();
  for (const x of [p, q]) x.on('dialog', (d) => { say('DIALOG ' + d.message()); d.dismiss(); });
  await p.goto(SITE + '/version.json'); say('VERSION ' + (await p.innerText('body')));
  // The sender, on the phone: the home page, "A password, inside a picture".
  await p.goto(SITE + '/', { waitUntil: 'networkidle' }); say('badge: ' + await p.innerText('header').then((t) => (t.match(/v[\d.]+ ?\w*/) || [''])[0]));
  const sec = p.locator('h2:visible', { hasText: 'A password, inside a picture' }).first(); await sec.evaluate((e) => e.setAttribute('data-f499', 'pw'));
  say('HOME, THE SECTION: ' + await sec.evaluate((e) => e.parentElement.innerText.replace(/\n+/g, ' | ')));
  await shot(p, '02-home', '[data-f499=pw]', 150);
  await p.getByRole('link', { name: 'Put a password in a picture' }).first().click(); await p.waitForLoadState('networkidle'); await p.waitForTimeout(800);
  say('NOW AT ' + p.url());
  say('passphrase by default: ' + ((await p.isChecked('#lock')) ? 'ON' : 'OFF') + '; drawing by default: ' + await p.$eval('input[name=artwork]:checked', (e) => e.parentElement.innerText.trim() || e.getAttribute('aria-label') || e.value));
  await p.fill('#secret', SECRET); await p.waitForTimeout(2000);
  say('THE SHARE PAGE, TYPED: ' + await text(p, '#make'));
  say('the picture says, with the passphrase on: ' + await p.$eval('#card', (e) => e.alt || '').catch(() => '?'));
  // The way with no words: Passphrase OFF (the site starts with it ON and suggests six words; they are never in a frame).
  await p.locator('label:has(#lock), #lock').first().click({ force: true }); await p.waitForTimeout(1500);
  if (await p.isChecked('#lock')) { await p.evaluate(() => document.getElementById('lock').click()); await p.waitForTimeout(1500); }
  say('passphrase now: ' + ((await p.isChecked('#lock')) ? 'ON' : 'OFF'));
  say('the picture says, with the passphrase off: ' + await p.$eval('#card', (e) => e.alt || '').catch(() => '?'));
  say('THE SHARE PAGE, NO PASSPHRASE: ' + await text(p, '#make'));
  await shot(p, '03-typed', 'h1, #make h2', 70, ['#card']);
  await shot(p, '04-no-words', '#lock', 330, ['#card']);
  const [d] = await Promise.all([p.waitForEvent('download', { timeout: 20000 }), p.click('#save-picture')]);
  const pic = RUN + d.suggestedFilename(); await d.saveAs(pic); say(`  saved ${d.suggestedFilename()} (${(fs.statSync(pic).size / 1024).toFixed(0)} KB)`);
  const done = p.getByText('There are no words to say').first(); await done.waitFor({ timeout: 15000 }); await p.waitForTimeout(800);
  await done.evaluate((e) => e.setAttribute('data-f499', 'done'));
  say('THE SHARE PAGE, SAVED: ' + await done.evaluate((e) => { let x = e; while (x.parentElement && !/Back to the picture/.test(x.innerText)) x = x.parentElement; return x.innerText; }).then((t) => t.replace(/\n\s*/g, ' | ')));
  await shot(p, '05-saved', '[data-f499=done]', 90, ['#card']);
  // The receiver, on a computer, a new empty browser: /open/.
  await q.goto(SITE + '/open/', { waitUntil: 'networkidle' });
  say('RECEIVER, /open/: ' + await text(q));
  await shot(q, '06-open', null);
  await q.setInputFiles('#open-picture', pic); await q.waitForTimeout(4000);
  const rt = await text(q); say('RECEIVER, OPENED: ' + rt + '\n  the password is on the receiver\'s screen (under a bar in the frame): ' + rt.includes(SECRET));
  if (!rt.includes(SECRET)) throw new Error('the receiver could not open it');
  await shot(q, '01-07-opened', null, 0, ['canvas#given']);
  const ok = await verify(b); await b.close(); fs.rmSync(RUN, { recursive: true, force: true });
  say(ok ? 'ALL CHECKS PASSED' : 'A CHECK FAILED'); process.exit(ok ? 0 : 1);
})().catch((e) => { try { fs.rmSync(RUN, { recursive: true, force: true }); } catch {} console.error('ERR', hide(e.message)); process.exit(1); });
