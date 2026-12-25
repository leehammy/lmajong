// Draws every icon size from public/icons/icon.svg. usage: PLAYWRIGHT_MODULE=... node scripts/render-icons.mjs
// To change the design: python3 scripts/icon.py <folder>, then copy icon-A, B or C over public/icons/icon.svg.
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath,pathToFileURL} from 'node:url';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE?pathToFileURL(process.env.PLAYWRIGHT_MODULE).href:'@playwright/test');
const dir=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../public/icons'),svg=fs.readFileSync(path.join(dir,'icon.svg'),'utf8');
const browser=await chromium.launch(),page=await browser.newPage();
// Android crops maskable icons to a circle, so there the tiles sit inside the middle 80%.
for(const [name,size,scale] of [['apple-touch-icon',180,1],['icon-192',192,1],['icon-512',512,1],['icon-maskable-512',512,.74]]) {
  await page.setViewportSize({width:size,height:size});
  await page.setContent(`<style>body{margin:0}svg{display:block;width:${size}px;height:${size}px}#art{transform-origin:256px 256px;transform:scale(${scale})}</style>${svg}`);
  await page.waitForFunction(()=>[...document.querySelectorAll('image')].length>0);await page.waitForTimeout(200);
  await page.screenshot({path:path.join(dir,name+'.png')});
}
await browser.close();
