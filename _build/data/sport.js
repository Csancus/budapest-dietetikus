'use strict';
// Sportdietetika klaszter – pillér + 3 aloldal. Barbara PTE posztgraduális sportdietetikus,
// az élsportolói program (3 hónap) a ronaybarbara.hu-n él; ide „egyedi ajánlat” formában kerül.

const PARENT = { href: '/sportdietetikus', name: 'Sportdietetikus' };
const IMG = {
  a: '/images/blog/sportdietetikus-futo-rajthelyzet.webp',
  f: '/images/blog/sporttaplalkozas-etel-elokeszites-dobozok.webp',
  g: '/images/blog/edzes-utani-etkezes-tal.webp',
  h: '/images/blog/fogyas-sportolas-sulyzos-edzes.webp',
  v: '/images/blog/versenysportolo-triatlon-kerekpar.webp',
  b: '/images/blog/eletmodvaltas-kiegyensulyozott-etkezes.webp',
  c: '/images/blog/tartos-faradtsag-etrend-vercukor.webp',
  d: '/images/blog/ki-az-a-dietetikus-egeszseges-etrend.webp',
  e: '/images/blog/holisztikus-taplalkozas-egeszseg.webp'
};
const SPORT_LEAD = {
  lead: 'Testösszetétel és teljesítmény, nem csak mérlegszám',
  body: '„Életem egyik legjobb döntése volt, mikor először mentem el Barbarához. Nem csak egy dologra fókuszál, hanem egyben nézi a testet, keresi a problémát és a megoldást. A kezelések hatékonyak, a gyógymódok személyre szabottak.”',
  by: 'Mária'
};
const CLUSTER = {
  title: 'A sportdietetika témakör oldalai',
  links: [
    { href: '/sportdietetikus', label: 'Sportdietetikus Budapesten – kinek, mikor, hogyan' },
    { href: '/sportdietetikus/sporttaplalkozas-alapjai', label: 'Sporttáplálkozás alapjai – energia, szénhidrát, fehérje, zsír számokban' },
    { href: '/sportdietetikus/edzes-elott-es-utan-mit-egyek', label: 'Mit egyek edzés előtt és után? Időzítés és konkrét adagok' },
    { href: '/sportdietetikus/fogyas-sportolas-mellett', label: 'Fogyás sportolás mellett – zsírt veszíteni, izmot megtartani' },
    { href: '/sportdietetikus/versenysportoloi-program', label: 'Versenysportolói program – 3 hónapos, edzésperiódusokhoz igazított étrend' },
    { href: '/testosszetetel-meres', label: 'Testösszetétel-mérés – a sportdietetika alapmérése' }
  ]
};
const RELATED = [
  { href: '/sportdietetikus/sporttaplalkozas-alapjai', img: IMG.f, alt: 'Előre elkészített ételdobozok – a sporttáplálkozás alapjai', title: 'Sporttáplálkozás alapjai – energia, szénhidrát, fehérje, zsír' },
  { href: '/sportdietetikus/edzes-elott-es-utan-mit-egyek', img: IMG.g, alt: 'Edzés utáni tál – edzés előtti és utáni étkezés', title: 'Mit egyek edzés előtt és után?' },
  { href: '/sportdietetikus/fogyas-sportolas-mellett', img: IMG.h, alt: 'Súlyzós edzés – fogyás sportolás mellett', title: 'Fogyás sportolás mellett – zsírt veszíteni, izmot megtartani' },
  { href: '/sportdietetikus/versenysportoloi-program', img: IMG.v, alt: 'Triatlonista kerékpáron versenyen – versenysportolói program', title: 'Versenysportolói program – 3 hónap, edzésperiódusokhoz igazítva' },
  { href: '/testosszetetel-meres', img: IMG.d, alt: 'Testösszetétel-mérés – izom, zsír, alapanyagcsere', cat: 'Felmérés', title: 'Testösszetétel-mérés – mit mutat meg a mérleg helyett?' }
];
const MED = 'ez az oldal általános tájékoztató jellegű, és nem helyettesíti az egyéni sportdietetikai vagy sportorvosi tanácsadást. Versenysportban a táplálékkiegészítők használata előtt a doppingszabályokat és a sportorvos véleményét mindig egyeztetni kell. Betegség, terhesség vagy 18 év alatti sportoló esetén az étrend orvosi felügyeletet igényel.';
const CONV_SPORT = {
  h3: 'Mérjük meg, min áll a teljesítményed',
  p: 'A sportdietetika nem általános tanácsokból áll, hanem a te testösszetételedből, edzésrendedből és laborodból indul. A START konzultáción ezt mérjük fel:',
  bullets: [
    '<strong>BODY SHAPE testösszetétel-mérés</strong> – izomtömeg, zsírtömeg, sejtvíz, alapanyagcsere',
    '<strong>Hormonprofil</strong> – kortizol, pajzsmirigy, inzulin: a regeneráció és az energiaszint hormonjai',
    '<strong>Ásványianyag-vizsgálat</strong> – magnézium, vas, cink: ami az izomgörcs és a fáradtság mögött állhat',
    '<strong>Írásos terápiás terv</strong> – az edzésnapjaidhoz igazított étrenddel'
  ],
  cta: 'Időpontot foglalok sportdietetikai konzultációra'
};
const MIDCTA_SPORT = { text: 'Sportolsz, de az eredmény elmarad? Nézzük meg, mit mond a tested.', alt: { href: '/arak#arak', label: 'START konzultáció testösszetétel-méréssel (29.000 Ft)' } };

