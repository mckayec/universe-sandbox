// Browser check of chapter-level reading gates (PACK_FORMAT 22 + gate.js chapter helpers) on the Wheel of Time
// preview, intake requirement WOT-EOTW-09: for every reveal (1/6, 1/8, 1/12, 1/23, 1/52 and the finished-book
// opt-in glossary) set reader progress just before and just after it, then downgrade, and check every surface the
// card layout has: listed text, place cards, the Chronicle, journeys, the Reference tabs (tab names and the
// "more" notes, the layout's only counts), title/aria-label attributes and direct links. The card layout has no
// search box; the whole DOM text plus attributes stands in for "anything a reader or screen reader can reach".
// Run after `pnpm build`: `node tests/atlas-chapter-gates.mjs`. Env: CHROME_PATH, SCREENSHOTS=dir.
import { createReadStream, existsSync, statSync } from 'node:fs';
import { cp, mkdtemp, rm } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright';

const SUB = '/universe-sandbox/';
const dist = new URL('../dist/', import.meta.url).pathname;
if (!existsSync(join(dist, 'index.html'))) {
  console.error('atlas-chapter-gates: dist/ not found. Run `pnpm build` first.');
  process.exit(2);
}
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
const root = await mkdtemp(join(tmpdir(), 'gl-chg-'));
await cp(dist, join(root, SUB), { recursive: true });
const server = createServer((req, res) => {
  let p = normalize(join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
  if (!p.startsWith(root)) return res.writeHead(403).end();
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
  if (!existsSync(p)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' });
  createReadStream(p).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}${SUB}atlas/?pack=wheel-of-time`;

/* reveal → strings that must be absent before and present after (in some tab) */
const REVEALS = [
  { pos: '1ch6', before: '1ch5', tab: 'chron', text: ['The rider again', 'Trollocs'] },
  { pos: '1ch8', before: '1ch7', tab: 'codex', cx: 'connections', text: ['Lan identifies the rider'] },
  { pos: '1ch12', before: '1ch11', tab: 'codex', cx: 'one-power', text: ['Saidin and saidar', 'Egwene’s lesson'] },
  { pos: '1ch23', before: '1ch22', tab: 'codex', cx: 'wolves', text: ['Elyas and the wolves', 'Perrin senses Burn'] },
  { pos: '1ch52', before: '1ch51', tab: 'codex', cx: 'eye-finds', text: ['Horn of Valere', 'Rand’s conclusion'] },
];
/* every gated string, with the position from which it may appear */
const GATED = [
  ['Lenn', 4],
  ['Thom', 4],
  ['The rider again', 6],
  ['Trollocs', 6],
  ['Lan identifies', 8],
  ['Myrddraal', 8],
  ['myrddraal', 8],
  ['Saidin', 12],
  ['Egwene’s lesson', 12],
  ['Elyas', 23],
  ['Burn', 23],
  ['Horn of Valere', 52],
  ['Dragon banner', 52],
  ['Broken seal', 52],
  ['seven seals', 52],
  ['summon dead heroes', 52],
  ['Dark One', 52],
  ['Five Powers', 99],
  ['Angreal', 99],
  ['Calendar key', 99],
  ['Ba’alzamon', 99],
  ['Gentling', 99],
  ['flow of the One Power', 99],
];
const chOf = tok => (tok === '1' ? 54 : Number(tok.split('ch')[1]));

const errs = [];
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
  args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'],
});
const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
const tab = await ctx.newPage();
tab.on('pageerror', e => errs.push('pageerror: ' + e.message));
tab.on('console', m => m.type() === 'error' && errs.push('console: ' + m.text()));

/* everything reachable on every tab at the current progress: visible text plus title/aria-label/alt attributes */
async function harvest() {
  const out = [];
  for (const t of ['places', 'chron', 'journeys', 'codex', 'about']) {
    await tab.click(`#tabs [data-tab="${t}"]`);
    const cx = t === 'codex' ? await tab.$$eval('[data-cx]', b => b.map(x => x.dataset.cx)) : [null];
    for (const c of cx.length ? cx : [null]) {
      if (c) await tab.click(`[data-cx="${c}"]`);
      if (t === 'places') {
        const nodes = await tab.$$eval('.ca-node', b => b.map(x => x.dataset.place));
        for (const n of nodes) {
          await tab.click(`.ca-node[data-place="${n}"]`);
          out.push(await snap());
        }
      }
      out.push(await snap());
    }
  }
  return out.join('\n');
}
const snap = () =>
  tab.evaluate(() => {
    const attrs = [...document.querySelectorAll('[title],[aria-label],[alt]')].map(e =>
      ['title', 'aria-label', 'alt'].map(a => e.getAttribute(a) || '').join(' '),
    );
    return document.body.innerText + '\n' + attrs.join('\n') + '\n' + document.title + '\n' + location.hash;
  });
async function setProgress(tok) {
  await tab.selectOption('#progressSel', tok);
  await tab.waitForTimeout(50);
}
function checkLeaks(txt, tok, label) {
  const ch = chOf(tok);
  for (const [s, from] of GATED) {
    const has = txt.includes(s);
    if (from > ch && has)
      errs.push(`${label} ${tok}: "${s}" leaked (opens at ${from === 99 ? 'book end' : 'ch ' + from})`);
  }
}

try {
  await tab.goto(base, { waitUntil: 'load' });
  await tab.evaluate(() => localStorage.clear());
  await tab.reload({ waitUntil: 'load' });
  await tab.waitForSelector('#gateSel');
  if ((await tab.$$('.ca-node')).length) errs.push('places listed before a chapter was chosen');
  checkLeaks(await snap(), '1ch1', 'chooser');
  await tab.selectOption('#gateSel', '1ch1');
  await tab.waitForSelector('.ca-node');
  const at1 = await harvest();
  checkLeaks(at1, '1ch1', 'ch1');
  if (!at1.includes('an unidentified rider')) errs.push('ch1: unidentified rider label missing');
  if (!at1.includes('Winespring Inn')) errs.push('ch1: Winespring Inn missing');

  for (const R of REVEALS) {
    await setProgress(R.before);
    const pre = await harvest();
    checkLeaks(pre, R.before, 'before');
    for (const s of R.text) if (pre.includes(s)) errs.push(`before ${R.pos}: "${s}" visible at ${R.before}`);
    await setProgress(R.pos);
    const post = await harvest();
    checkLeaks(post, R.pos, 'after');
    for (const s of R.text) if (!post.includes(s)) errs.push(`after ${R.pos}: "${s}" missing`);
    // direct link past the gate, from a reader stored just before it: must not open, must not raise progress
    await setProgress(R.before);
    const link = `${base}#book=${R.pos}&tab=${R.tab}${R.cx ? '&cx=' + R.cx : ''}`;
    await tab.goto(link, { waitUntil: 'load' });
    await tab.reload({ waitUntil: 'load' });
    await tab.waitForSelector('#progressSel');
    const val = await tab.$eval('#progressSel', s => s.value);
    if (val !== R.before) errs.push(`link to ${R.pos} raised progress from ${R.before} to ${val}`);
    checkLeaks(await snap(), R.before, 'link');
    // downgrade after the reveal removes it again
    await setProgress(R.pos);
    await setProgress(R.before);
    checkLeaks(await harvest(), R.before, 'downgrade');
  }

  // the rider's three evidence states, 7 → 8 → 6 → 1 (addendum §6 and Q1)
  await setProgress('1ch7');
  let t = await harvest();
  if (/myrddraal/i.test(t)) errs.push('ch7: Myrddraal identification visible');
  await setProgress('1ch8');
  t = await harvest();
  if (!t.includes('Lan identifies the rider') || !t.includes('The rider with Trollocs')) errs.push('ch8 rider states');
  if (!t.includes('the rider he saw was a Myrddraal')) errs.push('ch8: Lan’s Myrddraal identification missing');
  await setProgress('1ch6');
  t = await harvest();
  if (t.includes('Lan identifies') || !t.includes('The rider with Trollocs')) errs.push('8→6 downgrade wrong');
  await setProgress('1ch1');
  t = await harvest();
  if (t.includes('Trollocs') || !t.includes('an unidentified rider')) errs.push('6→1 downgrade wrong');
  if (/myrddraal/i.test(t)) errs.push('6→1: Myrddraal still visible');

  // WCB-1: downgrading while a locked category is selected must drop it from the address at once
  for (const [pos, cx] of [
    ['1ch52', 'eye-finds'],
    ['1ch23', 'wolves'],
  ]) {
    await setProgress(pos);
    await tab.click('#tabs [data-tab="codex"]');
    await tab.click(`[data-cx="${cx}"]`);
    if (!(await tab.evaluate(() => location.hash)).includes('cx=' + cx)) errs.push(`${cx}: not in address at ${pos}`);
    await setProgress('1ch1');
    const h = await tab.evaluate(() => location.hash);
    if (h.includes(cx)) errs.push(`${cx}: locked category kept in address after downgrade (${h})`);
    checkLeaks(await snap(), '1ch1', `${cx} downgrade`);
  }

  // glossary: never before the finished book; at the finished book only on request; gone again after a downgrade
  await setProgress('1ch53');
  t = await harvest();
  await tab.click('#tabs [data-tab="codex"]');
  if (await tab.$('[data-cx="glossary"]')) errs.push('glossary tab offered before the book is finished');
  checkLeaks(t, '1ch53', 'ch53');
  await setProgress('1');
  await tab.click('#tabs [data-tab="codex"]');
  await tab.click('[data-cx="glossary"]');
  let g = await snap();
  if (g.includes('Calendar key')) errs.push('glossary entries shown without opting in');
  if (g.includes('More appears')) errs.push('glossary "more" note counts hidden entries before opt-in');
  await tab.click('[data-optin="glossary"]');
  g = await snap();
  for (const s of [
    'Five Powers',
    'Angreal',
    'Calendar key',
    'Ba’alzamon',
    'Trolloc name for the Dark One',
    'Channel',
    'Gentling',
  ])
    if (!g.includes(s)) errs.push(`glossary: ${s} missing after opt-in`);
  if (process.env.SCREENSHOTS) await tab.screenshot({ path: join(process.env.SCREENSHOTS, 'wot-glossary-1280.png') });
  await setProgress('1ch52');
  {
    const h = await tab.evaluate(() => location.hash);
    if (h.includes('glossary')) errs.push(`glossary kept in address after downgrade (${h})`);
  }
  checkLeaks(await snap(), '1ch52', 'glossary immediate downgrade');
  // consent resets: back at the finished book the glossary needs a fresh opt-in
  await setProgress('1');
  await tab.click('#tabs [data-tab="codex"]');
  await tab.click('[data-cx="glossary"]');
  if ((await snap()).includes('Calendar key')) errs.push('glossary consent survived a downgrade');
  await setProgress('1ch52');
  t = await harvest();
  checkLeaks(t, '1ch52', 'glossary downgrade');
  // a direct link to the glossary for a ch-52 reader stays closed
  await tab.goto(`${base}#book=1&tab=codex&cx=glossary`, { waitUntil: 'load' });
  await tab.reload({ waitUntil: 'load' });
  await tab.waitForSelector('#progressSel');
  checkLeaks(await snap(), '1ch52', 'glossary link');
  // the Great Hunt preview is never offered
  if (await tab.$('#progressSel optgroup[label="The Great Hunt"]')) errs.push('book 2 offered');
} catch (e) {
  errs.push('exception: ' + e.message);
} finally {
  await browser.close();
  server.close();
  await rm(root, { recursive: true, force: true });
}
if (errs.length) {
  console.error('atlas-chapter-gates: FAIL\n  ' + errs.join('\n  '));
  process.exit(1);
}
console.log('atlas-chapter-gates: ok (5 reveals before/after, links, downgrades, opt-in glossary)');
