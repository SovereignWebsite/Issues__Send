// #499 film 5, "Only for you: two people swap keys in three messages": the run that makes every frame.
// Playwright Chromium, no options. Run from this folder:  node capture.js   then   node capture.js board
// (board makes the small copies in board/ for storyboard.html, then keeps shots 5 and 6 only there, to stay under the size limit.)
// Three browser contexts that share nothing but the pictures: Ana on a phone (390 x 844, touch), Rui on a computer
// (1280 x 800), and a third, empty phone that should be refused. Names and the secret are made up.
// Before every screenshot, the secret, any key text, any passphrase field and the site's own example words are covered
// by a filled, opaque bar (never a blur); the run checks each bar's box at once, and its pixels after the run.
// The pictures the run makes go in run/, which is deleted at the end. No backup is saved, so none is written anywhere.
const { chromium } = require('playwright'); const fs = require('fs');
const SITE = 'https://send.sgit.ai'; const OUT = 'shots/', RUN = 'run/';
const SECRET = 'Gate code 0000, made up for a film';   // made up; never shown in a frame, never written to a file
const PHONE = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, acceptDownloads: true };
const DESK = { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1, acceptDownloads: true };
const BAR = '#2b2b2b'; const checks = [];
const hide = (t) => String(t).split(SECRET).join('[SECRET]');
const say = (t) => console.log(hide(t));
const text = async (p, s = 'main') => (await p.innerText(s)).replace(/\n+/g, ' | ').slice(0, 1400);
const box = (p, re) => p.evaluate((src) => { const re = new RegExp(src); const s = [...document.querySelectorAll('summary, h1, h2, h3, p, b, strong, button')].find((e) => e.checkVisibility() && re.test(e.textContent)); return s ? s.closest('details') ? s.closest('details').innerText : s.parentElement.innerText : ''; }, re.source).then((t) => t.replace(/\n+/g, ' | '));
async function cover(p) {
  return p.evaluate(([secret, bar]) => {
    document.querySelectorAll('.f499-bar').forEach((e) => e.remove());
    const els = new Set(['#secret-text', '#start-text', '#their-key', '#backup-phrase', '#unlock-phrase', '#phrase', 'input[type=password]'].flatMap((s) => [...document.querySelectorAll(s)]));
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) if (n.nodeValue.includes(secret) || /maple river candle orbit velvet stone/.test(n.nodeValue) || /MIIC[A-Za-z0-9+/]{20}/.test(n.nodeValue)) els.add(n.parentElement);
    document.querySelectorAll('input,textarea').forEach((e) => { if (e.value && (e.value.includes(secret) || /MIIC/.test(e.value))) els.add(e); });
    const out = [];
    for (const e of els) {
      const r = e.getBoundingClientRect();
      if (!r.width || !r.height || !e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) continue;
      if (r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) { out.push({ what: e.tagName + (e.id ? '#' + e.id : ''), el: [r.left, r.top, r.right, r.bottom], inside: true, off: true }); continue; }
      e.style.setProperty('color', 'transparent', 'important'); e.style.setProperty('-webkit-text-fill-color', 'transparent', 'important'); e.style.setProperty('caret-color', 'transparent', 'important');
      const d = document.createElement('div'); d.className = 'f499-bar';
      d.style.cssText = `position:absolute;left:${r.left + scrollX - 6}px;top:${r.top + scrollY - 4}px;width:${r.width + 12}px;height:${r.height + 8}px;background:${bar};opacity:1;z-index:2147483647;border-radius:6px;pointer-events:none`;
      document.body.append(d); const b = d.getBoundingClientRect();
      out.push({ what: e.tagName + (e.id ? '#' + e.id : ''), el: [r.left, r.top, r.right, r.bottom], inside: b.left <= r.left && b.top <= r.top && b.right >= r.right && b.bottom >= r.bottom });
    }
    return out;
  }, [SECRET, BAR]);
}
async function shot(p, n, sel, off = 80) {
  if (sel) { await p.evaluate(([s, off]) => { const e = [...document.querySelectorAll(s)].find((e) => e.checkVisibility()); if (e) { window.scrollTo(0, 0); const r = e.getBoundingClientRect(); window.scrollTo(0, Math.max(0, r.top - off)); } }, [sel, off]); await p.waitForTimeout(500); }
  const boxes = await cover(p); if (!boxes.every((b) => b.inside)) throw new Error(`${n}: a bar does not cover its box, so no screenshot was taken`);
  const vp = p.viewportSize(); const file = `${OUT}${n}.jpg`;
  await p.screenshot({ path: file, type: 'jpeg', quality: 70 }); checks.push({ file, boxes: boxes.filter((b) => !b.off), vp });
  say(`FRAME ${file} (${(fs.statSync(file).size / 1024).toFixed(0)} KB): bars over ${boxes.filter((b) => !b.off).map((b) => b.what + ' at y ' + Math.round(b.el[1])).join(', ') || 'nothing'}`);
}
async function verify(b) {   // every bar: the pixels of the box it covers are all the bar's colour (a JPEG step of at most 30)
  const p = await (await b.newContext()).newPage(); let ok = true;
  for (const { file, boxes, vp } of checks) for (const x of boxes) {
    const [l, t, r, bo] = x.el.map(Math.round), cl = Math.max(0, l), ct = Math.max(0, t), cr = Math.min(vp.width, r), cb = Math.min(vp.height, bo);
    if (cr <= cl || cb <= ct) continue;
    const dev = await p.evaluate(async ([src, cl, ct, cr, cb]) => { const i = new Image(); i.src = src; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d'); g.drawImage(i, 0, 0); const d = g.getImageData(cl, ct, cr - cl, cb - ct).data; let m = 0; for (let k = 0; k < d.length; k += 4) m = Math.max(m, Math.abs(d[k] - 43), Math.abs(d[k + 1] - 43), Math.abs(d[k + 2] - 43)); return m; }, ['data:image/jpeg;base64,' + fs.readFileSync(file).toString('base64'), cl, ct, cr, cb]);
    const good = x.inside && dev <= 30; ok = ok && good; say(`  ${file}: bar over ${x.what}, ${cr - cl} x ${cb - ct}, largest step from the bar colour ${dev}: ${good ? 'covered' : 'NOT COVERED'}`);
  }
  return ok;
}
const save = async (p, sel, name) => { const [d] = await Promise.all([p.waitForEvent('download', { timeout: 20000 }), p.click(sel)]); const f = RUN + name + '-' + d.suggestedFilename(); await d.saveAs(f); say(`  saved ${d.suggestedFilename()} (${(fs.statSync(f).size / 1024).toFixed(0)} KB)`); return f; };
const numberOf = async (p) => { const sm = p.locator('summary:visible', { hasText: 'The number to compare' }).first(); await sm.evaluate((e) => e.setAttribute('data-f499', 'number')); await sm.click(); await p.waitForTimeout(500); const t = await box(p, /The number to compare/); const m = t.match(/(\d{5}[\s|]+){7}\d{5}/); return { text: t, number: m ? m[0].replace(/[\s|]+/g, ' ') : '' }; };

const swapText = (p) => p.evaluate(() => { let e = document.getElementById('start-again'); while (e && !/1 Your key/.test(e.innerText)) e = e.parentElement; return e ? e.innerText : ''; }).then((t) => t.replace(/\n+/g, ' | ').slice(0, 1400));
const BOARD_ONLY = ['05-rui-their-key', '06-rui-answer'];   // two computer frames that board/ keeps small; `node capture.js` makes them full size again
async function board() {   // small copies for storyboard.html: phone 200 x 433, computer 384 x 240, JPEG quality 60
  const b = await chromium.launch(); const p = await (await b.newContext()).newPage(); fs.mkdirSync('board', { recursive: true });
  for (const f of fs.readdirSync('board')) fs.rmSync('board/' + f);
  for (const f of fs.readdirSync(OUT)) {
    const src = 'data:image/jpeg;base64,' + fs.readFileSync(OUT + f).toString('base64');
    const url = await p.evaluate(async (src) => { const i = new Image(); i.src = src; await i.decode(); const [w, h] = i.width < 600 ? [200, 433] : [384, 240]; const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(i, 0, 0, w, h); return c.toDataURL('image/jpeg', 0.6); }, src);
    fs.writeFileSync('board/' + f, Buffer.from(url.split(',')[1], 'base64'));
  }
  await b.close(); console.log('board: ' + fs.readdirSync('board').length + ' pictures');
  for (const f of BOARD_ONLY) fs.rmSync(OUT + f + '.jpg', { force: true });   // kept only as small copies, to stay under the size limit
}
(async () => {
  if (process.argv[2] === 'board') return board();
  fs.mkdirSync(OUT, { recursive: true }); for (const f of fs.readdirSync(OUT)) fs.rmSync(OUT + f);
  fs.rmSync(RUN, { recursive: true, force: true }); fs.mkdirSync(RUN);
  const b = await chromium.launch();
  const ana = await b.newContext(PHONE), rui = await b.newContext(DESK), third = await b.newContext(PHONE);
  const p = await ana.newPage(), q = await rui.newPage(), z = await third.newPage();
  for (const x of [p, q, z]) x.on('dialog', (d) => { say('DIALOG ' + d.message()); d.dismiss(); });
  await p.goto(SITE + '/version.json'); say('VERSION ' + (await p.innerText('body')));
  // Ana, on the phone: the home page, "Swap keys with somebody".
  await p.goto(SITE + '/', { waitUntil: 'networkidle' }); say('badge: ' + await p.innerText('header').then((t) => (t.match(/v[\d.]+ ?\w*/) || [''])[0]));
  await p.click('#swap-keys'); await p.waitForTimeout(1000);
  say('ANA, SWAP KEYS: ' + await swapText(p));
  say('key life chosen by default: ' + await p.$eval('input[name=swap-life]:checked', (e) => e.id).catch(() => 'none'));
  await p.fill('#swap-first-name', 'Ana');
  await shot(p, '03-ana-swap', '#swap-first-name', 330);
  await p.click('#swap-make'); await p.waitForTimeout(3000);
  say('ANA, THE KEY: ' + await swapText(p));
  await shot(p, '04-ana-key-card', '#save-card', 560);
  const keyA = await save(p, '#save-card', 'ana');                                                     // message 1
  // Rui, on the computer, a new empty browser: /open/ with Ana's key card.
  await q.goto(SITE + '/open/', { waitUntil: 'networkidle' }); await q.setInputFiles('#open-picture', keyA); await q.waitForTimeout(3000);
  say('RUI, THEIR KEY: ' + await text(q)); say('the name filled in by the site: ' + await q.inputValue('#swap-my-name'));
  await q.fill('#swap-my-name', 'Rui');
  await shot(q, '05-rui-their-key', 'main h1', 100);
  await q.click('#swap-answer'); await q.waitForTimeout(3000);
  say('RUI, THE ANSWER: ' + await text(q));
  await shot(q, '06-rui-answer', 'main h1', 100);
  const keyR = await save(q, '#save-answer', 'rui');                                                   // message 2
  // Ana drops Rui's answer on the page.
  await p.setInputFiles('#file', keyR); await p.waitForTimeout(3500);
  say('ANA, THEIR ANSWER: ' + await swapText(p));
  // The call: both open "The number to compare".
  const nA = await numberOf(p), nR = await numberOf(q);
  say('ANA NUMBER: ' + nA.text); say('RUI NUMBER: ' + nR.text);
  if (!nA.number || nA.number !== nR.number) throw new Error('the numbers differ: ' + nA.number + ' / ' + nR.number);
  say('THE SAME NUMBER: ' + nA.number);
  await shot(p, '07a-ana-number', '[data-f499=number]', 400);
  await shot(q, '07b-rui-number', '[data-f499=number]', 380);
  await p.click('#swap-same'); await q.click('#swap-same'); await p.waitForTimeout(1200);
  say('ANA AFTER "It is the same": ' + await swapText(p)); say('RUI AFTER "It is the same": ' + await text(q));
  // Message 3: Ana writes a secret for Rui.
  await p.click('#swap-keep'); await p.waitForTimeout(2500);
  say('ANA, WRITE TO RUI: ' + await text(p, '#start'));
  await p.fill('#start-text', SECRET); await p.waitForTimeout(1500);
  say('ANA, THE SECRET: ' + await text(p, '#start'));
  say('who: ' + await p.$eval('input[name=who]:checked', (e) => e.value) + '; how long: ' + await p.$eval('#secret-days', (e) => e.options[e.selectedIndex].text).catch(() => '?'));
  await shot(p, '08-ana-secret', '#start', 60);
  const sec = await save(p, '#live-save', 'secret');                                                   // message 3
  await p.getByText('Now send it to them').waitFor({ timeout: 15000 }); await p.waitForTimeout(800);
  say('ANA, SENT: ' + await text(p, '#start'));
  await shot(p, '09-ana-sent', '#start', 60);
  // Rui opens it.
  await q.goto(SITE + '/open/', { waitUntil: 'networkidle' }); await q.setInputFiles('#open-picture', sec); await q.waitForTimeout(3500);
  const rt = await text(q); say('RUI, OPENS IT: ' + rt + '\n  the secret is on the screen of Rui (under a bar in the frame): ' + rt.includes(SECRET));
  if (!rt.includes(SECRET)) throw new Error('Rui could not open it');
  await shot(q, '01-10-rui-opens', 'main h1', 40);
  // A third browser, new and empty, gets the same picture.
  await z.goto(SITE + '/open/', { waitUntil: 'networkidle' }); await z.setInputFiles('#open-picture', sec); await z.waitForTimeout(3500);
  const zt = await text(z); say('THIRD BROWSER: ' + zt + '\n  the secret is on its screen: ' + zt.includes(SECRET));
  if (zt.includes(SECRET)) throw new Error('THE THIRD BROWSER OPENED IT');
  await shot(z, '02-third-refused', 'main h2, main h1', 60);
  // Ana's contacts now.
  await p.goto(SITE + '/contacts/', { waitUntil: 'networkidle' }); await p.waitForTimeout(1000);
  say('ANA, CONTACTS: ' + await text(p));
  await shot(p, '11-ana-contacts', 'main h2', 70);
  await p.locator('summary:visible', { hasText: 'About this key' }).first().click().catch(() => {}); await p.waitForTimeout(400);
  say('ABOUT THIS KEY (not in a frame): ' + await box(p, /About this key/));
  const ok = await verify(b); await b.close(); fs.rmSync(RUN, { recursive: true, force: true });
  say(ok ? 'ALL BARS CHECKED' : 'A CHECK FAILED'); process.exit(ok ? 0 : 1);
})().catch((e) => { try { fs.rmSync(RUN, { recursive: true, force: true }); } catch {} console.error('ERR', hide(e.message)); process.exit(1); });
