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
  let gateMode = 'wrong'; /* parent-gate prompt: wrong | right | cancel */
  const ctx = {
    console, document, MutationObserver: class { observe() {} },
    AbortSignal, setTimeout, clearTimeout,
    localStorage: storage(),
    CustomEvent: class { constructor(type, init) { this.type = type; this.detail = init?.detail; } },
    addEventListener() {}, dispatchEvent() { return true; },
    prompt: (msg) => {
      if (gateMode === 'cancel') return null;
      const m = String(msg).match(/(\d+)\s*×\s*(\d+)/);
      return gateMode === 'right' && m ? String(Number(m[1]) * Number(m[2])) : '1';
    },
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

  /* Parent gate: external AI is OFF by default. An ordinary question
     stays local, and a failed/cancelled gate changes nothing. */
  await submit('Tell me a story about a fox');
  assert.equal(calls.length, 0, 'default local-only: ordinary question must not call fetch');
  const modeBtn = panel.querySelector('.fb-ai-mode');
  gateMode = 'wrong'; modeBtn.listeners.click[0]();
  gateMode = 'cancel'; modeBtn.listeners.click[0]();
  await submit('Tell me a story about a fox');
  assert.equal(calls.length, 0, 'failed/cancelled parent gate: still local-only');
  ok('parent gate: default local-only, wrong/cancelled gate enables nothing');

  gateMode = 'right'; modeBtn.listeners.click[0]();
  assert.equal(ctx.affAiMode(), 'external', 'correct parent gate enables external AI');
  await submit('Tell me a story about a fox');
  assert.equal(calls.length, 1);
  assert.deepEqual(calls[0].body.history, [], 'no chat history is sent, ever');
  assert.ok(!JSON.stringify(calls[0].body).includes('Oak'), 'request must not contain blocked text');
  ok('parent gate passed: question alone sent, history empty, blocked text absent');

  await submit('Do my homework for me');
  assert.equal(calls.length, 1, 'homework cheat request must stay local');
  await submit('What games can I play?');
  assert.equal(calls.length, 2);
  assert.deepEqual(calls[1].body.history, [], 'later request still carries no history');
  ok('guarded homework: local only, absent from later requests');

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
    /* Relative/friend + name, either script. */
    'أختي Emma', 'أختي سارة', 'صديقي يوسف', 'أخي عمره 8', 'ابنتي ليلى',
    'My sister Emma', 'my friend Yusuf', "I'm Emma", 'My brother is Omar',
  ];
  const before = calls.length;
  for (const q of blocked) await submit(q);
  assert.equal(calls.length, before, 'no blocked phrasing may call fetch');
  ok(blocked.length + ' ordinary AR/EN personal phrasings blocked before fetch');

  await submit('Tell me a story about a fox and a school');
  assert.equal(calls.length, before + 1, 'ordinary story question still goes out');
  const sent = JSON.stringify(calls[calls.length - 1].body);
  for (const marker of ['سنين', 'ثمانية', 'مدرسة النور', '0612345678', 'Oak Street', 'Sara', 'abc123', 'grade 3', 'test@example.com', 'Emma', 'سارة', 'يوسف', 'Omar'])
    assert.ok(!sent.includes(marker), 'request clean of blocked marker: ' + marker);
  assert.deepEqual(calls[calls.length - 1].body.history, [], 'no history names can ride along');
  ok('request after blocked phrasings contains none of them, history empty');

  /* Ordinary relation sentences without a name are not blocked. */
  await submit('أختي تحب القصص، شنو نقرأ اليوم؟');
  await submit('My sister is happy, tell me a story');
  assert.equal(calls.length, before + 3, 'relation without a name stays an ordinary question');
  ok('أختي تحب القصص / my sister is happy: not blocked');

  /* Turning external AI back off needs no gate and is immediate. */
  gateMode = 'cancel'; modeBtn.listeners.click[0]();
  assert.equal(ctx.affAiMode(), 'local');
  await submit('Tell me a story about a fox');
  assert.equal(calls.length, before + 3, 'back to local-only: no fetch');
  ok('parent turns external AI off without a gate: local-only again');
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
  let gateMode = 'wrong';
  const ctx = {
    console, document, localStorage: storage(), sessionStorage: storage(),
    CustomEvent: class { constructor(type, init) { this.type = type; this.detail = init?.detail; } },
    dispatchEvent() { return true; },
    prompt: (msg) => {
      if (gateMode === 'cancel') return null;
      const m = String(msg).match(/(\d+)\s*×\s*(\d+)/);
      return gateMode === 'right' && m ? String(Number(m[1]) * Number(m[2])) : '1';
    },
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

  /* SW registration from consent.js (every page), root-relative, at the
     version consent.js itself declares (no stale hardcoded version). */
  const swVersion = read('assets/consent.js').match(/\/sw\.js\?v=([\w-]+)/)[1];
  assert.equal(JSON.stringify(swRegister), JSON.stringify([['/sw.js?v=' + swVersion, { scope: '/', updateViaCache: 'none' }]]));
  ok('consent.js registers /sw.js?v=' + swVersion + ' for scope /');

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
  assert.equal(document.head.children.filter(e => String(e.src || '').includes('googletagmanager')).length, 1, 'exactly one GA script element (cookieless beacon aside)');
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

  /* Exactly one lead event: qualify_lead only, once per session. */
  assert.equal(ctx.wnwQualifyLead('email_signup', 'parent_confirmed_consented_signup'), true);
  assert.equal(ctx.wnwQualifyLead('email_signup', 'parent_confirmed_consented_signup'), false, 'second lead in session deduped');
  const layer = JSON.stringify(ctx.dataLayer);
  assert.equal((layer.match(/qualify_lead/g) || []).length, 1, 'one qualify_lead in dataLayer');
  assert.ok(!layer.includes('generate' + '_lead'), 'no second lead event fired');
  const leadOffenders = [];
  for (const p of fs.readdirSync(root, { recursive: true })) {
    const rel = String(p);
    if (!/\.(html|js)$/.test(rel) || rel.startsWith('.git') || rel.startsWith('tests')) continue;
    if (read(rel).includes('generate' + '_lead')) leadOffenders.push(rel);
  }
  assert.deepEqual(leadOffenders, [], 'no generate_lead anywhere in site code');
  ok('single lead event: qualify_lead once per session, no other lead event');

  /* Parent gate in the privacy dialog too: wrong answer stays local,
     correct answer enables, turning off needs no gate. */
  byId.delete('analytics-consent-dialog'); ctx.openAnalyticsConsent();
  const aiBtn = byId.get('aff-ai-toggle');
  gateMode = 'wrong'; aiBtn.onclick();
  assert.notEqual(ctx.localStorage.getItem('aff-ai-mode'), 'external', 'wrong gate: stays local');
  gateMode = 'right'; aiBtn.onclick();
  assert.equal(ctx.localStorage.getItem('aff-ai-mode'), 'external', 'correct gate: external enabled');
  gateMode = 'cancel'; aiBtn.onclick();
  assert.equal(ctx.localStorage.getItem('aff-ai-mode'), 'local', 'turning off needs no gate');
  ok('privacy-dialog parent gate: wrong stays local, right enables, off is free');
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
  for (const rel of ['privacy.html', 'parents.html', 'assets/kids-assistant.js', 'assets/consent.js', 'assets/kids.js']) {
    const t = read(rel);
    assert.ok(!t.includes('last 6') && !t.includes('آخر 6'), rel + ': no stale last-6 history claim');
  }
  assert.ok(privacy.includes('parent gate') && privacy.includes('بوابة الأهل'), 'privacy states the parent gate');
  assert.ok(privacy.includes('no chat history'), 'privacy states no chat history is sent');
  assert.ok(assistant.includes('history: []'), 'assistant sends empty history');
  ok('wording: parent gate by default, question only, no chat history');
}

