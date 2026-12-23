import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
let passed = 0;
const ok = (name) => { passed++; console.log('ok -', name); };

class El {
  constructor(tag = 'div') {
    this.tagName = tag; this.children = []; this.listeners = {}; this.attrs = {};
    this.style = {}; this.dataset = {}; this._qs = new Map(); this._text = '';
    this.classList = { _s: new Set(), add(c) { this._s.add(c); }, toggle(c, on) { on ? this._s.add(c) : this._s.delete(c); }, contains(c) { return this._s.has(c); } };
  }
  set textContent(v) { this._text = String(v); this.children = []; }
  get textContent() { return this._text + this.children.map(c => c.textContent || '').join(''); }
  set innerHTML(v) { this._html = String(v); if (!v) this.children = []; }
  get innerHTML() { return this._html || ''; }
  set className(v) { this._className = v; }
  get className() { return this._className || ''; }
  append(...els) { els.forEach(e => this.appendChild(e)); }
  appendChild(e) { this.children.push(e); return e; }
  addEventListener(type, fn) { (this.listeners[type] ||= []).push(fn); }
  setAttribute(k, v) { this.attrs[k] = v; }
  getAttribute(k) { return this.attrs[k] ?? null; }
  querySelector(sel) { if (!this._qs.has(sel)) this._qs.set(sel, new El()); return this._qs.get(sel); }
  querySelectorAll() { return []; }
  focus() {}
  remove() { this.removed = true; }
  requestSubmit() { return this.listeners.submit?.[0]?.({ preventDefault() {} }); }
}
const storage = () => { const m = new Map(); return { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), removeItem: k => m.delete(k) }; };

/* ---- 1. Assistant: blocked sensitive question never reaches fetch,
        neither directly nor inside the next message's history ---- */
{
  const body = new El('body'), head = new El('head');
  const document = {
    body, head, documentElement: { lang: 'en' },
    createElement: t => new El(t), createTextNode: t => ({ textContent: t }),
    addEventListener() {}, querySelector: () => null,
  };
  const calls = [];
  const ctx = {
    console, document, MutationObserver: class { observe() {} },
    AbortSignal, setTimeout, clearTimeout,
    fetch: async (url, init) => { calls.push({ url, body: JSON.parse(init.body) }); return { ok: true, json: async () => ({ answer: 'A safe story idea.' }) }; },
  };
  ctx.window = ctx; ctx.globalThis = ctx;
  vm.createContext(ctx);
  vm.runInContext(read('assets/kids-assistant.js'), ctx);
  const panel = body.children[0];
  const form = panel.querySelector('.fb-ai-form');
  const input = panel.querySelector('.fb-ai-input');
  const messages = panel.querySelector('.fb-ai-messages');
  const submit = async (q) => { input.value = q; await form.listeners.submit[0]({ preventDefault() {} }); };

  await submit('I am 8 and I live at 12 Oak Street');
  assert.equal(calls.length, 0, 'sensitive question must not call fetch');
  assert.ok(!messages.textContent.includes('Oak Street'), 'sensitive text must not be echoed');
  ok('blocked sensitive question: no fetch, not echoed');

  await submit('Tell me a story about a fox');
  assert.equal(calls.length, 1);
  assert.ok(!JSON.stringify(calls[0].body).includes('Oak'), 'history must not contain blocked text');
  assert.ok(!JSON.stringify(calls[0].body.history).includes('8'), 'history must not contain blocked age');
  ok('next ordinary message: history clean of blocked question');

  await submit('Do my homework for me');
  assert.equal(calls.length, 1, 'homework cheat request must stay local');
  await submit('What games can I play?');
  assert.equal(calls.length, 2);
  assert.ok(!JSON.stringify(calls[1].body.history).toLowerCase().includes('homework'));
  ok('guarded homework: local only, absent from later history');

  /* Ordinary AR/EN phrasings for age, address, phone, email, school,
     parents/teacher and password must all stay local too. */
  const blocked = [
    'كنتسمى يوسف', 'أنا يوسف', 'عمري ثمانية', 'عندي 8 سنين', 'عندي ثماني سنوات',
    'أنا في مدرسة النور', 'كنقرا في مدرسة النور', 'في الصف الثالث ابتدائي',
    'قسمي هو الثالث', 'اسم أمي سارة', 'رقمي 0612345678', '0612345678',
    'ساكن حدا السوق', 'كنعيش في المغرب', 'بريدي test@example.com',
    'I am Yusuf', 'I am eight', 'Oak Street 12', 'I go to school in Badalona',
    'My teacher Mrs Sara', 'Password is abc123', 'My mum is Sara',
    'My dad is Mohamed', 'I am in grade 3', 'I live near school',
    'my email is test@example.com',
  ];
  const before = calls.length;
  for (const q of blocked) await submit(q);
  assert.equal(calls.length, before, 'no blocked phrasing may call fetch');
  ok(blocked.length + ' ordinary AR/EN personal phrasings blocked before fetch');

  await submit('Tell me a story about a fox and a school');
  assert.equal(calls.length, before + 1, 'ordinary story question still goes out');
  const sent = JSON.stringify(calls[calls.length - 1].body);
  for (const marker of ['سنين', 'ثمانية', 'مدرسة النور', '0612345678', 'Oak Street', 'Sara', 'abc123', 'grade 3', 'test@example.com'])
    assert.ok(!sent.includes(marker), 'history clean of blocked marker: ' + marker);
  ok('history after blocked phrasings contains none of them');
}

