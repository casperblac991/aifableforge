/* Analytics consent — NO popup/banner on load.
   Cloudflare Web Analytics is cookieless (no cookies, no fingerprinting,
   aggregate counts only) and loads by default so visit counts are not
   consent-skewed. Google Analytics stays OFF (not loaded, no analytics
   cookies) until the visitor explicitly agrees via the small
   "Privacy settings" footer link. Rejecting is one click and never
   blocks content. */
(function () {
  var script = document.currentScript;
  var GA_ID = (script && script.getAttribute('data-ga-id')) || 'G-DWEYWYWTM3';

  /* Cloudflare Web Analytics (cookieless): aggregate page-view/visit counts
     only; no cookies, no localStorage, no fingerprinting, no individual
     tracking (per Cloudflare). Loads by default so counts are not
     consent-skewed; Google Analytics below stays consent-only.
     The beacon token is public by design (visible in page source), it is
     NOT an API secret. */
  var CF_BEACON_TOKEN = 'dde6359b44074e0c952b77064ab6d695';
  function loadCookieless() {
    if (document.querySelector('script[src*="cloudflareinsights.com/beacon"]')) return;
    var cf = document.createElement('script');
    cf.type = 'module';
    cf.defer = true;
    cf.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    cf.setAttribute('data-cf-beacon', JSON.stringify({ token: CF_BEACON_TOKEN }));
    (document.head || document.documentElement).appendChild(cf);
  }
  loadCookieless();
  var KEY = 'analytics_consent_' + location.hostname;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('consent', 'default', {
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
    analytics_storage: 'denied', wait_for_update: 500
  });
  var choice = null;
  try { choice = localStorage.getItem(KEY); } catch (e) {}
  // Migrate Fable's earlier key so a prior parent choice is honoured.
  if (!choice) { try { choice = localStorage.getItem('fable_ga_consent'); } catch (e) {} }
  function loadGA() {
    if (window.__analyticsLoaded) return;
    window.__analyticsLoaded = true;
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
    /* Re-granting after a withdrawal reuses the one script + config already
       on the page: no duplicate GA script, config or page_view. */
    if (window.__analyticsScriptLoaded) return;
    window.__analyticsScriptLoaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    window.gtag('js', new Date());
    var cfg = { anonymize_ip: true };
    try { var q = new URLSearchParams(location.search); if (q.get('ga_internal') === '1') localStorage.setItem('wnw_internal_traffic', '1'); if (q.get('ga_internal') === '0') localStorage.removeItem('wnw_internal_traffic'); if (localStorage.getItem('wnw_internal_traffic') === '1' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) cfg.traffic_type = 'internal'; if (q.get('ga_debug') === '1') cfg.debug_mode = true; } catch (e) {}
    window.gtag('config', GA_ID, cfg);
  }
  /* Unified GA event gate: events attempted before explicit consent are
     dropped immediately — never queued in dataLayer for retroactive
     sending if consent is granted later. */
  window.wnwAnalyticsConsentGranted = function () {
    var c = null;
    try { c = localStorage.getItem(KEY) || localStorage.getItem('fable_ga_consent'); } catch (e) {}
    return c === 'granted';
  };
  window.wnwGaEvent = function (name, params) {
    if (!window.wnwAnalyticsConsentGranted() || !window.__analyticsLoaded) return false;
    if (typeof window.gtag !== 'function') return false;
    window.gtag('event', name, params || {});
    return true;
  };
  if (choice === 'granted') loadGA();
  function isAr() { return (document.documentElement.lang || 'ar').indexOf('ar') === 0; }
  function openDialog() {
    if (document.getElementById('analytics-consent-dialog')) return;
    var ar = isAr();
    var d = document.createElement('div');
    d.id = 'analytics-consent-dialog';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-label', ar ? 'إعدادات قياس الزيارات' : 'Analytics settings');
    d.style.cssText = 'position:fixed;inset-inline:12px;bottom:' + ((window.innerWidth <= 768 || (window.innerWidth <= 1200 && window.matchMedia('(pointer:coarse)').matches)) ? '92px' : '12px') + ';z-index:10002;max-height:calc(100dvh - 112px);overflow:auto;max-width:520px;margin:auto;background:#1b1035;color:#fff;border:2px solid #7c3aed;border-radius:16px;padding:14px 16px;font-family:system-ui,sans-serif;font-size:15px;line-height:1.6;box-shadow:0 8px 30px rgba(0,0,0,.45)';
    d.innerHTML = '<strong>' + (ar ? 'قياس الزيارات (اختياري)' : 'Visit measurement (optional)') + '</strong> ' +
      (ar ? 'للأهل: نستعمل Google Analytics لقياس الزيارات بشكل مجمّع فقط إذا وافقتم، وبلا موافقة لا يُحمَّل أبداً. عدّاد Cloudflare Web Analytics يعمل بدون كوكيز وبدون تتبع فردي وبدون أي بيانات عن الأطفال، لأعداد زيارات مجمّعة فقط. الرفض لا يحجب أي محتوى. '
          : 'For parents: we use Google Analytics for aggregate visit counts only if you agree; without consent it is never loaded. Cloudflare Web Analytics counts aggregate visits cookielessly, with no individual tracking and no child data. Refusing never blocks content. ') +
      '<div style="display:flex;gap:10px;margin-top:10px;flex-wrap:wrap">' +
      '<button id="analytics-consent-yes" style="flex:1;min-height:44px;border:0;border-radius:12px;background:#7c3aed;color:#fff;font-size:16px;cursor:pointer">' + (ar ? 'أوافق' : 'I agree') + '</button>' +
      '<button id="analytics-consent-no" style="flex:1;min-height:44px;border:2px solid #fff;border-radius:12px;background:transparent;color:#fff;font-size:16px;cursor:pointer">' + (ar ? 'لا، شكراً' : 'No thanks') + '</button></div>';
    document.body.appendChild(d);
    d.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') d.remove(); });
    var yesBtn = document.getElementById('analytics-consent-yes'); if (yesBtn) yesBtn.focus();
    document.getElementById('analytics-consent-yes').onclick = function () {
      try { localStorage.setItem(KEY, 'granted'); localStorage.setItem('fable_ga_consent', 'granted'); } catch (e) {}
      d.remove(); loadGA();
    };
    document.getElementById('analytics-consent-no').onclick = function () {
      try { localStorage.setItem(KEY, 'denied'); localStorage.setItem('fable_ga_consent', 'denied'); } catch (e) {}
      /* Withdrawal takes effect immediately on this page too: events are
         dropped by wnwGaEvent and GA consent is updated to denied. */
      window.__analyticsLoaded = false;
      if (window.__analyticsScriptLoaded && typeof window.gtag === 'function') {
        window.gtag('consent', 'update', {
          ad_storage: 'denied', ad_user_data: 'denied',
          ad_personalization: 'denied', analytics_storage: 'denied'
        });
      }
      d.remove();
    };
  }
  window.openAnalyticsConsent = openDialog;
  function addSettingsLink() {
    if (document.getElementById('analytics-consent-link')) return;
    var ar = isAr();
    var a = document.createElement('a');
    a.id = 'analytics-consent-link';
    a.href = '#analytics-consent';
    a.textContent = ar ? 'إعدادات الخصوصية والقياس' : 'Privacy & analytics settings';
    a.style.cssText = 'display:inline-block;margin:8px;font-size:13px;opacity:.85;text-decoration:underline;cursor:pointer';
    a.onclick = function (ev) { ev.preventDefault(); openDialog(); };
    var host = document.querySelector('footer') || document.body;
    host.appendChild(a);
    if (location.hash === '#analytics-consent') openDialog();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addSettingsLink);
  else addSettingsLink();
  /* Offline: consent.js is the one script on every page (incl. gifts/,
     reading-passport and interactive-storybook), so it registers the
     service worker root-relative for the whole site. */
  try {
    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator &&
        /^https?:$/.test(location.protocol)) {
      navigator.serviceWorker.register('/sw.js?v=20261223f', { scope: '/', updateViaCache: 'none' })
        .then(function (r) { return r.update(); }).catch(function () {});
    }
  } catch (e) {}
})();

