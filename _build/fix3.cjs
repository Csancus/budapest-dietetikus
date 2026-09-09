// 3. iteráció: a lektor észrevételeinek átvezetése. Minden csere ellenőrzött (hiányzó horgonynál hibát dob).
'use strict';
const fs = require('fs');
const path = require('path');
const D = path.join(__dirname, 'data');
let n = 0;
function rep(file, pairs) {
  const p = path.join(D, file);
  let s = fs.readFileSync(p, 'utf8');
  for (const [a, b] of pairs) {
    if (!s.includes(a)) throw new Error(`${file}: nem található: ${a.slice(0, 80)}`);
    s = s.split(a).join(b); n++;
  }
  fs.writeFileSync(p, s, 'utf8');
}

rep('sport.js', [
  // számok
  ['Sportolónál a képlet 300–500 kalóriát is téved, mert az izom többet éget.', 'Sportolónál a képlet 100–300 kalóriát is téved, mert az izom többet éget és a képlet ezt nem látja.'],
  ['ez 2 500–2 800 kcal, vagyis 500–800-zal több, mint amit a legtöbb kalória-kalkulátor ad neki.', 'ez 2 500–2 800 kcal, vagyis 300–500-zal több, mint amit egy ülő életmódra beállított kalória-kalkulátor ad neki.'],
  ['és két egyforma súlyú sportolónál ez 400 kalóriával is eltérhet.', 'és két egyforma súlyú sportolónál ez 200–300 kalóriával is eltérhet.'],
  ['Laborból mérve, jellemzően 2 000–4 000 IU pótlás télen.', 'Laborból mérve; alapesetben 1 500–2 000 IU télen, igazolt hiánynál orvosi javaslatra akár 4 000.'],
  ['fogyókúra alatt, izomvédelemre akár 2,0–2,4. Egy 70 kilós, edző embernek ez napi 100–140 gramm.', 'fogyókúra alatt, izomvédelemre akár 2,0–2,4 (túlsúlynál az ideális testsúlyra számolva). Egy 70 kilós, edző embernek ez napi 100–140 gramm.'],
  ['<li><strong>Pihenőnapokon</strong> a szénhidrát 3–4 g/tskg-ra megy le, edzésnapon 5–6 marad.', '<li><strong>Pihenőnapokon</strong> a szénhidrát 2,5–3 g/tskg-ra megy le, edzésnapon 4–5 marad.'],
  ['<p>Ha a testzsír nőknél 15%, férfiaknál 6% alá megy,', '<p>Ha a testzsír nőknél 16–17%, férfiaknál 8% alá megy,'],
  ['<li><strong>Nem a fehérjéből.</strong> A fehérje fogyás alatt <em>nő</em>: 2,0–2,4 g/tskg, mert', '<li><strong>Nem a fehérjéből.</strong> A fehérje fogyás alatt <em>nő</em>: 2,0–2,4 g/tskg (túlsúlynál az ideális testsúlyra számolva), mert'],
  ['Kalóriahiány mérete, fehérje 2 g/tskg, szénhidrát edzés- és pihenőnapon. Sportdietetikustól.', 'Kalóriahiány mérete, fehérje 2–2,4 g/tskg, szénhidrát edzés- és pihenőnapon. Sportdietetikustól.'],
  ['<td>3–4 óra</td><td>Teljes étkezés: 1–2 g/tskg lassú szénhidrát + 20–30 g fehérje + kevés zsír</td><td>150 g főtt rizs vagy tészta, 120 g csirke, zöldség, kevés olaj</td>', '<td>3–4 óra</td><td>Teljes étkezés: 1–2 g/tskg lassú szénhidrát + 20–30 g fehérje + kevés zsír</td><td>250–300 g főtt rizs vagy tészta (70–90 g szénhidrát), 120 g csirke, zöldség, kevés olaj</td>'],
  ['<li><strong>Koffein</strong>: 3–6 mg/tskg (70 kilónál 200–400 mg, vagyis 2–3 kávé) 45–60 perccel a terhelés előtt', '<li><strong>Koffein</strong>: 3 mg/tskg-tól (70 kilónál kb. 200 mg, 2 erős kávé), legfeljebb napi 400 mg, 45–60 perccel a terhelés előtt'],
  // RED-S ígéret
  ['Ezt az állapotot hívjuk relatív energiahiánynak, és az étrend hozza rendbe, nem több edzés.', 'Ezt az állapotot hívjuk relatív energiahiánynak. A rendezés első lépése az étrend, sportorvossal együtt, és biztosan nem több edzés.'],
  // piaci ársáv törlése
  ['Nálam a START konzultáció 29 000 Ft, ebben testösszetétel-mérés, hormonprofil, ásványianyag-vizsgálat és írásos terv van. Budapesten a sportdietetikai első konzultáció piaci ára 25 000 és 55 000 Ft között mozog, a klinikai láncoknál a felső sávban. Versenysportolói, több hónapos programra egyedi árat adok.', 'Nálam a START konzultáció 29 000 Ft, ebben testösszetétel-mérés, hormonprofil, ásványianyag-vizsgálat és írásos terv van. A kontroll és a több hónapos programok díja az Árak oldalon szerepel; versenysportolói programra egyedi árat adok.'],
  // duplikált GYIK az alapjai oldalon
  ["{ q: 'Miért nem fogyok, pedig sokat edzek?', a: 'A leggyakoribb okok: túl kevés energiát eszel, ezért a szervezet takarékra vált; kevés a fehérje, így izmot veszítesz, nem zsírt; alulbecsülöd a bevitelt; vagy hormonális fék van (magas kortizol, lassú pajzsmirigy, inzulinrezisztencia). Testösszetétel-méréssel és hormonprofillal ez néhány hét alatt tisztázható.' },", "{ q: 'Mennyi zsírt egyen egy sportoló?', a: 'A napi energia 20–35%-át, egy 2 600 kcal-os napon 60–100 grammot. Ez alá tartósan menni hormonális zavart okoz, különösen nőknél. A forrás számít: olívaolaj, olajos magvak, avokádó, olajos hal. Edzés előtt 2–3 órán belül viszont kerülendő, mert lassítja a gyomorürülést.' },"],
  // vélemény-cím semlegesítés
  ["reviewsTitle: 'Vélemények a testösszetétel- és teljesítmény-munkámról',", "reviewsTitle: 'Vélemények a dietetikai munkámról',"],
  ["reviewsTitle: 'Vélemények a testösszetétel- és fogyás-munkámról',", "reviewsTitle: 'Vélemények a dietetikai munkámról',"],
  ["midctaText: 'Edzel és nem fogysz? Nem több edzés kell, hanem egy mérés.',", "midctaText: 'Edzel és nem fogysz? Egy mérés többet mond, mint még egy edzés.',"]
]);

