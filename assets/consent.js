/* AI Fable Forge — GA consent gate (parents). GA does NOT load until a parent accepts. */
(function () {
  var GA_ID = 'G-DWEYWYWTM3';
  var KEY = 'fable_ga_consent';
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  // Consent Mode v2: everything denied by default.
  window.gtag('consent', 'default', {
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
    analytics_storage: 'denied', wait_for_update: 500
  });
  var choice = null;
  try { choice = localStorage.getItem(KEY); } catch (e) {}
  function loadGA() {
    if (window.__fableGALoaded) return;
    window.__fableGALoaded = true;
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { anonymize_ip: true });
  }
  if (choice === 'granted') { loadGA(); return; }
  if (choice === 'denied') { return; }
  function banner() {
    if (document.getElementById('fable-consent')) return;
    var ar = (document.documentElement.lang || 'ar').indexOf('ar') === 0;
    var d = document.createElement('div');
    d.id = 'fable-consent';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-label', ar ? 'موافقة الأهل على القياس' : 'Parent analytics consent');
    d.style.cssText = 'position:fixed;inset-inline:12px;bottom:12px;z-index:9999;max-width:560px;margin:auto;background:#1b1035;color:#fff;border:2px solid #7c3aed;border-radius:16px;padding:14px 16px;font-family:system-ui,sans-serif;font-size:15px;line-height:1.6;box-shadow:0 8px 30px rgba(0,0,0,.45)';
    d.innerHTML = '<strong>' + (ar ? 'للأهل 👨‍👩‍👧' : 'For parents 👨‍👩‍👧') + '</strong> ' +
      (ar ? 'نستعمل Google Analytics لقياس الزيارات بشكل مجمّع فقط إذا وافقتم. بلا موافقة لا يُحمَّل القياس. '
          : 'We use Google Analytics for aggregate visit counts only if you agree. Without consent it is not loaded. ') +
      '<a href="privacy.html" style="color:#ffd166">' + (ar ? 'الخصوصية' : 'Privacy') + '</a>' +
      '<div style="display:flex;gap:10px;margin-top:10px;flex-wrap:wrap">' +
      '<button id="fable-consent-yes" style="flex:1;min-height:44px;border:0;border-radius:12px;background:#7c3aed;color:#fff;font-size:16px;cursor:pointer">' + (ar ? 'أوافق' : 'I agree') + '</button>' +
      '<button id="fable-consent-no" style="flex:1;min-height:44px;border:2px solid #fff;border-radius:12px;background:transparent;color:#fff;font-size:16px;cursor:pointer">' + (ar ? 'لا، شكراً' : 'No thanks') + '</button></div>';
    document.body.appendChild(d);
    document.getElementById('fable-consent-yes').onclick = function () {
      try { localStorage.setItem(KEY, 'granted'); } catch (e) {}
      d.remove(); loadGA();
    };
    document.getElementById('fable-consent-no').onclick = function () {
      try { localStorage.setItem(KEY, 'denied'); } catch (e) {}
      d.remove();
    };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', banner);
  else banner();
})();