/* GA measurement standard 2026-12-22: one qualified lead event.
   qualify_lead fires ONLY after a consented email signup is stored
   successfully by the server (subscribe_to_newsletter or /api/subscribe).
   It never fires on click/submit attempt. Fable additionally requires the
   parents-only checkbox in its form before that request is sent.
   Internal QA: open any page once with ?ga_internal=1 (and ?ga_internal=0
   to clear); GA config then carries traffic_type=internal for the GA4
   Internal Traffic data filter. UTM values are captured for the session
   and attached to the lead event without any email/PII. */
(function () {
  var PLATFORM = 'fable';
  try {
    var q = new URLSearchParams(location.search);
    if (q.get('ga_internal') === '1') localStorage.setItem('wnw_internal_traffic', '1');
    if (q.get('ga_internal') === '0') localStorage.removeItem('wnw_internal_traffic');
    var utm = {};
    ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].forEach(function (k) {
      var v = q.get(k); if (v) utm[k] = String(v).toLowerCase().slice(0, 100);
    });
    if (Object.keys(utm).length) sessionStorage.setItem('wnw_utm', JSON.stringify(utm));
  } catch (e) {}
  window.wnwInternalTraffic = function () {
    try { return localStorage.getItem('wnw_internal_traffic') === '1' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname); }
    catch (e) { return false; }
  };
  window.wnwGaConfig = function (extra) {
    var cfg = extra || {};
    if (window.wnwInternalTraffic()) cfg.traffic_type = 'internal';
    try { if (new URLSearchParams(location.search).get('ga_debug') === '1') cfg.debug_mode = true; } catch (e) {}
    return cfg;
  };
  var lastLeadAt = 0;
  window.wnwQualifyLead = function (leadType, qualification) {
    var now = Date.now();
    if (now - lastLeadAt < 30000) return false;
    if (typeof window.gtag !== 'function') return false;
    if (!window.wnwAnalyticsConsentGranted() || !window.__analyticsLoaded) return false;
    lastLeadAt = now;
    var utm = {};
    try { utm = JSON.parse(sessionStorage.getItem('wnw_utm') || '{}'); } catch (e) {}
    var params = Object.assign({}, utm, {
      platform: PLATFORM,
      lead_type: leadType || 'email_signup',
      qualification: qualification || 'successful_consented_signup',
      page_path: location.pathname,
      transport_type: 'beacon'
    });
    if (window.wnwInternalTraffic()) params.traffic_type = 'internal';
    var sentGenerate = window.wnwGaEvent('generate_lead', params);
    var sentQualify = window.wnwGaEvent('qualify_lead', params);
    return sentGenerate && sentQualify;
  };
  if (!window.__wnwLeadFetchWrapped && typeof window.fetch === 'function') {
    window.__wnwLeadFetchWrapped = true;
    var originalFetch = window.fetch.bind(window);
    window.fetch = function (input, init) {
      var url = '';
      try { url = typeof input === 'string' ? input : (input && input.url) || ''; } catch (e) {}
      var isLead = /subscribe_to_newsletter|\/api\/subscribe(?:\?|$)/.test(url);
      return originalFetch(input, init).then(function (response) {
        if (isLead && response && response.ok) {
          window.wnwQualifyLead('email_signup', PLATFORM === 'fable' ? 'parent_confirmed_consented_signup' : 'successful_consented_signup');
        }
        return response;
      });
    };
  }
})();