/* ---- 4. SW fresh install: precache complete, offline match ignores ?v= ---- */
{
  const handlers = {};
  const CURRENT_CACHE = read('sw.js').match(/const C='([^']+)'/)[1];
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
    caches: { open: async () => cache, keys: async () => ['aff-v0-old', CURRENT_CACHE], delete: async (k) => { deleted.push(k); return true; },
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
  /* Precache list is the source of truth, not a hard-coded count: a partial
     snapshot may lack unchanged assets (47 of 65 present locally), while a
     full checkout precaches all 65. Every listed file that is present must
     be cached on fresh install. */
  const precacheList = [...read('sw.js').match(/const F=\[([^\]]+)\]/)[1].matchAll(/'([^']+)'/g)].map(m => m[1]);
  const present = precacheList.filter(u => fs.existsSync(path.join(root, u.split('?')[0])));
  assert.equal(store.size, present.length,
    'precache populated on fresh install: ' + store.size + '/' + present.length + ' present of ' + precacheList.length + ' listed');
  assert.ok(store.size >= 47, 'precache populated on fresh install: ' + store.size);
  ok('SW fresh install precaches ' + store.size + ' files (' + present.length + ' present of ' + precacheList.length + ' listed)');

  /* Exact versioned URLs the pages reference are the ones precached:
     derive the unified asset version from the SW precache list itself. */
  const assetVersion = precacheList.find(u => u.startsWith('assets/consent.js?v=')).split('?v=')[1];
  for (const f of ['assets/kids.js', 'assets/consent.js', 'assets/kids-assistant.js',
                   'assets/kids.css', 'assets/article.js', 'assets/article.css'])
    assert.ok(precacheList.includes(f + '?v=' + assetVersion), 'precache exact version: ' + f);
  let activated; handlers.activate({ waitUntil: p => { activated = p; } });
  await activated;
  assert.deepEqual(deleted, ['aff-v0-old'], 'old cache version deleted, current kept: ' + CURRENT_CACHE);
  ok('SW precache versions exact (?v=' + assetVersion + '); old cache deleted, ' + CURRENT_CACHE + ' kept');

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
    assert.ok(t.includes('consent.js?v=' + assetVersion), rel + ' loads consent.js?v=' + assetVersion);
    for (const m of t.matchAll(/assets\/(?:consent|kids-assistant|kids|article)\.js\?v=([\w-]+)/g))
      assert.equal(m[1], assetVersion, rel + ' unified script version');
    for (const m of t.matchAll(/assets\/(?:kids|article)\.css\?v=([\w-]+)/g))
      assert.equal(m[1], assetVersion, rel + ' unified style version');
  }
  ok(htmlFiles.length + ' pages: unified ?v=' + assetVersion + ', consent.js on every page');

  const offlineGet = async (url, mode = 'cors') => {
    let result; handlers.fetch({ request: { method: 'GET', url, mode }, respondWith: p => { result = p; } });
    return result;
  };
  const a = await offlineGet('https://aifableforge.site/assets/kids-assistant.js?v=old-version');
  assert.ok(a && a.url.includes('kids-assistant'), 'old ?v= assistant served offline');
  const c = await offlineGet('https://aifableforge.site/assets/consent.js');
  assert.ok(c && c.url.includes('consent'), 'unversioned consent served offline');
  const page = await offlineGet('https://aifableforge.site/stories.html', 'navigate');
  assert.ok(page && page.url.includes('stories'), 'precached page served offline');
  ok('SW offline: versioned/unversioned scripts and pages match precache');
}