rep('cukorbetegseg.js', [
  ["title: 'Cukorbetegség étrend – mit ehet a cukorbeteg? | Rónay Barbara',", "title: 'Cukorbetegség étrend 2-es típusban – mit ehet? | Rónay Barbara',"],
  ['Étrendváltás előtt egyeztess a kezelőorvosoddal, és a gyógyszert soha ne hagyd el magad.</p>', 'Étrendváltás előtt egyeztess a kezelőorvosoddal, és a gyógyszert soha ne hagyd el magad. Ez az oldal a 2-es típusú cukorbetegségről szól; az 1-es típusban az inzulin–szénhidrát arány beállítása más logikát követ, diabetológus és diabetológiai szakdietetikus feladata.</p>'],
  ['<td>Reggeli</td><td>30–35 g</td><td>Reggel a legrosszabb az inzulinérzékenység, ezért nem a legnagyobb adag</td>', '<td>Reggeli</td><td>30–35 g</td><td>Reggel a hajnali kortizol miatt a legrosszabb az inzulinérzékenység, ezért nem ez a legnagyobb adag</td>'],
  ['<p class="tblnote">Összesen ~150–160 g szénhidrát, ~95 g fehérje, ~30 g rost.', '<p class="tblnote">Összesen ~150–160 g szénhidrát, ~115 g fehérje, ~30 g rost.'],
  ['<p>Az étkezés utáni mérés a dietetikus legjobb barátja:', '<p>Az étkezés utáni mérés a dietetikus legfontosabb eszköze:'],
  ["midctaAlt: { href: '/arak#arak', label: 'START konzultáció vércukor- és hormonprofillal (29.000 Ft)' },", "midctaAlt: { href: '/arak#arak', label: 'START konzultáció hormon- és ásványianyag-profillal (29.000 Ft)' },"],
  ["reviewsTitle: 'Vélemények az anyagcsere- és hormon-munkámról',", "reviewsTitle: 'Vélemények a dietetikai munkámról',"]
]);

