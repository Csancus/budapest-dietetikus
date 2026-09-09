// Az új oldalak bekötése a site-ba: nav, footer, űrlap, sitemap, kereszthivatkozások.
// Idempotens: többször futtatva nem duplikál. Futtatás: node _build/integrate.js
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://www.budapest-dietetikus.hu';
const TODAY = '2026-09-10';
const pages = require('./pages.js');

function walk(dir, out = []) {
  for (const d of fs.readdirSync(dir, { withFileTypes: true })) {
    if (d.isDirectory()) {
      if (['_build', 'node_modules', 'images', 'api', '.git', '.vercel', 'scratchpad'].includes(d.name)) continue;
      walk(path.join(dir, d.name), out);
    } else if (d.name.endsWith('.html')) out.push(path.join(dir, d.name));
  }
  return out;
}

const FOOTER_BLOCK = `    <div class="footer-areas"><h4>Sportdietetika és új témák – tudástár</h4><div class="footer-areas__grid"><a href="/sportdietetikus">Sportdietetikus Budapesten</a><a href="/sportdietetikus/sporttaplalkozas-alapjai">Sporttáplálkozás alapjai</a><a href="/sportdietetikus/edzes-elott-es-utan-mit-egyek">Mit egyek edzés előtt és után?</a><a href="/sportdietetikus/fogyas-sportolas-mellett">Fogyás sportolás mellett</a><a href="/cukorbetegseg-etrend">Cukorbetegség étrend</a><a href="/glukozmonitor">Glükózmonitor (CGM)</a><a href="/eletmodvaltas">Életmódváltás</a><a href="/elhizas-kezelese">Elhízás kezelése</a><a href="/menopauza-etrend">Menopauza étrend</a><a href="/low-fodmap-dieta">Low FODMAP diéta</a><a href="/specialis-dietak">Speciális diéták</a><a href="/kaloriatablazat">Kalóriatáblázat</a><a href="/telefonos-dietetikai-konzultacio">Telefonos konzultáció</a></div></div>\n`;

let touched = 0;
for (const file of walk(ROOT)) {
  let s = fs.readFileSync(file, 'utf8');
  const before = s;
  // a) nav dropdown
  if (!s.includes('<li><a href="/sportdietetikus">Sportdietetika</a></li>')) {
    s = s.replace('<li><a href="/dietetikus-hormonalis-problemak">Hormonális problémák</a></li>', '<li><a href="/dietetikus-hormonalis-problemak">Hormonális problémák</a></li>\n          <li><a href="/sportdietetikus">Sportdietetika</a></li>');
  }
  // b) footer szakterületek oszlop
  if (!/<a href="\/sportdietetikus">Sportdietetika<\/a>\r?\n\s*<a href="\/dietetikus-hajhullas">/.test(s)) {
    s = s.replace(/(<a href="\/dietetikus-hormonalis-problemak">Hormonális problémák<\/a>)(\r?\n\s*)(<a href="\/dietetikus-hajhullas">)/, '$1$2<a href="/sportdietetikus">Sportdietetika</a>$2$3');
  }
  // c) űrlap opció
  if (!s.includes('<option>Sportdietetikai tanácsadás</option>')) {
    s = s.replace(/(<option>Testsúlykontroll<\/option>)(\r?\n\s*)/, '$1$2<option>Sportdietetikai tanácsadás</option>$2');
  }
  // d) footer tudástár blokk
  if (!s.includes('Sportdietetika és új témák – tudástár')) {
    s = s.replace(/(\s*)(<div class="footer-areas"><h4>Területek)/, '\n' + FOOTER_BLOCK + '$1$2'.replace(/^\s*\n/, ''));
    s = s.replace(/\n\n(\s*<div class="footer-areas"><h4>Sportdietetika)/, '\n$1');
  }
  if (s !== before) { fs.writeFileSync(file, s, 'utf8'); touched++; }
}
console.log(`nav/footer/űrlap: ${touched} fájl módosítva`);

// e) kereszthivatkozások meglévő oldalakon
function patch(file, find, replace, guard) {
  const p = path.join(ROOT, file);
  let s = fs.readFileSync(p, 'utf8');
  if (s.includes(guard)) return;
  if (!s.includes(find)) { console.log('  ! nem található horgony:', file); return; }
  s = s.replace(find, replace);
  fs.writeFileSync(p, s, 'utf8');
  console.log('  kereszthivatkozás:', file);
}
const related = (title, items) => `<section class="reveal" aria-label="${title}" style="max-width:1120px;margin:0 auto;padding:0 5% 40px"><div class="cluster" style="margin:0"><p class="cluster__t">${title}</p><ul class="cluster__l">${items.map(i => `<li><a href="${i[0]}">${i[1]}</a></li>`).join('')}</ul></div></section>\n`;

patch('rolam.html',
  'És természetesen sportolókkal is foglalkozom, ahol a cél lehet',
  'És természetesen <a href="/sportdietetikus">sportolókkal is foglalkozom</a>, ahol a cél lehet',
  'href="/sportdietetikus">sportolókkal');

