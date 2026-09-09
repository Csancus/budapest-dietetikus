'use strict';
const IMG = '/images/blog/tartos-faradtsag-etrend-vercukor.webp';
module.exports = [{
  slug: 'cukorbetegseg-etrend',
  title: 'Cukorbetegség étrend 2-es típusban – mit ehet? | Rónay Barbara',
  metaDesc: 'Cukorbetegség étrend dietetikustól: szénhidrát grammban étkezésenként, lassú és gyors szénhidrátok táblázata, 1 napos mintaétrend, célértékek, 6 gyakori hiba.',
  h1: 'Cukorbetegség étrend – mit ehet a 2-es típusú cukorbeteg, és mennyit?',
  cat: 'Vércukor és anyagcsere',
  kw: ['cukorbetegség étrend', 'cukorbeteg étrend', '2-es típusú cukorbetegség diéta', 'cukorbeteg mintaétrend', 'cukorbetegség diéta mit ehet', 'szénhidrátszámolás'],
  hero: IMG,
  heroAlt: 'Stabil vércukor és energia – a cukorbetegség étrendje a szénhidrát beosztásán áll',
  date: '2026-09-10',
  lede: 'A <strong>cukorbetegség étrend</strong> nem tiltólista és nem „cukormentes” termékek gyűjteménye. Egy szerkezet: mennyi szénhidrát, milyen forrásból, hány étkezésre osztva, mihez párosítva. Itt ezt a szerkezetet írom le grammokkal, táblázattal és egy teljes napi mintaétrenddel. Az orvosod kezeli a betegséget, én az étrendet segítek mögé tenni.',
  about: { '@type': 'MedicalCondition', name: '2-es típusú cukorbetegség', alternateName: ['Diabetes mellitus', 'T2DM', 'Cukorbetegség'] },
  midctaAfter: ['szenhidrat-mennyiseg', 'mintaetrend'],
  midctaText: 'A napi szénhidrátkeret egyéni. A tiédet kiszámoljuk a laborodból és a testösszetételedből.',
  midctaAlt: { href: '/arak#arak', label: 'START konzultáció hormon- és ásványianyag-profillal (29.000 Ft)' },
  sections: [
    {
      id: 'alapelvek',
      h2: 'A cukorbetegség étrend 5 alapelve',
      html: `<p>A <strong>cukorbetegség étrend</strong> célja, hogy az étkezés utáni vércukor ne szökjön fel, és a nap folyamán ne ingadozzon. Amit a köznyelv <strong>2-es típusú cukorbetegség diéta</strong> néven keres, az a gyakorlatban ez az öt dolog:</p>
<ol>
<li><strong>Meghatározott napi szénhidrátmennyiség</strong>, jellemzően 130–180 gramm, az orvos és a dietetikus által beállítva, a gyógyszerhez vagy inzulinhoz igazítva.</li>
<li><strong>Elosztás 4–6 étkezésre</strong>, egyenletesen. Nem az a baj, ha eszel szénhidrátot, hanem ha egyszerre sokat.</li>
<li><strong>Lassú felszívódású források</strong>: teljes kiőrlésű gabona, hüvelyes, zöldség. A gyors szénhidrátot (cukor, fehér liszt, gyümölcslé) minimálisra.</li>
<li><strong>Fehérje és zsír minden étkezéshez</strong>, mert lassítják a felszívódást és laposabb lesz a vércukorgörbe.</li>
<li><strong>Rendszeres időpontok.</strong> Étkezések közt max. 3–4 óra, a kihagyott étkezés utáni nagy adag a legrosszabb kombináció.</li>
</ol>
<div class="sos">
<p class="sos__t">Fontos: a cukorbetegség kezelése orvosi feladat</p>
<p>A diagnózist és a gyógyszeres vagy inzulinkezelést diabetológus vagy belgyógyász állítja be. Az étrend ezt kiegészíti, nem helyettesíti. Inzulint vagy szulfanilurea-típusú gyógyszert használó betegnél a szénhidrátmennyiség önkényes csökkentése <strong>hipoglikémiát</strong> okozhat. Étrendváltás előtt egyeztess a kezelőorvosoddal, és a gyógyszert soha ne hagyd el magad. Ez az oldal a 2-es típusú cukorbetegségről szól; az 1-es típusban az inzulin–szénhidrát arány beállítása más logikát követ, diabetológus és diabetológiai szakdietetikus feladata.</p>
</div>`
    },
    {
      id: 'celertekek',
      h2: 'Milyen vércukorértékre törekszünk?',
      html: `<p>Az étrend hatását nem érzésre, hanem mérésre nézzük. A leggyakoribb célértékek 2-es típusú cukorbetegnél (az egyéni célt az orvos határozza meg):</p>
<div class="tblwrap">
<table class="tbl">
<caption>Tájékoztató célértékek 2-es típusú cukorbetegségben</caption>
<thead><tr><th>Mérés</th><th>Célérték</th><th>Mit mutat</th></tr></thead>
<tbody>
<tr><td>Éhomi vércukor</td><td>4,4–7,0 mmol/l</td><td>Az éjszakai, alap vércukor</td></tr>
<tr class="hl"><td>Étkezés után 1–2 óra</td><td>10 mmol/l alatt (ideálisan 6–9)</td><td>Az adott étkezés szénhidrát-hatása</td></tr>
<tr><td>HbA1c (3 havi átlag)</td><td>7% alatt (53 mmol/mol)</td><td>A hosszú távú beállítottság</td></tr>
</tbody>
</table>
</div>
<p class="tblnote">Idősebb vagy több betegséggel élő betegnél az orvos lazább célt adhat. A hipoglikémia (3,9 alatt) veszélyesebb rövid távon, mint az enyhén magas érték.</p>
<p>Az étkezés utáni mérés a dietetikus legfontosabb eszköze: ha egy étkezés után 1,5 órával 11 fölött vagy, az adott étkezés szénhidrátmennyisége vagy összetétele volt túl sok. Ebből lehet tanulni, tiltólistából nem.</p>`
    },
    {
      id: 'szenhidrat-mennyiseg',
      h2: 'Szénhidrátszámolás: mennyi szénhidrát, melyik étkezésre?',
      html: `<p>A <strong>szénhidrátszámolás</strong> a cukorbeteg étrend gerince. Egy tipikus napi 160 grammos keret így oszlik el:</p>
<div class="tblwrap">
<table class="tbl">
<caption>Példa: napi 160 g szénhidrát elosztása 5 étkezésre</caption>
<thead><tr><th>Étkezés</th><th>Szénhidrát</th><th>Miért ennyi</th></tr></thead>
<tbody>
<tr><td>Reggeli</td><td>30–35 g</td><td>Reggel a hajnali kortizol miatt a legrosszabb az inzulinérzékenység, ezért nem ez a legnagyobb adag</td></tr>
<tr><td>Tízórai</td><td>15–20 g</td><td>Áthidalja az ebédig tartó időt</td></tr>
<tr class="hl"><td>Ebéd</td><td>45–50 g</td><td>A nap legnagyobb adagja, délben a legjobb a felszívódás</td></tr>
<tr><td>Uzsonna</td><td>15–20 g</td><td>Megelőzi a vacsora előtti farkaséhséget</td></tr>
<tr><td>Vacsora</td><td>35–40 g</td><td>Lefekvés előtt 2–3 órával, ne később</td></tr>
</tbody>
</table>
</div>
<p>A grammokat nem szemre, hanem tápanyagtáblázatból számoljuk. Néhány ökölszabály: 1 szelet kenyér 15 g, 1 közepes alma 15 g, 2 dl tej 10 g, 100 g főtt rizs 28 g, 100 g főtt tészta 30 g, 100 g főtt burgonya 20 g, 100 g főtt lencse 20 g. A teljes lista a <a href="/kaloriatablazat">kalóriatáblázat</a> oldalon van, szénhidrát-oszloppal.</p>
<p>A napi keret egyéni: testsúly, izomtömeg, mozgás, gyógyszer és a laboreredmények együtt döntik el. Egy 60 kilós, keveset mozgó nőnek 130 g, egy 90 kilós, fizikai munkát végző férfinak 200 g lehet a helyes. Ezért nem lehet egy internetes táblázatból beállítani.</p>`
    },
    {
      id: 'lassu-gyors',
      h2: 'Lassú és gyors szénhidrátok: mit ehet a cukorbeteg, és mit inkább ne?',
      html: `<p>A „<strong>cukorbetegség diéta mit ehet</strong>” kérdésre a válasz nem egy tiltólista, hanem egy sorrend: melyik szénhidrát emeli lassan, melyik gyorsan a vércukrot.</p>
<div class="tblwrap">
<table class="tbl">
<caption>Szénhidrátforrások a vércukoremelő hatás szerint</caption>
<thead><tr><th>Lassú (alap)</th><th>Közepes (mértékkel)</th><th>Gyors (ritkán, kis adag)</th></tr></thead>
<tbody>
<tr><td>Zöldségek (kivéve burgonya, kukorica)</td><td>Főtt burgonya, kukorica, sütőtök</td><td>Cukor, méz, szirupok</td></tr>
<tr><td>Hüvelyesek: lencse, bab, csicseriborsó</td><td>Barna rizs, bulgur, hajdina, köles</td><td>Fehér kenyér, kifli, zsemle, pékáru</td></tr>
<tr><td>Zabpehely, teljes kiőrlésű kenyér, rozskenyér</td><td>Durum tészta al dente</td><td>Fehér rizs, gríz, kukoricapehely</td></tr>
<tr><td>Alma, körte, bogyós gyümölcsök, citrusok</td><td>Banán (kisebb, zöldebb), szőlő kis adagban</td><td>Gyümölcslé, aszalt gyümölcs, banán (érett, nagy)</td></tr>
<tr><td>Natúr joghurt, kefir, túró, sajt</td><td>Tej (2 dl = 10 g szénhidrát)</td><td>Ízesített joghurt, tejes desszert</td></tr>
<tr><td>Olajos magvak, tojás, hús, hal</td><td>—</td><td>Édesség, sütemény, üdítő, sör</td></tr>
</tbody>
</table>
</div>
<p>Ami a felszívódást tovább lassítja: rost, fehérje és zsír az étkezésben, az <em>al dente</em> főzés, a hűtött és újramelegített keményítő (a főtt-hűtött burgonya kevésbé emel, mint a frissen főtt), és a savas kiegészítő (citrom, ecet, savanyúság). A sorrend is számít: zöldség és fehérje először, szénhidrát utána 20–30%-kal kisebb vércukorcsúcsot ad.</p>
<p>A „diabetikus” termékekkel óvatosan: a cukormentes keksz lisztje ugyanúgy szénhidrát, gyakran ugyanannyi. A címkén a <strong>szénhidrát</strong> sort nézd, ne a „cukor” feliratot.</p>`
    },
    {
      id: 'mintaetrend',
      h2: 'Cukorbeteg mintaétrend: egy nap 160 g szénhidráttal',
      html: `<p>Ez a <strong>cukorbeteg mintaétrend</strong> egy átlagos, kb. 1 700 kcal-os napot mutat. Nem előírás, hanem szemléltetés: így néz ki, ha a fenti számok tányérra kerülnek.</p>
<div class="tblwrap">
<table class="tbl">
<caption>1 napos mintaétrend, kb. 160 g szénhidrát, 1 700 kcal</caption>
<thead><tr><th>Étkezés</th><th>Mit</th><th>Szénhidrát</th></tr></thead>
<tbody>
<tr><td>Reggeli (7:00)</td><td>2 szelet rozskenyér, 2 tojás rántotta, paradicsom, paprika</td><td>~32 g</td></tr>
<tr><td>Tízórai (10:00)</td><td>1 kis alma + 20 g dió</td><td>~17 g</td></tr>
<tr class="hl"><td>Ebéd (13:00)</td><td>150 g grillezett csirkemell, 120 g főtt barna rizs, nagy adag párolt brokkoli, 1 ek olívaolaj</td><td>~45 g</td></tr>
<tr><td>Uzsonna (16:00)</td><td>150 g natúr joghurt + 80 g málna vagy áfonya</td><td>~17 g</td></tr>
<tr><td>Vacsora (19:00)</td><td>150 g sült lazac vagy hekk, 200 g lencsesaláta zöldségekkel, citromos öntet</td><td>~38 g</td></tr>
</tbody>
</table>
</div>
<p class="tblnote">Összesen ~150–160 g szénhidrát, ~115 g fehérje, ~30 g rost. A gyógyszer- vagy inzulinadaghoz igazítva változtatható.</p>
<p>Amit érdemes észrevenni: nincs benne „diétás” termék, nincs koplalás, és minden étkezésben van fehérje. A rost napi 30 grammja önmagában lassítja a felszívódást. Aki inzulinrezisztens, de még nem cukorbeteg, annak ugyanez a szerkezet való, az <a href="/ir-dieta">IR diéta</a> oldalon részletezem. Receptötleteket az <a href="/ir-dieta/receptek">IR diéta receptek</a> oldalon találsz, ezek cukorbetegnek is megfelelnek.</p>`
    },
    {
      id: 'tulsuly-mozgas',
      h2: 'Túlsúly, mozgás, hormonok: ami a szénhidráton túl számít',
      html: `<p>2-es típusú cukorbetegségnél a testsúly 5–10%-os csökkenése önmagában javítja a vércukrot és a HbA1c-t, gyakran gyógyszercsökkentést tesz lehetővé (orvosi döntés alapján). A fogyás viszont ne koplalás legyen: az izom a vércukor legfontosabb „elnyelője”, izomvesztéssel a cukorbetegség romlik. Ezért nézem meg <a href="/testosszetetel-meres">testösszetétel-méréssel</a>, hogy zsírt vagy izmot veszít valaki. A tartós fogyásról a <a href="/dietetikus-testsulykontroll">testsúlykontroll</a> oldalon írok.</p>
<p>A mozgás a másik gyógyszer nélküli eszköz: egy 20–30 perces séta étkezés után 1–2 mmol/l-rel csökkentheti az étkezés utáni vércukrot. Heti 2–3 erősítő edzés növeli az izomtömeget és vele az inzulinérzékenységet. Sportoló cukorbetegnél a szénhidrát időzítése külön odafigyelést kér, erről a <a href="/sportdietetikus">sportdietetika</a> oldalon írok.</p>
<p>És a hormonok: a cukorbetegség ritkán jár egyedül. <a href="/magas-vernyomas">Magas vérnyomás</a>, magas koleszterin, hasi elhízás, nőknél PCOS, pajzsmirigy-alulműködés gyakran ugyanabból az anyagcsere-helyzetből fakad. A START konzultáción a vércukor és inzulin mellett ezért nézzük a pajzsmirigyet, a kortizolt és az ásványianyag-státuszt is. Ez az, amit egy egyszerű diétás lap nem lát, és amiért a <a href="/dietetikus-hormonalis-problemak">hormonális háttér</a> vizsgálata cukorbetegnél is része a munkámnak.</p>`
    },
    {
      id: 'hibak',
      h2: 'A cukorbeteg étrend 6 leggyakoribb hibája',
      html: `<ul>
<li><strong>Szénhidrát teljes elhagyása.</strong> Rövid ideig szép vércukrot ad, aztán fáradtság, hipoglikémia-veszély gyógyszer mellett, pajzsmirigy-lassulás, és nem tartható.</li>
<li><strong>Kihagyott reggeli.</strong> A délelőtti nagy kilengés és az ebéd utáni túlevés forrása.</li>
<li><strong>„Cukormentes” termékek bizalma.</strong> A liszt szénhidrát. Az édesítőszeres üdítő nem emel vércukrot, de az édességvágyat fenntartja.</li>
<li><strong>Gyümölcslé mint „egészséges”.</strong> 2 dl narancslé 20 g gyors szénhidrát rost nélkül. Egy egész narancs 12 g rosttal.</li>
<li><strong>Csak a vércukrot nézni.</strong> A vérnyomás, a koleszterin, a testösszetétel, a vesefunkció ugyanúgy része a cukorbetegség kezelésének.</li>
<li><strong>Egyedül próbálkozni.</strong> A szénhidrátkeret beállítása számítás, ami a gyógyszereddel együtt működik. Rosszul beállítva vagy hatástalan, vagy veszélyes.</li>
</ul>
<p>Ha a cukorbetegség étrendjét szeretnéd egyszer rendesen beállítani, és nem ötödször újrakezdeni: a <a href="/arak">START konzultáción</a> a labor és a testösszetétel alapján számoljuk ki a szénhidrátkeretedet, és írásos étrenddel mész haza. Vidékről vagy ingázóként <a href="/online-dietetikai-konzultacio">online</a> is megy, a laborleletekkel dolgozva.</p>`
    }
  ],
  faq: [
    { q: 'Mit ehet a cukorbeteg reggelire?', a: 'Fehérjével kombinált lassú szénhidrátot, 30–35 g szénhidráttal: 2 szelet rozs- vagy teljes kiőrlésű kenyér tojással és zöldséggel, zabkása natúr joghurttal és bogyós gyümölccsel, vagy túrókrém 1 szelet kenyérrel. Kerülendő: kifli lekvárral, kukoricapehely tejjel, gyümölcslé.' },
    { q: 'Mennyi szénhidrátot ehet egy cukorbeteg naponta?', a: 'Jellemzően 130–180 grammot, 4–6 étkezésre osztva, de ez egyéni: testsúly, mozgás, gyógyszer és labor alapján állítja be az orvos és a dietetikus. Inzulin vagy vércukorcsökkentő tabletta mellett a mennyiség önkényes csökkentése hipoglikémiát okozhat.' },
    { q: 'Ehet gyümölcsöt a cukorbeteg?', a: 'Igen, egész gyümölcsöt, adagolva: napi 2–3 alkalommal 15 g szénhidrátnyi mennyiséget (1 kis alma, 1 narancs, 150 g eper, fél banán), lehetőleg fehérjével vagy olajos maggal együtt. Gyümölcslé és aszalt gyümölcs kerülendő.' },
    { q: 'Cukorbetegség étrenddel visszafordítható?', a: 'A 2-es típusú cukorbetegség korai szakaszban étrenddel, fogyással és mozgással remisszióba hozható: a vércukor gyógyszer nélkül is normál tartományban marad. Ez nem gyógyulás, hanem karbantartott állapot, amit az orvos követ. Hosszabb ideje fennálló betegségnél a cél a jó beállítottság és a szövődmények megelőzése.' },
    { q: 'Mi a különbség az inzulinrezisztencia és a cukorbetegség étrendje között?', a: 'A szerkezet ugyanaz: elosztott, lassú szénhidrát, fehérjével párosítva. Cukorbetegségnél a szénhidrátkeret szorosabb, a gyógyszerhez igazított, és az étkezés utáni vércukormérés vezeti. Inzulinrezisztenciánál nagyobb a mozgástér, és a cél a cukorbetegség megelőzése.' }
  ],
  cluster: {
    title: 'Kapcsolódó oldalak a vércukor témában',
    links: [
      { href: '/ir-dieta', label: 'IR diéta – az inzulinrezisztencia étrendje' },
      { href: '/ir-dieta/mintaetrend', label: 'IR diéta mintaétrend' },
      { href: '/glukozmonitor', label: 'Glükózmonitor (CGM): mit mutat meg a vércukrodról?' },
      { href: '/magas-vernyomas', label: 'Magas vérnyomás és a táplálkozás' },
      { href: '/sziv-es-errendszeri-betegsegek', label: 'Szív- és érrendszeri betegségek étrendi megelőzése' },
      { href: '/kaloriatablazat', label: 'Kalóriatáblázat szénhidrát-oszloppal' }
    ]
  },
  medNote: 'ez az oldal általános tájékoztató jellegű, és nem helyettesíti az orvosi vizsgálatot, diagnózist vagy kezelést. A cukorbetegség diagnózisát és gyógyszeres kezelését diabetológus vagy belgyógyász állítja be. Az étrend módosítása gyógyszer vagy inzulin mellett hipoglikémia-kockázattal járhat, ezért kezelőorvossal egyeztetve történjen. A felírt gyógyszert soha ne hagyd el saját elhatározásból.',
  reviewsTitle: 'Vélemények a dietetikai munkámról',
  reviewLead: { lead: 'Anyagcsere és hormonok együtt nézve', body: '„Régóta voltak problémáim, már az első vizsgálat során kiderült, melyik hormon működik helytelenül. A javaslatokat követve nagyjából egy hónap alatt teljesen rendbe jöttem és 7 kilót fogytam.”', by: 'Évi Juhász-Szabó' },
  conv: {
    h3: 'Állítsuk be a szénhidrátkeretedet a laborodból, ne egy táblázatból',
    p: 'A cukorbetegség étrendje akkor működik, ha a te számaidra épül. A START konzultáción ezt nézzük meg:',
    bullets: [
      '<strong>Vércukor, inzulin, HbA1c értékelése</strong> – hozd a leleteidet, ebből indulunk',
      '<strong>BODY SHAPE testösszetétel-mérés</strong> – izom, zsír, zsigeri zsír, alapanyagcsere',
      '<strong>Hormonprofil</strong> – pajzsmirigy, kortizol: ami a vércukor mögött állhat',
      '<strong>Írásos étrend</strong> – a szénhidrátkereteddel, étkezésenként grammban'
    ],
    cta: 'Időpontot foglalok a START konzultációra'
  },
  related: [
    { href: '/ir-dieta', img: '/images/blog/eletmodvaltas-kiegyensulyozott-etkezes.webp', alt: 'IR diéta – inzulinrezisztencia étrend', cat: 'Inzulinrezisztencia', title: 'IR diéta – az inzulinrezisztencia étrendje' },
    { href: '/glukozmonitor', img: '/images/blog/tartos-faradtsag-etrend-vercukor-thumb.webp', alt: 'Glükózmonitor – folyamatos vércukormérés', cat: 'Vércukor', title: 'Glükózmonitor (CGM): mit mutat meg a vércukrodról?' },
    { href: '/magas-vernyomas', img: '/images/blog/magas-vernyomas-csokkentese-etrend-thumb.webp', alt: 'Magas vérnyomás és étrend', cat: 'Magas vérnyomás', title: 'Magas vérnyomás és a táplálkozás' },
    { href: '/kaloriatablazat', img: '/images/blog/ki-az-a-dietetikus-egeszseges-etrend.webp', alt: 'Kalóriatáblázat – ételek tápértéke', cat: 'Kalória', title: 'Kalóriatáblázat – 130 élelmiszer tápértéke' }
  ]
}];