rep('eletmodvaltas.js', [
  ["h2: 'Életmódváltás: hogyan kezdjem? Az első 3 lépés',", "h2: 'Az első 3 lépés, ami tartóssá teszi az életmódváltást',"],
  ['html: `<p>Ha most kezded, ne a tiltásokkal indíts. Ez a három lépés adja a legnagyobb változást a legkevesebb erőfeszítéssel:</p>', 'html: `<p>Az „életmódváltás, hogyan kezdjem” kérdésre a legtöbb válasz tiltólistával indul. Én nem. Ez a három lépés adja a legnagyobb változást a legkevesebb erőfeszítéssel, és ez az, ami két hét után is megmarad:</p>'],
  ['És a <strong>fenntartható fogyás</strong> ennek a mellékterméke, nem a célja.', 'És a <a href="/dietetikus-testsulykontroll">fenntartható fogyás</a> ennek a mellékterméke, nem a célja.'],
  ['<p class="tblnote">Reális eredmény 8 hét alatt: 3–6 kg zsírvesztés izomvesztés nélkül, stabil energiaszint, jobb alvás. Aki ennél sokkal többet ígér, az vizet és izmot mér.</p>', '<p class="tblnote">Reális eredmény 8 hét alatt: 2–4 kg zsírvesztés izomvesztés nélkül, stabil energiaszint, jobb alvás. Aki ennél sokkal többet ígér, az vizet és izmot mér.</p>'],
  ["h2: 'Mikor kell hozzá szakember, és mikor elég egyedül?',", "h2: 'Egyedül vagy szakemberrel?',"],
  ['<p>Egyedül is működik, ha egészséges vagy, kevés súlyfelesleged van, és az első három lépés két hét alatt beépül. Szakember kell, ha:</p>', '<p>Egyedül is működik, ha egészséges vagy, kevés súlyfelesleged van, és az első három lépés két hét alatt beépül. Ehhez az <a href="/egeszseges-eletmod">egészséges életmód alapjai</a> oldal ad kezdő keretet. Szakember kell, ha:</p>'],
  ["{ q: 'Hogyan kezdjem el az életmódváltást?', a: 'Ne tiltással.", "{ q: 'Mi az első lépés, ha tartós életmódváltást akarok?', a: 'Nem a tiltás."]
]);

rep('elhizas.js', [
  ['A reális ütem heti 0,5–1 kg az első hetekben, utána 0,3–0,5. Havi 2–4 kiló zsír, ami fél év alatt 12–20.', 'A reális ütem heti 0,5–1 kg az első hetekben, utána 0,3–0,5. Havi 2–3 kiló zsír, ami fél év alatt 8–14.'],
  ['Az elhízottak 20–30%-ánál előfordul, és a szigorú diéta', 'A kezelésre jelentkező elhízottak 20–30%-ánál előfordul, és a szigorú diéta'],
  ['<tr><td>Zsigeri zsír index</td><td>10 fölött</td><td>15 fölött</td></tr>', '<tr><td>Zsigeri zsír index (bioimpedancia, eszközfüggő skála)</td><td>10 fölött</td><td>15 fölött</td></tr>'],
  ['Két elhízott szülő gyermekénél az elhízás esélye 70–80%.', 'Két elhízott szülő gyermekénél az elhízás esélye akár 70–80%.'],
  ["id: 'evészavar',", "id: 'eveszavar',"],
  ["reviewsTitle: 'Vélemények a testsúly- és hormon-munkámról',", "reviewsTitle: 'Vélemények a dietetikai munkámról',"]
]);

