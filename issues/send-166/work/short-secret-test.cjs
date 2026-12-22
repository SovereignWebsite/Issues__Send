// How often does the prototype read its own strip, with no damage at all? Made-up random data only.
// Use: node short-secret-test.cjs <path to sgstrip.js> [tries]
const S = require(require('path').resolve(process.argv[2])).SGStrip, crypto = require('crypto'), N = +process.argv[3] || 60;
const on = (im, rgb, m) => { const w = im.w + 2 * m, h = im.h + 2 * m, d = new Uint8ClampedArray(w * h * 4);   // the strip on a larger card of one colour
  for (let i = 0; i < w * h; i++) d.set([...rgb, 255], i * 4);
  for (let y = 0; y < im.h; y++) d.set(im.data.subarray(y * im.w * 4, (y + 1) * im.w * 4), ((y + m) * w + m) * 4);
  return { w, h, data: d }; };
const cases = { 'as it is': im => im, 'on a light card': im => on(im, [246, 242, 233], 60), 'on a white card': im => on(im, [255, 255, 255], 60), 'on a dark card': im => on(im, [18, 20, 23], 60) };
for (const size of [60, 120, 400, 4200]) for (const [name, f] of Object.entries(cases)) {
  const n = size > 1000 ? Math.min(N, 10) : N; let ok = 0, wrong = 0;
  for (let i = 0; i < n; i++) { const p = crypto.randomBytes(size); let r = null; try { r = S.decode(f(S.encodeGrid(p, { bits: 2, cell: 5 }).image)); } catch (e) {}
    if (r && r.payload) Buffer.from(r.payload).equals(p) ? ok++ : wrong++; }
  console.log(`${size} bytes, ${name}: read ${ok} of ${n}, wrong ${wrong}`);
}