patch('dietetikus-testsulykontroll.html', '<section id="gyik" class="reveal">',
  related('Tudástár a testsúly témában', [['/elhizas-kezelese', 'Elhízás kezelése – miért nem akaraterő kérdése?'], ['/eletmodvaltas', 'Életmódváltás – hogyan kezdjem el tartósan?'], ['/sportdietetikus/fogyas-sportolas-mellett', 'Fogyás sportolás mellett – izomvesztés nélkül'], ['/menopauza-etrend', 'Menopauza étrend – fogyás 40 felett'], ['/kaloriatablazat', 'Kalóriatáblázat és napi kalóriaszükséglet']]) + '<section id="gyik" class="reveal">',
  'Tudástár a testsúly témában');

patch('dietetikus-hormonalis-problemak.html', '<section id="gyik" class="reveal">',
  related('Tudástár a hormonális egyensúly témában', [['/menopauza-etrend', 'Menopauza étrend – változókori fogyás, hőhullám'], ['/cukorbetegseg-etrend', 'Cukorbetegség étrend szénhidrátszámolással'], ['/glukozmonitor', 'Glükózmonitor (CGM): mit mutat a vércukrodról?'], ['/ir-dieta', 'IR diéta – inzulinrezisztencia étrend'], ['/autoimmun-betegsegek/hashimoto', 'Hashimoto és az étrend']]) + '<section id="gyik" class="reveal">',
  'Tudástár a hormonális egyensúly témában');

patch('dietetikus-emesztorendszeri-panaszok.html', '<section id="gyik" class="reveal">',
  related('Tudástár az emésztés témában', [['/low-fodmap-dieta', 'Low FODMAP diéta – az IBS étrendje lépésről lépésre'], ['/specialis-dietak', 'Speciális diéták hiánybetegség nélkül'], ['/reflux', 'Reflux és az étrend'], ['/blog/hisztaminerzekenyseg', 'Hisztaminérzékenység']]) + '<section id="gyik" class="reveal">',
  'Tudástár az emésztés témában');

patch('dietetikus-taplalekintolerancia.html', '<section id="gyik" class="reveal">',
  related('Tudástár a táplálékintolerancia témában', [['/specialis-dietak', 'Speciális diéták – allergia vagy intolerancia, és mit mivel helyettesíts'], ['/low-fodmap-dieta', 'Low FODMAP diéta'], ['/autoimmun-betegsegek/coliakia', 'Cöliákia – gluténmentes étrend'], ['/blog/hisztaminerzekenyseg', 'Hisztaminérzékenység']]) + '<section id="gyik" class="reveal">',
  'Tudástár a táplálékintolerancia témában');

patch('online-dietetikai-konzultacio.html', '<a class="post" href="/arak"',
  '<a class="post" href="/telefonos-dietetikai-konzultacio">\n        <img class="post__thumb" src="/images/blog/holisztikus-taplalkozas-egeszseg.webp" alt="Telefonos dietetikai konzultáció" width="640" height="360" loading="lazy" />\n        <div class="post__b"><span class="post__cat">Szolgáltatás</span><h3>Telefonos dietetikai konzultáció – mire elég a telefon?</h3></div>\n      </a><a class="post" href="/arak"',
  '<a class="post" href="/telefonos-dietetikai-konzultacio"');

patch('ir-dieta.html', '<li><a href="/ir-dieta/receptek">',
  '<li><a href="/cukorbetegseg-etrend">Cukorbetegség étrend – ha az IR-ből diabétesz lett</a></li><li><a href="/glukozmonitor">Glükózmonitor (CGM): a vércukor-kilengések láthatóvá tétele</a></li><li><a href="/ir-dieta/receptek">',
  '<li><a href="/cukorbetegseg-etrend"');

patch('testosszetetel-meres.html', '<ul class="cluster__l"><li><a href="/testosszetetel-meres/modszerek">',
  '<ul class="cluster__l"><li><a href="/sportdietetikus">Sportdietetika – a testösszetétel-mérés sportolóknál</a></li><li><a href="/kaloriatablazat">Kalóriatáblázat és napi kalóriaszükséglet</a></li><li><a href="/testosszetetel-meres/modszerek">',
  'href="/sportdietetikus">Sportdietetika – a');

// f) sitemap
const smPath = path.join(ROOT, 'sitemap.xml');
let sm = fs.readFileSync(smPath, 'utf8');
let added = 0;
for (const p of pages) {
  const loc = `${SITE}/${p.slug}`;
  if (sm.includes(`<loc>${loc}</loc>`)) continue;
  const prio = p.parent ? '0.7' : '0.8';
  sm = sm.replace('</urlset>', `  <url><loc>${loc}</loc><lastmod>${TODAY}</lastmod><changefreq>monthly</changefreq><priority>${prio}</priority></url>\n</urlset>`);
  added++;
}
fs.writeFileSync(smPath, sm, 'utf8');
console.log(`sitemap: +${added} URL, összesen ${(sm.match(/<url>/g) || []).length}`);
