// Browser smoke test of every standalone page, served the way GitHub Pages serves them: under a /universe-sandbox/
// subpath. Run after `pnpm build`: `node tests/standalone-pages.mjs`.
//
// For each page, at desktop (1440x900) and phone (390x844) sizes, it fails on:
//   - uncaught page errors and console errors (WebGL driver performance chatter is ignored);
//   - any same-origin response >= 400 (a missing file), except the browser's automatic /favicon.ico probe;
//   - any request to another host (no CDNs, fonts or trackers: the site must work offline and keep visitors private);
//   - a missing or wrongly targeted "← Gravity Lab" link;
//   - header buttons pushed past the right edge of the window (atlas packs at 1024/1280/1440).
// Env: CHROME_PATH to use a specific Chromium; SCREENSHOTS=dir to save a screenshot of each page.
import assert from 'node:assert/strict';
import { createReadStream, existsSync, mkdirSync, statSync } from 'node:fs';
import { cp, mkdtemp, rm } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright';

const SUB = '/universe-sandbox/';
const dist = new URL('../dist/', import.meta.url).pathname;
if (!existsSync(join(dist, 'index.html'))) {
  console.error('standalone-pages: dist/ not found. Run `pnpm build` first.');
  process.exit(2);
}

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};

// Copy dist under a subpath folder, like the deployed site, and serve the parent folder.
const root = await mkdtemp(join(tmpdir(), 'gl-pages-'));
await cp(dist, join(root, SUB), { recursive: true });
const server = createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  let path = normalize(join(root, decodeURIComponent(url.pathname)));
  if (!path.startsWith(root)) {
    res.writeHead(403).end();
    return;
  }
  if (existsSync(path) && statSync(path).isDirectory()) path = join(path, 'index.html');
  if (!existsSync(path)) {
    res.writeHead(404).end('not found');
    return;
  }
  res.writeHead(200, { 'content-type': TYPES[extname(path)] || 'application/octet-stream' });
  createReadStream(path).pipe(res);
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;
const base = origin + SUB;

const PACKS = [
  'sun-eater',
  'hyperion',
  'expanse',
  'foundation',
  'dune',
  'cosmere',
  'abrahamic-world-religions',
  'christian-apocrypha',
  'narnia',
  'lds-standard-works',
  'hierarchy',
  'wheel-of-time',
  'lord-of-the-rings',
  'throne-of-glass',
  'harry-potter',
  'star-wars',
  'dungeon-crawler-carl',
];
/* Atlases whose pack opens straight onto a planet surface (PACK_FORMAT 20.4 `start`). Under software WebGL
   (SwiftShader on CI) the first surface frames take tens of seconds of GPU work, and the page's main thread
   waits on them before it can report the header, so these get a longer readiness budget. On a real GPU the
   same frames take milliseconds. */
const SURFACE_START = new Set(['lds-standard-works']);
/* Extra per-pack interaction checks; each returns a list of problems.
   INT850-1: a Chronicle event's reference-card link opens the Codex on that card (a non-first card): the card has its
   cx-<id> element id and the "hl" highlight, and only the Codex body scrolls to it. */