/* ---- 2. Unified GA consent gate: no retroactive pre-consent events ---- */
{
  const byId = new Map();
  const document = {
    currentScript: { getAttribute: () => 'G-TEST' },
    documentElement: { lang: 'en' }, readyState: 'complete',
    head: new El('head'), body: new El('body'),
    createElement: t => new El(t), createTextNode: t => ({ textContent: t }),
    querySelector: () => null, addEventListener() {},
    getElementById: id => { if (id === 'analytics-consent-dialog' && !byId.has(id)) return null; if (!byId.has(id)) byId.set(id, new El()); return byId.get(id); },
  };
  const swRegister = [];
  const ctx = {
    console, document, localStorage: storage(), sessionStorage: storage(),
    location: { hostname: 'aifableforge.site', pathname: '/gifts.html', search: '', hash: '', protocol: 'https:' },
    navigator: { serviceWorker: { register: async (url, opts) => { swRegister.push([url, opts]); return { update: async () => {} }; } } },
    URLSearchParams, Date, fetch: async () => ({ ok: true }),
  };
  ctx.window = ctx; ctx.globalThis = ctx;
  vm.createContext(ctx);
  vm.runInContext(read('assets/consent.js'), ctx);
  assert.equal(ctx.wnwGaEvent('free_sample_click', { gift: 'x' }), false, 'pre-consent event dropped');
  assert.ok(!JSON.stringify(ctx.dataLayer).includes('free_sample_click'), 'pre-consent event not queued');
  ok('GA event before consent dropped, not queued');

  ctx.openAnalyticsConsent();
  byId.get('analytics-consent-yes').onclick(); /* grant later */
  assert.ok(!JSON.stringify(ctx.dataLayer).includes('free_sample_click'), 'no retroactive send after later consent');
  assert.equal(ctx.wnwGaEvent('purchase_click', { book: 'b' }), true, 'post-consent event sent');
  assert.ok(JSON.stringify(ctx.dataLayer).includes('purchase_click'));
  ok('later consent sends only new events, nothing retroactive');

  /* No direct gtag event calls outside the unified gate. */
  const offenders = [];
  for (const p of fs.readdirSync(root, { recursive: true })) {
    const rel = String(p);
    if (!/\.(html|js)$/.test(rel) || rel.startsWith('.git') || rel === 'assets/consent.js' || rel.startsWith('tests')) continue;
    if (/gtag\(['"]event['"]/.test(read(rel))) offenders.push(rel);
  }
  assert.deepEqual(offenders, []);
  ok('all GA events go through wnwGaEvent');

  /* SW registration from consent.js (every page), root-relative. */
  assert.equal(JSON.stringify(swRegister), JSON.stringify([['/sw.js?v=20261223e', { scope: '/', updateViaCache: 'none' }]]));
  ok('consent.js registers /sw.js?v=20261223e for scope /');

  /* Withdrawal: immediate denied update + dropped events; re-grant must
     not duplicate the GA script or config. */
  byId.delete('analytics-consent-dialog'); ctx.openAnalyticsConsent();
  byId.get('analytics-consent-no').onclick();
  assert.equal(ctx.wnwGaEvent('purchase_click', { book: 'b' }), false, 'event after withdrawal dropped');
  assert.ok(JSON.stringify(ctx.dataLayer).includes('denied'), 'consent update denied queued');
  byId.delete('analytics-consent-dialog'); ctx.openAnalyticsConsent();
  byId.get('analytics-consent-yes').onclick();
  const configs = (JSON.stringify(ctx.dataLayer).match(/"config"/g) || []).length;
  assert.equal(configs, 1, 'exactly one GA config after grant/withdraw/re-grant');
  assert.equal(document.head.children.length, 1, 'exactly one GA script element');
  assert.equal(ctx.wnwGaEvent('purchase_click', { book: 'b' }), true, 'events flow again after re-grant');
  ok('consent withdrawal immediate; re-grant has no duplicate GA script/config');

  /* No passport_stamp GA event anywhere; stamps are device-local only. */
  for (const rel of ['reading-passport.html', 'reading-passport-en.html']) {
    assert.ok(!read(rel).includes('passport_stamp'), rel + ': no passport_stamp');
    assert.ok(!/wnwGaEvent|gtag\(/.test(read(rel)), rel + ': stamp sends no GA event');
  }
  /* One click = one purchase_click: kids.js global handler skips the
     book-gift links that fire their own richer inline event. */
  assert.ok(read('assets/kids.js').includes("classList.contains('book-gift-link')"),
    'kids.js skips book-gift-link (inline handler owns that event)');
  for (const rel of ['gifts.html', 'parents.html'])
    assert.ok(read(rel).includes("wnwGaEvent('purchase_click'"), rel + ' inline purchase_click present');
  ok('no passport_stamp event; book-gift purchase_click cannot double-fire');
}

/* ---- 3. Privacy wording: precautionary, no absolute promise ---- */
{
  const privacy = read('privacy.html');
  const assistant = read('assets/kids-assistant.js');
  for (const s of [privacy, assistant]) {
    assert.ok(!s.includes('are handled locally and are not sent'), 'no absolute EN promise');
    assert.ok(!s.includes('تُعالج محلياً ولا تُرسل'), 'no absolute AR promise');
  }
  assert.ok(privacy.includes('not a complete guarantee') || privacy.includes('cannot guarantee'));
  assert.ok(privacy.includes('ليست ضماناً كاملاً'));
  assert.ok(assistant.includes('not a complete guarantee'));
  ok('privacy policy states precautionary filters, no absolute promise');
}

/* ---- 4. SW fresh install: precache complete, offline match ignores ?v= ---- */
{
  const handlers = {};
  const store = new Map();
  const key = (u, ignore) => { const url = new URL(u, 'https://aifableforge.site/'); return ignore ? url.origin + url.pathname : url.href; };
  const deleted = [];
  const cache = {
    add: async (u) => { assert.ok(fs.existsSync(path.join(root, u.split('?')[0])), 'precache file exists: ' + u); store.set(key(u), { url: u, ok: true }); },
    put: async (req, res) => store.set(key(req.url || req), res),
    match: async (req, opts = {}) => { const want = key(req.url || req, opts.ignoreSearch); for (const [k, v] of store) if (key(k, opts.ignoreSearch) === want) return v; return undefined; },
  };
  const ctx = {
    console, URL, Response,
    caches: { open: async () => cache, keys: async () => ['aff-v41', 'aff-v42'], delete: async (k) => { deleted.push(k); return true; },
              match: (req, opts) => cache.match(req, opts) },
    fetch: async () => { throw new Error('offline'); },
  };
  ctx.self = ctx; ctx.globalThis = ctx;
  ctx.location = { origin: 'https://aifableforge.site' };
  ctx.addEventListener = (type, fn) => { handlers[type] = fn; };
  ctx.skipWaiting = async () => {}; ctx.clients = { claim: async () => {} };
  vm.createContext(ctx);
  vm.runInContext(read('sw.js'), ctx);
  let installed; handlers.install({ waitUntil: p => { installed = p; } });
  await installed;
  assert.ok(store.size >= 50, 'precache populated on fresh install: ' + store.size);
  ok('SW fresh install precaches ' + store.size + ' files, all present');

  /* Exact versioned URLs the pages reference are the ones precached. */
  for (const u of ['assets/kids.js?v=20261223e', 'assets/consent.js?v=20261223e',
                   'assets/kids-assistant.js?v=20261223e', 'assets/kids.css?v=20261223e',
                   'assets/article.js?v=20261223e', 'assets/article.css?v=20261223e'])
    assert.ok([...store.values()].some(v => v.url === u), 'precache exact version: ' + u);
  let activated; handlers.activate({ waitUntil: p => { activated = p; } });
  await activated;
  assert.deepEqual(deleted, ['aff-v41'], 'old cache version deleted on activate');
  ok('SW precache versions exact; old aff-v41 cache deleted');

  /* Every page references one unified asset version and loads consent.js
     (which registers the SW), including gifts/ and passport pages. */
  const htmlFiles = [];
  for (const p of fs.readdirSync(root, { recursive: true })) {
    const rel = String(p);
    if (rel.endsWith('.html') && !rel.startsWith('.git')) htmlFiles.push(rel);
  }
  assert.ok(htmlFiles.length >= 44, 'html inventory: ' + htmlFiles.length);
  for (const rel of htmlFiles) {
    const t = read(rel);
    assert.ok(t.includes('consent.js?v=20261223e'), rel + ' loads consent.js?v=20261223e');
    for (const m of t.matchAll(/assets\/(?:consent|kids-assistant|kids)\.js\?v=([\w-]+)/g))
      assert.equal(m[1], '20261223e', rel + ' unified script version');
    for (const m of t.matchAll(/assets\/(?:kids|article)\.css\?v=([\w-]+)/g))
      assert.equal(m[1], '20261223e', rel + ' unified style version');
  }
  ok(htmlFiles.length + ' pages: unified ?v=20261223e, consent.js on every page');

  const offlineGet = async (url, mode = 'cors') => {
    let result; handlers.fetch({ request: { method: 'GET', url, mode }, respondWith: p => { result = p; } });
    return result;
  };
  const a = await offlineGet('https://aifableforge.site/assets/kids-assistant.js?v=20261223a');
  assert.ok(a && a.url.includes('kids-assistant'), 'old ?v= assistant served offline');
  const c = await offlineGet('https://aifableforge.site/assets/consent.js');
  assert.ok(c && c.url.includes('consent'), 'unversioned consent served offline');
  const page = await offlineGet('https://aifableforge.site/stories.html', 'navigate');
  assert.ok(page && page.url.includes('stories'), 'precached page served offline');
  ok('SW offline: versioned/unversioned scripts and pages match precache');
}

console.log(`\n${passed}/${passed} fable-gaps tests passed`);
