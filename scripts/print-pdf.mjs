// PDF із тих самих стилів друку, що й кнопка «Друк» на сайті (для Classroom і перевірки обсягу).
// Використання: npm run build && node scripts/print-pdf.mjs out_dir tinkercad/1 tinkercad/5:theory ...
// Потрібен пакет playwright (глобально або в проєкті): NODE_PATH=$(npm root -g) node scripts/print-pdf.mjs ...
import { createRequire } from 'node:module';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const [outDir, ...routes] = process.argv.slice(2);
if (!outDir || !routes.length) { console.error('node scripts/print-pdf.mjs out_dir tinkercad/1 ...'); process.exit(1); }
const dist = path.resolve('dist'), base = '/cs-courses';
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]).replace(base, '');
  let f = path.join(dist, p); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
}).listen(0);
const port = server.address().port;
fs.mkdirSync(outDir, { recursive: true });
const b = await chromium.launch(); const page = await b.newPage();
for (const spec of routes) {
  const [r, tab] = spec.split(':'); // tinkercad/5:theory = вкладка «Теорія»
  await page.goto(`http://localhost:${port}${base}/${r}/`, { waitUntil: 'networkidle' });
  if (tab) await page.evaluate(t => switchTab(t), tab);
  await page.emulateMedia({ media: 'print' }); await page.evaluate(() => document.fonts.ready);
  const file = path.join(outDir, r.replace('/', '-') + (tab ? '-' + tab : '') + '.pdf');
  await page.pdf({ path: file, format: 'A4', printBackground: true, preferCSSPageSize: true });
  const n = (fs.readFileSync(file).toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
  console.log(r, n, 'стор.');
}
await b.close(); server.close();