async function refCardJump(tab) {
  const r = await tab.evaluate(() => {
    const ev = document.querySelector('[data-ev="che-1054"]');
    if (!ev) return { err: 'no Chronicle event che-1054' };
    ev.click();
    const btn = document.querySelector('[data-cx="chp-constantinople"]');
    if (!btn) return { err: 'no reference-card link to chp-constantinople' };
    const pageY = document.scrollingElement.scrollTop;
    btn.click();
    const body = document.querySelector('#cxBody');
    const el = document.getElementById('cx-chp-constantinople');
    const items = [...body.querySelectorAll('.cx-item')];
    const out = {
      open: !document.querySelector('#codex').hidden,
      index: el ? items.indexOf(el) : -1,
      hl: [...body.querySelectorAll('.cx-item.hl')].map(e => e.id),
      top: el ? Math.round(el.getBoundingClientRect().top - body.getBoundingClientRect().top) : null,
      bodyScroll: body.scrollTop,
      pageMoved: document.scrollingElement.scrollTop !== pageY,
    };
    document.querySelector('#cxClose').click();
    return out;
  });
  if (r.err) return [r.err];
  const errs = [];
  if (!r.open) errs.push('reference-card link did not open the Codex');
  if (r.index < 1) errs.push(`reference card cx-chp-constantinople not found as a non-first card (index ${r.index})`);
  if (r.hl.join() !== 'cx-chp-constantinople') errs.push(`highlighted cards: [${r.hl.join(', ')}]`);
  if (!(r.bodyScroll > 0) || r.top == null || r.top < 0 || r.top > 40)
    errs.push(`Codex body not scrolled to the card (scrollTop ${r.bodyScroll}, card top ${r.top})`);
  if (r.pageMoved) errs.push('the page itself scrolled');
  return errs;
}
const PAGE_CHECKS = { 'abrahamic-world-religions': refCardJump };
const PAGES = [
  { path: 'atlas/', ready: '#chooser', back: '#chooser .gl-home' },
  ...PACKS.map(id => ({
    path: `atlas/?pack=${id}`,
    ready: '#app .top',
    back: '.top .gl-home',
    header: true,
    wait: 2500,
    readyTimeout: SURFACE_START.has(id) ? 240000 : 60000,
    check: PAGE_CHECKS[id],
  })),
  { path: 'atlas/?pack=nope', ready: '#chooser', back: '#chooser .gl-home' },
  { path: 'atlas/society.html', ready: '#app .top', back: '.top .gl-home', wait: 4000 },
  { path: 'atlas/solar.html', ready: '#app .top', back: '.top .gl-home', wait: 4000 },
  { path: 'powers/', ready: '#readout', back: '#readout .gl-home', wait: 3000 },
  { path: 'exoplanets/', ready: '#app .top', back: '.top .gl-home', wait: 3000 },
];
const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
];
// "Failed to load resource" carries no URL; the response handler reports every failed same-origin file with its URL.
const IGNORE_CONSOLE = [
  /GL Driver Message/i,
  /GPU stall due to ReadPixels/i,
  /Automatic fallback to software WebGL/i,
  /^Failed to load resource/i,
];
const shotsDir = process.env.SCREENSHOTS;
if (shotsDir) mkdirSync(shotsDir, { recursive: true });

const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH) ? process.env.CHROME_PATH : undefined,
  args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'],
});

const failures = [];
/* Pages that open straight onto a planet surface (the LDS atlas starts on Earth) leave software WebGL
   (SwiftShader, as on CI) busy for a while after their context closes, and the browser's compositor then
   refuses the next page's first capture with "Unable to capture screenshot". That is a property of the
   shared software GPU process, not of the page being captured, so retry the capture briefly; any other
   error, or a capture that keeps failing, still fails the check. */