module.exports = [
  // ------------------------------------------------------------------ PILLÉR
  {
    slug: 'sportdietetikus',
    title: 'Sportdietetikus Budapest – étrend az edzésedhez | Rónay Barbara',
    metaDesc: 'Sportdietetikus Budapesten hobbi- és versenysportolóknak: edzéshez igazított étrend, testösszetétel-mérés, regeneráció. 25 év tapasztalat, PTE sportdietetikus.',
    h1: 'Sportdietetikus Budapesten – étrend, ami az edzésedhez igazodik',
    cat: 'Sportdietetika',
    kw: ['sportdietetikus', 'sportdietetikai tanácsadás', 'sportdietetikus budapest', 'sportspecifikus táplálkozás', 'sportolói étrend', 'sporttáplálkozási tanácsadás'],
    hero: IMG.a,
    heroAlt: 'Futó rajthelyzetben az atlétikai pályán – a sportdietetikus étrendje az edzésterhelésből indul ki',
    date: '2026-09-10',
    lede: 'Edzel, figyelsz az étkezésre, és mégis: elakad a fogyás, lassan regenerálódsz, ingadozik a teljesítményed. Sportdietetikusként azt nézem meg, amit egy edzésterv nem lát: mennyit éget a tested valójában, mikor és mit eszel a terheléshez képest, és rendben vannak-e a hormonjaid, amik a regenerációt viszik.',
    about: { '@type': 'MedicalSpecialty', name: 'Sportdietetika', alternateName: ['Sporttáplálkozás', 'Sportspecifikus dietetika'] },
    midctaAfter: ['kinek', 'igy-zajlik'],
    midctaText: MIDCTA_SPORT.text,
    midctaAlt: MIDCTA_SPORT.alt,
    sections: [
      {
        id: 'mit-csinal',
        h2: 'Mit csinál a sportdietetikus, amit egy edző vagy egy diéta nem?',
        html: `<p>A <strong>sportdietetikus</strong> az edzésterhelésből indul ki. Egy hobbifutó heti három edzése és egy versenyúszó napi két edzése két teljesen eltérő energia- és szénhidrátigényt jelent. A <strong>sportspecifikus táplálkozás</strong> pontosan ezt jelenti: a <strong>sportolói étrend</strong> a sportághoz, az edzésnapokhoz, a versenyidőszakhoz igazodik, nem egy általános „egészséges étrend” sablonhoz. A <strong>sporttáplálkozási tanácsadás</strong> ezért mindig méréssel kezdődik, nem étrendlappal.</p>
<p>Három dolgot csinálok másképp, mint egy általános fogyókúra vagy egy edzőtermi étrendlap:</p>
<ul>
<li><strong>Mérek, nem becsülök.</strong> Az izomtömeged, a zsírtömeged és az alapanyagcseréd testösszetétel-mérésből jön, nem képletből. Sportolónál a képlet 100–300 kalóriát is téved, mert az izom többet éget és a képlet ezt nem látja.</li>
<li><strong>Időzítek.</strong> Ugyanaz a 60 gramm szénhidrát edzés előtt egy órával üzemanyag, este tízkor raktár. A <a href="/sportdietetikus/edzes-elott-es-utan-mit-egyek">mit egyek edzés előtt és után</a> kérdésre nem egy tipp a válasz, hanem egy napi ritmus.</li>
<li><strong>Nézem a hormonokat.</strong> Túledzés, kevés alvás, tartós kalóriahiány mellett a kortizol tartósan magas, a pajzsmirigy lassul, nőknél a ciklus kimarad. Ilyenkor bármilyen étrend hatástalan, amíg ez nem rendeződik.</li>
</ul>
<p>A klinikai dietetikus diplomám mellett a Pécsi Tudományegyetem posztgraduális <strong>sportdietetikus</strong> képzését végeztem el, az első évfolyamok egyikében. Azóta dolgozom élsportolókkal és hobbisportolókkal egyaránt. A szakmai hátteremről a <a href="/rolam">Rólam</a> oldalon olvashatsz.</p>`
      },
      {
        id: 'kinek',
        h2: 'Kinek való a sportdietetikai tanácsadás?',
        html: `<p>Nem kell versenyzőnek lenned. A rendelőmben a leggyakoribb helyzetek:</p>
<div class="tblwrap">
<table class="tbl">
<caption>Tipikus helyzetek, amikkel sportolók hozzám fordulnak, és mi áll a háttérben leggyakrabban</caption>
<thead><tr><th>Ezt tapasztalod</th><th>Ami gyakran mögötte van</th><th>Amit megnézünk</th></tr></thead>
<tbody>
<tr><td>Heti 3–4 edzés, a súly nem mozdul</td><td>Túl kevés fehérje, rossz időzítés, alulbecsült étkezés, vagy hormonális fék</td><td>Testösszetétel, étkezési napló, kortizol, pajzsmirigy</td></tr>
<tr><td>Fogysz, de a teljesítmény romlik</td><td>Kalóriahiány izomvesztéssel, alacsony szénhidrát edzésnapon</td><td>Izomtömeg-változás, szénhidrát-periodizáció</td></tr>
<tr><td>Lassú regeneráció, izomláz napokig</td><td>Fehérje- és szénhidrátpótlás hiánya edzés után, alváshiány, magnézium- vagy vashiány</td><td>Edzés utáni étkezés, ásványianyag-státusz</td></tr>
<tr class="hl"><td>Gyakori betegség, fáradtság, kimaradó ciklus</td><td>Relatív energiahiány (RED-S): tartósan kevesebb energia, mint amennyit a sport elvisz</td><td>Energia-egyensúly, hormonprofil, sportorvosi kivizsgálás</td></tr>
<tr><td>Görcs, puffadás, hasmenés edzésen vagy versenyen</td><td>Rossz verseny előtti étkezés, rostos vagy zsíros étel túl közel, intolerancia</td><td>Verseny előtti protokoll, táplálékintolerancia</td></tr>
<tr><td>Izomtömeget építenél, de nem megy</td><td>Napi 1,6 g/tskg alatti fehérje, hiányzó kalóriatöbblet</td><td>Fehérje-elosztás, energia-mérleg</td></tr>
</tbody>
</table>
</div>
<p>Sportág szerint dolgoztam már állóképességi sportolókkal (futás, kerékpár, triatlon), erő- és küzdősportolókkal, csapatsportolókkal és táncosokkal. Az elvek ugyanazok, a számok sportáganként mások. Ezeket a <a href="/sportdietetikus/sporttaplalkozas-alapjai">sporttáplálkozás alapjai</a> oldalon táblázatban is összeszedtem.</p>`
      },
      {
        id: 'igy-zajlik',
        h2: 'Így zajlik a sportdietetikai tanácsadás nálam',
        html: `<ol>
<li><strong>Felmérés.</strong> A START konzultáción BODY SHAPE testösszetétel-mérés készül: izomtömeg, zsírtömeg, zsigeri zsír, sejtvíz, alapanyagcsere. Ehhez hormonprofil és ásványianyag-vizsgálat társul. Ha van friss laborod, hozd magaddal.</li>
<li><strong>Edzésnapló és étkezési napló.</strong> Három-öt nap, amiben az edzések ideje és intenzitása is szerepel. Ebből látszik, hol csúszik el az időzítés és mennyi a valós bevitel.</li>
<li><strong>Írásos terv.</strong> Edzésnapra és pihenőnapra külön étrendi keret, konkrét grammokkal és étkezési időkkel. Nem menü, amit két hét után eldobsz, hanem szerkezet, amit a saját ételeiddel töltesz meg.</li>
<li><strong>Kontroll.</strong> Négy-hat hét után újramérjük a testösszetételt. A mérlegszám sportolónál félrevezető: lehet, hogy egy kilót fogytál, de közben két kiló zsírt adtál le és egy kiló izmot építettél.</li>
</ol>
<p>Versenysportolóknak külön, három hónapos <a href="/sportdietetikus/versenysportoloi-program">versenysportolói programot</a> dolgoztam ki: komplex állapotfelmérés, edzésperiódusokhoz igazított étrend, hormonegyensúly-értékelés és étrend-kiegészítő beállítás egyben. Aki nem tud személyesen jönni, annak az <a href="/online-dietetikai-konzultacio">online konzultáció</a> is megy, csak a testösszetétel-mérés marad ki.</p>`
      },
      {
        id: 'sportagak',
        h2: 'Sportágak szerint: mi más a futónál, a súlyzósnál és a csapatsportolónál?',
        html: `<p>Az elvek közösek, a hangsúlyok nem. Néhány jellemző különbség, amivel a rendelőben dolgozom:</p>
<ul>
<li><strong>Állóképességi sportok</strong> (futás, kerékpár, úszás, triatlon): a szénhidrát a kulcs. Edzésnapon 6–8 g/tskg, hosszú edzésen közben is pótolva. A tipikus hiba a túl kevés szénhidrát „fogyás miatt”, ami a hosszú edzések második felében omlik össze. Vas és D-vitamin ellenőrzése félévente.</li>
<li><strong>Erő- és küzdősportok</strong> (súlyemelés, crossfit, birkózás, box): a fehérje elosztása és az edzés utáni szénhidrát. Súlycsoportos sportban a fogyasztás időzítése külön szakma: a verseny előtti hét étrendje nem lehet ugyanaz, mint az alapozásé.</li>
<li><strong>Csapatsportok</strong> (foci, kézi, kosár, vízilabda): heti több edzés és mérkőzés, ezért a regeneráció közti 24–48 óra étkezése dönt. Meccsnapon a mérkőzés előtti 3 órás étkezés és a félidei pótlás a két legfontosabb pont.</li>
<li><strong>Esztétikai és súlykategóriás sportok</strong> (tánc, torna, balett, ritmikus gimnasztika): itt a legnagyobb a relatív energiahiány kockázata, különösen fiatal nőknél. A cél gyakran nem a fogyás, hanem a teljesítmény megtartása alacsony testzsír mellett, csontritkulás és ciklus-kimaradás nélkül.</li>
</ul>
<p>Hobbisportolónál a sportág kevésbé számít, mint az edzések száma és a nap többi része: az ülőmunka melletti heti négy edzés étrendje egyszerűbb, mint hinnéd, csak a napi ritmust kell hozzáigazítani.</p>`
      },
      {
        id: 'kiegeszitok',
        h2: 'Táplálékkiegészítők sportolóknak: mi kell, mi nem?',
        html: `<p>A legtöbb hobbisportoló többet költ kiegészítőre, mint amennyit a teljesítménye indokol. Az egyszerű sorrend:</p>
<ul>
<li><strong>Amire bizonyíték van:</strong> fehérjepor akkor, ha étellel nem jön össze a napi mennyiség; kreatin erő- és sprintsportban; koffein állóképességi terhelés előtt; elektrolit egy óránál hosszabb, izzadós edzésen.</li>
<li><strong>Amit laborból kell eldönteni:</strong> D-vitamin, vas, magnézium, B12. Vaspótlás vashiány nélkül kifejezetten árt. Ezért kérem a labort, mielőtt bármit ajánlok.</li>
<li><strong>Amit kihagyhatsz:</strong> zsírégetők, „tesztoszteron-fokozók”, detox-termékek. Versenysportban ezek doppinglistás anyagot is tartalmazhatnak.</li>
</ul>
<div class="sos">
<p class="sos__t">Versenyzőknek: a kiegészítő doppingkockázat</p>
<p>Igazolt sportolóként minden kiegészítőt ellenőrizni kell a hatályos tiltólista és a sportági szövetség szabályai szerint. Bejelentett szennyezett termékek miatt évente több sportoló bukik el ártatlanul. Ha versenyzel, csak bevizsgált, tanúsított terméket használj, és egyeztess a sportorvosoddal.</p>
</div>`
      },
      {
        id: 'nok-es-sport',
        h2: 'Nők, sport és hormonok: ahol a legtöbb étrend elbukik',
        html: `<p>Női sportolóknál a leggyakoribb hiba, amit látok: kevés kalória, kevés szénhidrát, sok edzés. Ez rövid ideig fogyást hoz, majd a szervezet takarékra vált. A ciklus rendszertelenné válik vagy kimarad, a pajzsmirigy lassul, a kortizol tartósan magas, és a fogyás megáll, miközben a fáradtság nő. Ezt az állapotot hívjuk relatív energiahiánynak. A rendezés első lépése az étrend, sportorvossal együtt, és biztosan nem több edzés.</p>
<p>Ugyanide tartozik a 40 feletti sportoló nők helyzete: a hormonális változás miatt az izomtömeg megtartása nehezebb, a fehérjeigény nő. Erről a <a href="/menopauza-etrend">menopauza étrend</a> oldalon írok részletesen, a hormonális háttérről pedig a <a href="/dietetikus-hormonalis-problemak">hormonális problémák</a> oldalon. Hormontanácsadóként ez az a terület, ahol a sportdietetika és a hormonális szemlélet a legjobban összeér.</p>`
      },
      {
        id: 'arak',
        h2: 'Árak és időpontfoglalás',
        html: `<p>A sportdietetikai tanácsadás a <a href="/arak">START konzultációval</a> indul (29 000 Ft), ami tartalmazza a testösszetétel-mérést, a hormonprofilt, az ásványianyag-vizsgálatot és az írásos terápiás tervet. A kontroll és a több hónapos programok ára az <a href="/arak">Árak</a> oldalon szerepel; a <a href="/sportdietetikus/versenysportoloi-program">versenysportolói program</a> 150 000 Ft, három hónapra. Sportdietetikus Budapest IX. kerületében: a rendelő a Közvágóhíd közelében van, hétfőtől péntekig 10 és 20 óra között, előre egyeztetett időpontban. Ha másik kerületből vagy az agglomerációból jönnél, a <a href="/dietetikus-budapest-es-kornyeke">területek</a> oldalon nézd meg a megközelítést.</p>`
      }
    ],
    faq: [
      { q: 'Mi a különbség dietetikus és sportdietetikus között?', a: 'A sportdietetikus dietetikus, aki ráépülő szakképzésben sporttáplálkozást tanult: edzésterheléshez igazított energia- és szénhidrátszámítást, tápanyag-időzítést, testkompozíció-változtatást és a sportolói hormonális eltérések kezelését. Én klinikai dietetikusként a Pécsi Tudományegyetem posztgraduális sportdietetikus képzését végeztem el.' },
      { q: 'Hobbisportolóként is érdemes sportdietetikushoz menni?', a: 'Igen, sőt a leggyakoribb páciensem a heti 3–5 alkalmat edző, dolgozó felnőtt, akinél a fogyás elakadt vagy a regeneráció lassú. Náluk jellemzően az időzítés és a fehérjemennyiség rendezése hoz gyors, mérhető változást.' },
      { q: 'Mennyibe kerül a sportdietetikai tanácsadás Budapesten?', a: 'Nálam a START konzultáció 29 000 Ft, ebben testösszetétel-mérés, hormonprofil, ásványianyag-vizsgálat és írásos terv van. A kontroll és a több hónapos programok díja az Árak oldalon szerepel; a három hónapos versenysportolói program 150 000 Ft.' },
      { q: 'Kell-e fehérjeport szednem, ha edzek?', a: 'Csak akkor, ha ételből nem jön össze a napi 1,4–2 g/testsúlykilogramm fehérje. Egy 70 kilós embernek ez 100–140 g, ami húsból, halból, tojásból, túróból, hüvelyesből a legtöbbször kihozható. A fehérjepor kényelmi eszköz, nem kötelező.' },
      { q: 'Online is működik a sportdietetikai tanácsadás?', a: 'Igen. Az étkezési és edzésnapló, a labor és az étrendi terv online is megy. Ami kimarad, az a testösszetétel-mérés. Ha van a közeledben megbízható bioimpedancia-mérés, annak az eredményével online is tudok dolgozni.' }
    ],
    cluster: CLUSTER,
    medNote: MED,
    reviewsTitle: 'Vélemények a dietetikai munkámról',
    reviewLead: SPORT_LEAD,
    conv: CONV_SPORT,
    related: [RELATED[0], RELATED[1], RELATED[2], RELATED[3]],
    extraLd: [{
      '@type': 'Service',
      '@id': 'https://www.budapest-dietetikus.hu/sportdietetikus#service',
      name: 'Sportdietetikai tanácsadás',
      serviceType: 'Sportdietetika',
      provider: { '@id': 'https://www.budapest-dietetikus.hu/#clinic' },
      areaServed: { '@type': 'City', name: 'Budapest' },
      availableChannel: [{ '@type': 'ServiceChannel', name: 'Személyes konzultáció, Budapest IX.' }, { '@type': 'ServiceChannel', name: 'Online konzultáció' }],
      offers: { '@type': 'Offer', price: '29000', priceCurrency: 'HUF', name: 'START konzultáció testösszetétel-méréssel', url: 'https://www.budapest-dietetikus.hu/arak' }
    }]
  },

  // ------------------------------------------------------------ ALAPJAI
  {
    slug: 'sportdietetikus/sporttaplalkozas-alapjai',
    parent: PARENT,
    title: 'Sporttáplálkozás alapjai számokban | Rónay Barbara',
    metaDesc: 'A sporttáplálkozás alapjai: energia, szénhidrát, fehérje, zsír g/testsúlykg-ban sportáganként, folyadékpótlás, edzésnap és pihenőnap. Sportdietetikustól.',
    h1: 'A sporttáplálkozás alapjai – a sportolói étrend számokban',
    cat: 'Sportdietetika',
    kw: ['sporttáplálkozás alapjai', 'sportolói étrend', 'sporttáplálkozás', 'fehérje sportolóknak', 'szénhidrát edzéshez', 'folyadékpótlás sportolás'],
    hero: IMG.f,
    heroAlt: 'Előre elkészített ételdobozok rizzsel, zöldséggel és fehérjével – a sporttáplálkozás alapja a tervezés',
    date: '2026-09-10',
    lede: 'A <strong>sporttáplálkozás alapjai</strong> nem titkos étrendek, hanem néhány szám, amit a testsúlyodra és az edzésmennyiségedre kell vetíteni. Itt összeszedtem őket táblázatban, sportágtípus szerint, és leírom, hol téved a legtöbb hobbisportoló.',
    about: { '@type': 'Thing', name: 'Sporttáplálkozás', alternateName: ['Sportolói étrend', 'Sport nutrition'] },
    midctaAfter: ['feherje', 'edzesnap-pihenonap'],
    midctaText: 'A táblázat átlagot mutat. A te számaidat mérésből kapod meg.',
    midctaAlt: MIDCTA_SPORT.alt,
    sections: [
      {
        id: 'energia',
        h2: 'Energia: mennyit éget egy sportoló valójában?',
        html: `<p>A <strong>sporttáplálkozás alapjai</strong> az energiamérlegnél kezdődnek. Egy ülő munkát végző felnőtt 30–35 kcal/testsúlykilogrammot használ el naponta. Heti 3–5 közepes edzés mellett ez 35–40-re nő, napi edzéssel 40–50-re, élsportban 50–70 kcal/tskg is lehet. Egy 70 kilós, heti négyszer edző embernél ez 2 500–2 800 kcal, vagyis 300–500-zal több, mint amit egy ülő életmódra beállított kalória-kalkulátor ad neki.</p>
<p>A leggyakoribb hiba a <strong>sportolói étrendben</strong> nem a túlevés, hanem az alulevés: a fogyni akaró hobbisportoló 1 400 kalórián próbál heti ötször edzeni. Ez rövid ideig működik, aztán jön a fáradtság, az izomvesztés, a lassuló anyagcsere, nőknél a kimaradó ciklus. Ezt hívják relatív energiahiánynak, és a <a href="/sportdietetikus">sportdietetikus</a> rendelőben ez a leggyakoribb diagnózis a „nem fogyok, pedig edzek” panasz mögött.</p>
<p>A pontos számot nem képletből, hanem <a href="/testosszetetel-meres">testösszetétel-mérésből</a> érdemes venni: az izomtömeg dönti el az alapanyagcserét, és két egyforma súlyú sportolónál ez 200–300 kalóriával is eltérhet.</p>`
      },
      {
        id: 'szenhidrat',
        h2: 'Szénhidrát: az edzés üzemanyaga, sportágtól függő mennyiségben',
        html: `<p>A <strong>szénhidrát edzéshez</strong> az, ami a benzin az autóhoz, és az egyetlen tápanyag, aminek a mennyisége napról napra változik a terheléssel. Az izomglikogén-raktár 300–500 gramm, egy kemény 90 perces edzés ennek nagy részét elviszi. Ha nem töltöd vissza, a következő edzés már üres tankkal indul.</p>
<div class="tblwrap">
<table class="tbl">
<caption>Napi szénhidrátigény az edzésterhelés szerint (g/testsúlykg, nemzetközi sporttáplálkozási ajánlások alapján)</caption>
<thead><tr><th>Terhelés</th><th>Szénhidrát</th><th>70 kg-os sportolónál</th></tr></thead>
<tbody>
<tr><td>Könnyű: alacsony intenzitás vagy technikai edzés</td><td>3–5 g/tskg</td><td>210–350 g</td></tr>
<tr><td>Közepes: napi ~1 óra edzés</td><td>5–7 g/tskg</td><td>350–490 g</td></tr>
<tr class="hl"><td>Nagy: napi 1–3 óra állóképességi edzés</td><td>6–10 g/tskg</td><td>420–700 g</td></tr>
<tr><td>Extrém: napi 4–5 óra (többnapos verseny, hosszútávú edzőtábor)</td><td>8–12 g/tskg</td><td>560–840 g</td></tr>
<tr><td>Erősport, testépítés</td><td>4–7 g/tskg</td><td>280–490 g</td></tr>
</tbody>
</table>
</div>
<p class="tblnote">Pihenőnapon az alsó érték, kemény edzésnapon a felső. Ez a szénhidrát-periodizáció lényege.</p>
<p>A forrás is számít. Edzéstől távol lassú felszívódású, rostos szénhidrát: zabpehely, teljes kiőrlésű gabona, hüvelyes, zöldség, gyümölcs. Edzés előtt közvetlenül és közben gyors: banán, rizs, fehér kenyér, izotóniás ital. Ez az egyetlen helyzet, amikor a „fehér” szénhidrátnak van létjogosultsága. Inzulinrezisztenciával sportolónak ez másképp néz ki, erről az <a href="/ir-dieta">IR diéta</a> oldalon írok.</p>`
      },
      {
        id: 'feherje',
        h2: 'Fehérje sportolóknak: mennyi, mikor, miből?',
        html: `<p>A hivatalos ajánlás átlagembernek 0,8 g/tskg. Sportolónak ez kevés: az izomrostok edzés utáni javításához és építéséhez <strong>1,4–2,0 g/tskg</strong> fehérje kell, fogyókúra alatt, izomvédelemre akár 2,0–2,4 (túlsúlynál az ideális testsúlyra számolva). Egy 70 kilós, edző embernek ez napi 100–140 gramm.</p>
<div class="tblwrap">
<table class="tbl">
<caption>Fehérjeigény sporttípus és cél szerint (g/testsúlykg/nap)</caption>
<thead><tr><th>Cél / sportág</th><th>Fehérje</th><th>Példa 70 kg-nál</th></tr></thead>
<tbody>
<tr><td>Egészségmegőrző mozgás, heti 2–3 edzés</td><td>1,2–1,4</td><td>85–100 g</td></tr>
<tr><td>Állóképességi sport</td><td>1,4–1,6</td><td>100–110 g</td></tr>
<tr class="hl"><td>Erősport, izomépítés</td><td>1,6–2,0</td><td>110–140 g</td></tr>
<tr><td>Fogyás izomtömeg megtartásával</td><td>2,0–2,4</td><td>140–170 g</td></tr>
<tr><td>Sérülés utáni rehabilitáció</td><td>1,6–2,0</td><td>110–140 g</td></tr>
</tbody>
</table>
</div>
<p>A mennyiségnél is fontosabb az elosztás: <strong>20–40 gramm fehérje étkezésenként</strong>, 3–4 óránként, és egy adag az edzés utáni két órában. A napi 130 gramm fehérje egyetlen vacsorában kevesebbet ér, mint ugyanez négy részre osztva. 20 gramm fehérje kb. 80 g csirkemell, 100 g tonhal, 3 tojás, 150 g túró vagy 250 g főtt lencse. Növényi étrenden az adagokat 20–30%-kal érdemes megemelni, mert a felszívódás gyengébb.</p>`
      },
      {
        id: 'zsir',
        h2: 'Zsír: nem ellenség, de nem edzés előtt',
        html: `<p>A zsír a napi energia 20–35%-a legyen, ez alá tartósan menni hormonális zavart okoz, különösen nőknél. Sportolónak sem kell zsírszegényen ennie: az olívaolaj, a dió, a lazac, az avokádó a gyulladáscsökkentő omega-3 és a hormontermelés alapanyaga. Egy dolog számít: az időzítés. A zsír lassítja a gyomorürülést, ezért edzés előtt 2–3 órán belül a zsíros étel puffadást, görcsöt, teltségérzetet hoz. Edzéstől távol eső étkezésekbe tegyük.</p>`
      },
      {
        id: 'folyadek',
        h2: 'Folyadékpótlás sportolás alatt: a legolcsóbb teljesítménynövelő',
        html: `<p>Már 2% folyadékvesztés (70 kilónál 1,4 liter) mérhetően rontja az állóképességet és a koncentrációt. A gyakorlati keret:</p>
<ul>
<li><strong>Edzés előtt 2–4 órával</strong> 5–10 ml/tskg folyadék, vagyis 350–700 ml egy 70 kilós sportolónak.</li>
<li><strong>Edzés közben</strong> 60 percig víz elég. 60 perc fölött, vagy nagy melegben, 15–20 percenként 150–250 ml, óránként 30–60 g szénhidráttal és nátriummal (izotóniás ital vagy házi keverék: 1 liter víz, 4–6 evőkanál cukor vagy méz, 1/4 teáskanál só).</li>
<li><strong>Edzés után</strong> az elvesztett súly 125–150%-át pótolni: ha 1 kilóval vagy könnyebb, 1,2–1,5 liter folyadék a következő órákban, sóval együtt.</li>
</ul>
<p>Egyszerű ellenőrzés: mérd meg magad edzés előtt és után. A különbség szinte teljes egészében víz.</p>`
      },
      {
        id: 'mikroelemek',
        h2: 'Vas, magnézium, D-vitamin: a sportolók három leggyakoribb hiánya',
        html: `<p>A makrók mellett három mikroelem az, amit sportolónál rendszeresen alacsonynak mérünk, és ami a teljesítményt észrevétlenül rontja:</p>
<ul>
<li><strong>Vas.</strong> Állóképességi sportolóknál, különösen menstruáló nőknél, a vashiány a fáradtság, a romló állóképesség és a gyakori betegség leggyakoribb rejtett oka. Az izzadás, a talpütések okozta vörösvértest-szétesés és a bélből való vérzés együtt viszi. Ferritin-szint ellenőrzése félévente, és pótlás csak mért hiánynál.</li>
<li><strong>Magnézium.</strong> Izzadással távozik, és hiánya izomgörcsöt, rossz alvást, gyengébb regenerációt ad. Tökmag, mandula, zöld leveles, hüvelyes, étcsokoládé. Napi 300–400 mg ételből legtöbbször összejön, izzadós időszakban pótlás jöhet szóba.</li>
<li><strong>D-vitamin.</strong> Októbertől áprilisig a magyar sportolók nagy részénél alacsony, teremsportolóknál egész évben. Izomerő, csont, immunrendszer. Laborból mérve; alapesetben 1 500–2 000 IU télen, igazolt hiánynál orvosi javaslatra akár 4 000.</li>
</ul>
<p>Ezért nézem meg a <a href="/arak">START konzultáción</a> az ásványianyag-státuszt a testösszetétel mellett: egy vashiányos futónak nem szénhidrátterv kell először, hanem vas.</p>`
      },
      {
        id: 'edzesnap-pihenonap',
        h2: 'Edzésnap és pihenőnap: így néz ki a különbség a tányéron',
        html: `<p>A sporttáplálkozás legfontosabb gyakorlati elve, hogy nem ugyanazt eszed minden nap. Egy 70 kilós, közepesen edző embernél:</p>
<div class="tblwrap">
<table class="tbl">
<caption>Példa: edzésnap és pihenőnap különbsége egy 70 kg-os, heti 4-szer edző felnőttnél</caption>
<thead><tr><th></th><th>Edzésnap</th><th>Pihenőnap</th></tr></thead>
<tbody>
<tr><td>Energia</td><td>2 700–2 900 kcal</td><td>2 200–2 400 kcal</td></tr>
<tr><td>Szénhidrát</td><td>350–420 g (5–6 g/tskg)</td><td>210–280 g (3–4 g/tskg)</td></tr>
<tr><td>Fehérje</td><td>110–125 g</td><td>110–125 g (nem csökken!)</td></tr>
<tr><td>Zsír</td><td>70–80 g</td><td>80–90 g</td></tr>
<tr class="hl"><td>Mi változik a tányéron</td><td>Több gabona, rizs, burgonya, gyümölcs edzés körül</td><td>Több zöldség, több zsír, kevesebb gabona</td></tr>
</tbody>
</table>
</div>
<p>A fehérje a fix pont, a szénhidrát mozog. Aki ezt megérti, annak nem kell többé diétáznia: a tányér az edzésnaptárt követi. Ennek konkrét időzítését a <a href="/sportdietetikus/edzes-elott-es-utan-mit-egyek">mit egyek edzés előtt és után</a> oldalon írom le, a fogyási célt pedig a <a href="/sportdietetikus/fogyas-sportolas-mellett">fogyás sportolás mellett</a> oldalon. A teljes <a href="/kaloriatablazat">kalóriatáblázat</a> segít az adagok átváltásában.</p>`
      }
    ],
    faq: [
      { q: 'Mennyi fehérjét egyen egy sportoló naponta?', a: 'Sporttípustól és céltól függően 1,4–2,0 g testsúlykilogrammonként, fogyás alatt izomvédelemre 2,0–2,4 g. Egy 70 kg-os edző embernek ez 100–140 gramm naponta, 20–40 grammos adagokban, 3–4 óránként elosztva.' },
      { q: 'Kell-e szénhidrátot enni fogyáshoz sportolás mellett?', a: 'Igen. Edzésnapon a szénhidrát az üzemanyag, nélküle romlik a teljesítmény és nő az izomvesztés. Fogyáskor a szénhidrátot a pihenőnapokon és az edzéstől távoli étkezéseknél érdemes csökkenteni, az edzés körüli étkezésekben megtartani.' },
      { q: 'Mit igyak edzés közben?', a: '60 percig víz. Egy óránál hosszabb vagy nagy melegben végzett edzésen 15–20 percenként 150–250 ml folyadék, óránként 30–60 g szénhidráttal és nátriummal: izotóniás ital vagy házi keverék 1 liter vízből, 4–6 evőkanál cukorból vagy mézből és negyed teáskanál sóból.' },
      { q: 'Mennyi zsírt egyen egy sportoló?', a: 'A napi energia 20–35%-át, egy 2 600 kcal-os napon 60–100 grammot. Ez alá tartósan menni hormonális zavart okoz, különösen nőknél. A forrás számít: olívaolaj, olajos magvak, avokádó, olajos hal. Edzés előtt 2–3 órán belül viszont kerülendő, mert lassítja a gyomorürülést.' },
      { q: 'Hány étkezés kell egy sportolónak naponta?', a: 'Jellemzően 4–6, a fehérje 3–4 óránkénti elosztása miatt. Az étkezések száma kevésbé számít, mint az, hogy az edzés előtti 1–3 órában és az utáni 2 órában legyen étkezés.' }
    ],
    cluster: CLUSTER,
    medNote: MED,
    reviewsTitle: 'Vélemények a dietetikai munkámról',
    reviewLead: SPORT_LEAD,
    conv: CONV_SPORT,
    related: [RELATED[1], RELATED[2], RELATED[3], { href: '/sportdietetikus', img: IMG.a, alt: 'Futó rajthelyzetben – sportdietetikus Budapesten', title: 'Sportdietetikus Budapesten – kinek, mikor, hogyan' }]
  },

  // ---------------------------------------------------- EDZÉS ELŐTT / UTÁN
  {
    slug: 'sportdietetikus/edzes-elott-es-utan-mit-egyek',
    parent: PARENT,
    title: 'Mit egyek edzés előtt és után? Időzítés és adagok | Rónay Barbara',
    metaDesc: 'Mit egyek edzés előtt és után? Időzítés 3 órától 30 percig, adagok grammban, éhgyomri reggeli edzés, esti edzés utáni vacsora, versenynap. Sportdietetikustól.',
    h1: 'Mit egyek edzés előtt és után? Időzítés és konkrét adagok',
    cat: 'Sportdietetika',
    kw: ['mit egyek edzés előtt', 'edzés utáni étkezés', 'edzés előtti étkezés', 'edzés után mit egyek', 'mennyivel egyek edzés előtt', 'reggeli edzés éhgyomorra'],
    hero: IMG.g,
    heroAlt: 'Edzés utáni tál zöldséggel, gabonával és fehérjével – így néz ki a regeneráció a tányéron',
    date: '2026-09-10',
    lede: 'A „<strong>mit egyek edzés előtt</strong>” kérdésre a legtöbb válasz egy tipp: banán. A valóságban az időzítés dönt: mennyi idő van az edzésig, mennyi ideig tart, és mi jön utána. Itt kapsz egy egyszerű időtáblát, konkrét adagokat grammban, és a három leggyakoribb helyzet megoldását.',
    about: { '@type': 'Thing', name: 'Edzés körüli táplálkozás', alternateName: ['Edzés előtti étkezés', 'Edzés utáni étkezés', 'Tápanyag-időzítés'] },
    midctaAfter: ['utan', 'helyzetek'],
    midctaText: 'Az időzítés általános. A mennyiség a te testedből jön. Mérjük meg.',
    midctaAlt: MIDCTA_SPORT.alt,
    sections: [
      {
        id: 'elott',
        h2: 'Mit egyek edzés előtt? Az idő dönti el',
        html: `<p>Az <strong>edzés előtti étkezés</strong> célja, hogy tele legyen az izomglikogén-raktár, stabil legyen a vércukor, és ne legyen semmi a gyomorban, ami zavar. Ehhez a mennyiség és az összetétel az edzésig hátralévő időhöz igazodik:</p>
<div class="tblwrap">
<table class="tbl">
<caption>Edzés előtti étkezés az edzésig hátralévő idő szerint</caption>
<thead><tr><th>Mennyi idő van az edzésig</th><th>Mit egyél</th><th>Példa (70 kg-os sportolónak)</th></tr></thead>
<tbody>
<tr><td>3–4 óra</td><td>Teljes étkezés: 1–2 g/tskg lassú szénhidrát + 20–30 g fehérje + kevés zsír</td><td>250–300 g főtt rizs vagy tészta (70–90 g szénhidrát), 120 g csirke, zöldség, kevés olaj</td></tr>
<tr class="hl"><td>1–2 óra</td><td>Könnyű étkezés: 0,5–1 g/tskg szénhidrát + 10–20 g fehérje, kevés rost és zsír</td><td>2 szelet pirítós lekvárral és 1 natúr joghurt; vagy zabkása banánnal</td></tr>
<tr><td>30–60 perc</td><td>Gyors szénhidrát 20–30 g, fehérje és zsír nélkül</td><td>1 banán; vagy 2 rizskeksz mézzel; vagy 3 dl gyümölcslé</td></tr>
<tr><td>Kevesebb mint 30 perc</td><td>Semmi, vagy csak folyadék. Ha muszáj: 1 dl gyümölcslé</td><td>Víz, vagy izotóniás ital, ha 60 percnél hosszabb lesz az edzés</td></tr>
</tbody>
</table>
</div>
<p>Amit edzés előtt 2 órán belül kerülj: zsíros étel (lassítja a gyomorürülést), nagy adag rost (hüvelyes, káposzta, sok nyers zöldség), fűszeres és szénsavas dolgok. Ezek a görcs, puffadás, oldalszúrás leggyakoribb okai. Ha edzés közben rendszeresen émelyegsz, szinte mindig az utolsó étkezés összetétele vagy ideje a baj.</p>`
      },
      {
        id: 'ehgyomorra',
        h2: 'Reggeli edzés éhgyomorra: jó ötlet?',
        html: `<p>Reggel hatkor kevesen tudnak enni. Az <strong>éhgyomri edzés</strong> könnyű, 45–60 percnél rövidebb, alacsony intenzitású mozgásnál rendben van: séta, laza kocogás, nyújtás, jóga. A zsírégetés aránya ilyenkor valóban magasabb, de a napi összes zsírégetést ez nem változtatja meg, tehát fogyási előnye nincs.</p>
<p>Amikor nem jó: intenzív intervall, súlyzós edzés, 60 percnél hosszabb futás. Éhgyomorra ezeknél romlik a teljesítmény, nő az izomlebontás, és a kortizol reggel eleve a legmagasabb. Ilyenkor legalább egy gyors szénhidrát kell: fél banán, egy evőkanál méz vízben, egy dl gyümölcslé 15–20 perccel a kezdés előtt. Inzulinrezisztenciával az éhgyomri edzés külön mérlegelést igényel, erről az <a href="/ir-dieta">IR diéta</a> oldalon írok.</p>`
      },
      {
        id: 'utan',
        h2: 'Edzés utáni étkezés: mit, mennyit, mikor?',
        html: `<p>Az „<strong>edzés után mit egyek</strong>” kérdésre egyszerűbb a válasz, mint az edzés előttire. Az <strong>edzés utáni étkezés</strong> két dolgot csinál: visszatölti a glikogént és elindítja az izomjavítást. Ehhez szénhidrát és fehérje együtt kell, a sokat emlegetett „30 perces ablak” pedig kevésbé szoros, mint hitték. A jó keret:</p>
<ul>
<li><strong>Fehérje: 20–40 gramm</strong> az edzés utáni 2 órán belül. Ez 100–150 g csirke vagy hal, 4 tojás, 200 g túró, vagy egy adag fehérjepor tejjel.</li>
<li><strong>Szénhidrát: 1–1,2 g/tskg</strong> az első órában, ha 24 órán belül újra edzel vagy kemény volt az edzés. Ha csak két nap múlva jön a következő, elég a normál következő étkezés.</li>
<li><strong>Folyadék:</strong> az elvesztett testsúly 125–150%-a a következő 2–4 órában, egy csipet sóval vagy sós étellel.</li>
</ul>
<p>Példa 70 kilós sportolónak egy kemény esti edzés után: 200 g főtt rizs vagy burgonya, 150 g hús vagy hal, egy tál zöldség, és 5–7 dl folyadék. Ez nem „csalás”, ez a regeneráció alapanyaga. Aki edzés után nem eszik, hogy „ne vesszen kárba az égetés”, az a következő edzésen fizet érte.</p>
<p>A napi fehérje- és szénhidrátkeretet, amiből ezek az adagok jönnek, a <a href="/sportdietetikus/sporttaplalkozas-alapjai">sporttáplálkozás alapjai</a> oldalon találod táblázatban.</p>`
      },
      {
        id: 'helyzetek',
        h2: 'Három gyakori helyzet, és a megoldás',
        html: `<h3>1. Munka után, este 7-kor edzel, ebéd óta nem ettél</h3>
<p>Ez a leggyakoribb hobbisportoló-forgatókönyv, és a leggyakoribb hibaforrás: hét óra étkezés nélkül, majd kimerült edzés, majd farkaséhség és túlevés este kilenckor. A megoldás egy <strong>délutáni uzsonna 4–5 körül</strong>: joghurt zabpehellyel és gyümölccsel, vagy egy szelet teljes kiőrlésű kenyér sajttal és egy alma. 30–40 g szénhidrát, 10–15 g fehérje. Ettől az edzés jobb lesz, és az esti étkezés kontrollált.</p>
<h3>2. Késő esti edzés, utána lefekvés</h3>
<p>Edzés után enni kell, akkor is, ha tíz óra van. A kihagyott vacsora éjszakai izomlebontást és rossz alvást hoz. A cél egy könnyű, fehérjében gazdag, mérsékelt szénhidrátú étkezés: túró gyümölccsel, rántotta pirítóssal, hal párolt zöldséggel. 20–30 g fehérje, 30–50 g szénhidrát, kevés zsír. Fogyási célnál sem hagyjuk ki, csak a szénhidrátot vesszük az alsó értéken.</p>
<h3>3. Verseny vagy hosszú túra napja</h3>
<p>Verseny előtt 3 órával ismerős, kipróbált, szénhidrátban gazdag, alacsony rost- és zsírtartalmú étkezés: zsemle lekvárral, fehér rizs, zabkása banánnal. Semmi új. 60 percnél hosszabb terhelésen óránként 30–60 g szénhidrát italból, gélből vagy banánból, 15–20 percenként kortyolva. Versenyen sose próbálj ki új ételt vagy italt, a gyomor a legkiszámíthatatlanabb szerv terhelés alatt.</p>`
      },
      {
        id: 'kiegeszitok-idozites',
        h2: 'Koffein, kreatin, fehérjepor: mikor van értelme az edzés körül?',
        html: `<p>A kiegészítők időzítése egyszerűbb, mint a marketing sugallja:</p>
<ul>
<li><strong>Koffein</strong>: 3 mg/tskg-tól (70 kilónál kb. 200 mg, 2 erős kávé), legfeljebb napi 400 mg, 45–60 perccel a terhelés előtt javítja az állóképességet és az erőkifejtést. Esti edzésnél rontja az alvást, ami többet visz el, mint amennyit a koffein ad.</li>
<li><strong>Kreatin</strong>: napi 3–5 g, bármikor, a nap ugyanazon időpontjában. Nem kell az edzés köré időzíteni és nem kell „feltöltés”. Erő- és sprintsportban az egyik legjobban bizonyított kiegészítő, állóképességi sportban kevesebb a haszna.</li>
<li><strong>Fehérjepor</strong>: kényelmi eszköz, nem kötelező. Akkor ér valamit, ha az edzés utáni 2 órában nem tudsz rendesen enni. 25–30 g tejsavófehérje tejjel vagy vízzel ugyanaz, mint 120 g csirke, csak gyorsabb.</li>
<li><strong>Elektrolit és szénhidrát ital</strong>: csak 60 percnél hosszabb vagy nagy melegben végzett edzésen. Egy 45 perces edzőtermi edzéshez víz.</li>
</ul>
<p>Amit nem ajánlok edzés köré: zsírégetők, edzés előtti „pre-workout” keverékek ismeretlen összetevőkkel, és bármi, amiről a doppinglistát nem ellenőrizted, ha versenyzel. A kiegészítők átfogó képét a <a href="/sportdietetikus">sportdietetika</a> oldalon írom le.</p>`
      },
      {
        id: 'fogyas-mellett',
        h2: 'Ha fogyni akarsz: ezt ne csináld az edzés körül',
        html: `<p>A fogyni vágyó sportolók két helyen hibáznak. Kihagyják az edzés utáni étkezést, hogy „több zsír égjen”, és az edzés előtt sem esznek, mert „úgy jobban ég”. Az eredmény: gyengébb edzés, izomvesztés, este túlevés. A kalóriahiányt <strong>nem az edzés körül</strong>, hanem a naptól távoli étkezésekben és a pihenőnapokon kell megteremteni. Erről a <a href="/sportdietetikus/fogyas-sportolas-mellett">fogyás sportolás mellett</a> oldalon írok részletesen, a testsúlykontrollról általában pedig a <a href="/dietetikus-testsulykontroll">testsúlykontroll</a> oldalon.</p>
<p>Ha az edzés körüli étkezés rendben van, és a súly mégsem mozdul, akkor nem több tipp kell, hanem mérés: mennyi az alapanyagcseréd, mennyi izmod és zsírod van, és mit csinálnak a hormonjaid. A <a href="/sportdietetikus">sportdietetikai tanácsadás</a> ezzel kezdődik.</p>`
      }
    ],
    faq: [
      { q: 'Mennyivel egyek edzés előtt?', a: 'Teljes étkezést 3–4 órával, könnyű étkezést 1–2 órával, gyors szénhidrátot (banán, méz, gyümölcslé) 30–60 perccel az edzés előtt. Az edzés előtti 2 órában kerüld a zsíros és rostos ételeket.' },
      { q: 'Lehet edzeni éhgyomorra?', a: 'Rövid, könnyű mozgásnál (45–60 perc alatt, alacsony intenzitáson) igen. Intenzív, súlyzós vagy egy óránál hosszabb edzés előtt legalább egy gyors szénhidrát kell, különben romlik a teljesítmény és nő az izomlebontás. Fogyási előnye az éhgyomri edzésnek nincs.' },
      { q: 'Mit egyek edzés után, ha fogyni akarok?', a: 'Ugyanazt, mint egyébként: 20–40 g fehérjét és mérsékelt szénhidrátot 2 órán belül. A kalóriahiányt nem az edzés utáni étkezésen, hanem a pihenőnapokon és az edzéstől távoli étkezéseken érdemes kialakítani, különben izmot veszítesz, nem zsírt.' },
      { q: 'Tényleg 30 percen belül kell enni edzés után?', a: 'Nem szorosan. A fehérje 2 órán belül, a szénhidrát az első órában akkor számít, ha 24 órán belül újra edzel. Aki edzés előtt 2–3 órával rendesen evett, annak az „ablak” tágabb. A napi összes fehérje és annak elosztása többet számít, mint a percre pontos időzítés.' },
      { q: 'Mit egyek verseny előtt?', a: 'Verseny előtt 3 órával ismerős, kipróbált, szénhidrátban gazdag, alacsony rost- és zsírtartalmú étkezést: zsemle lekvárral, fehér rizs, zabkása banánnal. Semmi újat. 60 percnél hosszabb versenyen óránként 30–60 g szénhidrátot pótolj italból vagy gélből.' }
    ],
    cluster: CLUSTER,
    medNote: MED,
    reviewsTitle: 'Vélemények a dietetikai munkámról',
    reviewLead: SPORT_LEAD,
    conv: CONV_SPORT,
    related: [RELATED[0], RELATED[2], RELATED[3], { href: '/sportdietetikus', img: IMG.e, alt: 'Sportdietetikus Budapesten – holisztikus szemlélet', title: 'Sportdietetikus Budapesten – kinek, mikor, hogyan' }]
  },

  // ------------------------------------------------------ FOGYÁS + SPORT
  {
    slug: 'sportdietetikus/fogyas-sportolas-mellett',
    parent: PARENT,
    title: 'Fogyás sportolás mellett – izomvesztés nélkül | Rónay Barbara',
    metaDesc: 'Fogyás sportolás mellett: miért áll meg a mérleg, pedig edzel? Kalóriahiány mérete, fehérje 2–2,4 g/tskg, szénhidrát edzés- és pihenőnapon. Sportdietetikustól.',
    h1: 'Fogyás sportolás mellett – zsírt veszíteni, izmot megtartani',
    cat: 'Sportdietetika',
    kw: ['fogyás sportolás mellett', 'fogyás edzéssel', 'izomtömeg megtartása fogyás alatt', 'edzek de nem fogyok', 'testzsír csökkentés', 'testkompozíció'],
    hero: IMG.h,
    heroAlt: 'Súlyzós guggolás az edzőteremben – fogyás sportolás mellett az izom megtartásán áll',
    date: '2026-09-10',
    lede: 'A <strong>fogyás sportolás mellett</strong> más, mint a fogyás mozgás nélkül. Az edzésnek üzemanyag kell, az izomnak fehérje, és a mérleg hazudik: lehet, hogy két kiló zsírt adtál le, miközben a szám alig mozdult. Itt leírom, hogyan állítsd be a kalóriahiányt úgy, hogy a teljesítményed és az izmod megmaradjon.',
    about: { '@type': 'Thing', name: 'Testzsírcsökkentés sportolóknál', alternateName: ['Fogyás edzéssel', 'Testkompozíció-változtatás'] },
    midctaAfter: ['miert-nem', 'hogyan'],
    midctaText: 'Edzel és nem fogysz? Egy mérés többet mond, mint még egy edzés.',
    midctaAlt: MIDCTA_SPORT.alt,
    sections: [
      {
        id: 'miert-nem',
        h2: 'Edzek, de nem fogyok: a négy leggyakoribb ok',
        html: `<p>A <strong>fogyás sportolás mellett</strong> más játék, mint a fogyás a kanapéról: az edzésnek üzemanyag kell, és a <strong>fogyás edzéssel</strong> csak akkor hoz zsírvesztést, ha az izom közben védve van. Ha valaki azzal jön, hogy „<strong>edzek, de nem fogyok</strong>”, a rendelőben szinte mindig ez a négy közül valamelyik derül ki:</p>
<ol>
<li><strong>Túl nagy a kalóriahiány.</strong> Meglepő, de ez a leggyakoribb. 1 300–1 400 kalórián heti négy-öt edzés: a szervezet védekezik, lassítja az anyagcserét, emeli a kortizolt, izmot bont, és a fogyás megáll. Nőknél ehhez társul a kimaradó ciklus.</li>
<li><strong>Kevés a fehérje.</strong> 1 g/tskg alatt a kalóriahiány egy jelentős része izomból megy. Az izom viszont az, ami nyugalomban is éget, tehát az anyagcseréd lassul, miközben a mérleg csal: fogytál, de rosszabb lett a testösszetételed.</li>
<li><strong>Alulbecsült bevitel.</strong> A kutatásokban az emberek 20–30%-kal kevesebbet vallanak be, mint amit esznek. Az edzés utáni „megérdemeltem” falatok, az olaj, az italok tipikusan kimaradnak. Ezért kérek 3–5 napos naplót.</li>
<li><strong>Hormonális fék.</strong> Lassú pajzsmirigy, <a href="/ir-dieta">inzulinrezisztencia</a>, tartósan magas kortizol, 40 felett a csökkenő ösztrogén. Ilyenkor ugyanaz a kalóriahiány jóval kisebb fogyást ad. Ez nem kifogás, hanem laborral igazolható állapot, amit rendezni kell.</li>
</ol>
<p>A mérleg egyiket sem mutatja meg. A <a href="/testosszetetel-meres">testösszetétel-mérés</a> igen: ha az izomtömeg csökken és a zsír nem, akkor rossz irányba fogysz, akkor is, ha a szám csökken.</p>`
      },
      {
        id: 'mekkora-hiany',
        h2: 'Mekkora kalóriahiány kell, és honnan vedd?',
        html: `<p>Sportolónál a jó kalóriahiány <strong>a napi szükséglet 15–20%-a</strong>, jellemzően 300–500 kcal. Ez heti 0,3–0,5 kg zsírvesztést hoz, és az izom, a teljesítmény, a hormonok megmaradnak. Egy 70 kilós, heti négyszer edző ember 2 600 kalóriás szükségletéből ez 2 100–2 300 kcal. Ennél lejjebb menni gyorsabb, de a fenti négy ok bármelyikét beindítja.</p>
<p>Fontosabb kérdés, hogy <strong>honnan</strong> veszed el:</p>
<ul>
<li><strong>Nem az edzés körüli étkezésekből.</strong> Az edzés előtti és utáni szénhidrát és fehérje marad, ezek adják a teljesítményt és a regenerációt.</li>
<li><strong>Pihenőnapokon</strong> a szénhidrát 2,5–3 g/tskg-ra megy le, edzésnapon 4–5 marad. Ez a szénhidrát-periodizáció, és önmagában kiadja a heti hiány nagy részét.</li>
<li><strong>Zsírból és „üres” kalóriákból:</strong> olaj mennyisége, alkohol, cukros italok, nassolás. Nem a zsírt tiltjuk, csak mérjük.</li>
<li><strong>Nem a fehérjéből.</strong> A fehérje fogyás alatt <em>nő</em>: 2,0–2,4 g/tskg (túlsúlynál az ideális testsúlyra számolva), mert az <strong>izomtömeg megtartása fogyás alatt</strong> ezen áll, és ez tart jóllakva.</li>
</ul>
<p>A cél tehát nem a testsúly, hanem a <strong>testkompozíció</strong> változása: a <strong>testzsír csökkentés</strong> mellett az izom marad vagy nő. Ezt csak mérni lehet, érezni nem.</p>`
      },
      {
        id: 'feherje-gyakorlat',
        h2: 'Hogy jön össze napi 150 gramm fehérje a gyakorlatban?',
        html: `<p>A 2 g/tskg papíron egyszerű, a tányéron sokaknak sok. Egy 70 kilós ember napi 140–150 grammja így néz ki, négy étkezésre osztva:</p>
<ul>
<li><strong>Reggeli, 35 g:</strong> 3 tojás rántotta (19 g) + 100 g túró (16 g) zöldséggel. Vagy 200 g görög joghurt (20 g) + 30 g fehérjepor vagy 40 g zabpehely és 20 g dió.</li>
<li><strong>Ebéd, 40 g:</strong> 150 g csirkemell vagy pulyka (45 g) rizzsel és zöldséggel. Vagy 200 g hal (40 g). Növényi: 250 g főtt lencse + 100 g tofu (26 g) kevesebb, ezt figyelembe kell venni.</li>
<li><strong>Edzés utáni étkezés, 35 g:</strong> 150 g túró gyümölccsel (24 g) + 2 dl tej (7 g). Vagy egy adag fehérjepor tejjel (30–35 g).</li>
<li><strong>Vacsora, 40 g:</strong> 150 g hal vagy sovány hús (35–40 g) sok zöldséggel és kevés szénhidráttal.</li>
</ul>
<p>Ami ebből látszik: a fehérje nem hatalmas húsadagokat jelent, hanem azt, hogy <em>minden</em> étkezésben van 30–40 gramm. A reggeli és az uzsonna az, ahol a legtöbben elbuknak, mert ott hagyományosan szénhidrát van fehérje nélkül. Az egyes ételek fehérjetartalmát a <a href="/kaloriatablazat">kalóriatáblázat</a> mutatja.</p>`
      },
      {
        id: 'hogyan',
        h2: 'Így néz ki a gyakorlatban: 70 kilós, heti négyszer edző példa',
        html: `<div class="tblwrap">
<table class="tbl">
<caption>Fogyási beállítás sportolónak: napi keretek edzés- és pihenőnapon (70 kg, 2 600 kcal szükséglet)</caption>
<thead><tr><th></th><th>Edzésnap</th><th>Pihenőnap</th></tr></thead>
<tbody>
<tr><td>Energia</td><td>2 300 kcal</td><td>2 000 kcal</td></tr>
<tr class="hl"><td>Fehérje</td><td>150 g (2,1 g/tskg)</td><td>150 g</td></tr>
<tr><td>Szénhidrát</td><td>280 g (4 g/tskg), edzés körül</td><td>180 g (2,5 g/tskg)</td></tr>
<tr><td>Zsír</td><td>65 g</td><td>75 g</td></tr>
<tr><td>Étkezések</td><td>4–5, egy az edzés előtt 1–3 órával, egy utána 2 órán belül</td><td>3–4, több zöldség és zsír, kevesebb gabona</td></tr>
</tbody>
</table>
</div>
<p class="tblnote">A számok egy átlagos testösszetételű példára vonatkoznak. A saját kereted az izomtömegedből és az alapanyagcserédből jön, mérés alapján.</p>
<p>Ami ebben a keretben már benne van: elég szénhidrát az edzéshez, elég fehérje az izomhoz, és egy mérsékelt hiány, ami hetente kb. fél kiló zsírt visz. Ami nincs benne: koplalás, tiltólista, csalónap. Az edzés körüli konkrét adagokat a <a href="/sportdietetikus/edzes-elott-es-utan-mit-egyek">mit egyek edzés előtt és után</a> oldalon, a makrók hátterét a <a href="/sportdietetikus/sporttaplalkozas-alapjai">sporttáplálkozás alapjai</a> oldalon találod. Az adagok átváltásához a <a href="/kaloriatablazat">kalóriatáblázat</a> segít.</p>`
      },
      {
        id: 'edzes-tipus',
        h2: 'Melyik edzés fogyaszt jobban? A kérdés rossz',
        html: `<p>Kardió vagy súlyzó, HIIT vagy hosszú futás: a fogyás szempontjából a kalóriahiány dönt, nem az edzésforma. Ami viszont számít: a <strong>súlyzós edzés megtartja és építi az izmot</strong>, ezért fogyás alatt heti 2–3 erősítő edzés a legfontosabb, kiegészítve azzal a kardióval, amit szeretsz és tartósan csinálsz. A csak kardióval fogyó ember gyakran „kisebb ugyanolyan” lesz: kevesebb kiló, ugyanaz a testzsírszázalék.</p>
<p>A napi lépésszám (a nem edzés jellegű mozgás) fogyáskor ugyanolyan fontos, mint az edzés: a szervezet kalóriahiányban öntudatlanul kevesebbet mozog, és ez napi 200–300 kalóriát elvisz az eredményből. 8–10 ezer lépés a fogyás láthatatlan motorja.</p>`
      },
      {
        id: 'plato',
        h2: 'Megállt a fogyás: mit csinálj, és mit ne?',
        html: `<p>Minden fogyás megáll egyszer, 6–10 hét után szinte törvényszerűen. Ilyenkor a rossz reflex: még kevesebb kalória, még több edzés. Ez pont a hormonális féket erősíti. A jó sorrend:</p>
<ul>
<li><strong>Mérj újra.</strong> Ha az izom nőtt és a zsír csökkent, nem álltál meg, csak a mérleg nem mutatja.</li>
<li><strong>Egy hét normál étkezés</strong> a szükségleten (diet break). A kortizol és a pajzsmirigyhormonok visszaállnak, utána a hiány újra működik.</li>
<li><strong>Alvás.</strong> 7 óra alatt az éhséghormonok eltolódnak, az inzulinérzékenység romlik. Ez nem tipp, ez mérhető.</li>
<li><strong>Labor.</strong> Ha 3–4 hónap után sem mozdul semmi rendezett étrend és edzés mellett, pajzsmirigy, inzulin, kortizol, vas és D-vitamin ellenőrzése. Ez már a <a href="/dietetikus-hormonalis-problemak">hormonális problémák</a> terepe, ahol hormontanácsadóként is dolgozom.</li>
</ul>
<div class="sos">
<p class="sos__t">Amikor a fogyás már nem egészséges</p>
<p>Ha a testzsír nőknél 16–17%, férfiaknál 8% alá megy, ha a ciklus kimarad, ha gyakran vagy beteg, folyamatosan fázol, vagy az étkezés körül szorongás és kontroll uralkodik, az már nem fogyás, hanem energiahiány vagy evészavar. Ilyenkor a cél nem a további fogyás, hanem a visszaépítés, szükség esetén sportorvos és pszichológus bevonásával. Az <a href="/elhizas-kezelese">elhízás és evészavar</a> határáról külön írok.</p>
</div>`
      }
    ],
    faq: [
      { q: 'Miért nem fogyok, pedig rendszeresen edzek?', a: 'Leggyakrabban: túl nagy kalóriahiány mellett a szervezet takarékra vált; kevés a fehérje, így izmot veszítesz; alulbecsülöd a bevitelt; vagy hormonális fék van (pajzsmirigy, inzulinrezisztencia, kortizol). Testösszetétel-méréssel kiderül, zsírt vagy izmot veszítesz, laborból pedig a hormonális háttér.' },
      { q: 'Mennyi kalóriahiány kell a fogyáshoz sportolás mellett?', a: 'A napi szükséglet 15–20%-a, vagyis 300–500 kcal, ami heti 0,3–0,5 kg zsírvesztést hoz. Nagyobb hiány gyorsabbnak látszik, de izomvesztéssel, teljesítményromlással és hormonális lassulással jár, ezért néhány hét után megáll.' },
      { q: 'Mennyi fehérjét egyek fogyás alatt, ha edzek?', a: 'Fogyás alatt a fehérje nő, nem csökken: 2,0–2,4 g testsúlykilogrammonként, 20–40 grammos adagokban elosztva. Egy 70 kg-os embernek ez 140–170 g naponta. Ez védi az izmot, tart jóllakva és a legnagyobb az emésztési energiaigénye.' },
      { q: 'Kardió vagy súlyzós edzés fogyaszt jobban?', a: 'A fogyást a kalóriahiány adja, nem az edzésforma. A súlyzós edzés viszont megtartja az izmot, ezért fogyás alatt heti 2–3 erősítő edzés az alap, mellé az a kardió, amit tartósan csinálsz. A napi 8–10 ezer lépés ugyanolyan fontos, mint az edzés.' },
      { q: 'Mit csináljak, ha megállt a fogyás?', a: 'Ne csökkentsd tovább a kalóriát. Mérd újra a testösszetételt, tarts egy hét normál étkezést a szükségleten, aludj 7 órát, és ha 3–4 hónap után sem mozdul semmi, kérj labort: pajzsmirigy, inzulin, kortizol, vas, D-vitamin.' }
    ],
    cluster: CLUSTER,
    medNote: MED,
    reviewsTitle: 'Vélemények a dietetikai munkámról',
    reviewLead: { lead: 'Hormonális ok mögött az elakadt fogyás', body: '„Régóta voltak problémáim, már az első vizsgálat során kiderült, melyik hormon működik helytelenül. A javaslatokat követve nagyjából egy hónap alatt teljesen rendbe jöttem és 7 kilót fogytam.”', by: 'Évi Juhász-Szabó' },
    conv: {
      h3: 'Derítsük ki, zsírt vagy izmot veszítesz',
      p: 'A mérleg egy számot mutat, a tested kettőt: izmot és zsírt. A START konzultáción megnézzük, merre mozogsz valójában, és mi tartja vissza az eredményt:',
      bullets: CONV_SPORT.bullets,
      cta: 'Időpontot foglalok testösszetétel-mérésre'
    },
    related: [RELATED[0], RELATED[1], RELATED[3], { href: '/dietetikus-testsulykontroll', img: IMG.e, alt: 'Testsúlykontroll dietetikussal – tartós fogyás', cat: 'Testsúlykontroll', title: 'Testsúlykontroll és fogyás dietetikussal' }]
  }
];
