'use strict';
const IMG = '/images/blog/tartos-faradtsag-etrend-vercukor.webp';
module.exports = [{
  slug: 'glukozmonitor',
  title: 'Glükózmonitor (CGM) egészségeseknek – mire jó? | Rónay Barbara',
  metaDesc: 'Folyamatos glükózmonitor (CGM) nem cukorbetegnek: hogyan működik a szenzor, mennyibe kerül, mit jelentenek a görbék, 14 napos étrendi kísérlet, gyakori hibák.',
  h1: 'Glükózmonitor (CGM) egészségeseknek – mit mutat meg a vércukrodról, és mit kezdj vele?',
  cat: 'Vércukor és anyagcsere',
  kw: ['glükózmonitor', 'cgm szenzor', 'folyamatos glükózmonitor', 'vércukormérő szenzor', 'vércukor ingadozás', 'vércukorgörbe'],
  hero: IMG,
  heroAlt: 'Stabil energia és vércukor – a glükózmonitor megmutatja, mit csinál egy étkezés a szervezetedben',
  date: '2026-09-10',
  lede: 'A <strong>glükózmonitor</strong> régen a cukorbetegek eszköze volt. Ma egészségesek is a karjukra ragasztják, hogy lássák, mit csinál velük egy zsemle, egy edzés vagy egy rossz éjszaka. Dietetikusként az egyik leghasznosabb eszköznek tartom, ha valaki tudja, mit néz. És az egyik legfélrevezetőbbnek, ha nem. Itt mindkettőt leírom.',
  about: { '@type': 'MedicalDevice', name: 'Folyamatos glükózmonitor', alternateName: ['CGM', 'Continuous Glucose Monitor', 'Vércukorszenzor'] },
  midctaAfter: ['mit-jelent', 'kiserlet'],
  midctaText: 'Van CGM-adatod, de nem tudod, mit kezdj vele? Kiértékeljük együtt, laborral és testösszetétellel kiegészítve.',
  midctaAlt: { href: '/arak#arak', label: 'START konzultáció vércukor- és hormonprofillal (29.000 Ft)' },
  sections: [
    {
      id: 'mi-az',
      h2: 'Mi a folyamatos glükózmonitor, és hogyan működik?',
      html: `<p>A <strong>folyamatos glükózmonitor</strong> (CGM) egy érmenagyságú <strong>vércukormérő szenzor</strong>, ami a felkar hátsó részére vagy a hasra tapad. Egy hajszálvékony szál a bőr alatti szövetnedvben méri a glükózt, 1–5 percenként. Az adatot a telefonod olvassa le, és egy görbét rajzol: látod, mikor és mennyit emelkedett a vércukrod, és mennyi idő alatt jött vissza.</p>
<p>Fontos különbség: a szenzor nem vért mér, hanem szövetnedvet. Ez 5–15 perccel késik a vérhez képest, és 10–15%-ot tévedhet. Egyetlen szám ezért nem sokat mond. A <strong>görbe alakja</strong> és a napi mintázat az, ami értékes.</p>
<p>Magyarországon a legelterjedtebb szenzorok 14 napig viselhetők, vény nélkül kaphatók, és egy szenzor 20–30 ezer forint körül van. Nem cukorbetegnek a TB nem támogatja. Két hét adat egy átlagos embernek bőven elég ahhoz, hogy a saját mintázatait megismerje.</p>`
    },
    {
      id: 'kinek',
      h2: 'Kinek érdemes egészségesen glükózmonitort viselni?',
      html: `<p>Nem mindenkinek. Akinek a leghasznosabb:</p>
<ul>
<li><strong>Inzulinrezisztencia-gyanú</strong>: étkezés utáni fáradtság, délutáni leblokkolás, édességvágy, hasi hízás. A CGM megmutatja, ami az éhomi vércukorból nem látszik: a <strong>vércukor-ingadozást</strong>, a kilengéseket. Ezt aztán az <a href="/ir-dieta">IR diéta</a> beállításánál használjuk.</li>
<li><strong>Prediabétesz</strong> vagy családi cukorbetegség-terheltség: az étkezések vércukor-hatásának tanulása még a betegség előtt.</li>
<li><strong>PCOS, hormonális panaszok</strong>, ahol az inzulin a háttérben mozgatja a képet.</li>
<li><strong>Sportolók</strong>, akik az edzés előtti és utáni szénhidrát-időzítést akarják pontosítani, vagy hosszú terhelésen a bevitel elégségességét. Erről a <a href="/sportdietetikus">sportdietetika</a> oldalon is írok.</li>
<li><strong>Aki egyszerűen kíváncsi</strong>, mit csinál vele a saját étrendje. Két hét szenzoradat a legtöbb embernek többet mutat a saját étkezéséről, mint bármilyen általános tanács.</li>
</ul>
<p>Akinek nem ajánlom: aki hajlamos a szorongásra az egészsége körül, vagy akinél az étkezés kontrollja már most túl szoros. Náluk a folyamatos szám nem tanít, hanem stresszel, és a stressz maga emeli a vércukrot. Erről a hibáknál részletesen írok.</p>`
    },
    {
      id: 'mit-jelent',
      h2: 'Mit jelentenek a számok és a görbék?',
      html: `<p>Egészséges embernél a vércukor egy szűk sávban mozog. A tájékoztató keretek, amiket a kiértékelésnél használok:</p>
<div class="tblwrap">
<table class="tbl">
<caption>Tájékoztató glükózértékek nem cukorbeteg felnőttnél CGM-en</caption>
<thead><tr><th>Mérés</th><th>Kedvező</th><th>Érdemes odafigyelni</th></tr></thead>
<tbody>
<tr><td>Éhomi (reggel, evés előtt)</td><td>4,0–5,5 mmol/l</td><td>5,6 fölött rendszeresen</td></tr>
<tr class="hl"><td>Étkezés utáni csúcs</td><td>7,8 mmol/l alatt, 1 órán belül</td><td>8,5–10 fölött, vagy 2 óra után is emelkedett</td></tr>
<tr><td>Visszatérés a kiindulásra</td><td>2–3 órán belül</td><td>3 óránál hosszabb, vagy „lecsúszás” a kiindulás alá</td></tr>
<tr><td>Napi kilengés (legnagyobb – legkisebb)</td><td>3–4 mmol/l alatt</td><td>4–5 fölött rendszeresen</td></tr>
<tr><td>Idő a 3,9–7,8 tartományban</td><td>95% fölött</td><td>90% alatt</td></tr>
<tr><td>Éjszakai érték</td><td>egyenletes 4–5,5</td><td>hajnali emelkedés, vagy 3,9 alá esés</td></tr>
</tbody>
</table>
</div>
<p class="tblnote">Ezek nem diagnosztikus határok. A cukorbetegség és a prediabétesz diagnózisa laborból (éhomi vércukor, HbA1c, OGTT) történik, orvosnál.</p>
<p>Amit a <strong>vércukorgörbe</strong> alakja elárul: a <strong>gyors, hegyes csúcs</strong> gyors szénhidrátra utal fehérje és zsír nélkül. Az <strong>elhúzódó, lassan visszatérő emelkedés</strong> nagy adagra vagy csökkent inzulinérzékenységre. A csúcs utáni <strong>„lecsúszás” a kiindulás alá</strong> (reaktív hipoglikémia) az, ami a délutáni fáradtságot, remegést, farkaséhséget adja. A <strong>hajnali emelkedés</strong> evés nélkül a kortizol és a növekedési hormon reggeli csúcsa (hajnali jelenség), ami stressz és alváshiány mellett erősebb.</p>`
    },
    {
      id: 'kiserlet',
      h2: '14 napos étrendi kísérlet CGM-mel: így csináld',
      html: `<p>A szenzor akkor tanít, ha kísérletezel vele. A két hét, ahogy a pácienseimmel csináljuk:</p>
<div class="tblwrap">
<table class="tbl">
<caption>14 napos CGM-protokoll egészségeseknek</caption>
<thead><tr><th>Napok</th><th>Mit csinálj</th><th>Mit figyelj</th></tr></thead>
<tbody>
<tr><td>1–3.</td><td>Semmit ne változtass. Egyél, ahogy szoktál, jegyezd az étkezéseket és az időket.</td><td>Az alapmintázatod: mikor és mitől vannak csúcsok, hol vannak lecsúszások</td></tr>
<tr><td>4–5.</td><td>Ugyanazt a szénhidrátot edd önmagában és fehérjével-zsírral párosítva (pl. zsemle üresen vs. tojással)</td><td>A párosítás hatása a csúcs magasságára</td></tr>
<tr class="hl"><td>6–7.</td><td>Sorrend-kísérlet: zöldség és fehérje először, szénhidrát a végén</td><td>Jellemzően 20–30%-kal alacsonyabb csúcs ugyanabból az étkezésből</td></tr>
<tr><td>8–9.</td><td>Mozgás: 15 perc séta egy nagyobb étkezés után</td><td>A csúcs 1–2 mmol/l-rel alacsonyabb és rövidebb</td></tr>
<tr><td>10–11.</td><td>Reggeli-variációk: zabkása vs. tojás vs. kihagyott reggeli</td><td>Melyik ad stabil délelőttöt, és mi történik ebédnél a kihagyott reggeli után</td></tr>
<tr><td>12–14.</td><td>Alvás és stressz: egy rövid éjszaka, egy stresszes nap után nézd az éhomi és az étkezés utáni értékeket</td><td>Ugyanaz az étel rosszabb görbét ad kevés alvás után</td></tr>
</tbody>
</table>
</div>
<p>Két hét után nem lesz „tiltólistád”, hanem <strong>saját szabályaid</strong>: melyik reggeli működik, mit párosíts mivel, mikor sétálj. Ez az, ami tartós, mert a saját testedből jön, nem egy cikkből. Az étkezések tápértékének ellenőrzéséhez a <a href="/kaloriatablazat">kalóriatáblázat</a> szénhidrát-oszlopa segít.</p>`
    },
    {
      id: 'hibak',
      h2: 'A CGM 5 leggyakoribb félreértése',
      html: `<ol>
<li><strong>Minden csúcs rossz.</strong> Nem. Az étkezés utáni emelkedés normális, erre van a vércukor. A kérdés a magasság, az időtartam és a visszatérés. Aki minden emelkedést el akar tüntetni, az a szénhidrátot hagyja el, és azzal a pajzsmirigyét, az alvását és a hangulatát rontja.</li>
<li><strong>A gyümölcs tilos, mert emel.</strong> Az egész gyümölcs rosttal, mértékkel, fehérje mellett szelíd görbét ad. A gyümölcslé meredeket. A CGM pont ezt a különbséget mutatja meg, nem a gyümölcs ellen szól.</li>
<li><strong>Egy szám alapján dönteni.</strong> A szenzor 10–15%-ot téved és késik. A 6,2 és a 6,8 között nincs érdemi különbség. A mintázatot nézd, ne a pillanatot.</li>
<li><strong>A CGM helyettesíti a labort.</strong> Nem. A prediabétesz és a cukorbetegség diagnózisa HbA1c-ből, éhomi vércukorból és terheléses vizsgálatból történik, orvosnál. A CGM kiegészít, nem diagnosztizál.</li>
<li><strong>Szorongás a szám miatt.</strong> A folyamatos figyelés egyeseknél étkezési szorongást, kényszeres ellenőrzést hoz. Ha azt veszed észre, hogy a szám miatt nem mersz enni, vedd le a szenzort. Az étkezés körüli szorongásról az <a href="/elhizas-kezelese">elhízás és evészavar</a> oldalon írok.</li>
</ol>
<div class="sos">
<p class="sos__t">Ha ezt látod, orvoshoz</p>
<p>Rendszeresen 7 mmol/l fölötti éhomi érték, 11 fölötti étkezés utáni csúcs, vagy gyakori 3,5 alatti esés remegéssel, izzadással: ezek nem étrendi kérdések, hanem kivizsgálást igénylő jelek. Cukorbetegnek a CGM-értékek gyógyszer-módosításra csak orvosi utasítással használhatók.</p>
</div>`
    },
    {
      id: 'hogyan-segitek',
      h2: 'Hogyan használjuk a CGM-adatot a konzultáción?',
      html: `<p>Ha van két hét szenzoradatod, hozd magaddal (a legtöbb alkalmazás exportál PDF-et vagy képernyőképet). A <a href="/arak">START konzultáción</a> ezt tesszük mellé: éhomi vércukor és inzulin (mert a CGM az inzulint nem látja, márpedig a magas inzulin normál vércukor mellett a rejtett probléma), pajzsmirigy, kortizol, és <a href="/testosszetetel-meres">testösszetétel</a>. A CGM megmutatja, <em>mi történik</em>; a labor és a testösszetétel azt, <em>miért</em>. Ebből lesz egy étrend, amiben a saját görbéid szabályai vannak benne.</p>
<p>Ha szenzor nélkül jössz, az sem baj: a tünetek (délutáni leblokkolás, étkezés utáni álmosság, édességvágy) és a labor együtt elég a beállításhoz. Ha cukorbeteg vagy, a <a href="/cukorbetegseg-etrend">cukorbetegség étrend</a> oldalon a szénhidrátkeret beállításáról írok; a hormonális háttérről a <a href="/dietetikus-hormonalis-problemak">hormonális problémák</a> oldalon.</p>`
    }
  ],
  faq: [
    { q: 'Egészségesen is viselhetek glükózmonitort?', a: 'Igen. A 14 napos szenzorok vény nélkül kaphatók, egy darab 20–30 ezer forint körül. Nem cukorbetegnek a TB nem támogatja. Két hét adat elég a saját étkezési mintázataid megismeréséhez: mi emeli meg a vércukrodat, mi tartja stabilan, mit csinál a séta és az alvás.' },
    { q: 'Mennyi a normális vércukor étkezés után egészségesnél?', a: 'Az étkezés utáni csúcs jellemzően 7,8 mmol/l alatt marad, és 2–3 órán belül visszatér a 4–5,5 közötti kiindulásra. A 8,5–10 fölötti csúcs vagy a 3 óránál hosszabb emelkedés rendszeres előfordulása inzulinrezisztenciára utalhat, amit laborral érdemes ellenőrizni.' },
    { q: 'Mennyire pontos a CGM szenzor?', a: 'Szövetnedvet mér, nem vért, ezért 5–15 percet késik és 10–15%-ot tévedhet. Egyetlen érték helyett a görbe alakját és a napi mintázatot érdemes nézni. Diagnózishoz labor kell, a CGM kiegészítő eszköz.' },
    { q: 'Mit tegyek, ha a CGM magas értéket mutat?', a: 'Egyetlen magas érték nem jelent semmit. Ha rendszeresen 7 fölött van az éhomi vagy 11 fölött az étkezés utáni értéked, kérj labort (éhomi vércukor, HbA1c, inzulin) és orvosi kivizsgálást. Ha a csúcsok magasak, de a labor rendben, az étkezések párosítását, sorrendjét és az étkezés utáni mozgást érdemes rendezni.' },
    { q: 'Segít a glükózmonitor a fogyásban?', a: 'Közvetetten. Megmutatja, mely étkezések adnak nagy kilengést és utána farkaséhséget, és melyek tartanak stabilan. Aki ezt megtanulja, kevesebbet nassol és jobban lakik jól. Fogyáshoz viszont a kalóriamérleg és a hormonális háttér dönt, a CGM ezt önmagában nem oldja meg.' }
  ],
  cluster: {
    title: 'Kapcsolódó oldalak a vércukor témában',
    links: [
      { href: '/ir-dieta', label: 'IR diéta – inzulinrezisztencia étrend' },
      { href: '/cukorbetegseg-etrend', label: 'Cukorbetegség étrend szénhidrátszámolással' },
      { href: '/blog/tartos-faradtsag-etrend-vercukor', label: 'Tartós fáradtság, étrend és vércukor' },
      { href: '/testosszetetel-meres', label: 'Testösszetétel-mérés' },
      { href: '/sportdietetikus/edzes-elott-es-utan-mit-egyek', label: 'Mit egyek edzés előtt és után?' }
    ]
  },
  medNote: 'ez az oldal általános tájékoztató jellegű, és nem helyettesíti az orvosi vizsgálatot, diagnózist vagy kezelést. A cukorbetegség és a prediabétesz diagnózisa laborvizsgálatból, orvosnál történik; a CGM-adatok gyógyszer- vagy inzulinadag módosítására csak kezelőorvosi utasítás alapján használhatók. A megadott értékhatárok tájékoztató jellegűek, nem diagnosztikus küszöbök.',
  reviewsTitle: 'Vélemények a dietetikai munkámról',
  reviewLead: { lead: 'Hormonok és vércukor együtt nézve', body: '„Régóta voltak problémáim, már az első vizsgálat során kiderült, melyik hormon működik helytelenül. A javaslatokat követve nagyjából egy hónap alatt teljesen rendbe jöttem és 7 kilót fogytam.”', by: 'Évi Juhász-Szabó' },
  conv: {
    h3: 'A CGM megmutatja, mi történik. Mi megnézzük, miért.',
    p: 'Hozd a szenzoradatodat, vagy gyere nélküle: a START konzultáción a vércukor mögé nézünk:',
    bullets: [
      '<strong>Inzulin, vércukor, HbA1c értékelése</strong> – amit a szenzor nem lát: az inzulinszinted',
      '<strong>BODY SHAPE testösszetétel-mérés</strong> – zsigeri zsír és izomtömeg, az inzulinérzékenység két fő tényezője',
      '<strong>Hormonprofil</strong> – kortizol, pajzsmirigy: a hajnali és a stressz-csúcsok háttere',
      '<strong>Írásos étrend</strong> – a saját görbéid szabályaival'
    ],
    cta: 'Időpontot foglalok a START konzultációra'
  },
  related: [
    { href: '/ir-dieta', img: '/images/blog/eletmodvaltas-kiegyensulyozott-etkezes.webp', alt: 'IR diéta', cat: 'Inzulinrezisztencia', title: 'IR diéta – az inzulinrezisztencia étrendje' },
    { href: '/cukorbetegseg-etrend', img: '/images/blog/ki-az-a-dietetikus-egeszseges-etrend.webp', alt: 'Cukorbetegség étrend', cat: 'Vércukor', title: 'Cukorbetegség étrend – mit ehet a 2-es típusú cukorbeteg?' },
    { href: '/blog/tartos-faradtsag-etrend-vercukor', img: '/images/blog/tartos-faradtsag-etrend-vercukor-thumb.webp', alt: 'Tartós fáradtság és vércukor', cat: 'Blog', title: 'Tartós fáradtság: étrend és vércukor' },
    { href: '/sportdietetikus', img: '/images/blog/rostfogyasztas-noveles-zoldsegek.webp', alt: 'Sportdietetikus Budapesten', cat: 'Sportdietetika', title: 'Sportdietetikus Budapesten' }
  ]
}];
