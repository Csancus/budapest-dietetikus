'use strict';
// Kalóriatáblázat – kereshető, szűrhető tábla + kalóriaszükséglet-számítás.
// Értékek 100 g-ra, kerekített átlagok (USDA FoodData Central és magyar tápanyagtáblázatok alapján).

const FOODS = [
  // [kategória, név, kcal, fehérje g, zsír g, szénhidrát g]
  ['Gabona, pékáru', 'Fehér kenyér', 265, 9, 3, 49],
  ['Gabona, pékáru', 'Teljes kiőrlésű kenyér', 250, 11, 4, 41],
  ['Gabona, pékáru', 'Rozskenyér', 230, 8, 2, 45],
  ['Gabona, pékáru', 'Zsemle', 275, 9, 2, 55],
  ['Gabona, pékáru', 'Kifli', 290, 9, 3, 58],
  ['Gabona, pékáru', 'Croissant', 406, 8, 21, 46],
  ['Gabona, pékáru', 'Sajtos pogácsa', 420, 9, 27, 36],
  ['Gabona, pékáru', 'Lángos (natúr)', 350, 7, 17, 42],
  ['Gabona, pékáru', 'Zabpehely (száraz)', 370, 13, 7, 60],
  ['Gabona, pékáru', 'Müzli (natúr)', 360, 9, 6, 65],
  ['Gabona, pékáru', 'Főtt fehér rizs', 130, 2.7, 0.3, 28],
  ['Gabona, pékáru', 'Főtt barna rizs', 123, 2.7, 1, 26],
  ['Gabona, pékáru', 'Főtt tészta (durum)', 158, 6, 1, 31],
  ['Gabona, pékáru', 'Főtt teljes kiőrlésű tészta', 150, 6, 1, 30],
  ['Gabona, pékáru', 'Főtt kuszkusz', 112, 4, 0.2, 23],
  ['Gabona, pékáru', 'Főtt bulgur', 83, 3, 0.2, 19],
  ['Gabona, pékáru', 'Főtt hajdina', 92, 3.4, 0.6, 20],
  ['Gabona, pékáru', 'Főtt quinoa', 120, 4.4, 1.9, 21],
  ['Gabona, pékáru', 'Főtt köles', 119, 3.5, 1, 23],
  ['Gabona, pékáru', 'Főtt burgonya', 87, 2, 0.1, 20],
  ['Gabona, pékáru', 'Sült krumpli (hasábburgonya)', 312, 3.4, 15, 41],
  ['Gabona, pékáru', 'Édesburgonya (sült)', 90, 2, 0.2, 21],
  ['Gabona, pékáru', 'Kukorica (főtt)', 96, 3.4, 1.5, 21],
  ['Gabona, pékáru', 'Rizskeksz', 387, 8, 3, 82],
  ['Hüvelyes', 'Főtt lencse', 116, 9, 0.4, 20],
  ['Hüvelyes', 'Főtt csicseriborsó', 164, 9, 2.6, 27],
  ['Hüvelyes', 'Főtt vörösbab', 127, 8.7, 0.5, 23],
  ['Hüvelyes', 'Főtt sárgaborsó', 118, 8, 0.4, 21],
  ['Hüvelyes', 'Zöldborsó', 81, 5, 0.4, 14],
  ['Hüvelyes', 'Edamame (zöld szójabab)', 122, 11, 5, 10],
  ['Hüvelyes', 'Tofu (natúr)', 76, 8, 4.8, 1.9],
  ['Zöldség', 'Paradicsom', 18, 0.9, 0.2, 3.9],
  ['Zöldség', 'Paprika (tv)', 26, 1, 0.3, 6],
  ['Zöldség', 'Uborka', 15, 0.7, 0.1, 3.6],
  ['Zöldség', 'Fejes saláta', 15, 1.4, 0.2, 2.9],
  ['Zöldség', 'Spenót', 23, 2.9, 0.4, 3.6],
  ['Zöldség', 'Brokkoli', 34, 2.8, 0.4, 7],
  ['Zöldség', 'Karfiol', 25, 1.9, 0.3, 5],
  ['Zöldség', 'Fejes káposzta', 25, 1.3, 0.1, 6],
  ['Zöldség', 'Kelbimbó', 43, 3.4, 0.3, 9],
  ['Zöldség', 'Sárgarépa', 41, 0.9, 0.2, 10],
  ['Zöldség', 'Cukkini', 17, 1.2, 0.3, 3.1],
  ['Zöldség', 'Padlizsán', 25, 1, 0.2, 6],
  ['Zöldség', 'Vöröshagyma', 40, 1.1, 0.1, 9],
  ['Zöldség', 'Csiperkegomba', 22, 3.1, 0.3, 3.3],
  ['Zöldség', 'Cékla', 43, 1.6, 0.2, 10],
  ['Zöldség', 'Zöldbab', 31, 1.8, 0.1, 7],
  ['Zöldség', 'Sütőtök', 26, 1, 0.1, 6.5],
  ['Zöldség', 'Avokádó', 160, 2, 15, 9],
  ['Zöldség', 'Fokhagyma', 149, 6.4, 0.5, 33],
  ['Zöldség', 'Retek', 16, 0.7, 0.1, 3.4],
  ['Gyümölcs', 'Alma', 52, 0.3, 0.2, 14],
  ['Gyümölcs', 'Banán', 89, 1.1, 0.3, 23],
  ['Gyümölcs', 'Narancs', 47, 0.9, 0.1, 12],
  ['Gyümölcs', 'Eper', 32, 0.7, 0.3, 8],
  ['Gyümölcs', 'Málna', 52, 1.2, 0.7, 12],
  ['Gyümölcs', 'Áfonya', 57, 0.7, 0.3, 14],
  ['Gyümölcs', 'Szőlő', 69, 0.7, 0.2, 18],
  ['Gyümölcs', 'Körte', 57, 0.4, 0.1, 15],
  ['Gyümölcs', 'Őszibarack', 39, 0.9, 0.3, 10],
  ['Gyümölcs', 'Görögdinnye', 30, 0.6, 0.2, 8],
  ['Gyümölcs', 'Sárgadinnye', 34, 0.8, 0.2, 8],
  ['Gyümölcs', 'Kivi', 61, 1.1, 0.5, 15],
  ['Gyümölcs', 'Mangó', 60, 0.8, 0.4, 15],
  ['Gyümölcs', 'Szilva', 46, 0.7, 0.3, 11],
  ['Gyümölcs', 'Cseresznye', 63, 1, 0.2, 16],
  ['Gyümölcs', 'Ananász', 50, 0.5, 0.1, 13],
  ['Gyümölcs', 'Aszalt szilva', 240, 2.2, 0.4, 64],
  ['Gyümölcs', 'Datolya', 277, 1.8, 0.2, 75],
  ['Gyümölcs', 'Citrom', 29, 1.1, 0.3, 9],
  ['Tejtermék', 'Tej 2,8%', 60, 3.3, 2.8, 4.8],
  ['Tejtermék', 'Tej 1,5%', 47, 3.4, 1.5, 4.9],
  ['Tejtermék', 'Natúr joghurt', 61, 3.5, 3.3, 4.7],
  ['Tejtermék', 'Görög joghurt 10%', 130, 4, 10, 4],
  ['Tejtermék', 'Kefir', 55, 3.3, 2, 4.7],
  ['Tejtermék', 'Félzsíros tehéntúró', 130, 16, 5, 3.5],
  ['Tejtermék', 'Cottage cheese', 98, 11, 4.3, 3.4],
  ['Tejtermék', 'Trappista sajt', 340, 26, 26, 0.5],
  ['Tejtermék', 'Mozzarella', 280, 18, 22, 2.5],
  ['Tejtermék', 'Parmezán', 431, 38, 29, 4],
  ['Tejtermék', 'Camembert', 300, 20, 24, 0.5],
  ['Tejtermék', 'Feta', 264, 14, 21, 4],
  ['Tejtermék', 'Tejföl 20%', 200, 2.8, 20, 3.5],
  ['Tejtermék', 'Vaj', 717, 0.9, 81, 0.1],
  ['Hús, hal, tojás', 'Csirkemell (bőr nélkül, sült)', 165, 31, 3.6, 0],
  ['Hús, hal, tojás', 'Csirkecomb (bőrrel, sült)', 230, 24, 15, 0],
  ['Hús, hal, tojás', 'Pulykamell (sült)', 135, 30, 1, 0],
  ['Hús, hal, tojás', 'Sertéskaraj (sült)', 200, 27, 10, 0],
  ['Hús, hal, tojás', 'Sertéstarja (sült)', 280, 20, 22, 0],
  ['Hús, hal, tojás', 'Marha hátszín (sült)', 220, 28, 12, 0],
  ['Hús, hal, tojás', 'Darált marhahús 20%', 250, 17, 20, 0],
  ['Hús, hal, tojás', 'Gépsonka', 110, 18, 3, 1.5],
  ['Hús, hal, tojás', 'Párizsi', 250, 12, 22, 3],
  ['Hús, hal, tojás', 'Téliszalámi', 480, 25, 42, 1],
  ['Hús, hal, tojás', 'Házi kolbász', 370, 20, 32, 2],
  ['Hús, hal, tojás', 'Szalonna', 550, 12, 55, 0],
  ['Hús, hal, tojás', 'Tojás (1 db ≈ 60 g = 86 kcal)', 143, 12.6, 9.5, 0.7],
  ['Hús, hal, tojás', 'Lazac (sült)', 208, 20, 13, 0],
  ['Hús, hal, tojás', 'Tonhal konzerv (vízben)', 116, 26, 1, 0],
  ['Hús, hal, tojás', 'Hekk (sült, panír nélkül)', 90, 17, 1, 0],
  ['Hús, hal, tojás', 'Pisztráng', 119, 20, 3.5, 0],
  ['Hús, hal, tojás', 'Garnéla', 99, 24, 0.3, 0.2],
  ['Hús, hal, tojás', 'Csirkemáj (sült)', 167, 24, 6, 1],
  ['Olaj, olajos mag', 'Olívaolaj', 884, 0, 100, 0],
  ['Olaj, olajos mag', 'Napraforgóolaj', 884, 0, 100, 0],
  ['Olaj, olajos mag', 'Dió', 654, 15, 65, 14],
  ['Olaj, olajos mag', 'Mandula', 579, 21, 50, 22],
  ['Olaj, olajos mag', 'Kesudió', 553, 18, 44, 30],
  ['Olaj, olajos mag', 'Földimogyoró', 567, 26, 49, 16],
  ['Olaj, olajos mag', 'Mogyoróvaj', 588, 25, 50, 20],
  ['Olaj, olajos mag', 'Tökmag', 559, 30, 49, 11],
  ['Olaj, olajos mag', 'Napraforgómag', 584, 21, 51, 20],
  ['Olaj, olajos mag', 'Lenmag', 534, 18, 42, 29],
  ['Olaj, olajos mag', 'Chia mag', 486, 17, 31, 42],
  ['Édesség, snack, ital', 'Tejcsokoládé', 535, 7.6, 30, 59],
  ['Édesség, snack, ital', 'Étcsokoládé 70%', 598, 8, 43, 46],
  ['Édesség, snack, ital', 'Méz', 304, 0.3, 0, 82],
  ['Édesség, snack, ital', 'Kristálycukor', 400, 0, 0, 100],
  ['Édesség, snack, ital', 'Keksz (vajas)', 480, 6, 20, 68],
  ['Édesség, snack, ital', 'Chips', 536, 7, 35, 53],
  ['Édesség, snack, ital', 'Fagylalt (tejes)', 207, 3.5, 11, 24],
  ['Édesség, snack, ital', 'Palacsinta (natúr)', 227, 6, 7, 33],
  ['Édesség, snack, ital', 'Pizza (sajtos)', 266, 11, 10, 33],
  ['Édesség, snack, ital', 'Hamburger', 295, 17, 14, 24],
  ['Édesség, snack, ital', 'Rántott hús', 300, 20, 18, 12],
  ['Édesség, snack, ital', 'Kóla', 42, 0, 0, 10.6],
  ['Édesség, snack, ital', 'Narancslé (100%)', 45, 0.7, 0.2, 10],
  ['Édesség, snack, ital', 'Sör (világos)', 43, 0.5, 0, 3.6],
  ['Édesség, snack, ital', 'Vörösbor', 85, 0.1, 0, 2.6],
  ['Édesség, snack, ital', 'Fekete kávé', 2, 0.1, 0, 0]
];

