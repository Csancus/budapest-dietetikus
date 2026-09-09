// SEO + CRO + olvashatóság ellenőrzés a generált oldalakon.
// Futtatás: node _build/lint.js
'use strict';
const fs = require('fs');
const path = require('path');
const { strip } = require('./gen.js');
const pages = require('./pages.js');
const ROOT = path.resolve(__dirname, '..');

const allSlugs = new Set(pages.map(p => p.slug));
const existing = new Set(
  fs.readdirSync(ROOT).filter(f => f.endsWith('.html')).map(f => f.replace(/\.html$/, ''))
);
for (const d of fs.readdirSync(ROOT, { withFileTypes: true }).filter(d => d.isDirectory() && !d.name.startsWith('.') && !['_build', 'images', 'api', 'node_modules'].includes(d.name))) {
  for (const f of fs.readdirSync(path.join(ROOT, d.name)).filter(f => f.endsWith('.html'))) existing.add(d.name + '/' + f.replace(/\.html$/, ''));
}

const norm = s => s.toLowerCase().replace(/[–—-]/g, ' ').replace(/[„”"'’,.;:!?()]/g, '').replace(/\s+/g, ' ');
const noTables = h => String(h).replace(/<table[\s\S]*?<\/table>/g, ' ').replace(/<script[\s\S]*?<\/script>/g, ' ');
let problems = 0;
const warn = (slug, msg) => { problems++; console.log(`  ⚠ ${slug}: ${msg}`); };

for (const p of pages) {
  const file = path.join(ROOT, p.slug + '.html');
  if (!fs.existsSync(file)) { warn(p.slug, 'nincs generálva'); continue; }
  const html = fs.readFileSync(file, 'utf8');
  const body = strip(p.sections.map(s => s.h2 + ' ' + s.html).join(' '));
  const prose = strip(noTables(p.sections.map(s => s.html).join(' ')));
  const wc = body.split(' ').length;
  const kw0 = norm(p.kw[0]);

  // SEO
  if (p.title.length > 65) warn(p.slug, `title ${p.title.length} kar. (>65)`);
  if (p.title.length < 40) warn(p.slug, `title ${p.title.length} kar. (<40)`);
  if (p.metaDesc.length > 165) warn(p.slug, `meta ${p.metaDesc.length} kar. (>165)`);
  if (p.metaDesc.length < 120) warn(p.slug, `meta ${p.metaDesc.length} kar. (<120)`);
  if (!norm(p.title).includes(kw0)) warn(p.slug, `fő kulcsszó ("${p.kw[0]}") nincs a title-ben`);
  if (!norm(strip(p.h1)).includes(kw0) && !norm(strip(p.h1)).includes(norm(p.kw[1] || '∅'))) warn(p.slug, `fő kulcsszó nincs az H1-ben`);
  const first = norm(strip((p.lede || '') + ' ' + p.sections[0].html).slice(0, 700));
  if (!first.includes(kw0)) warn(p.slug, `fő kulcsszó nincs az első 700 karakterben`);
  if (wc < 900) warn(p.slug, `csak ${wc} szó (<900)`);
  for (const k of p.kw) if (!norm(body + ' ' + p.faq.map(f => f.q + ' ' + f.a).join(' ')).includes(norm(k))) warn(p.slug, `kulcsszó hiányzik a törzsből: "${k}"`);
  if (p.faq.length < 4) warn(p.slug, `csak ${p.faq.length} GYIK (<4)`);
  const ids = p.sections.map(s => s.id);
  if (new Set(ids).size !== ids.length) warn(p.slug, 'duplikált szekció-id');
  // belső linkek
  const links = [...html.matchAll(/href="(\/[a-z0-9\-\/#]*)"/g)].map(m => m[1].split('#')[0]).filter(Boolean);
  const bodyLinks = [...p.sections.map(s => s.html).join(' ').matchAll(/href="(\/[a-z0-9\-\/]*)/g)].map(m => m[1]);
  if (bodyLinks.length < 4) warn(p.slug, `csak ${bodyLinks.length} belső link a törzsben (<4)`);
  for (const l of new Set(links)) {
    const slug = l.replace(/^\//, '').replace(/\/$/, '');
    if (slug === '' || slug === 'blog') continue;
    if (!existing.has(slug) && !allSlugs.has(slug)) warn(p.slug, `törött belső link: ${l}`);
  }
  // képek
  for (const m of html.matchAll(/src="(\/images\/[^"]+)"/g)) if (!fs.existsSync(path.join(ROOT, m[1]))) warn(p.slug, `hiányzó kép: ${m[1]}`);
  // CRO
  const ctas = (html.match(/href="#idopont"/g) || []).length;
  if (ctas < 5) warn(p.slug, `csak ${ctas} #idopont CTA`);
  if (!/class="midcta"/.test(html)) warn(p.slug, 'nincs midcta');
  if (!/class="conv"/.test(html)) warn(p.slug, 'nincs conv doboz');
  if (!/(sos|med-note)/.test(html)) warn(p.slug, 'nincs orvosi keretezés');
  // olvashatóság
  const sentences = prose.split(/[.!?]+\s/).filter(s => s.trim().length > 0);
  const avg = prose.split(' ').length / sentences.length;
  if (avg > 19) warn(p.slug, `átlagos mondathossz ${avg.toFixed(1)} szó (>19)`);
  const longs = sentences.filter(s => s.split(' ').length > 32).length;
  if (longs > 3) warn(p.slug, `${longs} mondat 32 szó fölött`);
  const dashes = (prose.match(/ – /g) || []).length;
  if (dashes / sentences.length > 0.22) warn(p.slug, `sok gondolatjel: ${dashes} / ${sentences.length} mondat`);
  // JSON-LD
  try { JSON.parse(html.match(/<script type="application\/ld\+json">\n([\s\S]*?)\n<\/script>/)[1]); } catch (e) { warn(p.slug, 'JSON-LD hibás: ' + e.message); }
  // tag-egyensúly
  for (const t of ['div', 'section', 'article', 'ul', 'ol', 'table', 'details', 'nav', 'p']) {
    const o = (html.match(new RegExp(`<${t}[\\s>]`, 'g')) || []).length, c = (html.match(new RegExp(`</${t}>`, 'g')) || []).length;
    if (o !== c) warn(p.slug, `<${t}> nyit ${o} / zár ${c}`);
  }
  console.log(`✓ ${p.slug.padEnd(50)} ${String(wc).padStart(5)} szó · ${sentences.length} mondat · átl. ${avg.toFixed(1)} · ${ctas} CTA · ${bodyLinks.length} belső link · ${p.faq.length} GYIK`);
}
console.log(problems ? `\n${problems} figyelmeztetés` : '\nMinden rendben.');
process.exitCode = problems ? 1 : 0;
