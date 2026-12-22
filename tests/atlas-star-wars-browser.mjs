// Browser check of the Star Wars atlas reader selection (audit SW-B01, SW-B02, SW-B03): the default first-film view,
// A New Hope + Rogue One with VII hidden, the standalone toggles, and restoring the selection from a link.
// Serves dist/ under /universe-sandbox/ like GitHub Pages. Run `pnpm build` first.
// Env: CHROME_PATH to use a specific Chromium; SCREENSHOTS=dir to save screenshots at four sizes.
import assert from 'node:assert/strict';
import { createReadStream, existsSync, mkdirSync, statSync } from 'node:fs';
import { cp, mkdtemp, rm } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright';

const dist = new URL('../dist/', import.meta.url).pathname;
if (!existsSync(join(dist, 'index.html'))) {
  console.error('atlas-star-wars-browser: dist/ not found. Run `pnpm build` first.');
  process.exit(1);
}
const SUB = 'universe-sandbox';
const root = await mkdtemp(join(tmpdir(), 'sw-atlas-'));
await cp(dist, join(root, SUB), { recursive: true });
const TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};
const server = createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  let p = normalize(join(root, decodeURIComponent(url.pathname)));
  if (!p.startsWith(root)) return res.writeHead(403).end();
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
  if (!existsSync(p)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' });
  createReadStream(p).pipe(res);
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${server.address().port}/${SUB}/atlas/?pack=star-wars`;
const shots = process.env.SCREENSHOTS;
if (shots) mkdirSync(shots, { recursive: true });

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
  args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'],
});
const errors = [];
async function open(hash, viewport = { width: 1440, height: 900 }) {
  const ctx = await browser.newContext({ viewport });
  const page = await ctx.newPage();
  page.on('pageerror', e => errors.push(String(e)));
  page.on('console', m => m.type() === 'error' && errors.push(m.text()));
  await page.goto(base + (hash || ''));
  await page.waitForFunction(() => window.__atlas && document.querySelector('#also'));
  await page.waitForTimeout(2600); // splash and home flight
  return { ctx, page };
}
const text = (page, sel) => page.$eval(sel, el => el.textContent);
async function codex(page, tab) {
  await page.click('#cxBtn');
  await page.selectOption('#cxPick', tab).catch(() => page.click(`#cxTabs [data-tab="${tab}"]`));
  const t = await text(page, '#cxBody');
  await page.click('#cxClose');
  return t;
}

try {
  /* 1. default first-film view: A New Hope only, nothing from V onwards and no standalone film */
  {
    const { ctx, page } = await open('');
    const pressed = await page.$$eval('#also [data-x]', b => b.map(x => x.getAttribute('aria-pressed')));
    assert.deepEqual(pressed, ['false', 'false', 'false', 'false']);
    const people = await codex(page, 'people');
    assert.match(people, /Darth Vader/);
    assert.doesNotMatch(people, /father|sister|sibling|Dagobah|Crait|Rey|Jyn/);
    const ships = await codex(page, 'ships');
    assert.doesNotMatch(ships, /Executor|Endor/);
    const idx = await text(page, '#index');
    assert.doesNotMatch(idx, /Hoth|Jedha|Christophsis/);
    if (shots) {
      for (const [w, h] of [
        [3840, 2160],
        [1440, 900],
        [1280, 800],
        [390, 844],
      ]) {
        await page.setViewportSize({ width: w, height: h });
        await page.waitForTimeout(900);
        await page.screenshot({ path: join(shots, `sw-default-iv-${w}x${h}.png`) });
      }
    }
    await ctx.close();
  }
  /* 2. A New Hope + Rogue One from a link: VII stays hidden everywhere */
  {
    const { ctx, page } = await open('#book=1&also=9');
    const pressed = await page.$$eval('#also [aria-pressed="true"]', b => b.map(x => x.dataset.x));
    assert.deepEqual(pressed, ['9']);
    const people = await codex(page, 'people');
    assert.match(people, /Jyn Erso/);
    assert.doesNotMatch(people, /\bRey\b|Kylo|Ahsoka|Qi’ra|Yoda/);
    const idx = await text(page, '#index');
    assert.match(idx, /Jedha/);
    assert.match(idx, /Mustafar/);
    assert.doesNotMatch(idx, /Jakku|Starkiller|Hoth|Naboo|Christophsis|Corellia/);
    const chron = await text(page, '#track');
    assert.match(chron, /The Force AwakensHidden until you reach it/);
    assert.match(chron, /SoloHidden unless picked under Also watched/);
    assert.match(chron, /Krennic Summons/);
    await page.evaluate(() => window.__atlas.selectWorld('mustafar', true));
    await page.waitForTimeout(400);
    const dos = await text(page, '#dossier');
    assert.match(dos, /Krennic Summons/);
    assert.doesNotMatch(dos, /Anakin|Padmé|Obi-Wan|Corvax/);
    assert.match(page.url(), /also=9/);
    /* toggling the 2008 film adds it, and the link keeps both */
    await page.click('#also [data-x="7"]');
    await page.waitForTimeout(300);
    assert.match(page.url(), /also=7\.9/);
    assert.doesNotMatch(await text(page, '#track'), /The Clone Wars \(2008 film\)Hidden/);
    await page.click('#also [data-x="7"]');
    await page.waitForTimeout(300);
    /* the interrogation sits on Alderaan aboard the station, the Executor's loss at Endor (B03) */
    await page.evaluate(() => window.__atlas.selectWorld('alderaan', true));
    await page.waitForTimeout(400);
    assert.match(await text(page, '#dossier'), /Base Interrogation/);
    if (shots) {
      await page.evaluate(() => window.__atlas.selectWorld(null));
      for (const [w, h] of [
        [3840, 2160],
        [1440, 900],
        [1280, 800],
        [390, 844],
      ]) {
        await page.setViewportSize({ width: w, height: h });
        await page.waitForTimeout(900);
        await page.screenshot({ path: join(shots, `sw-iv-rogue-one-${w}x${h}.png`) });
      }
    }
    /* reload: the link restores the same selection */
    await page.reload();
    await page.waitForFunction(() => window.__atlas && document.querySelector('#also'));
    await page.waitForTimeout(1500);
    assert.deepEqual(await page.$$eval('#also [aria-pressed="true"]', b => b.map(x => x.dataset.x)), ['9']);
    await ctx.close();
  }
  /* 3. a later saga position with a drawn route line, for the screenshots */
  {
    const { ctx, page } = await open('#book=3&also=13');
    const people = await codex(page, 'people');
    assert.match(people, /siblings/);
    assert.doesNotMatch(people, /Rey|Jyn/);
    if (shots) {
      for (const [w, h] of [
        [3840, 2160],
        [1440, 900],
        [1280, 800],
        [390, 844],
      ]) {
        await page.setViewportSize({ width: w, height: h });
        await page.waitForTimeout(900);
        await page.evaluate(() => window.__atlas.flyGalaxy());
        await page.waitForTimeout(2600);
        await page.screenshot({ path: join(shots, `sw-vi-mg-routes-${w}x${h}.png`) });
      }
    }
    await ctx.close();
  }
  const real = errors.filter(e => !/GPU stall|ReadPixels|WebGL/i.test(e));
  assert.deepEqual(real, [], 'console errors');
  console.log('Star Wars atlas browser check passed: default IV view, IV + Rogue One, toggles, link restore.');
} finally {
  await browser.close();
  server.close();
  await rm(root, { recursive: true, force: true });
}