/* ---- 5. Kindness story JSON-LD describes the kindness story ---- */
{
  for (const rel of ['story-kindness-card-ar.html', 'story-kindness-card-en.html']) {
    const t = read(rel);
    const ld = JSON.parse(t.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    const title = t.match(/<title>([^<]+)<\/title>/)[1].replace(/\s*\| AI Fable Forge$/, '');
    const meta = t.match(/<meta name="description" content="([^"]+)"/)[1];
    assert.equal(ld.headline, title, rel + ': JSON-LD headline = page title');
    assert.equal(ld.description, meta, rel + ': JSON-LD description = meta description');
    assert.equal(ld.url, 'https://aifableforge.site/' + rel, rel + ': JSON-LD url');
    assert.ok(!t.includes('Walking Library') && !t.includes('المكتبة التي تمشي'),
      rel + ': no copy-pasted Walking Library text');
  }
  ok('kindness story JSON-LD headline/description/url match the page (AR+EN)');
}


/* ---- 6. Phone visual QA invariants (2026-12-24) ---- */
{
  const css = read('assets/kids.css');
  const assistant = read('assets/kids-assistant.js');
  const consent = read('assets/consent.js');
  assert.ok(css.includes('input[type=checkbox],input[type=radio]{width:24px;height:24px'),
    'checkboxes square 24px, not stretched by global input min-height');
  assert.ok(css.includes('label:has(>input[type=checkbox]){display:flex!important;align-items:flex-start'),
    'checkbox labels flex-aligned');
  assert.ok(css.includes('header nav{flex-wrap:nowrap!important;overflow-x:auto!important'),
    'phone header nav is one swipe row, not half the screen');
  assert.ok(css.includes('footer nav a{white-space:normal!important;flex:1 1 44%;min-height:44px'),
    'phone footer links compact');
  assert.ok(css.includes('#playerBar:not([hidden]){display:flex'),
    'sticky music player compact and hidden state preserved');
  assert.ok(assistant.includes('.fb-ai-close{margin:0;margin-inline-start:auto;flex:0 0 48px;width:48px;height:48px'),
    'assistant close is a fixed 48px target');
  assert.ok(assistant.includes('body{padding-bottom:calc(100px'),
    'assistant reserves footer space on pages without kids.css');
  assert.ok(consent.includes('analytics-consent-close'),
    'consent dialog has a close button (dismiss without changing choice)');
  assert.ok(css.includes('html,body{overflow-x:clip}'), 'overflow clip keeps sticky player working');
  const kids = read('assets/kids.js');
  assert.ok(!kids.includes('scrollIntoView'), 'current-nav centring scrolls the nav container only, never the page sideways');
  ok('phone QA invariants: nav/footer/checkbox/sticky/assistant-close/consent-close');
}

console.log(`\n${passed}/${passed} fable-gaps tests passed`);
