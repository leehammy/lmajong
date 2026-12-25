// Renders the Modern tile faces to assets/modern/*.webp. Run only when the icon choice changes:
//   PLAYWRIGHT_MODULE=<playwright shim> node scripts/import-modern-tiles.mjs <@iconify-json/fluent-emoji>/icons.json
// Icons are Microsoft Fluent Emoji (MIT) apart from the witch's hat, which is original.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { MODERN_FACES } from '../src/tile-sets.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), out = path.join(root, 'assets/modern');
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(path.resolve(process.env.PLAYWRIGHT_MODULE)) : 'playwright');
const set = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), SIZE = 224;
const names = [...new Set(Object.values(MODERN_FACES).flat().map(([file]) => file))];
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch(), page = await browser.newPage();
for (const name of names) {
  const own = path.join(root, 'scripts/modern-tiles', name + '.svg');
  const svg = fs.existsSync(own) ? fs.readFileSync(own, 'utf8')
    : `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 32 32">${set.icons[name].body}</svg>`;
  const data = await page.evaluate(async ({ svg, SIZE }) => {
    const image = new Image(); image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg ', `<svg width="${SIZE}" height="${SIZE}" `)); await image.decode();
    const canvas = document.createElement('canvas'); canvas.width = canvas.height = SIZE; canvas.getContext('2d').drawImage(image, 0, 0, SIZE, SIZE);
    return canvas.toDataURL('image/webp', .9);
  }, { svg, SIZE });
  fs.writeFileSync(path.join(out, name + '.webp'), Buffer.from(data.split(',')[1], 'base64'));
}
await browser.close();
console.log(`${names.length} faces, ${Math.round(names.reduce((n, f) => n + fs.statSync(path.join(out, f + '.webp')).size, 0) / 1024)} KiB`);