rep('glukozmonitor.js', [
  ['<tr><td>Napi kilengés (legnagyobb – legkisebb)</td><td>3 mmol/l alatt</td><td>4 fölött rendszeresen</td></tr>', '<tr><td>Napi kilengés (legnagyobb – legkisebb)</td><td>3–4 mmol/l alatt</td><td>4–5 fölött rendszeresen</td></tr>'],
  ['A <strong>hajnali emelkedés</strong> evés nélkül a kortizol reggeli csúcsa, ami stressz és alváshiány mellett erősebb.', 'A <strong>hajnali emelkedés</strong> evés nélkül a kortizol és a növekedési hormon reggeli csúcsa (hajnali jelenség), ami stressz és alváshiány mellett erősebb.'],
  ['Két hét CGM többet tanít az étkezésről, mint tíz könyv.', 'Két hét szenzoradat a legtöbb embernek többet mutat a saját étkezéséről, mint bármilyen általános tanács.'],
  ["reviewsTitle: 'Vélemények az anyagcsere- és hormon-munkámról',", "reviewsTitle: 'Vélemények a dietetikai munkámról',"]
]);

rep('fodmap.js', [
  ['az egyetlen étrend, aminek az irritábilis bél szindrómában (IBS) bizonyított hatása van: a betegek kb. háromnegyedénél csökkenti a puffadást', 'a legjobban bizonyított étrend irritábilis bél szindrómában (IBS): a betegek 50–75%-ánál csökkenti a puffadást'],
  ['<p>A lényeg, amit a legtöbb internetes lista nem mond ki: a <strong>FODMAP nem allergén és nem káros</strong>. Ezek egészséges rostok, amik a jó bélbaktériumokat táplálják.', '<p>A lényeg, amit a legtöbb internetes lista nem mond ki: a <strong>FODMAP nem allergén és nem káros</strong>. Többségük prebiotikus szénhidrát, ami a jó bélbaktériumokat táplálja.'],
  ["midctaText: 'A FODMAP-visszavezetés egyedül a legnehezebb. Vezetett folyamatban 8–10 hét alatt megvan a saját listád.',", "midctaText: 'A FODMAP-visszavezetés egyedül a legnehezebb. Vezetett folyamatban kb. 3 hónap alatt megvan a saját listád.',\n  midctaAlt2: { href: '/arak#arak', label: 'START konzultáció (29.000 Ft)' },"],
  ["Fogyási céllal a testsúlykontroll oldalon leírt módszer való.' },", "Fogyási céllal a <a href=\"/dietetikus-testsulykontroll\">testsúlykontroll</a> oldalon leírt módszer való.' },"],
  ['Aki az első fázisban ragad, annak a bélflórája fizet érte.', 'Aki az első fázisban ragad, annak a bélflórája sínyli meg.'],
  ["reviewsTitle: 'Vélemények az emésztőrendszeri munkámról',", "reviewsTitle: 'Vélemények a dietetikai munkámról',"]
]);

