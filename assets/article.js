/* AI Fable Forge — unified story/article template enhancer (2026-12-21)
   One template for every story/article page. Additive only: it inserts a hero,
   truthful byline (date+time from page meta, never invented), table of contents
   for long pages, parent-safe share, related links and a free-sample CTA.
   It never deletes, moves or rewrites existing content, and loads no trackers
   (GA stays behind assets/consent.js). Arabic is the default language;
   English switches with the site language toggle. */
(function () {
  'use strict';
  var STR = {
    ar: { home: '🏠 الرئيسية', published: 'نُشر', updated: 'آخر تحديث', by: 'بقلم',
      author: 'فريق AI Fable Forge',
      source: 'المصدر: محتوى أصلي من AI Fable Forge بمساعدة الذكاء الاصطناعي — مجاناً وبلا تسجيل وبلا إعلانات.',
      toc: '📑 في هذه الصفحة', shareH: '👨‍👩‍👧 للأهل: شاركوا الصفحة',
      shareP: 'المشاركة للأهل والمعلمين فقط، بلا حسابات وبلا تتبّع إضافي.',
      copy: '🔗 نسخ الرابط', copied: '✅ تم نسخ الرابط', native: '📤 مشاركة…',
      whatsapp: '💬 واتساب', related: '🌟 اقرأ وتابع أيضاً',
      ctaH: '🎁 عيّنة مجانية للأهل والمعلمين',
      ctaP: 'قصة وألغاز وورقة تلوين وقائمة سلامة للعائلة — بلا بريد وبلا تسجيل، اطبعوها مباشرة.',
      ctaB: '🎁 افتحوا العيّنة المجانية',
      ctaAltH: '📚 أكملوا القراءة في كتاب القصص',
      ctaAltP: '6 قصص مصوّرة صوتية بالعربية والإنجليزية، صفحة بصفحة.',
      ctaAltB: '📖 افتحوا كتاب القصص', heroAlt: 'رسمة من AI Fable Forge' },
    en: { home: '🏠 Home', published: 'Published', updated: 'Updated', by: 'By',
      author: 'AI Fable Forge team',
      source: 'Source: original AI Fable Forge content, AI-assisted — free, no sign-up, no ads.',
      toc: '📑 On this page', shareH: '👨‍👩‍👧 For parents: share this page',
      shareP: 'Sharing is for parents and teachers only, with no accounts and no extra tracking.',
      copy: '🔗 Copy link', copied: '✅ Link copied', native: '📤 Share…',
      whatsapp: '💬 WhatsApp', related: '🌟 Read and explore next',
      ctaH: '🎁 Free sample for parents & teachers',
      ctaP: 'A story, puzzles, a coloring page and a family safety checklist — no email, no sign-up, just print it.',
      ctaB: '🎁 Open the free sample',
      ctaAltH: '📚 Keep reading in the storybook',
      ctaAltP: '6 illustrated audio stories in Arabic & English, page by page.',
      ctaAltB: '📖 Open the storybook', heroAlt: 'Illustration from AI Fable Forge' }
  };
  function meta(name) {
    var m = document.querySelector('meta[name="' + name + '"]');
    return m ? m.getAttribute('content') : '';
  }
  function lang() {
    var fixed = meta('aff:lang'); /* single-language article: content language wins */
    if (fixed === 'ar' || fixed === 'en') return fixed;
    var l = (document.documentElement.lang || 'ar').toLowerCase();
    return l.indexOf('en') === 0 ? 'en' : 'ar'; /* Arabic default */
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmtDate(iso, l) {
    var d = new Date(iso);
    if (isNaN(d)) return '';
    try {
      var dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(String(iso).trim());
      var opts = { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Madrid' };
      if (!dateOnly) { opts.hour = '2-digit'; opts.minute = '2-digit'; opts.timeZoneName = 'short'; }
      return new Intl.DateTimeFormat(l === 'ar' ? 'ar-EG' : 'en-GB', opts).format(d);
    } catch (e) { return iso; }
  }
  function slug(text, i) {
    var s = text.trim().toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '');
    return 'aff-sec-' + (s || 'section') + '-' + i;
  }

  var page = (location.pathname.split('/').pop() || 'index.html');
  function metaProp(name) {
    var m = document.querySelector('meta[property="' + name + '"]');
    return m ? m.getAttribute('content') : '';
  }
  var published = meta('aff:published') || metaProp('article:published_time');
  var modified = meta('aff:modified') || metaProp('article:modified_time');
  var hero = meta('aff:hero');
  var section = { ar: meta('aff:section-ar'), en: meta('aff:section-en') };
  var related = meta('aff:related').split(';').filter(Boolean).map(function (r) {
    var p = r.split('|'); return { href: p[0], ico: p[1] || '📖', ar: p[2] || p[0], en: p[3] || p[2] || p[0] };
  }).filter(function (r) { return r.href && r.href !== page; });

  function build() {
    var l = lang(), t = STR[l];
    var main = document.querySelector('main') || document.body;
    if (!main) return;
    var old = document.getElementById('aff-article-top');
    if (old) old.remove();
    var oldBottom = document.getElementById('aff-article-bottom');
    if (oldBottom) oldBottom.remove();

    /* ---- top: breadcrumb + hero + byline + TOC ---- */
    var top = document.createElement('div');
    top.id = 'aff-article-top'; top.className = 'aff-article';
    var html = '<nav class="aff-crumb" aria-label="breadcrumb"><a href="index.html">' +
      esc(t.home) + '</a>' + (section[l] ? ' ‹ <span aria-current="page">' + esc(section[l]) + '</span>' : '') + '</nav>';
    if (hero) {
      html += '<figure class="aff-hero"><img src="' + esc(hero) + '" alt="' + esc(t.heroAlt) +
        '" loading="lazy"><figcaption>' + esc(section[l] || t.author) + ' · AI Fable Forge</figcaption></figure>';
    }
    html += '<div class="aff-byline"><span class="aff-author">✍️ ' + esc(t.by) + ' ' + esc(t.author) + '</span>';
    if (published) {
      html += '<span>🗓️ ' + esc(t.published) + ': <time datetime="' + esc(published) + '">' +
        esc(fmtDate(published, l)) + '</time></span>';
    }
    if (modified && modified !== published) {
      html += '<span>🔄 ' + esc(t.updated) + ': <time datetime="' + esc(modified) + '">' +
        esc(fmtDate(modified, l)) + '</time></span>';
    }
    html += '<span class="aff-src">' + esc(t.source) + '</span></div>';

    /* TOC from real headings (long pages only), excluding site chrome/enrich */
    var heads = Array.prototype.slice.call(main.querySelectorAll('h2')).filter(function (h) {
      return h.textContent.trim() && !h.closest('#enrich') && !h.closest('.aff-article') &&
        !h.closest('header') && !h.closest('footer');
    });
    heads = heads.slice(0, 12);
    if (heads.length >= 3) {
      html += '<nav class="aff-toc" aria-label="' + esc(t.toc) + '"><h2>' + esc(t.toc) + '</h2><ol>';
      heads.forEach(function (h, i) {
        if (!h.id) h.id = slug(h.textContent, i);
        html += '<li><a href="#' + esc(h.id) + '">' + esc(h.textContent.trim()) + '</a></li>';
      });
      html += '</ol></nav>';
    }
    top.innerHTML = html;
    main.insertBefore(top, main.firstChild);

    /* ---- bottom: parent-safe share + related + CTA ---- */
    var url = location.href.split('#')[0];
    var title = document.title;
    var bottom = document.createElement('div');
    bottom.id = 'aff-article-bottom'; bottom.className = 'aff-article';
    var b = '<section class="aff-share"><h2>' + esc(t.shareH) + '</h2><p>' + esc(t.shareP) +
      '</p><div class="aff-btns">' +
      '<button type="button" class="aff-btn" id="aff-copy">' + esc(t.copy) + '</button>';
    if (navigator.share) {
      b += '<button type="button" class="aff-btn alt" id="aff-native">' + esc(t.native) + '</button>';
    }
    b += '<a class="aff-btn alt" target="_blank" rel="noopener" href="https://wa.me/?text=' +
      encodeURIComponent(title + ' ' + url) + '">' + esc(t.whatsapp) + '</a></div></section>';
    if (related.length) {
      b += '<section class="aff-related"><h2>' + esc(t.related) + '</h2><div class="aff-grid">' +
        related.map(function (r) {
          return '<a class="aff-card" href="' + esc(r.href) + '"><span class="aff-ico" aria-hidden="true">' +
            esc(r.ico) + '</span>' + esc(r[l]) + '</a>';
        }).join('') + '</div></section>';
    }
    if (page === 'free-sample.html') {
      b += '<section class="aff-cta"><h2>' + esc(t.ctaAltH) + '</h2><p>' + esc(t.ctaAltP) +
        '</p><a class="aff-btn gold" href="storybook.html">' + esc(t.ctaAltB) + '</a></section>';
    } else {
      b += '<section class="aff-cta"><h2>' + esc(t.ctaH) + '</h2><p>' + esc(t.ctaP) +
        '</p><a class="aff-btn gold" href="free-sample.html">' + esc(t.ctaB) + '</a></section>';
    }
    bottom.innerHTML = b;
    main.appendChild(bottom);

    var copyBtn = document.getElementById('aff-copy');
    if (copyBtn) copyBtn.addEventListener('click', function () {
      function done() { copyBtn.textContent = t.copied; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done).catch(function () { window.prompt(t.copy, url); });
      } else { window.prompt(t.copy, url); }
    });
    var nativeBtn = document.getElementById('aff-native');
    if (nativeBtn) nativeBtn.addEventListener('click', function () {
      navigator.share({ title: title, url: url }).catch(function () {});
    });
  }

  function progress() {
    if (document.getElementById('aff-progress')) return;
    var bar = document.createElement('div');
    bar.id = 'aff-progress'; bar.className = 'aff-progress'; bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    document.addEventListener('scroll', function () {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      bar.style.width = (max > 0 ? Math.min(100, (h.scrollTop / max) * 100) : 0) + '%';
    }, { passive: true });
  }

  function init() {
    /* Headings are filled by kids.js/page scripts on DOMContentLoaded; build
       after them, then rebuild once more for late-rendered sections. */
    setTimeout(function () { build(); progress(); }, 60);
    setTimeout(build, 700);
    /* Rebuild in the new language when the site toggle flips lang/dir. */
    var last = lang();
    new MutationObserver(function () {
      if (lang() !== last) { last = lang(); setTimeout(build, 80); }
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