const cats = [...new Set(FOODS.map(f => f[0]))];
const rows = FOODS.map(f => `<tr data-c="${f[0]}"><td>${f[1]}</td><td>${f[2]}</td><td>${f[3]}</td><td>${f[4]}</td><td>${f[5]}</td></tr>`).join('\n');

const tableHtml = `
<div class="kt-tools">
  <label class="kt-search">Keresés az élelmiszerek közt <input type="search" id="kt-q" placeholder="pl. rizs, csirke, joghurt…" autocomplete="off" /></label>
  <label class="kt-cat">Kategória <select id="kt-c"><option value="">Mind (${FOODS.length} élelmiszer)</option>${cats.map(c => `<option>${c}</option>`).join('')}</select></label>
</div>
<div class="tblwrap">
<table class="tbl kt" id="kt">
<caption>Kalóriatáblázat – 100 grammra vonatkozó, kerekített átlagértékek. Kattints a fejlécre a rendezéshez.</caption>
<thead><tr><th data-s="t">Élelmiszer</th><th data-s="n">kcal</th><th data-s="n">Fehérje (g)</th><th data-s="n">Zsír (g)</th><th data-s="n">Szénhidrát (g)</th></tr></thead>
<tbody>
${rows}
</tbody>
</table>
</div>
<p class="tblnote" id="kt-n">${FOODS.length} élelmiszer. A feldolgozott termékeknél (felvágott, sajt, pékáru) a gyártók közt 10–20% eltérés is lehet, ott a csomagoláson lévő érték a mérvadó.</p>
<script>
(function(){
  var q=document.getElementById('kt-q'),c=document.getElementById('kt-c'),t=document.getElementById('kt'),n=document.getElementById('kt-n');
  if(!q||!t)return;
  var rows=[].slice.call(t.tBodies[0].rows);
  function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'');}
  function f(){var s=norm(q.value.trim()),k=c.value,m=0;rows.forEach(function(r){var ok=(!k||r.getAttribute('data-c')===k)&&(!s||norm(r.cells[0].textContent).indexOf(s)>-1);r.style.display=ok?'':'none';if(ok)m++;});n.textContent=m+' élelmiszer a szűrés szerint. A feldolgozott termékeknél a csomagoláson lévő érték a mérvadó.';}
  q.addEventListener('input',f);c.addEventListener('change',f);
  [].forEach.call(t.tHead.rows[0].cells,function(th,i){th.style.cursor='pointer';th.title='Rendezés';var asc=true;th.addEventListener('click',function(){asc=!asc;var num=th.getAttribute('data-s')==='n';rows.sort(function(a,b){var x=a.cells[i].textContent,y=b.cells[i].textContent;if(num){x=parseFloat(x);y=parseFloat(y);return asc?x-y:y-x;}return asc?x.localeCompare(y,'hu'):y.localeCompare(x,'hu');});rows.forEach(function(r){t.tBodies[0].appendChild(r);});});});
})();
</script>`;

