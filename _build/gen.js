// Oldalgenerátor – a meglévő ir-dieta.html sablonból veszi a fejlécet, láblécet,
// stílust és a klinika/személy JSON-LD csomópontokat, és ezekre építi az új oldalakat.
// Futtatás: node _build/gen.js [--only=slug1,slug2]
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://www.budapest-dietetikus.hu';
const TEMPLATE = fs.readFileSync(path.join(ROOT, 'ir-dieta.html'), 'utf8');

// ---- sablon-szeletek -------------------------------------------------------
function between(src, startMarker, endMarker, includeEnd = false) {
  const s = src.indexOf(startMarker);
  if (s < 0) throw new Error('marker missing: ' + startMarker);
  const e = src.indexOf(endMarker, s);
  if (e < 0) throw new Error('marker missing: ' + endMarker);
  return src.slice(s, includeEnd ? e + endMarker.length : e);
}
const HEAD_ICONS = between(TEMPLATE, '<link rel="icon"', '<meta property="og:type"');
const STYLE = between(TEMPLATE, '<style>', '</style>', true);
const NAV = between(TEMPLATE, '<a class="skip"', '<main id="fo">');
const BOOKING = between(TEMPLATE, '<!-- BOOKING / CONTACT -->', '</main>');
const FOOTER = between(TEMPLATE, '<footer class="footer">', '</html>', true);
const CSS_VER = (TEMPLATE.match(/styles\.css\?v=(\d+)/) || [, '163'])[1];
const JS_VER = (TEMPLATE.match(/main\.js\?v=(\d+)/) || [, '32'])[1];

const ldRaw = TEMPLATE.slice(TEMPLATE.indexOf("<script type=\"application/ld+json\">") + 36, TEMPLATE.indexOf("</script>", TEMPLATE.indexOf("<script type=\"application/ld+json\">")));
const templateLd = JSON.parse(ldRaw);
const BASE_NODES = templateLd['@graph'].filter(n => {
  const t = Array.isArray(n['@type']) ? n['@type'] : [n['@type']];
  return t.includes('MedicalClinic') || t.includes('Person') || t.includes('WebSite');
});

// ---- segédek ---------------------------------------------------------------
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = html => String(html).replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim();
const words = html => strip(html).split(' ').filter(Boolean).length;

function midcta(page, idx = 0) {
  const t = page.midctaText || 'Foglalj időpontot, és nézzük meg együtt a te helyzetedet.';
  const alt = (idx > 0 && page.midctaAlt2) || page.midctaAlt || { href: '/arak#arak', label: 'Kezdd a Start csomaggal (29.000 Ft)' };
  return `<div class="midcta">
  <p class="midcta__t">${t}</p>
  <div class="midcta__b">
    <a href="#idopont" class="btn btn--primary">${page.midctaPrimary || 'Foglalj időpontot konzultációra'}</a>
    <a href="${alt.href}" target="_blank" rel="noopener" class="btn btn--outline">${alt.label}</a>
  </div>
</div>`;
}

function reviews(page) {
  const lead = page.reviewLead || {
    lead: 'Holisztikus szemlélet, személyre szabott kezelés',
    body: '„Életem egyik legjobb döntése volt, mikor először mentem el Barbarához. Nem csak egy dologra fókuszál, hanem egyben nézi a testet, keresi a problémát és a megoldást. A kezelések hatékonyak, a gyógymódok személyre szabottak.”',
    by: 'Mária'
  };
  const pool = [
    { body: '„Régóta voltak problémáim, már az első vizsgálat során kiderült, melyik hormon működik helytelenül. A javaslatokat követve nagyjából egy hónap alatt teljesen rendbe jöttem és 7 kilót fogytam.”', by: 'Évi Juhász-Szabó' },
    { body: '„Életem egyik legjobb döntése volt, mikor először mentem el Barbarához. Nem csak egy dologra fókuszál, hanem egyben nézi a testet, keresi a problémát és a megoldást. A kezelések hatékonyak, a gyógymódok személyre szabottak.”', by: 'Mária' },
    { body: '„Emésztési panaszokkal fordultam Barbihoz. Már az első vizsgálatnál láttam, hogy a legjobb helyre jöttem! Hamar kiderítette, honnan erednek a panaszaim. Sokkal energikusabban, egészségesebben érzem magam!”', by: 'Mariann' },
    { body: '„2023 januárjában kerestem fel a Naturmedet, mikor már fél éve küzdöttem egy akut bélgyulladás utáni puffadással. Széleskörű állapotfelmérésen vettem részt, az eredmények fényében kaptam meg a megoldást.”', by: 'Erika Kohut-Gál' }
  ].filter(r => r.by !== lead.by).slice(0, 3);
  return `    <section class="social" aria-label="Vélemények">
      <h2 class="social__h">${esc(page.reviewsTitle || 'Vélemények a dietetikai munkámról')}</h2>
      <div class="rev rev--lead">
        <div class="rev__stars">★★★★★</div>
        <p class="rev__lead">${esc(lead.lead)}</p>
        <p class="rev__body">${lead.body}</p>
        <div class="rev__by">${esc(lead.by)}</div>
        <div class="rev__src">Google értékelés</div>
      </div>
      <div class="social__grid">
${pool.map(r => `        <article class="rev">
          <div class="rev__stars">★★★★★</div>
          <p class="rev__body">${r.body}</p>
          <div class="rev__by">${esc(r.by)}</div>
          <div class="rev__src">Google értékelés</div>
        </article>`).join('\n')}
      </div>
      <p class="social__note">Valódi, a Google cégprofilon közzétett értékelések. Az eredmények egyénenként eltérnek – a leírt tapasztalat nem jelent ígért eredményt.</p>
    </section>`;
}