async function screenshot(tab, path) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await tab.screenshot({ path });
    } catch (e) {
      if (attempt >= 4 || !/Unable to capture screenshot/.test(e.message)) throw e;
      await tab.waitForTimeout(3000);
    }
  }
}
async function visit(page, vp) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    isMobile: !!vp.isMobile,
    hasTouch: !!vp.hasTouch,
    deviceScaleFactor: vp.deviceScaleFactor || 1,
    serviceWorkers: 'block',
  });
  const tab = await context.newPage();
  const errs = [];
  const tag = `${page.path} @${vp.name}`;
  tab.on('pageerror', e => errs.push(`pageerror: ${e.message}`));
  tab.on('console', m => {
    if (m.type() === 'error' && !IGNORE_CONSOLE.some(re => re.test(m.text()))) errs.push(`console: ${m.text()}`);
  });
  tab.on('request', r => {
    const u = r.url();
    if (/^(data|blob|about|chrome-extension):/.test(u)) return;
    if (!u.startsWith(origin)) errs.push(`third-party request: ${u}`);
  });
  tab.on('response', r => {
    const u = r.url();
    if (u.startsWith(origin) && r.status() >= 400 && new URL(u).pathname !== '/favicon.ico')
      errs.push(`HTTP ${r.status()}: ${u.slice(origin.length)}`);
  });
  tab.on('requestfailed', r => {
    const u = r.url();
    if (u.startsWith(origin) && !/ERR_ABORTED/.test(r.failure()?.errorText || '')) errs.push(`request failed: ${u}`);
  });
  try {
    await tab.goto(base + page.path, { waitUntil: 'load', timeout: 90000 });
    await tab.waitForSelector(page.ready, { timeout: page.readyTimeout || 60000 });
    await tab.waitForTimeout(page.wait || 1200);
    // back link: visible and resolving to the sandbox root under the subpath
    const href = await tab.$eval(page.back, a => a.href).catch(() => null);
    if (!href) errs.push(`no "← Gravity Lab" link (${page.back})`);
    else if (href !== base) errs.push(`back link goes to ${href}, expected ${base}`);
    const visible = await tab.isVisible(page.back).catch(() => false);
    if (!visible) errs.push('back link is not visible');
    // world-only packs with a reading gate (PACK_FORMAT 6.1): a fresh visitor, even one following a link with
    // #book=, sees the chooser and no place until a book is chosen
    if (page.path === 'atlas/?pack=hierarchy') {
      if (!(await tab.$('.ca-gate'))) errs.push('reading-gate chooser not shown to a fresh visitor');
      if ((await tab.$$('.ca-node')).length) errs.push('places listed before a book was chosen');
      if (await tab.$('#books [data-b="0"]')) errs.push('"All" offered although the pack disables it');
      await tab.goto(base + page.path + '#book=2&place=obiteum', { waitUntil: 'load' });
      await tab.reload({ waitUntil: 'load' });
      await tab
        .waitForSelector('.ca-gate', { timeout: 10000 })
        .catch(() => errs.push('#book=2 link skipped the chooser'));
      await tab.click('.ca-gate-b[data-b="1"]');
      const listed = await tab.$$eval('.ca-node span', a => a.map(x => x.textContent));
      if (listed.includes('Obiteum') || listed.includes('Res')) errs.push('book-2 world listed at book 1');
      if (!listed.includes('Letens Prison')) errs.push('book-1 places missing at book 1');
    }
    // chapter-gated packs (gate.js chapter helpers): a fresh visitor, even via a #book= link, picks a chapter first;
    // tests/atlas-chapter-gates.mjs covers every reveal, link and downgrade
    if (page.path === 'atlas/?pack=wheel-of-time') {
      if (!(await tab.$('#gateSel'))) errs.push('chapter chooser not shown to a fresh visitor');
      if ((await tab.$$('.ca-node')).length) errs.push('places listed before a chapter was chosen');
      await tab.selectOption('#gateSel', '1ch1');
      const listed = await tab.$$eval('.ca-node span', a => a.map(x => x.textContent));
      if (!listed.includes('Winespring Inn')) errs.push('chapter 1 places missing at chapter 1');
    }
    if (page.path === 'atlas/?pack=dungeon-crawler-carl') {
      if (!(await tab.$('#gateSel'))) errs.push('chapter chooser not shown to a fresh visitor');
      if ((await tab.$$('.ca-node')).length) errs.push('places listed before a chapter was chosen');
      await tab.selectOption('#gateSel', '1ch1');
      const listed = await tab.$$eval('.ca-node span', a => a.map(x => x.textContent));
      if (!listed.includes('Surface entrance')) errs.push('chapter 1 surface marker missing at chapter 1');
      if (listed.includes('Entry threshold')) errs.push('chapter 2 threshold listed at chapter 1');
    }
    // no notice overlay (three.js missing, WebGL lost) should be up
    if (await tab.$('.gl-notice')) errs.push('an error notice is showing');
    if (await tab.$('.atlas-fail')) errs.push('the atlas failure panel is showing');
    // no horizontal page scroll
    const sw = await tab.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (sw > 1) errs.push(`page scrolls horizontally by ${sw}px`);
    if (shotsDir) await screenshot(tab, join(shotsDir, `${page.path.replace(/[^\w-]+/g, '_')}-${vp.name}.png`));
    if (page.check) errs.push(...(await page.check(tab)));
    // header must never be clipped at laptop widths
    if (page.header && vp.name === 'desktop') {
      for (const w of [1440, 1280, 1024]) {
        await tab.setViewportSize({ width: w, height: 800 });
        await tab.waitForTimeout(400);
        const clipped = await tab.evaluate(() =>
          [...document.querySelectorAll('.top button, .top a')]
            .filter(b => b.offsetParent !== null)
            .filter(b => {
              const r = b.getBoundingClientRect();
              return r.right > innerWidth + 0.5 || r.left < -0.5;
            })
            .map(b => b.textContent.trim() || b.id),
        );
        if (clipped.length) errs.push(`header clipped at ${w}px: ${clipped.join(', ')}`);
      }
    }
  } catch (e) {
    errs.push(`navigation: ${e.message.split('\n')[0]}`);
  }
  await context.close();
  if (errs.length) failures.push(`${tag}\n    ${errs.join('\n    ')}`);
  console.log(`${errs.length ? 'FAIL' : 'ok  '} ${tag}`);
}

try {
  for (const vp of VIEWPORTS) for (const page of PAGES) await visit(page, vp);
} finally {
  await browser.close();
  server.close();
  await rm(root, { recursive: true, force: true });
}

if (failures.length) {
  console.error(`\n${failures.length} page check(s) failed:\n  ${failures.join('\n  ')}`);
  process.exit(1);
}
assert.ok(true);
console.log(`Standalone pages passed under ${SUB}: ${PAGES.length} pages x ${VIEWPORTS.length} viewports.`);
