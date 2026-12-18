import { chromium } from 'playwright-core'; import fs from 'fs'; import http from 'http'; import { build } from 'esbuild'; import sharp from 'sharp';
await build({ entryPoints: ['main.js'], bundle: true, format: 'esm', outfile: 'bundle.js', logLevel: 'error' });
const jobs = JSON.parse(fs.readFileSync(process.argv[2])), dir = process.argv[3] || 'out'; fs.mkdirSync(dir, { recursive: true });
const s = http.createServer((q, r) => { if (q.url === '/b.js') { r.setHeader('content-type', 'text/javascript'); r.end(fs.readFileSync('bundle.js')) } else { r.setHeader('content-type', 'text/html'); r.end('<body><script type=module src=/b.js></script>') } }).listen(0);
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] }); const p = await b.newPage();
p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => m.type() === 'error' && console.log(m.text().slice(0, 400)));
await p.goto('http://localhost:' + s.address().port); await p.waitForFunction('window.ready', null, { timeout: 30000 }); console.log(await p.evaluate('gpu'));
for (const j of jobs) {
  if (fs.existsSync(`${dir}/${j.name}.png`)) continue;
  try { const r = await p.evaluate(o => shot(o), j); await sharp(Buffer.from(r.png.split(',')[1], 'base64')).png().toFile(`${dir}/${j.name}.png`); console.log(j.name, Math.round(r.ms) + 'ms', Math.floor(r.spp)) } catch (e) { console.log('FAIL', j.name, e.message.slice(0, 300)) }
}
await b.close(); s.close();
