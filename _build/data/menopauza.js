'use strict';
const IMG = '/images/blog/holisztikus-taplalkozas-egeszseg.webp';
module.exports = [{
  slug: 'menopauza-etrend',
  title: 'Menopauza étrend – fogyás és hőhullám 40 felett | Rónay Barbara',
  metaDesc: 'Menopauza étrend hormontanácsadó dietetikustól: miért hízol 40 után ugyanattól, fehérje 1,2 g/tskg, kalcium, D-vitamin, fitoösztrogén, hőhullám, alvás, fogyás.',
  h1: 'Menopauza étrend – mit egyél a változókorban, hogy ne hízz és jól aludj?',
  cat: 'Hormonális egyensúly',
  kw: ['menopauza étrend', 'változókor fogyás', 'hormontanácsadó', 'menopauza diéta', 'változókori hízás', 'hőhullám'],
  hero: IMG,
  heroAlt: 'Hormonális változás és táplálkozás – a menopauza étrendje a fehérjén, a kalciumon és a vércukor stabilitásán áll',
  date: '2026-09-10',
  lede: 'Negyven után egyszer csak nem működik, ami eddig működött. Ugyanaz az étel, ugyanaz a mozgás, és mégis nő a has, romlik az alvás, jönnek a hőhullámok. A <strong>menopauza étrend</strong> nem szigorúbb diéta, hanem más szerkezet: több fehérje, stabilabb vércukor, célzott kalcium és D-vitamin. Hormontanácsadó dietetikusként ez a leggyakoribb témám a rendelőben. Itt leírom, mi változik, és mit lehet vele kezdeni.',
  about: { '@type': 'MedicalCondition', name: 'Menopauza', alternateName: ['Változókor', 'Klimax', 'Perimenopauza'] },
  midctaAfter: ['alapelvek', 'fogyas'],
  midctaText: '40 felett a hormonprofil nélkül az étrend csak tapogatózás. Mérjük meg, hol tartasz.',
  midctaAlt: { href: '/arak#arak', label: 'START konzultáció hormonprofillal (29.000 Ft)' },
  sections: [
    {
      id: 'mi-valtozik',
      h2: 'Mi változik a testedben 40 után, és miért hízol ugyanattól?',
      html: `<p>A <strong>változókor</strong> nem egy nap alatt jön. A perimenopauza a 40-es évek elején-közepén indul, 4–10 évig tart, és az utolsó menstruáció (átlagosan 50–52 évesen) után egy évvel beszélünk menopauzáról. Ami ezalatt történik az anyagcserével:</p>
<ul>
<li><strong>Csökken az ösztrogén.</strong> Ez a hormon eddig a zsírt a csípőre és a combra rakta, most a hasra megy. Emellett az ösztrogén javította az inzulinérzékenységet, tehát csökkenésével ugyanaz a szénhidrát nagyobb vércukor-kilengést és több raktározást ad.</li>
<li><strong>Fogy az izom.</strong> 40 után évente 0,5–1% izomtömeg megy el magától, ha nem teszel ellene. Kevesebb izom, alacsonyabb alapanyagcsere: napi 100–200 kalóriával kevesebb ég el, mint tíz évvel korábban, változatlan étkezés mellett. Ez az, ami éveken át fél–egy kilónként adódik össze, észrevétlenül.</li>
<li><strong>Romlik az alvás.</strong> Hőhullám, éjszakai izzadás, hajnali ébredés. Alváshiányban az éhséghormonok tolódnak, és a következő nap 300–500 kalóriával többet eszel észrevétlenül.</li>
<li><strong>Emelkedik a kortizol.</strong> A stresszhormon a csökkenő ösztrogén mellett dominánsabb lesz, hasi zsírt raktároz és édességvágyat ad.</li>
</ul>
<p>Ez a négy dolog együtt magyarázza a <strong>változókori hízást</strong>. Nem eszel többet. A tested kevesebbet éget és máshova rakja. A megoldás ezért nem a kevesebb evés, hanem a más szerkezet. A hormonális háttér vizsgálatáról a <a href="/dietetikus-hormonalis-problemak">hormonális problémák</a> oldalon írok részletesen.</p>`
    },
    {
      id: 'alapelvek',
      h2: 'A menopauza étrend 6 alapelve, számokkal',
      html: `<p>A „<strong>menopauza diéta</strong>” kifejezést tudatosan kerülöm: nem diétáról van szó, amit tartasz és abbahagysz, hanem egy szerkezetről, ami a következő 30 évre való. A hat pont, ami a korábbi étkezésedhez képest változik:</p>
<div class="tblwrap">
<table class="tbl">
<caption>Menopauza étrend: mi változik a korábbi étkezésedhez képest</caption>
<thead><tr><th>Tápanyag</th><th>Ajánlás 40–60 év közötti nőnek</th><th>Miért</th></tr></thead>
<tbody>
<tr class="hl"><td>Fehérje</td><td>1,2–1,6 g/testsúlykg naponta, 25–35 g étkezésenként</td><td>Az izom megtartása, jóllakottság, a legmagasabb emésztési energiaigény. Egy 70 kg-os nőnek 85–110 g.</td></tr>
<tr><td>Kalcium</td><td>1 000–1 200 mg naponta</td><td>A csontritkulás az ösztrogén-csökkenés után gyorsul. 2 dl tej vagy joghurt 240 mg, 30 g kemény sajt 250 mg, 100 g szardínia 380 mg.</td></tr>
<tr><td>D-vitamin</td><td>Laborérték alapján; alapesetben 1 500–2 000 IU pótlás október–április, igazolt hiánynál orvosi javaslatra akár 4 000</td><td>Kalcium-felszívódás, izom, immunrendszer, hangulat. Magyarországon télen a nők nagy részénél alacsony.</td></tr>
<tr><td>Rost</td><td>25–30 g naponta</td><td>Vércukor-stabilitás, bélflóra, koleszterin, székrekedés (ami menopauzában gyakoribb)</td></tr>
<tr><td>Omega-3</td><td>Heti 2 adag olajos hal, vagy napi 1 ek lenmag/dió</td><td>Gyulladáscsökkentés, szív, ízületek, hangulat</td></tr>
<tr><td>Szénhidrát</td><td>Elosztva, lassú forrásból, minden étkezéshez fehérjével</td><td>Az inzulinérzékenység romlik; a szénhidrát nem tilos, de a párosítás és az időzítés fontosabb, mint korábban</td></tr>
</tbody>
</table>
</div>
<p>A fehérje az, ami a legtöbb 40 feletti nő étrendjéből hiányzik. Egy tipikus nap (kávé, reggelire semmi vagy egy kifli, ebédre saláta, vacsorára tészta) 40–50 gramm fehérjét ad, ami az izom megtartásához kevés. Az izom pedig a menopauza legfontosabb szövetsége: éget, védi a csontot, stabilizálja a vércukrot. Az adagok átváltásában a <a href="/kaloriatablazat">kalóriatáblázat</a> fehérje-oszlopa segít.</p>`
    },
    {
      id: 'fogyas',
      h2: 'Változókori fogyás: mi működik és mi nem 45 felett?',
      html: `<p>A <strong>változókor fogyás</strong> lassabb, mint 30 évesen, és ezt el kell fogadni. Ami korábban két hét volt, most egy hónap. De működik, ha másképp csinálod:</p>
<ol>
<li><strong>Kisebb kalóriahiány, több türelem.</strong> Napi 300–400 kcal hiány, nem 700. A drasztikus megvonás 45 felett még gyorsabban viszi az izmot és emeli a kortizolt, mint fiatalon. Heti 0,3–0,5 kg a reális, ennél gyorsabb izomból megy.</li>
<li><strong>Fehérje minden étkezésben</strong>, a reggeliben is. A reggeli tojás vagy túró a nap legfontosabb étkezése menopauzában: stabil délelőtt, kevesebb délutáni édességvágy.</li>
<li><strong>Erősítő edzés heti 2–3-szor.</strong> Nem opcionális. A séta és a jóga jó az alvásra és a stresszre, de az izmot csak az ellenállásos edzés tartja meg. Súlyzó, gumiszalag, saját testsúly: bármelyik.</li>
<li><strong>Vacsora korábban és könnyebben.</strong> Az esti nagy, szénhidrátos étkezés menopauzában rosszabb alvást és hajnali hőhullámot hoz. Lefekvés előtt 3 órával, fehérje és zöldség hangsúllyal.</li>
<li><strong>Alkohol ritkábban.</strong> Rontja az alvást, fokozza a hőhullámot, és üres kalória. Ez az egyetlen dolog, amit a legtöbb páciensem elhagy két hét kísérlet után, mert a különbség érezhető.</li>
</ol>
<p>Ami nem működik: a 30 évesen bevált módszerek. A koplalás, a szénhidrátmentesség, a napi egy órás kardió. Ezek 45 felett a kortizolt emelik és az izmot bontják. Ha többször próbáltad már és nem ment, nem te vagy a hiba. A módszer nem a mostani testedhez való. A tartós fogyásról általában a <a href="/dietetikus-testsulykontroll">testsúlykontroll</a> oldalon, a sportoló nők étrendjéről a <a href="/sportdietetikus">sportdietetika</a> oldalon írok.</p>`
    },
    {
      id: 'hohullam-alvas',
      h2: 'Hőhullám, alvászavar, hangulat: mit tud az étrend?',
      html: `<p>A hőhullám és az éjszakai izzadás a nők 75–80%-át érinti a változókorban. Az étrend nem szünteti meg, de mérhetően befolyásolja:</p>
<ul>
<li><strong>Kiváltók:</strong> alkohol, fűszeres étel, koffein késő délután, nagy esti étkezés, forró italok este. Egy hétig naplózva kiderül, nálad melyik számít.</li>
<li><strong>Vércukor-stabilitás:</strong> az éjszakai vércukoresés hőhullámként és hajnali ébredésként jelentkezik. Egy kis fehérjés-zsíros falat lefekvés előtt (pár dió, egy kanál túró) sokaknál segít.</li>
<li><strong>Fitoösztrogének:</strong> szója (tofu, edamame, szójatej), lenmag, csicseriborsó, lencse. Egyes vizsgálatokban a rendszeres fogyasztás a hőhullámok gyakoriságát 20–25%-kal csökkentette néhány hét alatt; a hatás egyénenként nagyon eltér. Napi 1–2 ek őrölt lenmag a legegyszerűbb kezdés. Emlőrák-előzmény esetén orvossal egyeztetve.</li>
<li><strong>Magnézium:</strong> alvás, izomgörcs, hangulat. Zöld leveles, olajos mag, hüvelyes, étcsokoládé. Laborból eldönthető, kell-e pótolni.</li>
<li><strong>Omega-3 és B-vitaminok:</strong> a hangulati ingadozás és a „ködös agy” mögött gyakran ezek hiánya áll az ösztrogén-csökkenés mellett.</li>
</ul>
<p>A <a href="/hajhullas/hormonalis-es-labor">hormonális hajhullás</a>, ami menopauzában gyakori, ugyanebből a képből jön: ösztrogén-csökkenés, vas- és cinkhiány, pajzsmirigy. Ezért a labor a kiindulás, nem a tünet.</p>`
    },
    {
      id: 'pajzsmirigy-ir',
      h2: 'Pajzsmirigy és inzulinrezisztencia: a két rejtett szereplő',
      html: `<p>A menopauza tünetei és a <strong>pajzsmirigy-alulműködés</strong> tünetei kísértetiesen hasonlók: fáradtság, hízás, hajhullás, hangulatingadozás, fázás. A 40–60 éves nők akár 10–15%-ánál a pajzsmirigy is érintett (a szubklinikai formát is számolva), és a menopauza „elfedi”. Ezért kérem, hogy legyen friss TSH-, T3-, T4- és pajzsmirigy-antitest lelet (háziorvos vagy endokrinológus kéri), mielőtt az étrendet beállítjuk. Erről az <a href="/autoimmun-betegsegek/hashimoto">Hashimoto</a> oldalon írok.</p>
<p>A másik: az <strong>inzulinrezisztencia</strong>, ami a csökkenő ösztrogén mellett gyakran ekkor alakul ki vagy súlyosbodik. A hasi hízás, az étkezés utáni fáradtság és az édességvágy hármasa erre utal. Az <a href="/ir-dieta">IR diéta</a> szerkezete (elosztott szénhidrát, fehérjével párosítva) menopauzában szinte mindenkinek jót tesz, nem csak a diagnosztizált IR-eseknek.</p>
<p>A hormonpótló kezelés (HRT) kérdése nőgyógyászé. Amit dietetikusként hozzáteszek: HRT mellett is ugyanez az étrend a jó, és a testösszetétel-mérés megmutatja, hogy a kezelés hatása izomban vagy zsírban jelenik meg.</p>`
    },
    {
      id: 'hogyan-segitek',
      h2: 'Így dolgozunk együtt a változókorban',
      html: `<p>A <a href="/arak">START konzultáción</a> BODY SHAPE testösszetétel-mérés készül (izom, zsír, zsigeri zsír, alapanyagcsere), és hormonprofil: ösztrogén-progeszteron arány, kortizol, pajzsmirigy, inzulin. Mellé ásványianyag-státusz: magnézium, cink, szelén, vas, D-vitamin. Ebből derül ki, hogy nálad az izomvesztés, az inzulinérzékenység, a pajzsmirigy vagy a kortizol a fő mozgató, és ehhez épül az írásos étrend.</p>
<p>Negyven feletti nőknél a START konzultáció eleve hormon-fókusszal zajlik: nem fogyókúrát kapsz, hanem okfeltárást. A csomagokról az <a href="/arak">Árak</a> oldalon olvashatsz. Ha nem tudsz Budapestre jönni, az <a href="/online-dietetikai-konzultacio">online konzultáció</a> a laborleleteiddel ugyanezt tudja, a testösszetétel-mérés kivételével.</p>`
    }
  ],
  faq: [
    { q: 'Miért hízok a menopauzában, pedig nem eszek többet?', a: 'Mert kevesebbet égetsz és máshova raktározol. Az izomtömeg 40 után évi 0,5–1%-kal csökken, ezzel az alapanyagcsere napi 100–200 kalóriával esik. A csökkenő ösztrogén a zsírt a hasra irányítja és rontja az inzulinérzékenységet. Az alvászavar és a magasabb kortizol további raktározást és étvágyat ad.' },
    { q: 'Hogyan lehet fogyni a változókorban?', a: 'Kisebb kalóriahiánnyal (300–400 kcal), több fehérjével (1,2–1,6 g/tskg, minden étkezésben), heti 2–3 erősítő edzéssel, korábbi és könnyebb vacsorával, kevesebb alkohollal. Reális ütem heti 0,3–0,5 kg. A 30 évesen bevált koplalás és kardió 45 felett izmot bont és kortizolt emel.' },
    { q: 'Mit egyek a hőhullám ellen?', a: 'Kerüld a kiváltókat (alkohol, fűszeres étel, késői koffein, nagy esti étkezés). Egyél rendszeresen fitoösztrogént: napi 1–2 ek őrölt lenmagot, szóját (tofu, edamame), hüvelyest. Tartsd stabilan a vércukrodat fehérjével minden étkezésben, és lefekvés előtt egy kis fehérjés falat sokaknál csökkenti a hajnali hőhullámot.' },
    { q: 'Mennyi kalciumot és D-vitamint kell szednem menopauzában?', a: 'Kalciumból napi 1 000–1 200 mg, lehetőleg ételből (tejtermék, szardínia, mák, szezám, zöld leveles). D-vitaminból laborérték alapján, jellemzően 2 000–4 000 IU pótlás október és április között. A D-vitamin-szintet mérni érdemes, nem találgatni.' },
    { q: 'Menopauzában dietetikushoz vagy nőgyógyászhoz menjek?', a: 'Mindkettőhöz, más kérdéssel. A nőgyógyász a hormonpótlásról és a szűrésekről dönt. A dietetikus a testösszetételt méri, az étrendet és a tápanyagpótlást állítja be, és hormontanácsadóként a pajzsmirigy, kortizol, inzulin összefüggéseit nézi. A kettő együtt adja a teljes képet.' }
  ],
  cluster: {
    title: 'Kapcsolódó oldalak a hormonális egyensúly témában',
    links: [
      { href: '/dietetikus-hormonalis-problemak', label: 'Hormonális problémák – dietetika és hormontanácsadás' },
      { href: '/autoimmun-betegsegek/hashimoto', label: 'Hashimoto és az étrend' },
      { href: '/ir-dieta', label: 'IR diéta – inzulinrezisztencia étrend' },
      { href: '/hajhullas/hormonalis-es-labor', label: 'Hormonális hajhullás és a labor' },
      { href: '/dietetikus-testsulykontroll', label: 'Testsúlykontroll és fogyás dietetikussal' },
      { href: '/sportdietetikus', label: 'Sportdietetika – izommegtartás edzéssel' }
    ]
  },
  medNote: 'ez az oldal általános tájékoztató jellegű, és nem helyettesíti a nőgyógyászati vagy endokrinológiai vizsgálatot, diagnózist vagy kezelést. A hormonpótló kezelésről nőgyógyász dönt. Rendszertelen vagy erős vérzés, menopauza utáni vérzés, emlőben tapintott csomó esetén azonnal orvoshoz kell fordulni. Fitoösztrogén-fogyasztás emlőrák-előzmény esetén orvossal egyeztetendő.',
  reviewsTitle: 'Vélemények a dietetikai munkámról',
  reviewLead: { lead: 'Hormonális panaszokkal érkezett', body: '„Régóta voltak problémáim, már az első vizsgálat során kiderült, melyik hormon működik helytelenül. A javaslatokat követve nagyjából egy hónap alatt teljesen rendbe jöttem és 7 kilót fogytam.”', by: 'Évi Juhász-Szabó' },
  conv: {
    h3: 'A hasi hízás mögött 40 felett a hormonok állnak. Mérjük meg őket.',
    p: 'A változókori étrend akkor működik, ha a saját hormonprofilodra épül. A START konzultáción ezt mérjük:',
    bullets: [
      '<strong>Hormonprofil</strong> – ösztrogén-progeszteron arány, kortizol, pajzsmirigy, inzulin',
      '<strong>BODY SHAPE testösszetétel-mérés</strong> – izomtömeg, zsigeri zsír, alapanyagcsere',
      '<strong>Ásványianyag-vizsgálat</strong> – magnézium, cink, szelén, vas, D-vitamin',
      '<strong>Írásos terápiás terv</strong> – fehérje, kalcium, időzítés a te számaidra'
    ],
    cta: 'Időpontot foglalok a START konzultációra'
  },
  related: [
    { href: '/dietetikus-hormonalis-problemak', img: '/images/blog/hajhullas-noknel-hormonalis-okok-thumb.webp', alt: 'Hormonális problémák dietetikusa', cat: 'Hormonok', title: 'Hormonális problémák – dietetika és hormontanácsadás' },
    { href: '/autoimmun-betegsegek/hashimoto', img: '/images/blog/holisztikus-taplalkozas-egeszseg.webp', alt: 'Hashimoto étrend', cat: 'Autoimmun', title: 'Hashimoto és az étrend' },
    { href: '/ir-dieta', img: '/images/blog/eletmodvaltas-kiegyensulyozott-etkezes.webp', alt: 'IR diéta', cat: 'Inzulinrezisztencia', title: 'IR diéta – az inzulinrezisztencia étrendje' },
    { href: '/sportdietetikus/fogyas-sportolas-mellett', img: '/images/blog/tartos-faradtsag-etrend-vercukor.webp', alt: 'Fogyás sportolás mellett', cat: 'Sportdietetika', title: 'Fogyás sportolás mellett – zsírt veszíteni, izmot megtartani' }
  ]
}];