function relatedGrid(page) {
  if (!page.related || !page.related.length) return '';
  return `<section class="related reveal">
  <div class="sec-head" style="text-align:left;margin-bottom:26px;max-width:1120px;padding:0 5%">
    <p class="eyebrow">${esc(page.relatedEyebrow || 'A témakör további oldalai')}</p>
    <h2 style="font-family:var(--serif);color:var(--brand-dark);font-size:1.6rem">${esc(page.relatedTitle || (page.cat + ' – kapcsolódó oldalak'))}</h2>
  </div>
  <div class="blog-grid">${page.related.map(r => `<a class="post" href="${r.href}">
        <img class="post__thumb" src="${r.img}" alt="${esc(r.alt)}" width="640" height="360" loading="lazy" />
        <div class="post__b"><span class="post__cat">${esc(r.cat || page.cat)}</span><h3>${esc(r.title)}</h3></div>
      </a>`).join('')}</div>
</section>`;
}

function buildBody(page) {
  let ctaIdx = 0;
  const sections = page.sections.map((s, i) => {
    let html = `<h2 id="${s.id}">${s.h2}</h2>\n${s.html.trim()}`;
    if (page.midctaAfter && page.midctaAfter.includes(s.id)) html += '\n' + midcta(page, ctaIdx++);
    return html;
  }).join('\n');
  const faq = page.faq.map(f => `      <details class="faq2"><summary>${f.q}</summary><p>${f.a}</p></details>`).join('\n');
  const cluster = page.cluster ? `      <nav class="cluster" aria-label="${esc(page.cluster.aria || page.cluster.title)}">
      <p class="cluster__t">${esc(page.cluster.title)}</p>
      <ul class="cluster__l">${page.cluster.links.map(l => `<li><a href="${l.href}">${l.label}</a></li>`).join('')}</ul>
    </nav>` : '';
  const conv = page.conv;
  return `<nav class="breadcrumbs" aria-label="Morzsamenü"><span class="breadcrumbs__in"><a href="/">Főoldal</a>${page.parent ? ` › <a href="${page.parent.href}">${esc(page.parent.name)}</a>` : ''} › ${esc(page.h1)}</span></nav>
<article class="article">
  <div class="article__wrap">
    <span class="article__cat">${esc(page.cat)}</span>
    <h1 class="article__h1">${page.h1}</h1>
    <div class="article__meta"><span>${esc(page.author || 'Rónay Barbara klinikai dietetikus')}</span><span>·</span><time datetime="${page.date}">${page.date.replace(/-/g, '.')}.</time><span aria-hidden="true">·</span><span>⏱️ ${page.readMin} perc olvasás</span></div>
    <img class="article__hero" src="${page.hero}" alt="${esc(page.heroAlt)}" width="1100" height="749" />
    ${page.lede ? `<p class="lede" style="font-size:1.12rem;line-height:1.65;color:var(--ink);margin:0 0 22px">${page.lede}</p>\n    ` : ''}<nav class="toc" aria-label="Tartalomjegyzék">
      <p class="toc__title">Tartalomjegyzék</p>
      <ol class="toc__list">
${page.sections.map(s => `        <li><a href="#${s.id}">${strip(s.tocLabel || s.h2)}</a></li>`).join('\n')}
        <li><a href="#gyik">Gyakori kérdések</a></li>
      </ol>
    </nav>
    <div class="prose">
${sections}
      <h2 id="gyik">Gyakori kérdések</h2>
${faq}
${cluster}
<p class="med-note"><strong>Tájékoztatás:</strong> ${page.medNote}</p>
    </div>
${reviews(page)}
    <div class="conv">
      <h3>${conv.h3}</h3>
      <p>${conv.p}</p>
      <ul>
${conv.bullets.map(b => `        <li>${b}</li>`).join('\n')}
      </ul>
      <a href="#idopont" class="btn btn--primary">${conv.cta || 'Időpontot foglalok'}</a>
    </div>
  </div>
</article>

${relatedGrid(page)}
${BOOKING}`;
}

