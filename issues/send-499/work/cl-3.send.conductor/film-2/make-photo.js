// #499 film 2: makes the made-up photo lake-morning.jpg. Run from this folder: node make-photo.js
// The place in its EXIF is made up: 54 N, 3 E, in the open North Sea, where nobody lives. The camera "Madeup Pretend Phone 1" and the time 4 July 2026, 09:30 are made up too.
// Draws a made-up photo (a lake at morning, shapes only) in Chromium and adds a made-up EXIF block.
const { chromium } = require('playwright'); const fs = require('fs'); const { insertExif } = require('./exif.js');
(async () => { const b = await chromium.launch(); const p = await (await b.newContext()).newPage();
  const url = await p.evaluate(() => { const c = document.createElement('canvas'); c.width = 960; c.height = 720; const g = c.getContext('2d');
    let s = g.createLinearGradient(0,0,0,420); s.addColorStop(0,'#f6c98b'); s.addColorStop(1,'#fbe7c6'); g.fillStyle=s; g.fillRect(0,0,960,420);
    g.fillStyle='#ffd36b'; g.beginPath(); g.arc(640,300,70,0,7); g.fill();
    g.fillStyle='#6d8a7a'; g.beginPath(); g.moveTo(0,420); g.lineTo(180,250); g.lineTo(330,380); g.lineTo(470,230); g.lineTo(700,420); g.fill();
    g.fillStyle='#4f6f63'; g.beginPath(); g.moveTo(520,420); g.lineTo(760,270); g.lineTo(960,400); g.lineTo(960,420); g.fill();
    s = g.createLinearGradient(0,420,0,720); s.addColorStop(0,'#7fb3c4'); s.addColorStop(1,'#2f6478'); g.fillStyle=s; g.fillRect(0,420,960,300);
    g.strokeStyle='rgba(255,255,255,.5)'; g.lineWidth=3; for (let y=460;y<720;y+=34){ g.beginPath(); g.moveTo(560+((y*7)%90),y); g.lineTo(720-((y*5)%60),y); g.stroke(); }
    g.fillStyle='#3a2f2a'; g.beginPath(); g.moveTo(150,590); g.lineTo(330,590); g.lineTo(300,620); g.lineTo(175,620); g.fill(); g.fillRect(238,500,4,90);
    g.fillStyle='#f3efe6'; g.beginPath(); g.moveTo(244,505); g.lineTo(244,580); g.lineTo(300,580); g.fill();
    return c.toDataURL('image/jpeg', 0.82); });
  const jpg = insertExif(Buffer.from(url.split(',')[1], 'base64')); fs.writeFileSync(process.argv[2] || "lake-morning.jpg", jpg); console.log('bytes', jpg.length); await b.close(); })();
