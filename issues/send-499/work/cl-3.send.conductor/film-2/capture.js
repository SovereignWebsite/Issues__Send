// #499 film 2, "The photo keeps its place to itself": the run that makes every frame. Playwright Chromium, no options.
// Run from this folder: node capture.js tall   and   node capture.js wide   then   node capture.js board
// (board makes the small copies in board/, then keeps only two wide frames in full size in shots/.)
// The photo is made up (lake-morning.jpg, beside this file, made by make-photo.js): a drawn lake, with a made-up place
// (54 N, 3 E, the open North Sea), a made-up camera and a made-up time in its EXIF. The sender chooses "Whoever has the
// picture" under "More choices", so nothing asks for words. If any passphrase is on screen it is covered by a filled,
// opaque bar BEFORE the screenshot, and the run checks the bar's pixels afterwards. Its own files go in run/ and are deleted.
const { chromium } = require('playwright'); const fs = require('fs'); const { readExif } = require('./exif.js');
const mode = process.argv[2]; const W = mode === 'wide'; const OUT = 'shots/', RUN = 'run/';
const SITE = 'https://send.sgit.ai'; const PHOTO = 'lake-morning.jpg';
const opt = W ? { viewport: { width: 1280, height: 800 } } : { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 };
const BAR = '#2b2b2b'; let phrase = ''; const checks = [];
const say = (t) => console.log(phrase ? String(t).split(phrase).join('[WORDS]') : t);
const text = async (p, s = 'main') => (await p.innerText(s)).replace(/\n+/g, ' | ').slice(0, 1200);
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
  say(`FRAME ${file} (${(fs.statSync(file).size / 1024).toFixed(0)} KB): ${boxes.length} covered ${boxes.map((b) => b.what + ' at y ' + Math.round(b.el[1])).join(', ')}`);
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
const NAMES = ['01-09-nothing-says', '02-what-it-says', '03-line', '04-line-open', '05-as-is', '06-who-can-open', '07-picture-made', '08-here-it-is'];
const KEEP_WIDE = ['wide-01-09-nothing-says', 'wide-04-line-open'];   // full-size wide frames kept in shots/; the rest only as board copies, to stay under the size limit
async function board() {   // small copies for storyboard.html: tall 200 x 433, wide 384 x 240, JPEG quality 60
  const b = await chromium.launch(); const p = await (await b.newContext()).newPage(); fs.mkdirSync('board', { recursive: true });
  for (const f of fs.readdirSync('board')) fs.rmSync('board/' + f);
  const names = [...NAMES.map((n) => 'tall-' + n), ...NAMES.map((n) => 'wide-' + n)];
  for (const n of names) {
    const [w, h] = n.startsWith('tall') ? [200, 433] : [384, 240];
    const url = await p.evaluate(async ([src, w, h]) => { const i = new Image(); i.src = src; await i.decode(); const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(i, 0, 0, w, h); return c.toDataURL('image/jpeg', 0.6); }, ['data:image/jpeg;base64,' + fs.readFileSync(OUT + n + '.jpg').toString('base64'), w, h]);
    fs.writeFileSync(`board/${n}.jpg`, Buffer.from(url.split(',')[1], 'base64'));
  }
  await b.close(); console.log('board: ' + names.length + ' pictures');
  for (const f of fs.readdirSync(OUT)) if (f.startsWith('wide-') && !KEEP_WIDE.includes(f.replace('.jpg', ''))) fs.rmSync(OUT + f);
}
(async () => {
  if (mode === 'board') return board();
  if (!['tall', 'wide'].includes(mode)) { console.error('node capture.js tall | wide | board'); process.exit(2); }
  fs.mkdirSync(OUT, { recursive: true }); fs.rmSync(RUN, { recursive: true, force: true }); fs.mkdirSync(RUN);
  const before = readExif(fs.readFileSync(PHOTO)); say('THE PHOTO SAYS: ' + JSON.stringify(before.tags) + ' GPS: ' + before.hasGPS);
  const b = await chromium.launch();
  // The sender (context A). First what the photo says, in the photo tool.
  const s = await b.newContext({ ...opt, acceptDownloads: true }); const p = await s.newPage();
  await p.goto(SITE + '/version.json'); say('VERSION ' + (await p.innerText('body')));
  await p.goto(SITE + '/tools/photo-data/', { waitUntil: 'networkidle' });
  await p.setInputFiles('#photos', PHOTO); await p.waitForTimeout(2000);
  say('TOOL, THE MADE-UP PHOTO: ' + await text(p, '#results, main'));
  await shot(p, '02-what-it-says', 'main h2, main h3', W ? 260 : 200);
  // The home page: the photo chosen, and the line under it.
  await p.goto(SITE + '/', { waitUntil: 'networkidle' });
  await p.setInputFiles('#file', PHOTO); await p.waitForTimeout(2000);
  say('LINE UNDER THE PHOTO: ' + await text(p, '#a-file'));
  say('chosen by default: ' + await p.$eval('input[name=via]:checked', (e) => e.value).catch(() => '?'));
  await shot(p, '03-line', '#start', W ? 90 : 56);
  await p.click('#photo-data summary'); await p.waitForTimeout(500);
  say('LINE OPENED: ' + await text(p, '#photo-data'));
  await shot(p, '04-line-open', '#start', W ? 90 : 56);
  await p.click('#photo-as-is'); await p.waitForTimeout(1000);
  say('SEND IT AS IT IS: ' + await text(p, '#a-file'));
  await shot(p, '05-as-is', '#start', W ? 90 : 56);
  await p.getByText('Take it off again').click(); await p.waitForTimeout(1000);
  say('TAKE IT OFF AGAIN: ' + await text(p, '#a-file'));
  if (!/Place, time and phone removed/.test(await text(p, '#a-file'))) throw new Error('the line did not come back');
  // Its frame is the same as shot 4's to the byte, so no frame is taken here.
  await p.click('text=In a picture'); await p.waitForTimeout(600);
  phrase = (await p.inputValue('#phrase').catch(() => '')).trim();   // kept in memory only, to cover it if it ever shows
  say('chosen for a picture: ' + await p.$eval('input[name=who]:checked', (e) => e.value));
  await p.getByText('More choices', { exact: true }).click(); await p.waitForTimeout(500);
  await p.locator('input[name=who][value=open]').check({ force: true }); await p.waitForTimeout(600);
  say('now chosen: ' + await p.$eval('input[name=who]:checked', (e) => e.value) + '; the passphrase box shows: ' + await p.isVisible('#phrase'));
  await shot(p, '06-who-can-open', '#who-box', W ? 260 : 300);
  await p.click('#go'); await p.waitForSelector('#give-save', { state: 'visible' }); await p.waitForTimeout(1500);
  say('PICTURE MADE: ' + await text(p));
  await shot(p, '07-picture-made', 'main h1', W ? 80 : 20);
  const [dl] = await Promise.all([p.waitForEvent('download', { timeout: 20000 }), p.click('#give-save')]);
  const png = RUN + dl.suggestedFilename(); await dl.saveAs(png); say(`saved ${dl.suggestedFilename()}, ${(fs.statSync(png).size / 1048576).toFixed(2)} MB`);
  // The receiver (context B): new and empty, nothing shared but the PNG.
  const r = await b.newContext({ ...opt, acceptDownloads: true }); const q = await r.newPage();
  await q.goto(SITE + '/open/', { waitUntil: 'networkidle' });
  await q.setInputFiles('#open-picture', png);
  await q.waitForSelector('#save-file, #unlock-phrase', { timeout: 30000 }); await q.waitForTimeout(1500);
  say('asks for words: ' + await q.isVisible('#unlock-phrase'));
  say('HERE IT IS: ' + await text(q)); say('its heading: ' + await q.evaluate(() => { const e = [...document.querySelectorAll('main *')].find((e) => e.offsetParent && e.children.length === 0 && e.textContent.trim() === 'Here it is'); if (!e) return 'none'; e.setAttribute('data-f499', 'here'); return e.tagName + '#' + e.id + '.' + e.className; }));
  await shot(q, '08-here-it-is', '[data-f499=here]', W ? 120 : 70);
  const [d2] = await Promise.all([q.waitForEvent('download', { timeout: 10000 }), q.click('#save-file')]);
  fs.mkdirSync(RUN + 'got/'); const got = RUN + 'got/' + d2.suggestedFilename(); await d2.saveAs(got);
  const after = readExif(fs.readFileSync(got));
  say(`THE RECEIVER GOT ${d2.suggestedFilename()}, ${fs.statSync(got).size} bytes: segments ${after.segments.join(', ')}; tags ${JSON.stringify(after.tags)}; GPS: ${after.hasGPS}`);
  const a = fs.readFileSync(PHOTO), g = fs.readFileSync(got); const app1 = a.indexOf(Buffer.from('Exif\0\0', 'latin1')) - 4; const len = a.readUInt16BE(app1 + 2) + 2;
  say('the rest of the file is the same, byte for byte: ' + Buffer.concat([a.subarray(0, app1), a.subarray(app1 + len)]).equals(g));
  if (after.hasGPS) throw new Error('THE PLACE WENT WITH IT');
  // The receiver checks the photo in the same tool.
  await q.goto(SITE + '/tools/photo-data/', { waitUntil: 'networkidle' });
  await q.setInputFiles('#photos', got); await q.waitForTimeout(2000);
  say('TOOL, WHAT THEY GOT: ' + await text(q, 'main'));
  await shot(q, '01-09-nothing-says', 'main h2, main h3', W ? 260 : 200);
  const ok = await verify(b); await b.close();
  phrase = ''; fs.rmSync(RUN, { recursive: true, force: true });
  say(ok ? 'ALL BARS CHECKED' : 'A CHECK FAILED'); process.exit(ok ? 0 : 1);
})().catch((e) => { try { fs.rmSync(RUN, { recursive: true, force: true }); } catch {} console.error('ERR', phrase ? String(e.message).split(phrase).join('[WORDS]') : e.message); process.exit(1); });