module.exports = [
  {
    slug: 'kaloriatablazat',
    title: 'Kalóriatáblázat – 130 élelmiszer kalóriája | Rónay Barbara',
    metaDesc: 'Kereshető kalóriatáblázat 130 ételre: kcal, fehérje, zsír, szénhidrát 100 grammra. Napi kalóriaszükséglet-számítás, adag-átváltás, gyakori hibák. Dietetikustól.',
    h1: 'Kalóriatáblázat – ételek kalóriája és tápértéke egy helyen',
    cat: 'Kalória és energia',
    kw: ['kalóriatáblázat', 'kalória táblázat', 'ételek kalóriatartalma', 'napi kalóriaszükséglet', 'kalóriaszámolás', 'alapanyagcsere'],
    hero: '/images/blog/ki-az-a-dietetikus-egeszseges-etrend.webp',
    heroAlt: 'Kimért, változatos alapanyagok egy asztalon – a kalóriatáblázat a tudatos étkezés kiindulópontja',
    date: '2026-09-09',
    lede: 'Ez a <strong>kalóriatáblázat</strong> 130 hétköznapi élelmiszer energiatartalmát és makrotápanyagait mutatja 100 grammra. Kereshető, szűrhető, rendezhető. Alatta pedig leírom, hogyan számold ki a saját napi kalóriaszükségletedet, és miért nem a kalória az egyetlen szám, ami a testsúlyodat mozgatja.',
    about: { '@type': 'Thing', name: 'Kalóriatáblázat', alternateName: ['Tápértéktáblázat', 'Kalóriatartalom'] },
    extraStyle: `.kt-tools{display:flex;gap:14px;flex-wrap:wrap;margin:0 0 14px}.kt-tools label{display:flex;flex-direction:column;gap:6px;font-size:.88rem;font-weight:600;color:var(--brand-dark,#1f4a37);flex:1 1 220px}.kt-tools input,.kt-tools select{font:inherit;padding:10px 12px;border:1px solid var(--line,#e2e4d8);border-radius:10px;background:#fff}.kt td:nth-child(n+2){text-align:right;font-variant-numeric:tabular-nums}.kt th:nth-child(n+2){text-align:right}.kt tbody tr:nth-child(even){background:#fafbf7}.kt tbody td:first-child{white-space:normal}`,
    midctaAfter: ['kaloriatablazat', 'miert-nem-eleg'],
    midctaText: 'Nem tudod, mennyi a te napi kereted? Megmérjük az alapanyagcserédet.',
    midctaAlt: { href: '/testosszetetel-meres', label: 'Testösszetétel-mérés: az alapanyagcseréd pontosan' },
    sections: [
      {
        id: 'mire-jo',
        h2: 'Mire jó egy kalóriatáblázat, és mire nem?',
        html: `<p>A <strong>kalóriatáblázat</strong> (sokan <strong>kalória táblázat</strong> néven keresik) arra jó, hogy arányokat láss az <strong>ételek kalóriatartalma</strong> közt. Hogy egy marék dió több energiát ad, mint egy tányér főtt rizs. Hogy a „könnyű” müzli és a kifli között alig van különbség. Hogy a sült krumpli háromszor annyi kalória, mint a főtt burgonya, pedig ugyanaz az alapanyag.</p>
<p>Arra viszont nem jó, hogy kizárólag ez alapján állítsd össze az étrendedet. A 100 grammos érték nem mondja meg, mennyi a te adagod. Nem mondja meg, mennyire laksz jól tőle. És nem mondja meg, hogy a szervezeted a bevitt energiát zsírba rakja, vagy izomban és melegben használja el. Erről a táblázat után részletesen írok.</p>
<p>A táblázatban az értékek <strong>100 grammra</strong> vonatkoznak, <strong>elkészített</strong> állapotban ott, ahol ez számít. A főtt rizs és a száraz rizs között háromszoros a különbség, mert a főzés során vizet vesz fel. Ez a leggyakoribb hiba a kalóriaszámolásban.</p>`
      },
      {
        id: 'kaloriatablazat',
        h2: 'Kalóriatáblázat – 130 élelmiszer 100 grammra',
        tocLabel: 'A kalóriatáblázat',
        html: tableHtml
      },
      {
        id: 'adagok',
        h2: 'Hogyan váltsd át adagra a 100 grammos értéket?',
        html: `<p>A táblázat 100 grammban mér, a tányérod nem. Néhány gyakori adag, amivel a fejben számolás egyszerűbb lesz:</p>
<div class="tblwrap">
<table class="tbl">
<caption>Gyakori adagok súlya és energiatartalma (kerekített értékek)</caption>
<thead><tr><th>Adag</th><th>Súly</th><th>Energia</th></tr></thead>
<tbody>
<tr><td>1 szelet kenyér</td><td>30–35 g</td><td>80–95 kcal</td></tr>
<tr><td>1 zsemle vagy kifli</td><td>55–60 g</td><td>150–175 kcal</td></tr>
<tr><td>1 evőkanál olaj</td><td>10 g</td><td>88 kcal</td></tr>
<tr><td>1 evőkanál méz</td><td>20 g</td><td>60 kcal</td></tr>
<tr><td>1 tojás</td><td>60 g</td><td>86 kcal</td></tr>
<tr><td>1 közepes alma</td><td>180 g</td><td>95 kcal</td></tr>
<tr><td>1 banán</td><td>120 g</td><td>105 kcal</td></tr>
<tr class="hl"><td>1 marék dió vagy mandula</td><td>30 g</td><td>175–195 kcal</td></tr>
<tr><td>1 pohár tej (2,8%)</td><td>250 ml</td><td>150 kcal</td></tr>
<tr><td>1 adag főtt rizs vagy tészta köretként</td><td>150 g</td><td>195–240 kcal</td></tr>
<tr><td>1 csirkemell (sült)</td><td>150 g</td><td>250 kcal</td></tr>
<tr><td>1 tábla tejcsokoládé</td><td>100 g</td><td>535 kcal</td></tr>
</tbody>
</table>
</div>
<p class="tblnote">Az adagsúlyokat konyhai mérleggel érdemes egyszer ellenőrizni. Aki egy hétig mér, utána szemre is pontosabban becsül.</p>
<p>Két dolog ugrik ki ebből. Az olajos magvak és az olaj a legkoncentráltabb energiaforrások: egy marék dió annyi, mint két szelet kenyér. Ez nem azt jelenti, hogy kerülni kell őket, hanem hogy mennyiséget kell mérni. A másik: az italok. Egy pohár narancslé vagy kóla 100–110 kcal, amit a szervezet szinte azonnal felszív, és jóllakottságot nem ad.</p>`
      },
      {
        id: 'napi-kaloriaszukseglet',
        h2: 'Napi kalóriaszükséglet – hogyan számold ki?',
        html: `<p>A <strong>napi kalóriaszükséglet</strong> két részből áll. Az <strong>alapanyagcsere</strong> az, amit a tested nyugalomban, fekve is eléget: a szív, a légzés, az agy, a hőtermelés. Erre jön a mozgás és az emésztés energiaigénye.</p>
<p>Az alapanyagcserét a leggyakrabban a Mifflin–St Jeor-képlettel becsülik:</p>
<ul>
<li><strong>Nő:</strong> 10 × testsúly (kg) + 6,25 × magasság (cm) − 5 × életkor − 161</li>
<li><strong>Férfi:</strong> 10 × testsúly (kg) + 6,25 × magasság (cm) − 5 × életkor + 5</li>
</ul>
<p>Példa: egy 40 éves, 168 cm magas, 72 kg-os nő alapanyagcseréje 10 × 72 + 6,25 × 168 − 5 × 40 − 161 = <strong>1 409 kcal</strong>. Ezt szorozzuk az aktivitási szinttel:</p>
<div class="tblwrap">
<table class="tbl">
<caption>Aktivitási szorzók a napi kalóriaszükséglet becsléséhez</caption>
<thead><tr><th>Életmód</th><th>Szorzó</th><th>A példa (1 409 kcal alap)</th></tr></thead>
<tbody>
<tr><td>Ülő munka, alig mozgás</td><td>1,2</td><td>1 690 kcal</td></tr>
<tr><td>Könnyű aktivitás, heti 1–3 edzés</td><td>1,375</td><td>1 940 kcal</td></tr>
<tr class="hl"><td>Közepes aktivitás, heti 3–5 edzés</td><td>1,55</td><td>2 180 kcal</td></tr>
<tr><td>Nagy aktivitás, heti 6–7 edzés</td><td>1,725</td><td>2 430 kcal</td></tr>
<tr><td>Fizikai munka + napi edzés</td><td>1,9</td><td>2 680 kcal</td></tr>
</tbody>
</table>
</div>
<p class="tblnote">A képlet átlagos testösszetételre készült. Sok izommal alábecsül, sok zsírszövettel felülbecsül, akár 200–300 kalóriával.</p>
<p>Fogyáshoz ebből jellemzően 300–500 kcal-t szoktak levonni. Ennél nagyobb megvonás rövid távon gyorsabb, de az izomtömeget és az alapanyagcserét is viszi magával, ezért hosszabb távon visszaüt. Erről a <a href="/dietetikus-testsulykontroll">testsúlykontroll</a> oldalon írok részletesen.</p>`
      },
      {
        id: 'miert-nem-eleg',
        h2: 'Miért nem elég a kalóriaszámolás?',
        html: `<p>A képlet a testsúlyodból számol, de a testsúly két nagyon különböző dolgot takar: izmot és zsírt. Egy kiló izom nyugalomban is többet éget, mint egy kiló zsír. Két egyforma súlyú és magasságú embernek ezért 100–300 kalóriával eltérhet a valódi alapanyagcseréje. A képlet ezt nem látja, a <a href="/testosszetetel-meres">testösszetétel-mérés</a> igen.</p>
<p>A másik, amit a <strong>kalóriaszámolás</strong> nem lát: a hormonok. <a href="/dietetikus-hormonalis-problemak">Pajzsmirigy-alulműködés</a> mellett az alapanyagcsere 10–15%-kal alacsonyabb lehet, mint amit a képlet ad. <a href="/ir-dieta">Inzulinrezisztenciával</a> ugyanaz a kalóriamennyiség nagyobb arányban kerül raktárba. Tartós stressz és kevés alvás mellett az éhséghormonok tolódnak el, és a kiszámolt keret egyszerűen nem tartható.</p>
<p>Ezért látom a rendelőben rendszeresen, hogy valaki hónapok óta pontosan számol, és mégsem mozdul a mérleg. Ilyenkor nem a fegyelem hiányzik, hanem a számítás alapja: a saját, mért alapanyagcsere és a hormonális háttér.</p>
<div class="sos">
<p class="sos__t">Mikor ne kalóriát számolj?</p>
<p>Ha az étkezés körül szorongás, bűntudat, kontrollvesztés vagy titkolt evés jelenik meg, a kalóriaszámolás rontja a helyzetet. Ilyenkor az első lépés nem a táblázat, hanem egy szakemberrel folytatott beszélgetés. Evészavar gyanújánál pszichológus vagy pszichiáter bevonása szükséges, a dietetikus ezzel párhuzamosan tud segíteni.</p>
</div>`
      },
      {
        id: 'gyakori-hibak',
        h2: 'A kalóriaszámolás 6 gyakori hibája',
        html: `<ol>
<li><strong>Száraz és főtt súly keverése.</strong> 100 g száraz rizs 350 kcal, 100 g főtt rizs 130. A táblázatokban mindig nézd meg, melyikről van szó.</li>
<li><strong>Az olaj kifelejtése.</strong> A serpenyőbe öntött két evőkanál olaj 180 kcal, ami a legtöbb naplóból hiányzik.</li>
<li><strong>Az italok kifelejtése.</strong> Gyümölcslé, tejeskávé, sör, üdítő: napi 200–400 kcal, ami „nem étel”.</li>
<li><strong>Szemre becsült adagok.</strong> A kutatásokban az emberek átlagosan 20–30%-kal alábecsülik, amit megettek. Egy hét méréssel ez a hiba eltűnik.</li>
<li><strong>Túl alacsony cél.</strong> Az alapanyagcsere alá menni rövid ideig lehet, tartósan nem. Az izomvesztés és a fáradtság a jele.</li>
<li><strong>Csak a kalóriát nézni.</strong> 300 kcal csokoládé és 300 kcal csirkemell brokkolival nem ugyanazt csinálja a vércukroddal, a jóllakottságoddal és az izmaiddal. A fehérje- és rostmennyiség legalább annyira számít.</li>
</ol>
<p>A táblázat tehát eszköz, nem módszer. Ha eljutottál oda, hogy pontosan számolsz, és mégsem történik semmi, akkor nem több táblázat kell, hanem egy mérés, ami megmondja, mi a te kiindulópontod. A <a href="/arak">START konzultáción</a> ezt mérjük meg: alapanyagcsere, izom- és zsírtömeg, zsigeri zsír, hormonprofil. Ebből lesz szám, amivel dolgozni lehet. Ha inkább először tájékozódnál, az <a href="/egeszseges-eletmod/egeszseges-taplalkozas">egészséges táplálkozás</a> és a <a href="/szemelyre-szabott-etrend">személyre szabott étrend</a> oldalon folytasd.</p>`
      }
    ],
    faq: [
      { q: 'Melyik ételben van a legtöbb kalória?', a: 'Tömegre vetítve az olajok és a zsírok (884 kcal/100 g), utána az olajos magvak (550–650 kcal), a csokoládé (535–600 kcal), a chips és a keksz (480–540 kcal). A zöldségek a másik véglet: uborka, saláta, paradicsom 15–20 kcal 100 grammonként.' },
      { q: 'Hány kalóriát kell ennem naponta a fogyáshoz?', a: 'A saját kalóriaszükségletedből érdemes 300–500 kcal-t levonni, ami heti 0,3–0,5 kg fogyást hoz. Egy átlagos, ülő munkát végző nőnek ez 1 400–1 600, férfinak 1 700–1 900 kcal körül van, de sose az alapanyagcsere alá, mert az izomvesztéssel és lassuló anyagcserével jár.' },
      { q: 'Mennyi kalória van egy tojásban?', a: 'Egy közepes, 60 grammos tojás kb. 86 kcal, 7,5 g fehérjével és 5,7 g zsírral. Szénhidrátot alig tartalmaz. 100 grammra vetítve 143 kcal.' },
      { q: 'Miért nem fogyok, pedig számolom a kalóriát?', a: 'A leggyakoribb okok: az alapanyagcseréd alacsonyabb, mint amit a képlet ad (kevés izom, pajzsmirigy-alulműködés), szemre becsülsz és alábecsülsz, kimaradnak az italok és az olaj, vagy inzulinrezisztencia miatt ugyanaz a mennyiség nagyobb arányban raktározódik. Testösszetétel-méréssel és hormonprofillal ez pár hét alatt kideríthető.' },
      { q: 'A kalóriatáblázat értékei pontosak?', a: 'Átlagértékek. A természetes alapanyagoknál (gyümölcs, zöldség, hús) a fajta és az érettség 5–15% eltérést ad. Feldolgozott terméknél a gyártó csomagolásán lévő érték a mérvadó. A táblázat arányok és nagyságrendek megértésére való, nem grammra pontos könyvelésre.' }
    ],
    cluster: {
      title: 'Kapcsolódó oldalak a testsúly és az energia témában',
      links: [
        { href: '/testosszetetel-meres', label: 'Testösszetétel-mérés – az alapanyagcseréd mérve, nem becsülve' },
        { href: '/dietetikus-testsulykontroll', label: 'Testsúlykontroll és fogyás dietetikussal' },
        { href: '/elhizas-kezelese', label: 'Elhízás kezelése – miért nem akaraterő kérdése' },
        { href: '/szemelyre-szabott-etrend', label: 'Személyre szabott étrend' },
        { href: '/sportdietetikus/sporttaplalkozas-alapjai', label: 'Sporttáplálkozás alapjai – energia, szénhidrát, fehérje' }
      ]
    },
    medNote: 'a kalóriatáblázat és a kalóriaszükséglet-számítás általános tájékoztató jellegű, átlagértékekkel dolgozik, és nem helyettesíti az egyéni dietetikai vagy orvosi tanácsadást. Betegség, terhesség, szoptatás, gyermekkor vagy evészavar esetén az étrendet szakemberrel kell egyeztetni.',
    reviewsTitle: 'Vélemények a dietetikai munkámról',
    reviewLead: { lead: 'Hormonális ok mögött a nehezen mozduló testsúly', body: '„Régóta voltak problémáim, már az első vizsgálat során kiderült, melyik hormon működik helytelenül. A javaslatokat követve nagyjából egy hónap alatt teljesen rendbe jöttem és 7 kilót fogytam.”', by: 'Évi Juhász-Szabó' },
    conv: {
      h3: 'Tudd meg a saját számodat, ne az átlagot',
      p: 'A táblázat átlagot mutat, a tested nem átlagos. A START konzultáción megmérjük, mennyit éget a szervezeted valójában, és mi tartja vissza a változást:',
      bullets: [
        '<strong>BODY SHAPE testösszetétel-mérés</strong> – alapanyagcsere, izom- és zsírtömeg, zsigeri zsír',
        '<strong>Hormonprofil</strong> – pajzsmirigy, inzulin, kortizol: ami a kalóriaképletből kimarad',
        '<strong>Ásványianyag-vizsgálat</strong> – magnézium, cink, szelén, vas',
        '<strong>Írásos terápiás terv</strong> – a te kalóriakereteddel és konkrét étrenddel'
      ],
      cta: 'Időpontot foglalok a START konzultációra'
    },
    related: [
      { href: '/testosszetetel-meres', img: '/images/blog/tartos-faradtsag-etrend-vercukor.webp', alt: 'Testösszetétel-mérés – izom, zsír, alapanyagcsere', cat: 'Felmérés', title: 'Testösszetétel-mérés – mit mutat meg a mérleg helyett?' },
      { href: '/dietetikus-testsulykontroll', img: '/images/blog/eletmodvaltas-kiegyensulyozott-etkezes.webp', alt: 'Kiegyensúlyozott étkezés – testsúlykontroll dietetikussal', cat: 'Testsúlykontroll', title: 'Testsúlykontroll és fogyás dietetikussal' },
      { href: '/elhizas-kezelese', img: '/images/blog/holisztikus-taplalkozas-egeszseg.webp', alt: 'Holisztikus szemlélet az elhízás kezelésében', cat: 'Testsúlykontroll', title: 'Elhízás kezelése dietetikussal' },
      { href: '/sportdietetikus/sporttaplalkozas-alapjai', img: '/images/blog/rostfogyasztas-noveles-zoldsegek.webp', alt: 'Sporttáplálkozás alapjai – energia és tápanyagok', cat: 'Sportdietetika', title: 'Sporttáplálkozás alapjai' }
    ]
  }
];
