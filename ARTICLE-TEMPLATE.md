# AI Fable Forge — Unified story/article template

One template for every blog post, story and article page. **Never delete a
blog/article/story page or its content** — restyle it with this template instead.
Existing URLs stay exactly as they are.

## How it works

Two shared files do all the work; pages only carry truthful metadata:

- `assets/article.css` — hero, byline, table of contents, parent-safe share,
  related cards, free-sample CTA. Responsive: phone / tablet / desktop / TV,
  print-safe, reduced-motion-safe. `letter-spacing: 0` inside the template so
  Arabic letters stay joined; English long words wrap without breaking.
- `assets/article.js` — builds the template around the existing content
  (additive only: nothing is deleted, moved or rewritten), in Arabic by
  default and in English when the visitor switches the site language.
  No trackers: Google Analytics stays behind the parent consent gate in
  `assets/consent.js`. Sharing is copy-link / native share / WhatsApp,
  labelled "for parents" — no child accounts, no chat, no share SDKs.

Pages using it today: `stories.html`, `storybook.html`, `library.html`,
`explore.html`, `ai.html`, `facts.html`, `parents.html`, `free-sample.html`,
`blog.html` and its articles (e.g. `story-walking-library-ar.html` /
`story-walking-library-en.html`)
(the last one adds `class="aff-light"` on `<body>` because it is a light page).

## Adding a new story/article (generator checklist)

1. Create the page at its final URL with `<html lang="ar" dir="rtl">`
   (Arabic default), a unique `<title>`/description/canonical, the shared
   `assets/kids.css` + `assets/kids.js` + `assets/consent.js`, the favicon
   `<link rel="icon" href="og-image.svg" type="image/svg+xml">` (without it
   browsers request `/favicon.ico`, which 404s), real `<h2>`/`<h3>`
   headings (3+ headings automatically get a table of contents), and the full
   original content — never a stub or excerpt.
2. Add the template metadata in `<head>` (copy from an existing page):
   - `aff:published` — **truthful** ISO date **and time** of first publication
     (e.g. the first git commit time). Never invent a date or time; if only a
     date is known, use the date only.
   - `aff:modified` — date of the last real content change.
   - `aff:hero` — an existing image under `images/` (no hotlinked/expiering URLs).
   - `aff:lang` — `ar` or `en` on single-language articles, so the template
     chrome always matches the article language, never the stored site
     preference. The visible byline must show date **and time** in a
     `<time datetime="…">` element, matching `aff:published`.
   - `aff:section-ar` / `aff:section-en` — section name in both languages.
   - `aff:related` — `href|emoji|Arabic title|English title` entries separated
     by `;` (the page itself is filtered out automatically).
   - `og:type=article`, `article:published_time`, `article:modified_time`,
     `article:author` (AI Fable Forge) and an Article JSON-LD block with the
     same truthful dates and Organization author/publisher.
3. Include the shared template:
   `<link rel="stylesheet" href="assets/article.css">` and
   `<script src="assets/article.js" defer></script>`.
4. International visibility (real languages only, never fake alternates):
   - Single-language article with a real translation: publish the pair as
     separate URLs (e.g. `story-x-ar.html` / `story-x-en.html`), each
     self-canonical, with reciprocal `hreflang="ar"` + `hreflang="en"` +
     `hreflang="x-default"` (Arabic default) links, `og:locale` +
     `og:locale:alternate`, and JSON-LD `inLanguage` matching the page.
   - Bilingual JS page (Arabic/English toggle): Arabic is the bare URL,
     English is the same page with `?lang=en`; it must carry the three
     hreflang links above and the `aff-i18n` head script so canonical,
     `og:url`, title and description follow `?lang=`.
   - A page with both languages stacked and no language URL (e.g.
     `privacy.html`) gets **no** hreflang — only `inLanguage: ["ar","en"]`.
   - Never remove the Search Console verification meta on `index.html`.
5. Add the page to `sitemap.xml` (truthful `lastmod`, both language URLs
   with `xhtml:link` hreflang alternates for a real pair), the nav in
   `assets/kids.js` if it is a main section, and the precache list in `sw.js`
   (bump the cache version, e.g. `aff-v14`).
6. Verify live as a visitor: Arabic and English both correct (Arabic letters
   joined, English A–Z intact), phone/tablet/desktop/TV widths, byline date
   and time shown, TOC anchors work, share copy works, related + free-sample
   CTA links open, consent banner still gates GA, no console errors.

## Rules that must not regress

- Never delete blogs/articles/stories or change their URLs.
- Never fabricate publication dates/times, authors, ratings or reviews.
  Author/source is the AI Fable Forge team, original AI-assisted content.
- Child safety first: no ads, no sign-up, no child data, external/share links
  labelled for parents.
