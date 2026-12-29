// F8 "I lost my key": one run on https://send.sgit.ai/ in a phone-sized Chromium (Playwright).
// Run from this folder: node capture.js   (LETTERS may point at letters.mjs in a checkout of the site; the default is relative.)
// Lena and Ola are made up. The backup words are kept in memory only, never written to a file, and are
// covered by a filled, opaque bar (and their text made transparent) BEFORE each screenshot is taken.
const fs = require('fs'), { execFileSync } = require('child_process'), { chromium } = require('playwright');
const LETTERS = process.env.LETTERS || '../send-site-0244/website/static/test-agents/letters.mjs';
const RUN = 'run/';                       // the run's own files: deleted at the end
const lm = (...a) => execFileSync('node', [LETTERS, ...a], { encoding: 'utf8' });
const opt = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, acceptDownloads: true, isMobile: true, hasTouch: true };
const SITE = 'https://send.sgit.ai';
let words = null, n = 0; const checks = [];
const say = (t) => console.log(words ? t.split(words).join('[WORDS]') : t);
// What holds the words: the words paragraph, and the field where they are typed on /keys/.
const SECRET = '.words, .words-line, #backup-phrase, input[type=password]';
const BAR = '#2b2b2b';
async function cover(p) {
  return p.evaluate(([sel, bar]) => {
    document.querySelectorAll('.f8-bar').forEach((e) => e.remove());
    let st = document.getElementById('f8-style'); if (!st) { st = document.createElement('style'); st.id = 'f8-style'; document.head.append(st); }
    st.textContent = `${sel.split(',').map((s) => s.trim()).join(',')}{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;caret-color:transparent!important}`;
    const out = [];
    for (const e of document.querySelectorAll(sel)) {
      const r = e.getBoundingClientRect(); if (!r.width || !r.height || getComputedStyle(e).visibility === 'hidden') continue;
      const d = document.createElement('div'); d.className = 'f8-bar';
      const x = r.left + scrollX - 8, y = r.top + scrollY - 5, w = r.width + 16, h = r.height + 10;
      d.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${bar};opacity:1;z-index:2147483647;border-radius:6px;pointer-events:none`;
      document.body.append(d); const b = d.getBoundingClientRect();
      out.push({ el: [r.left, r.top, r.right, r.bottom], bar: [b.left, b.top, b.right, b.bottom], inside: b.left <= r.left && b.top <= r.top && b.right >= r.right && b.bottom >= r.bottom });
    }
    return out;
  }, [SECRET, BAR]);
}
async function shot(p, name, must = 0) {
  await p.waitForTimeout(400);
  const boxes = await cover(p);
  const file = `${String(++n).padStart(2, '0')}-${name}.jpg`;
  if (boxes.length < must || !boxes.every((x) => x.inside)) throw new Error(`${file}: the words are not covered, so no screenshot was taken`);
  await p.screenshot({ path: file, type: 'jpeg', quality: 70 });
  checks.push({ file, boxes });
  say(`FRAME ${file}: ${boxes.length} covered`);
}
// After the run: open each frame, and check that every bar's pixels are the bar's colour only (no text shows through).
async function verify(b) {
  const p = await (await b.newContext()).newPage(); let ok = true;
  for (const { file, boxes } of checks) {
    const kb = fs.statSync(file).size / 1024;
    for (const x of boxes) {
      const [l, t, r, bo] = x.el.map(Math.round); const cl = Math.max(0, l), ct = Math.max(0, t), cr = Math.min(390, r), cb = Math.min(844, bo);
      if (cr <= cl || cb <= ct) { say(`  ${file}: a covered box is off screen`); continue; }
      const dev = await p.evaluate(async ([src, cl, ct, cr, cb]) => {
        const img = new Image(); img.src = src; await img.decode(); const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
        const g = c.getContext('2d'); g.drawImage(img, 0, 0); const d = g.getImageData(cl, ct, cr - cl, cb - ct).data; let max = 0;
        for (let i = 0; i < d.length; i += 4) max = Math.max(max, Math.abs(d[i] - 43), Math.abs(d[i + 1] - 43), Math.abs(d[i + 2] - 43));
        return max;
      }, ['data:image/jpeg;base64,' + fs.readFileSync(file).toString('base64'), cl, ct, cr, cb]);
      const good = x.inside && dev <= 30; ok = ok && good;
      say(`  ${file}: bar contains box ${x.inside}, box ${cr - cl}x${cb - ct} px, largest step from the bar colour ${dev} -> ${good ? 'covered' : 'NOT COVERED'}`);
    }
    say(`  ${file}: ${kb.toFixed(0)} KB`); if (kb >= 200) ok = false;
  }
  return ok;
}
const text = async (p) => (await p.innerText('main')).replace(/\n+/g, ' | ').slice(0, 1400);
async function openLetter(p) {
  await p.goto(`${SITE}/open/`, { waitUntil: 'networkidle' });
  await p.setInputFiles('#open-picture', RUN + 'to-lena.png'); await p.waitForTimeout(4500);
}
(async () => {
  fs.rmSync(RUN, { recursive: true, force: true }); fs.mkdirSync(RUN);
  const b = await chromium.launch(); let c = await b.newContext(opt); let p = await c.newPage();
  // 1. Lena makes a key, saves the picture and a backup.
  await p.goto(`${SITE}/`, { waitUntil: 'networkidle' });
  say('VERSION ' + (await p.innerText('body')).match(/v0\.\d+\.\d+/));
  await p.getByText(/Swap keys with somebody/).first().click(); await p.waitForTimeout(1200);
  await p.locator('#swap-first-name').fill('Lena'); await p.getByRole('button', { name: 'Make my key' }).click(); await p.waitForTimeout(3000);
  let dl = p.waitForEvent('download'); await p.getByRole('button', { name: 'Save the picture' }).first().click(); let d = await dl;
  say('key picture: ' + d.suggestedFilename()); await d.saveAs(RUN + 'lena-key.png');
  dl = p.waitForEvent('download'); await p.getByRole('button', { name: 'Save a backup' }).click(); d = await dl;
  const backup = RUN + d.suggestedFilename(); say('backup file: ' + d.suggestedFilename()); await d.saveAs(backup); await p.waitForTimeout(1200);
  words = (await p.locator('p.words').first().innerText()).trim();
  say(`words: ${words.split(/\s+/).length} of them (kept in memory only)`);
  await p.locator('p.words').first().evaluate((e) => e.scrollIntoView({ block: 'center' }));
  await shot(p, 'backup-and-words', 1);
  // 2. Ola (made up, played by code) writes to Lena's key; the letter opens in Lena's browser.
  say(lm('key', RUN + 'ola', 'Ola'));
  fs.writeFileSync(RUN + 'q.txt', 'Lena, the code for the made-up storage room is 4711.');
  say(lm('write', RUN + 'ola', RUN + 'lena-key.png', RUN + 'q.txt', RUN + 'to-lena.png'));
  await openLetter(p); say('OPENED 1: ' + await text(p)); await shot(p, 'letter-opens');
  // 3. A cleared browser (a new, empty context stands for it): the same letter.
  await c.close(); c = await b.newContext(opt); p = await c.newPage();
  await openLetter(p); say('CLEARED: ' + await text(p));
  say('links in the card: ' + JSON.stringify(await p.$$eval('main a, main button, main summary', (es) => es.filter((e) => e.offsetParent).map((e) => e.innerText.trim()).filter(Boolean))));
  await shot(p, 'cleared-no-key');
  // 4. The letter's own link "I have a backup of my key" (to /keys/?backup): the file, the words, the name.
  await openLetter(p);
  await Promise.all([p.waitForURL(/\/keys\//), p.click('#letter-backup')]); await p.waitForLoadState('networkidle'); await p.waitForTimeout(800);
  const opened = await p.$eval('#backup', (e) => e.open); say(`URL ${p.url()}, the backup form open by itself: ${opened}`);
  if (!opened) { await p.getByText('I have a backup of my key').first().click(); await p.waitForTimeout(800); }
  const form = await p.$$eval('#backup input, #backup button, #backup label', (es) => es.filter((e) => e.offsetParent).map((e) => `${e.tagName}#${e.id}[${e.type || ''}] ${e.innerText || e.getAttribute('aria-label') || ''}`.trim()));
  say('RESTORE FORM: ' + JSON.stringify(form));
  await p.setInputFiles('#backup-file', backup); await p.waitForTimeout(800);
  say('AFTER FILE: ' + JSON.stringify(await p.$$eval('#backup input, #backup label, #backup p', (es) => es.filter((e) => e.offsetParent).map((e) => (e.tagName + ' ' + (e.innerText || e.value || '')).slice(0, 160)))));
  await p.getByLabel('The words that open it').fill(words);
  const name = p.getByLabel('Your name, for your card');
  if (await name.count() && await name.isVisible()) { await name.fill('Lena'); say('the name field shows once the file is chosen, before pressing'); } else say('no name field before pressing');
  await p.getByLabel('The words that open it').evaluate((e) => e.scrollIntoView({ block: 'center' }));
  await shot(p, 'restore-form', 1);
  await p.getByRole('button', { name: 'Bring my key back' }).click(); await p.waitForTimeout(3000);
  let after = await text(p); say('AFTER BRING BACK: ' + after.slice(0, 900));
  if (/Type the name/i.test(after)) { await p.getByLabel(/Your name/).fill('Lena'); await p.getByRole('button', { name: 'Bring my key back' }).click(); await p.waitForTimeout(3000); say('AFTER NAME: ' + (await text(p)).slice(0, 900)); }
  await p.getByText('Your card is back too').first().evaluate((e) => e.scrollIntoView({ block: 'start' })); await p.evaluate(() => scrollBy(0, -90));
  await shot(p, 'key-back');
  // 5. The same letter opens again.
  await openLetter(p); say('OPENED AGAIN: ' + await text(p)); await shot(p, 'letter-opens-again');
  const ok = await verify(b);
  await b.close();
  words = null; fs.rmSync(RUN, { recursive: true, force: true });   // the backup, the words' file never existed, Ola's key and the pictures
  say(ok ? 'ALL COVERED, all under 200 KB' : 'A CHECK FAILED'); process.exit(ok ? 0 : 1);
})().catch((e) => { try { fs.rmSync(RUN, { recursive: true, force: true }); } catch {} console.error('ERR', words ? String(e.message).split(words).join('[WORDS]') : e.message); process.exit(1); });