rep('menopauza.js', [
  ['Kevesebb izom, alacsonyabb alapanyagcsere: napi 100–200 kalóriával kevesebb ég el, mint tíz évvel korábban, változatlan étkezés mellett. Ez évente 3–5 kiló.', 'Kevesebb izom, alacsonyabb alapanyagcsere: napi 100–200 kalóriával kevesebb ég el, mint tíz évvel korábban, változatlan étkezés mellett. Ez az, ami éveken át fél–egy kilónként adódik össze, észrevétlenül.'],
  ['<tr><td>D-vitamin</td><td>Laborérték alapján, jellemzően 2 000–4 000 IU pótlás október–április</td>', '<tr><td>D-vitamin</td><td>Laborérték alapján; alapesetben 1 500–2 000 IU pótlás október–április, igazolt hiánynál orvosi javaslatra akár 4 000</td>'],
  ['Ezért nem indítok étrendet TSH, T3, T4 és pajzsmirigy-antitestek nélkül.', 'Ezért kérem, hogy legyen friss TSH-, T3-, T4- és pajzsmirigy-antitest lelet (háziorvos vagy endokrinológus kéri), mielőtt az étrendet beállítjuk.'],
  ['A 40–60 éves nők 10–15%-ánál a pajzsmirigy is érintett, és a menopauza „elfedi”.', 'A 40–60 éves nők akár 10–15%-ánál a pajzsmirigy is érintett (a szubklinikai formát is számolva), és a menopauza „elfedi”.'],
  ['A kutatások szerint a rendszeres fogyasztás a hőhullámok gyakoriságát 20–25%-kal csökkentheti, néhány hét alatt.', 'Egyes vizsgálatokban a rendszeres fogyasztás a hőhullámok gyakoriságát 20–25%-kal csökkentette néhány hét alatt; a hatás egyénenként nagyon eltér.'],
  ['<p>Negyven feletti nőknek külön programot is indítottam: 60 perces hormon-fókuszú konzultáció, ahol nem fogyókúrát kapsz, hanem okfeltárást. Erről és a csomagokról az <a href="/arak">Árak</a> oldalon olvashatsz. Ha nem tudsz', '<p>Negyven feletti nőknél a START konzultáció eleve hormon-fókusszal zajlik: nem fogyókúrát kapsz, hanem okfeltárást. A csomagokról az <a href="/arak">Árak</a> oldalon olvashatsz. Ha nem tudsz'],
  ["midctaAfter: ['fogyas', 'hohullam-alvas'],", "midctaAfter: ['alapelvek', 'fogyas'],"],
  ["h3: 'Nem a hasad a probléma. A hormonjaid. Nézzük meg őket.',", "h3: 'A hasi hízás mögött 40 felett a hormonok állnak. Mérjük meg őket.',"],
  ["h1: 'Menopauza étrend – mit egyél a változókorban, hogy ne hízz, és jól aludj?',", "h1: 'Menopauza étrend – mit egyél a változókorban, hogy ne hízz és jól aludj?',"],
  ['<td>Laborérték alapján; alapesetben 1 500–2 000 IU pótlás október–április, igazolt hiánynál orvosi javaslatra akár 4 000</td><td>Kalcium-felszívódás, izom, immunrendszer, hangulat. Magyarországon télen a legtöbb nőnél hiányos.</td>', '<td>Laborérték alapján; alapesetben 1 500–2 000 IU pótlás október–április, igazolt hiánynál orvosi javaslatra akár 4 000</td><td>Kalcium-felszívódás, izom, immunrendszer, hangulat. Magyarországon télen a nők nagy részénél alacsony.</td>'],
  ["reviewsTitle: 'Vélemények a hormonális munkámról',", "reviewsTitle: 'Vélemények a dietetikai munkámról',"]
]);

rep('specialis-dietak.js', [
  ["title: 'Speciális diéták hiánybetegség nélkül | Rónay Barbara',", "title: 'Speciális diéták – glutén-, laktóz-, allergénmentes | Rónay Barbara',"],
  ["h1: 'Speciális diéták – így tartsd a gluténmentes, laktózmentes vagy allergénmentes étrendet hiány nélkül',", "h1: 'Speciális diéták – gluténmentes, laktózmentes, allergénmentes étrend hiány nélkül',"],
  ["midctaText: 'Speciális diétán vagy, és fáradt, vérszegény, hullik a hajad? A diéta lehet a hiányzó láncszem.',", "midctaText: 'Speciális diétán vagy, és fáradt, vérszegény, hullik a hajad? Lehet, hogy maga a diéta az ok.',\n  midctaAlt2: { href: '/arak#arak', label: 'START konzultáció ásványianyag-vizsgálattal (29.000 Ft)' },"],
  ['<caption>1 napos glutén- és laktózmentes mintaétrend, kb. 1 900 kcal, 95 g fehérje, 30 g rost, 1 000 mg kalcium</caption>', '<caption>1 napos glutén- és laktózmentes mintaétrend, kb. 1 900 kcal, 95 g fehérje, 30 g rost, kb. 800 mg kalcium (a maradékot dúsított ital vagy szardínia hozza)</caption>'],
  ['<td>Laktózmentes natúr joghurt (vagy szója-joghurt) 2 dl, 1 ek lenmag</td>', '<td>Laktózmentes natúr joghurt 2 dl (szója-joghurt csak akkor, ha nem FODMAP-érzékeny), 1 ek lenmag</td>'],
  ['Aki a kettőt keveri, az vagy feleslegesen szigorú, vagy veszélyesen laza.', 'Aki a kettőt keveri, vagy feleslegesen szigorú étrendet tart, vagy kockázatot vállal.'],
  ["reviewsTitle: 'Vélemények az intolerancia- és emésztés-munkámról',", "reviewsTitle: 'Vélemények a dietetikai munkámról',"]
]);