function buildLd(page, wordCount) {
  const url = SITE + '/' + page.slug;
  const article = {
    '@type': ['MedicalWebPage', 'Article'],
    '@id': url + '#article',
    headline: strip(page.h1),
    alternativeHeadline: page.title,
    description: page.metaDesc,
    datePublished: page.date,
    dateModified: page.date,
    author: { '@id': SITE + '/#barbara' },
    reviewedBy: { '@id': SITE + '/#barbara' },
    publisher: { '@id': SITE + '/#clinic' },
    image: SITE + page.hero,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    about: page.about,
    specialty: { '@type': 'MedicalSpecialty', name: 'Dietetics' },
    audience: { '@type': 'Patient' },
    inLanguage: 'hu-HU',
    wordCount,
    timeRequired: 'PT' + page.readMin + 'M',
    keywords: page.kw.join(', '),
    isPartOf: { '@id': SITE + '/#website' }
  };
  const faq = {
    '@type': 'FAQPage',
    '@id': url + '#faq',
    mainEntity: page.faq.map(f => ({ '@type': 'Question', name: strip(f.q), acceptedAnswer: { '@type': 'Answer', text: strip(f.a) } }))
  };
  const crumbs = [{ '@type': 'ListItem', position: 1, name: 'Főoldal', item: SITE + '/' }];
  if (page.parent) crumbs.push({ '@type': 'ListItem', position: 2, name: page.parent.name, item: SITE + page.parent.href });
  crumbs.push({ '@type': 'ListItem', position: crumbs.length + 1, name: strip(page.h1), item: url });
  const graph = [...BASE_NODES, article, faq, { '@type': 'BreadcrumbList', itemListElement: crumbs }];
  if (page.extraLd) graph.push(...page.extraLd);
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2);
}

function buildPage(page) {
  const wc = words(page.sections.map(s => s.html).join(' ')) + words(page.faq.map(f => f.a).join(' '));
  page.readMin = page.readMin || Math.max(3, Math.round(wc / 200));
  const body = buildBody(page);
  const url = SITE + '/' + page.slug;
  const head = `<!DOCTYPE html>
<html lang="hu">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <script>document.documentElement.classList.add('js')</script>
  <title>${esc(page.title)}</title>
  <meta name="description" content="${esc(page.metaDesc)}" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <meta name="theme-color" content="#64704a" />
  <link rel="canonical" href="${url}" />
  ${HEAD_ICONS.trim()}
  <meta property="og:type" content="article" />
  <meta property="og:title" content="${esc(page.title)}" />
  <meta property="og:description" content="${esc(page.metaDesc)}" />
  <meta property="og:locale" content="hu_HU" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${SITE + page.hero}" />
  <meta name="geo.region" content="HU-BU" />
  <meta name="geo.placename" content="Budapest" />
  <link rel="stylesheet" href="/styles.css?v=${CSS_VER}" />
  <script type="application/ld+json">
${buildLd(page, wc)}
</script>
  ${STYLE}${page.extraStyle ? '\n  <style>' + page.extraStyle + '</style>' : ''}
</head>
<body>
${NAV}<main id="fo">
${body}
</main>

${FOOTER}`;
  return { html: head, wc };
}

// ---- futtatás --------------------------------------------------------------
function run(pages, opts = {}) {
  const only = opts.only ? new Set(opts.only) : null;
  const out = [];
  for (const page of pages) {
    if (only && !only.has(page.slug)) continue;
    const { html, wc } = buildPage(page);
    const file = path.join(ROOT, page.slug + '.html');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, html.replace(/<script src="\/main\.js\?v=\d+"/, `<script src="/main.js?v=${JS_VER}"`), 'utf8');
    out.push({ slug: page.slug, wc, readMin: page.readMin });
  }
  return out;
}

module.exports = { run, buildPage, strip, words, SITE };

if (require.main === module) {
  const onlyArg = process.argv.find(a => a.startsWith('--only='));
  const only = onlyArg ? onlyArg.slice(7).split(',') : null;
  const pages = require('./pages.js');
  const res = run(pages, { only });
  for (const r of res) console.log(`${r.slug.padEnd(48)} ${String(r.wc).padStart(5)} szó  ${r.readMin} perc`);
  console.log(`${res.length} oldal generálva`);
}
