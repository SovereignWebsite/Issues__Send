// #499 film 1, "See it before you save it": the run that makes every frame. Playwright Chromium, no options.
// Run from this folder: node capture.js tall   and   node capture.js wide   then   node capture.js board
// The zip is made up (lake-weekend.zip, beside this file). The sender chooses "Whoever has the picture" under
// "More choices", so nothing asks for words. If any passphrase text is still on screen it is covered by a filled,
// opaque bar BEFORE the screenshot, and the run checks the bar's pixels afterwards. Its own files go in run/ and are deleted.
const { chromium } = require('playwright'); const fs = require('fs');
const mode = process.argv[2]; const W = mode === 'wide'; const OUT = 'shots/', RUN = 'run/';
const SITE = 'https://send.sgit.ai';
const opt = W ? { viewport: { width: 1280, height: 800 } } : { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 };
const BAR = '#2b2b2b'; let phrase = ''; const checks = [];
const say = (t) => console.log(phrase ? String(t).split(phrase).join('[WORDS]') : t);
const text = async (p) => (await p.evaluate(() => document.querySelector('main').innerText)).replace(/\n+/g, ' | ').slice(0, 1500);
// Cover: every visible field or text node that holds the passphrase, and the passphrase fields themselves.
async function cover(p) {
  return p.evaluate(([ph, bar]) => {
    document.querySelectorAll('.f499-bar').forEach((e) => e.remove());
    const els = new Set(['#phrase', '#unlock-phrase', '#told-them .phrase', 'input[type=password]'].flatMap((s) => [...document.querySelectorAll(s)]));
    if (ph) { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) if (n.nodeValue.includes(ph)) els.add(n.parentElement);
      document.querySelectorAll('input,textarea').forEach((e) => { if (e.value && e.value.includes(ph)) els.add(e); }); }
    const out = [];
    for (const e of els) {
      const r = e.getBoundingClientRect(); const cs = getComputedStyle(e);
      if (!r.width || !r.height || cs.visibility === 'hidden' || cs.display === 'none' || !e.offsetParent) continue;
      e.style.setProperty('color', 'transparent', 'important'); e.style.setProperty('-webkit-text-fill-color', 'transparent', 'important'); e.style.setProperty('caret-color', 'transparent', 'important');
      const d = document.createElement('div'); d.className = 'f499-bar';
      d.style.cssText = `position:absolute;left:${r.left + scrollX - 8}px;top:${r.top + scrollY - 5}px;width:${r.width + 16}px;height:${r.height + 10}px;background:${bar};opacity:1;z-index:2147483647;border-radius:6px;pointer-events:none`;
      document.body.append(d); const b = d.getBoundingClientRect();
      out.push({ what: e.tagName + (e.id ? '#' + e.id : ''), el: [r.left, r.top, r.right, r.bottom], inside: b.left <= r.left && b.top <= r.top && b.right >= r.right && b.bottom >= r.bottom });
    }
    return out;
  }, [phrase, BAR]);
}
const shot = async (p, n, sel, off = 80) => {
  if (sel) { await p.evaluate(([s, off]) => { const e = [...document.querySelectorAll(s)].find((e) => e.offsetParent); if (e) { window.scrollTo(0, 0); const r = e.getBoundingClientRect(); window.scrollTo(0, Math.max(0, r.top - off)); } }, [sel, off]); await p.waitForTimeout(500); }
  const boxes = await cover(p); if (!boxes.every((b) => b.inside)) throw new Error(`${n}: a bar does not cover its box, so no screenshot was taken`);
  const file = `${OUT}${mode}-${n}.jpg`; await p.screenshot({ path: file, type: 'jpeg', quality: 70 }); checks.push({ file, boxes });
  say(`FRAME ${file}: ${boxes.length} covered ${boxes.map((b) => b.what + ' at y ' + Math.round(b.el[1])).join(', ')}`);
};
async function verify(b) {
  const p = await (await b.newContext()).newPage(); let ok = true; const vw = opt.viewport.width, vh = opt.viewport.height;
  for (const { file, boxes } of checks) {
    for (const x of boxes) {
      const [l, t, r, bo] = x.el.map(Math.round), cl = Math.max(0, l), ct = Math.max(0, t), cr = Math.min(vw, r), cb = Math.min(vh, bo);
      if (cr <= cl || cb <= ct) continue;
      const dev = await p.evaluate(async ([src, cl, ct, cr, cb]) => { const i = new Image(); i.src = src; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d'); g.drawImage(i, 0, 0); const d = g.getImageData(cl, ct, cr - cl, cb - ct).data; let m = 0; for (let k = 0; k < d.length; k += 4) m = Math.max(m, Math.abs(d[k] - 43), Math.abs(d[k + 1] - 43), Math.abs(d[k + 2] - 43)); return m; }, ['data:image/jpeg;base64,' + fs.readFileSync(file).toString('base64'), cl, ct, cr, cb]);
      const good = x.inside && dev <= 30; ok = ok && good; say(`  ${file}: bar over a ${cr - cl}x${cb - ct} box, largest step from the bar colour ${dev}: ${good ? 'covered' : 'NOT COVERED'}`);
    }
  }
  return ok;
}
async function board() {   // small copies for storyboard.html: tall 200 x 433, wide 384 x 240, JPEG quality 60
  const b = await chromium.launch(); const p = await (await b.newContext()).newPage(); fs.mkdirSync('board', { recursive: true });
  for (const f of fs.readdirSync('board')) fs.rmSync('board/' + f);
  const names = ['tall-05-gallery', 'tall-02-zip-chosen', 'tall-03-who-can-open', 'tall-04-picture-made', 'tall-06-photo', 'tall-06b-photo-next', 'tall-07-page', 'tall-08-table', 'tall-09-save-file', 'tall-09b-save-all',
    'wide-05-gallery', 'wide-02-zip-chosen', 'wide-03-who-can-open', 'wide-04-picture-made', 'wide-06-photo', 'wide-07-page', 'wide-08-table'];
  for (const n of names) {
    const [w, h] = n.startsWith('tall') ? [200, 433] : [384, 240];
    const url = await p.evaluate(async ([src, w, h]) => { const i = new Image(); i.src = src; await i.decode(); const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(i, 0, 0, w, h); return c.toDataURL('image/jpeg', 0.6); }, ['data:image/jpeg;base64,' + fs.readFileSync(OUT + n + '.jpg').toString('base64'), w, h]);
    fs.writeFileSync(`board/${n}.jpg`, Buffer.from(url.split(',')[1], 'base64'));
  }
  await b.close(); console.log('board: ' + names.length + ' pictures');
}
(async () => {
  if (mode === 'board') return board();
  if (!['tall', 'wide'].includes(mode)) { console.error('node capture.js tall | wide | board'); process.exit(2); }
  fs.mkdirSync(OUT, { recursive: true }); fs.rmSync(RUN, { recursive: true, force: true }); fs.mkdirSync(RUN);
  const b = await chromium.launch();
  // The sender (context A).
  const s = await b.newContext({ ...opt, acceptDownloads: true }); const p = await s.newPage();
  await p.goto(SITE + '/', { waitUntil: 'networkidle' }); say('VERSION ' + (await p.innerText('body')).match(/v0\.\d+\.\d+/));
  await p.setInputFiles('#file', 'lake-weekend.zip'); await p.waitForTimeout(1000);
  await p.click('text=In a picture'); await p.waitForTimeout(600);
  phrase = (await p.inputValue('#phrase').catch(() => '')).trim();   // kept in memory only, to cover it if it ever shows
  say('chosen by default for a zip: ' + await p.$eval('input[name=who]:checked', (e) => e.value));
  await shot(p, '02-zip-chosen', W ? 'main h1' : '#file', W ? 80 : 160);
  await p.getByText('More choices', { exact: true }).click(); await p.waitForTimeout(500);
  await p.locator('input[name=who][value=open]').check({ force: true }); await p.waitForTimeout(600);
  say('now chosen: ' + await p.$eval('input[name=who]:checked', (e) => e.value) + '; the passphrase box shows: ' + await p.isVisible('#phrase'));
  await shot(p, '03-who-can-open', '#who-box', W ? 200 : 250);
  await p.click('#go'); await p.waitForSelector('#give-save', { state: 'visible' }); await p.waitForTimeout(1500);
  say('PICTURE MADE: ' + await text(p));
  say('buttons: ' + await p.$$eval('main button', (es) => es.filter((e) => e.offsetParent).map((e) => '#' + e.id + ' ' + e.innerText.trim()).join(', ')));
  await shot(p, '04-picture-made', 'main h1');
  const [dl] = await Promise.all([p.waitForEvent('download', { timeout: 20000 }), p.click('#give-save')]);
  const png = RUN + dl.suggestedFilename(); await dl.saveAs(png); say(`saved ${dl.suggestedFilename()}, ${(fs.statSync(png).size / 1048576).toFixed(2)} MB`);
  // The receiver (context B): new and empty, nothing shared but the PNG.
  const r = await b.newContext({ ...opt, acceptDownloads: true }); const q = await r.newPage();
  await q.goto(SITE + '/open/', { waitUntil: 'networkidle' });
  await q.setInputFiles('#open-picture', png);
  await q.waitForSelector('.zip-tile, #unlock-phrase', { timeout: 30000 }); await q.waitForTimeout(1500);
  say('asks for words: ' + await q.isVisible('#unlock-phrase'));
  say('GALLERY: ' + await text(q));
  await shot(q, '05-gallery', W ? 'body' : '#zip-other', W ? 0 : 80);
  await q.click('.zip-card--picture >> nth=0'); await q.waitForTimeout(1200); say('PHOTO: ' + await text(q));
  await shot(q, '06-photo', W ? 'body' : '#zip-back', W ? 0 : 80);
  await q.click('#zip-next'); await q.waitForTimeout(1000); await shot(q, '06b-photo-next', W ? 'body' : '#zip-back', W ? 0 : 80);
  await q.click('#zip-before'); await q.click('#zip-before'); await q.waitForTimeout(1000); say('PAGE: ' + await text(q));
  await shot(q, '07-page', W ? 'body' : '#zip-back', W ? 0 : 80);
  await q.click('#zip-before'); await q.waitForTimeout(1000); say('TABLE: ' + await text(q));
  await shot(q, '08-table', W ? 'body' : '#zip-back', W ? 0 : 80);
  await shot(q, '09-save-file', '#zip-save', W ? 560 : 600);
  await q.click('#zip-back'); await q.waitForTimeout(1000);
  await shot(q, '09b-save-all', '#save-file', W ? 560 : 600);
  const [d2] = await Promise.all([q.waitForEvent('download', { timeout: 10000 }).catch(() => null), q.click('#save-file')]);
  say('Save all downloads: ' + (d2 ? d2.suggestedFilename() : 'nothing')); await q.waitForTimeout(800);
  say('after Save all: ' + (await text(q)).match(/Saved as [^|]*/));
  await q.click('#zip-other'); await q.waitForTimeout(1000); say('LIST: ' + await text(q)); await shot(q, 'list', '#zip-other');
  const ok = await verify(b); await b.close();
  phrase = ''; fs.rmSync(RUN, { recursive: true, force: true });
  say(ok ? 'ALL BARS CHECKED' : 'A CHECK FAILED'); process.exit(ok ? 0 : 1);
})().catch((e) => { try { fs.rmSync(RUN, { recursive: true, force: true }); } catch {} console.error('ERR', phrase ? String(e.message).split(phrase).join('[WORDS]') : e.message); process.exit(1); });