rep('kaloriatablazat.js', [
  ["a: 'A saját kalóriaszükségletedből érdemes 300–500 kcal-t levonni, ami heti 0,3–0,5 kg fogyást hoz. Egy átlagos, ülő munkát végző nőnek ez 1 300–1 500, férfinak 1 700–1 900 kcal körül van. Az alapanyagcsere alá tartósan nem szabad menni, mert izomvesztéssel és lassuló anyagcserével jár.' },", "a: 'A saját kalóriaszükségletedből érdemes 300–500 kcal-t levonni, ami heti 0,3–0,5 kg fogyást hoz. Egy átlagos, ülő munkát végző nőnek ez 1 400–1 600, férfinak 1 700–1 900 kcal körül van, de sose az alapanyagcsere alá, mert az izomvesztéssel és lassuló anyagcserével jár.' },"],
  ['Két egyforma súlyú és magasságú embernek ezért 300–400 kalóriával eltérhet a valódi alapanyagcseréje.', 'Két egyforma súlyú és magasságú embernek ezért 100–300 kalóriával eltérhet a valódi alapanyagcseréje.'],
  ["midctaText: 'Nem tudod, mennyi kalória a te adagod? Kimérjük, nem megbecsüljük.',", "midctaText: 'Nem tudod, mennyi a te napi kereted? Megmérjük az alapanyagcserédet.',"],
  ['Nem a fegyelem hiányzik. A számítás alapja hiányzik: a saját, mért alapanyagcsere és a hormonális háttér.', 'Ilyenkor nem a fegyelem hiányzik, hanem a számítás alapja: a saját, mért alapanyagcsere és a hormonális háttér.'],
  ["reviewsTitle: 'Vélemények a testsúly- és anyagcsere-munkámról',", "reviewsTitle: 'Vélemények a dietetikai munkámról',"]
]);

