/* Runs strip.mjs inside Chromium: its own JPEG and WebP, its own resizing, and ImageData in both directions.
   Use: NODE_PATH=$(npm root -g) node browser-test.mjs        (needs Playwright with a Chromium) */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');

const browser = await chromium.launch(), page = await browser.newPage();
const code = 'data:text/javascript;base64,' + readFileSync(new URL('./strip.mjs', import.meta.url)).toString('base64');
const rows = await page.evaluate(async code => {
  const { drawStrip, readStrip } = await import(code), TRIES = 4;
  const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; return [c, g]; };
  const card = (strip, colour) => { const [c, g] = canvas(2000, 900); g.fillStyle = colour; g.fillRect(0, 0, 2000, 900); g.putImageData(new ImageData(strip.data, strip.width, strip.height), 200, 150); return c; };
  const scale = (from, width) => { const [c, g] = canvas(width, Math.round((from.height * width) / from.width)); g.drawImage(from, 0, 0, c.width, c.height); return c; };
  const squeeze = async (from, type, quality) => { const b = await createImageBitmap(await new Promise(r => from.toBlob(r, type, quality))); const [c, g] = canvas(b.width, b.height); g.drawImage(b, 0, 0); return c; };
  const framed = from => { const small = scale(from, 1130), [c, g] = canvas(1300, 760); g.fillStyle = '#202124'; g.fillRect(0, 0, 1300, 760); g.drawImage(small, 77, 91); return c; };
  const damage = {
    'PNG': c => squeeze(c, 'image/png'), 'JPEG 90': c => squeeze(c, 'image/jpeg', 0.9), 'JPEG 70': c => squeeze(c, 'image/jpeg', 0.7), 'JPEG 50': c => squeeze(c, 'image/jpeg', 0.5), 'WebP 75': c => squeeze(c, 'image/webp', 0.75),
    '1600 wide, JPEG 70': c => squeeze(scale(c, 1600), 'image/jpeg', 0.7), '1280 wide, JPEG 70': c => squeeze(scale(c, 1280), 'image/jpeg', 0.7), '800 wide, JPEG 50': c => squeeze(scale(c, 800), 'image/jpeg', 0.5),
    '3200 wide': c => scale(c, 3200), 'screenshot, JPEG 70': c => squeeze(framed(c), 'image/jpeg', 0.7),
  };
  const out = [];
  for (const [name, hurt] of Object.entries(damage)) {
    const row = { name };
    for (const size of [60, 90, 120, 200, 320, 4200]) {
      let read = 0, wrong = 0, all = 0;
      for (const colour of ['#ffffff', '#f6f2e9', '#121417']) for (let i = 0; i < (size > 999 ? 1 : TRIES); i++) {
        const bytes = crypto.getRandomValues(new Uint8Array(size)), c = await hurt(card(drawStrip(bytes, { width: 1600 }), colour));
        const r = readStrip(c.getContext('2d').getImageData(0, 0, c.width, c.height));
        all++; if (r.bytes) r.bytes.length === size && r.bytes.every((b, k) => b === bytes[k]) ? read++ : wrong++;
      }
      row[size] = `${read} of ${all}` + (wrong ? `, ${wrong} WRONG` : '');
    }
    out.push(row);
  }
  return out;
}, code);
console.table(rows);
await browser.close();
