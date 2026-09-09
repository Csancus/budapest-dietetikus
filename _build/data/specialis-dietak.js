'use strict';
const IMG = '/images/blog/etelintolerancia-okai-valtozatos-etelek.webp';
module.exports = [{
  slug: 'specialis-dietak',
  title: 'Speciális diéták – glutén-, laktóz-, allergénmentes étrend',
  metaDesc: 'Speciális diéták dietetikustól: allergia és intolerancia különbsége, gluténmentes, laktózmentes, tojás- és tejmentes étrend hiány nélkül, helyettesítő táblázat.',
  h1: 'Speciális diéták – gluténmentes, laktózmentes, allergénmentes étrend hiány nélkül',
  cat: 'Speciális étrendek',
  kw: ['speciális diéták', 'ételallergia', 'gluténmentes laktózmentes étrend', 'allergénmentes étrend', 'tejfehérje-allergia', 'eliminációs diéta'],
  hero: IMG,
  heroAlt: 'Változatos alapanyagok – a speciális diéta is lehet teljes értékű, ha a helyettesítés tudatos',
  date: '2026-09-10',
  lede: 'A <strong>speciális diéták</strong> egy része orvosi szükséglet: cöliákia, ételallergia, laktózintolerancia. Más része divat, amit tünetek alapján, diagnózis nélkül kezd az ember. Mindkettőnél ugyanaz a veszély: a kihagyott ételcsoport helyére semmi nem kerül, és a diéta hónapok alatt vas-, kalcium-, B12- vagy rosthiányt hoz. Itt leírom, mikor indokolt a speciális étrend, hogyan különbözik az allergia az intoleranciától, és mit mivel helyettesíts.',
  about: { '@type': 'Thing', name: 'Speciális diéták', alternateName: ['Eliminációs étrend', 'Allergénmentes étrend', 'Gluténmentes étrend', 'Laktózmentes étrend'] },
  midctaAfter: ['allergia-vs-intolerancia', 'helyettesites'],
  midctaText: 'Speciális diétán vagy, és fáradt, vérszegény, hullik a hajad? Lehet, hogy maga a diéta az ok.',
  midctaAlt2: { href: '/arak#arak', label: 'START konzultáció ásványianyag-vizsgálattal (29.000 Ft)' },
  midctaAlt: { href: '/dietetikus-taplalekintolerancia', label: 'Táplálékintolerancia: kivizsgálás és étrend' },
  sections: [
    {
      id: 'allergia-vs-intolerancia',
      h2: 'Ételallergia vagy intolerancia? Nem ugyanaz a diéta',
      html: `<p>A két szót a hétköznapokban felcserélik, pedig a <strong>speciális diéták</strong> szigorúsága ezen áll:</p>
<div class="tblwrap">
<table class="tbl">
<caption>Ételallergia és ételintolerancia: a különbség, ami az étrendet meghatározza</caption>
<thead><tr><th></th><th>Ételallergia</th><th>Ételintolerancia</th></tr></thead>
<tbody>
<tr><td>Mi történik</td><td>Az immunrendszer reagál (IgE vagy más mechanizmus)</td><td>Enzimhiány vagy felszívódási zavar, az immunrendszer nem érintett</td></tr>
<tr><td>Mennyiség</td><td>Nyomnyi mennyiség is kiváltja</td><td>Adagfüggő: kis mennyiség gyakran belefér</td></tr>
<tr><td>Tünet ideje</td><td>Percek–2 óra: csalánkiütés, ajak-, nyelvduzzanat, hányás, nehézlégzés, anafilaxia</td><td>Órák: puffadás, hasmenés, görcs, fejfájás</td></tr>
<tr><td>Diagnózis</td><td>Allergológus: bőrpróba, specifikus IgE, orvosi provokáció</td><td>Laktóz: kilégzési teszt; egyéb: vezetett elimináció és visszavezetés naplóval</td></tr>
<tr class="hl"><td>Étrend</td><td>Teljes, szigorú kizárás, rejtett forrásokkal együtt</td><td>Egyéni küszöb megtalálása, nem teljes kizárás</td></tr>
<tr><td>Példa</td><td>Tejfehérje-allergia, tojásallergia, földimogyoró, dió, hal, rák, szója, búza</td><td>Laktózintolerancia, fruktózmalabszorpció, hisztaminérzékenység, FODMAP-érzékenység</td></tr>
</tbody>
</table>
</div>
<p>Két dolog következik ebből. A tejfehérje-allergiásnak a laktózmentes tej <strong>nem</strong> jó, mert a fehérje benne marad. A laktózintoleránsnak viszont a kemény sajt és a laktózmentes tej gond nélkül megy. Aki a kettőt keveri, vagy feleslegesen szigorú étrendet tart, vagy kockázatot vállal.</p>
<div class="sos">
<p class="sos__t">Az allergia diagnózisa orvosi feladat</p>
<p>Ételallergia-gyanú esetén (kiütés, duzzanat, nehézlégzés étkezés után) allergológus vizsgáljon, a kizárást és a visszavezetést ne otthon próbáld. A boltban kapható IgG-alapú „ételintolerancia-tesztek” nem diagnosztikus értékűek, a nemzetközi allergológiai társaságok nem ajánlják. Anafilaxia-gyanúnál (nehézlégzés, ajak-, torokduzzanat, vérnyomásesés) azonnal mentő.</p>
</div>`
    },
    {
      id: 'mikor-indokolt',
      h2: 'Mikor indokolt a speciális diéta, és mikor nem?',
      html: `<p><strong>Indokolt</strong>, ha orvosi diagnózis áll mögötte: cöliákia (gluténmentes életre), igazolt ételallergia, laktózintolerancia kilégzési teszttel, fenilketonúria, vagy egy vezetett elimináció-visszavezetés bizonyította az érzékenységet. Ilyenkor a kérdés nem az, hogy tartsd-e, hanem hogy hogyan tartsd hiány nélkül.</p>
<p><strong>Nem indokolt</strong> önmagában azért, mert „egészségesebb”. A gluténmentes étrend cöliákia vagy búzaallergia nélkül nem egészségesebb, viszont rostban, B-vitaminokban és vasban szegényebb, és a gluténmentes termékek gyakran több cukrot és zsírt tartalmaznak. A tejmentesség laktózintolerancia nélkül a kalciumbevitelt viszi el. Ha tünetek alapján gyanakodsz, az első lépés nem a kizárás, hanem a <a href="/dietetikus-taplalekintolerancia">táplálékintolerancia kivizsgálása</a>: étkezési-tünet napló, vezetett <strong>eliminációs diéta</strong>, visszavezetés. Erről a <a href="/blog/5-ok-amiert-kialakulhat-az-etelintolerancia">ételintolerancia okairól</a> szóló cikkben is írok.</p>
<p>Külön kategória az IBS-nél használt <a href="/low-fodmap-dieta">low FODMAP diéta</a>, ami eleve háromfázisú, és a végén nem kizárás, hanem személyre szabott küszöb. És a <a href="/blog/hisztaminerzekenyseg">hisztaminérzékenység</a>, ahol a hisztaminszegény étrend szintén időszakos.</p>`
    },
    {
      id: 'glutenmentes',
      h2: 'Gluténmentes étrend: mire figyelj cöliákiánál?',
      html: `<p>Cöliákiában a gluténmentesség nem opció, hanem az egyetlen kezelés, és a rejtett gluténforrások a fő buktatók: panír, sűrített leves, szójaszósz, sör, ostya, gyógyszerek segédanyaga, malátás termékek, keresztszennyeződés a konyhában. A diagnózist és a kezelés hátterét a <a href="/autoimmun-betegsegek/coliakia">cöliákia</a> oldalon írom le részletesen.</p>
<p>Amit a gluténmentes étrend elvisz, ha nem pótolod: <strong>rost</strong> (a teljes kiőrlésű gabona helyett), <strong>vas</strong>, <strong>folsav</strong>, <strong>B1-, B2-, B3-vitamin</strong>. A megoldás nem a „gluténmentes kenyér” polc, hanem a természetesen gluténmentes teljes értékű gabonák: zab (tiszta, tanúsított), hajdina, köles, quinoa, barna rizs, amarant, és a hüvelyesek. Ezek rostot és ásványi anyagot is adnak, míg a rizslisztes-kukoricakeményítős gluténmentes péksütemény szinte csak keményítőt.</p>`
    },
    {
      id: 'laktozmentes-tejmentes',
      h2: 'Laktózmentes és tejmentes étrend: a kalcium a kérdés',
      html: `<p>A <strong>laktózintolerancia</strong> a magyar felnőttek 15–20%-át érinti valamilyen fokban, és adagfüggő: a legtöbben 10–12 g laktózt (2 dl tej) tünet nélkül elviselnek, a kemény sajtok és a joghurt pedig eleve alig tartalmaznak. Teljes tejmentesség tehát ritkán kell.</p>
<p>A <strong>tejfehérje-allergia</strong> ennél szigorúbb: minden tejtermék, beleértve a laktózmenteset, a vajat, a tejsavófehérjét és a kazeint tartalmazó feldolgozott termékeket. Felnőttkorban ritka, gyermekkorban gyakoribb, és sok gyermek kinövi.</p>
<p>Mindkettőnél a <strong>kalcium</strong> a fő hiányzó tápanyag: 1 000 mg naponta felnőttnek, menopauza után 1 200. Tejtermék nélkül ez így jön össze: kalciummal dúsított növényi italok (2 dl = 240 mg, rázd fel, mert leülepszik), szardínia csontostul (100 g = 380 mg), tofu kalcium-szulfáttal (100 g = 200–350 mg), mák (10 g = 140 mg), szezám és tahini, mandula, kel, brokkoli, ásványvíz magas kalciumtartalommal. Emellett D-vitamin, mert nélküle a kalcium nem szívódik fel.</p>`
    },
    {
      id: 'helyettesites',
      h2: 'Mit mivel helyettesíts? Táblázat a leggyakoribb kizárásokhoz',
      html: `<div class="tblwrap">
<table class="tbl">
<caption>Kizárt ételcsoport, a hiányzó tápanyag és a helyettesítés</caption>
<thead><tr><th>Ha ezt hagyod ki</th><th>Ez hiányzik</th><th>Ezzel pótold</th></tr></thead>
<tbody>
<tr><td>Búza, rozs, árpa (glutén)</td><td>Rost, vas, B-vitaminok, folsav</td><td>Zab, hajdina, köles, quinoa, barna rizs, hüvelyesek, olajos magvak</td></tr>
<tr class="hl"><td>Tej és tejtermék</td><td>Kalcium, D-vitamin, B12, fehérje, jód</td><td>Dúsított növényi ital, szardínia, tofu, mák, szezám, tojás, hal, hús</td></tr>
<tr><td>Tojás</td><td>Fehérje, kolin, B12, D-vitamin</td><td>Hús, hal, hüvelyes, tofu; sütéshez: 1 tojás = 1 ek őrölt lenmag + 3 ek víz, vagy fél banán, vagy 60 g almapüré</td></tr>
<tr><td>Hal, rák</td><td>Omega-3, jód, D-vitamin, szelén</td><td>Lenmag, chia, dió, algaolaj-kiegészítő, jódozott só, tojás</td></tr>
<tr><td>Dió, földimogyoró</td><td>Egészséges zsírok, E-vitamin, magnézium</td><td>Tökmag, napraforgómag (ha nem allergén), olívaolaj, avokádó, tahini</td></tr>
<tr><td>Szója</td><td>Növényi fehérje (vegán étrenden)</td><td>Hüvelyesek, quinoa, borsófehérje, szejtán (ha glutén mehet)</td></tr>
<tr><td>Hüvelyesek (FODMAP)</td><td>Rost, növényi fehérje, folsav</td><td>Zab, quinoa, zöldségek, kis adag leöblített konzerv lencse; állati fehérje</td></tr>
</tbody>
</table>
</div>
<p>Minden speciális diétánál, legyen az <strong>allergénmentes étrend</strong> vagy intolerancia miatti kizárás, a szabály ugyanaz: <strong>ami kimegy, annak a tápanyagát valami hozza be</strong>. Ha a helyettesítés csak „mentes” termékekből áll, a diéta három hónap után laborban látszik: alacsony vas, D-vitamin, B12, magas homocisztein. Az adagok és tápértékek átváltásában a <a href="/kaloriatablazat">kalóriatáblázat</a> segít.</p>`
    },
    {
      id: 'mintanap',
      h2: 'Egy glutén- és laktózmentes nap, ami teljes értékű',
      html: `<div class="tblwrap">
<table class="tbl">
<caption>1 napos glutén- és laktózmentes mintaétrend, kb. 1 900 kcal, 95 g fehérje, 30 g rost, kb. 800 mg kalcium (a maradékot dúsított ital vagy szardínia hozza)</caption>
<thead><tr><th>Étkezés</th><th>Mit</th><th>Mit pótol</th></tr></thead>
<tbody>
<tr><td>Reggeli</td><td>Zabkása (tanúsított gluténmentes zab) kalciummal dúsított mandulaitallal, 1 ek mákkal, málnával</td><td>Rost, kalcium, vas</td></tr>
<tr><td>Tízórai</td><td>1 alma + 10 szem mandula</td><td>Rost, magnézium, E-vitamin</td></tr>
<tr class="hl"><td>Ebéd</td><td>Sült pisztráng, hajdina, párolt brokkoli és kel, olívaolaj, citrom</td><td>Omega-3, D-vitamin, kalcium, rost, B-vitaminok</td></tr>
<tr><td>Uzsonna</td><td>Laktózmentes natúr joghurt 2 dl (szója-joghurt csak akkor, ha nem FODMAP-érzékeny), 1 ek lenmag</td><td>Kalcium, fehérje, omega-3</td></tr>
<tr><td>Vacsora</td><td>Csicseriborsós-zöldséges curry barna rizzsel, koriander (FODMAP-érzékenynél: csirke és rizs)</td><td>Növényi fehérje, folsav, rost</td></tr>
</tbody>
</table>
</div>
<p>Ez a <strong>gluténmentes, laktózmentes étrend</strong> egyetlen „gluténmentes kenyeret” sem tartalmaz, és mégis teljes. Ez a lényeg: a speciális diéta nem termékkategória, hanem étrendi szerkezet. Akinek ez a mindennapokban nem jön össze (munkahely, család, étterem), annak a <a href="/szemelyre-szabott-etrend">személyre szabott étrend</a> ad kész keretet a saját korlátaival.</p>`
    },
    {
      id: 'hogyan-segitek',
      h2: 'Hogyan segítek speciális diétában?',
      html: `<p>Három helyzetben keresnek fel leggyakrabban. Van diagnózis (cöliákia, allergia), és a diéta hónapok óta tart, de fáradtság, hajhullás, vérszegénység jött mellé: ilyenkor a hiányállapotok feltérképezése és a pótlás a feladat. Nincs diagnózis, csak tünetek és gyanú: ilyenkor a kivizsgálás sorrendjét állítjuk fel, hogy ne diagnózis nélkül kezdődjön a kizárás. Vagy több kizárás halmozódott egymásra (glutén, tej, tojás, FODMAP egyszerre), és az étrend már tarthatatlanul szűk: itt a visszavezetés a munka.</p>
<p>A <a href="/arak">START konzultáción</a> a testösszetétel-mérés mellett ásványianyag-státusz (vas, cink, szelén, magnézium, D-vitamin) és hormonprofil készül, mert a hosszan tartó hiányos diéta a pajzsmirigyet és a kortizolt is érinti. Ebből lesz egy írásos étrend, ami a te kizárásaiddal teljes értékű. Az <a href="/online-dietetikai-konzultacio">online konzultáció</a> speciális diétánál különösen jól működik, mert a munka nagy része napló, labor és tervezés. A <a href="/dietetikus-emesztorendszeri-panaszok">emésztőrendszeri panaszok</a> oldalon a tünetek kivizsgálásának menetét is leírom.</p>`
    }
  ],
  faq: [
    { q: 'Mi a különbség az ételallergia és az ételintolerancia között?', a: 'Az allergiánál az immunrendszer reagál, nyomnyi mennyiség is tünetet okoz (kiütés, duzzanat, nehézlégzés), és teljes kizárás kell. Az intoleranciánál enzimhiány vagy felszívódási zavar áll a háttérben, a tünet adagfüggő (puffadás, hasmenés), és az egyéni küszöb megtalálása a cél, nem a teljes kizárás.' },
    { q: 'A laktózmentes tej jó tejfehérje-allergiásnak?', a: 'Nem. A laktózmentes tejből csak a tejcukrot bontották le, a tejfehérje (kazein, tejsavó) benne marad. Tejfehérje-allergiánál minden tejtermék kerülendő, beleértve a laktózmentest, a vajat és a tejsavófehérje-port is.' },
    { q: 'Egészségesebb a gluténmentes étrend?', a: 'Cöliákia vagy búzaallergia nélkül nem. Rostban, vasban, B-vitaminokban szegényebb, a gluténmentes termékek gyakran több cukrot és zsírt tartalmaznak. Cöliákiában viszont az egyetlen kezelés, ott a hiányzó tápanyagokat természetesen gluténmentes teljes gabonákból (zab, hajdina, köles, quinoa) kell pótolni.' },
    { q: 'Honnan szerzek kalciumot tejtermék nélkül?', a: 'Kalciummal dúsított növényi italból (2 dl = 240 mg), szardíniából csontostul (100 g = 380 mg), tofuból (200–350 mg/100 g), mákból (140 mg/10 g), szezámból, mandulából, kelből, brokkoliból, magas kalciumtartalmú ásványvízből. Napi 1 000 mg a cél, menopauza után 1 200. D-vitamin nélkül a kalcium nem szívódik fel.' },
    { q: 'Megbízhatók az otthoni ételintolerancia-tesztek?', a: 'Az IgG-alapú vérből végzett „intolerancia-tesztek” nem diagnosztikus értékűek, a nemzetközi allergológiai társaságok nem ajánlják: az IgG a normál étkezés lenyomata, nem érzékenység jele. A megbízható út: allergiánál allergológus, laktóznál kilégzési teszt, egyéb intoleranciánál vezetett elimináció és visszavezetés naplóval.' }
  ],
  cluster: {
    title: 'Kapcsolódó oldalak a speciális étrendek témában',
    links: [
      { href: '/dietetikus-taplalekintolerancia', label: 'Táplálékintolerancia – kivizsgálás és étrend' },
      { href: '/autoimmun-betegsegek/coliakia', label: 'Cöliákia – gluténmentes étrend' },
      { href: '/low-fodmap-dieta', label: 'Low FODMAP diéta – az IBS étrendje' },
      { href: '/blog/hisztaminerzekenyseg', label: 'Hisztaminérzékenység' },
      { href: '/blog/5-ok-amiert-kialakulhat-az-etelintolerancia', label: '5 ok, amiért kialakulhat az ételintolerancia' },
      { href: '/szemelyre-szabott-etrend', label: 'Személyre szabott étrend' }
    ]
  },
  medNote: 'ez az oldal általános tájékoztató jellegű, és nem helyettesíti az orvosi vizsgálatot, diagnózist vagy kezelést. Az ételallergia diagnózisa allergológus, a cöliákiáé gasztroenterológus feladata. Anafilaxia-gyanú (nehézlégzés, ajak- vagy torokduzzanat, vérnyomásesés) esetén azonnal mentőt kell hívni. Csecsemő és kisgyermek étrendjének módosítása kizárólag gyermekorvosi felügyelettel történhet.',
  reviewsTitle: 'Vélemények a dietetikai munkámról',
  reviewLead: { lead: 'Emésztési panaszok, kiderített ok', body: '„Emésztési panaszokkal fordultam Barbihoz. Már az első vizsgálatnál láttam, hogy a legjobb helyre jöttem! Hamar kiderítette, honnan erednek a panaszaim. Sokkal energikusabban, egészségesebben érzem magam!”', by: 'Mariann' },
  conv: {
    h3: 'Speciális diétán vagy? Nézzük meg, mi hiányzik belőle.',
    p: 'A hosszú kizárásos étrend laborban látszik, mielőtt éreznéd. A START konzultáción ezt mérjük:',
    bullets: [
      '<strong>Ásványianyag-vizsgálat</strong> – vas, cink, szelén, magnézium, D-vitamin: a speciális diéták tipikus hiányai',
      '<strong>Hormonprofil</strong> – pajzsmirigy és kortizol, amit a tartós hiány is érint',
      '<strong>BODY SHAPE testösszetétel-mérés</strong> – izom- és zsírtömeg, ami a beszűkült étrend mellett elmozdul',
      '<strong>Írásos, teljes értékű étrend</strong> – a te kizárásaiddal, helyettesítésekkel'
    ],
    cta: 'Időpontot foglalok a START konzultációra'
  },
  related: [
    { href: '/dietetikus-taplalekintolerancia', img: '/images/blog/puffadas-etelintolerancia-tunetei-alapanyagok.webp', alt: 'Táplálékintolerancia kivizsgálás', cat: 'Táplálékintolerancia', title: 'Táplálékintolerancia – kivizsgálás és étrend' },
    { href: '/autoimmun-betegsegek/coliakia', img: '/images/blog/ki-az-a-dietetikus-egeszseges-etrend.webp', alt: 'Cöliákia gluténmentes étrend', cat: 'Autoimmun', title: 'Cöliákia – gluténmentes étrend' },
    { href: '/low-fodmap-dieta', img: '/images/blog/mikrobiom-belfora-probiotikum.webp', alt: 'Low FODMAP diéta', cat: 'Emésztőrendszer', title: 'Low FODMAP diéta – az IBS étrendje' },
    { href: '/blog/hisztaminerzekenyseg', img: '/images/blog/hisztaminerzekenyseg-tunetek-etrend.webp', alt: 'Hisztaminérzékenység', cat: 'Blog', title: 'Hisztaminérzékenység – tünetek és étrend' }
  ]
}];