rep('telefonos.js', [
  ['A <strong>telefonos dietetikus</strong> nem „olcsóbb változat”, hanem más eszköz más feladatra: a <strong>dietetikus telefonon</strong> a követésben erős, a felmérésben gyenge.', 'A <strong>telefonos dietetikus</strong> más eszköz más feladatra: a dietetikus telefonon a követésben erős, a felmérésben gyenge.'],
  ['<li><strong>Gyors, konkrét kérdés.</strong> Elutazol, étterembe mész, betegség után nem tudod, mit ehetsz. Egy 20–30 perces hívás elég.</li>', '<li><strong>Gyors, konkrét kérdés.</strong> Elutazol, étterembe mész, betegség után nem tudod, mit ehetsz. Egy 30 perces hívás (rövid kontroll díján) elég.</li>'],
  ['<li><strong>Első beszélgetés vidékről</strong>, ha bizonytalan vagy, hogy egyáltalán tudok-e segíteni. Ilyenkor a telefon egy szűrő: eldöntjük, mi a következő lépés.</li>', '<li><strong>Első tájékozódás vidékről</strong>, ha bizonytalan vagy, hogy egyáltalán tudok-e segíteni. Ilyenkor írj két mondatot e-mailben vagy az űrlapon, és megírom, melyik forma való neked. Ez nem konzultáció, díja nincs.</li>'],
  ['<li><strong>Díjfizetés</strong> előre, utalással vagy a foglalórendszerben. A pontos díjat az <a href="/arak">Árak</a> oldalon találod; a telefonos kontroll a személyes kontrollal azonos díjú, a hosszúság szerint.</li>', '<li><strong>Díjfizetés</strong> előre, utalással vagy a foglalórendszerben. A telefonos kontroll díja a személyes kontrollal azonos (30 vagy 50 perces), az összeget az időpont visszaigazolásában írásban megkapod. A csomagárak az <a href="/arak">Árak</a> oldalon vannak.</li>'],
  ['<p>A telefonos kontroll díja a személyes kontrollal azonos, időtartam szerint (30 vagy 50 perc). Az aktuális díjakat az <a href="/arak">Árak</a> oldalon találod. Első alkalomra a START konzultációt ajánlom személyesen (29 000 Ft), és a további követés mehet telefonon. Rövid, 15–20 perces gyors kérdést meglévő pácienseimnek a kontroll részeként vagy e-mailben oldunk meg.</p>', '<p>A telefonos kontroll díja a személyes kontrollal azonos, időtartam szerint 30 vagy 50 perc; az összeget időpontkérésnél írásban megkapod. Első alkalomra a START konzultációt ajánlom személyesen (29 000 Ft), a további követés mehet telefonon. Egy-két mondatos kérdést meglévő pácienseimnek e-mailben, díj nélkül válaszolok meg; ami ennél több, az 30 perces telefonos kontroll.</p>'],
  ["{ q: 'Mennyibe kerül a telefonos dietetikai konzultáció?', a: 'A telefonos kontroll díja a személyes kontrollal azonos, 30 vagy 50 perces időtartam szerint; az aktuális díjak az Árak oldalon vannak. Első alkalomra a személyes START konzultációt ajánlom 29 000 Ft-ért, ami testösszetétel-mérést, hormonprofilt és írásos tervet tartalmaz.' },", "{ q: 'Mennyibe kerül a telefonos dietetikai konzultáció?', a: 'A telefonos kontroll díja a személyes kontrollal azonos, 30 vagy 50 perces időtartam szerint; az összeget időpontkérésnél írásban megkapod. Első alkalomra a személyes START konzultációt ajánlom 29 000 Ft-ért, ami testösszetétel-mérést, hormonprofilt és írásos tervet tartalmaz.' },"],
  ['Az <strong>online dietetikus</strong> munka és a telefon egymást kiegészíti:', 'Az <a href="/online-dietetikai-konzultacio">online dietetikus</a> munka és a telefon egymást kiegészíti:'],
  ['Ez a leggyakoribb <strong>távkonzultáció</strong>s forgatókönyv nálam.', 'Ez a leggyakoribb távkonzultációs forgatókönyv nálam.'],
  ["kw: ['telefonos dietetikai konzultáció', 'telefonos dietetikus', 'dietetikus telefonon', 'dietetikai tanácsadás telefonon', 'távkonzultáció', 'online dietetikus'],", "kw: ['telefonos dietetikai konzultáció', 'telefonos dietetikus', 'dietetikus telefonon', 'dietetikai tanácsadás telefonon', 'távkonzultáció', 'telefonos kontroll'],"],
  ["reviewsTitle: 'Vélemények a dietetikai munkámról',", "reviewsTitle: 'Vélemények a dietetikai munkámról',"]
]);

// strong/em tag a ragnál: a ragot is a tag-be tesszük (minden data fájlban)
for (const f of fs.readdirSync(D)) {
  const p = path.join(D, f);
  let s = fs.readFileSync(p, 'utf8');
  const before = s;
  s = s.replace(/<\/(strong|em|a)>([a-záéíóöőúüű]{1,6})(?=[\s.,;:!?)”])/g, (m, tag, suf) => `${suf}</${tag}>`);
  if (s !== before) { fs.writeFileSync(p, s, 'utf8'); n++; console.log('rag-törés javítva:', f); }
}
console.log(n, 'csere kész');
