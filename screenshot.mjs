import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import fs from 'fs';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const puppeteer = require(path.join(__dirname, 'node_modules', 'puppeteer'));

const url = process.argv[2] || 'http://localhost:3000';
const label = process.argv[3] || '';
const dir = './temporary screenshots';

if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

let n = 1;
while (fs.existsSync(path.join(dir, `screenshot-${n}${label ? '-' + label : ''}.png`))) n++;

const filename = `screenshot-${n}${label ? '-' + label : ''}.png`;
const filepath = path.join(dir, filename);

const browser = await puppeteer.launch({ headless: 'new' });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto(url, { waitUntil: 'networkidle2' });

// Trigger scroll-reveals and fix fixed-position elements for full-page shots
await page.evaluate(async () => {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  // Make fixed nav absolute so it only appears once in the stitched screenshot
  const nav = document.getElementById('nav');
  if (nav) nav.style.position = 'absolute';
  await new Promise(r => setTimeout(r, 400));
});

await page.screenshot({ path: filepath, fullPage: true });
await browser.close();

console.log(`Saved: ${filepath}`);
