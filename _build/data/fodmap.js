'use strict';
const IMG = '/images/blog/puffadas-etelintolerancia-tunetei-alapanyagok.webp';
module.exports = [{
  slug: 'low-fodmap-dieta',
  title: 'Low FODMAP diéta – IBS étrend lista és 3 fázis | Rónay Barbara',
  metaDesc: 'Low FODMAP diéta dietetikustól: mi a FODMAP, kinek való (IBS), a 3 fázis időtartama, magas és alacsony FODMAP ételek táblázatban, 1 napos mintaétrend és az 5 hiba.',
  h1: 'Low FODMAP diéta – az IBS étrendje lépésről lépésre',
  cat: 'Emésztőrendszer',
  kw: ['low fodmap diéta', 'fodmap diéta', 'fodmap lista', 'ibs étrend', 'irritábilis bél szindróma', 'fodmap ételek'],
  hero: IMG,
  heroAlt: 'Puffadást okozó és jól tolerált alapanyagok – a low FODMAP diéta a különbséget tanítja meg',
  date: '2026-09-10',
  lede: 'A <strong>low FODMAP diéta</strong> a legjobban bizonyított étrend irritábilis bél szindrómában (IBS): a betegek 50–75%-ánál csökkenti a puffadást, a hasi fájdalmat és a széklet-ingadozást. De nem életre szóló tiltólista, hanem egy háromfázisú diagnosztikus eszköz. Aki az első fázisban ragad, annak a bélflórája sínyli meg. Itt a teljes folyamatot leírom, listával és mintanappal.',
  about: { '@type': 'MedicalCondition', name: 'Irritábilis bél szindróma', alternateName: ['IBS', 'Irritábilis bél', 'Colon irritabile'] },
  midctaAfter: ['fazisok', 'mintaetrend'],
  midctaText: 'A FODMAP-visszavezetés egyedül a legnehezebb. Vezetett folyamatban kb. 3 hónap alatt megvan a saját listád.',
  midctaAlt2: { href: '/arak#arak', label: 'START konzultáció (29.000 Ft)' },
  midctaAlt: { href: '/dietetikus-emesztorendszeri-panaszok', label: 'Emésztőrendszeri panaszok: így dolgozom' },
  sections: [
    {
      id: 'mi-a-fodmap',
      h2: 'Mi a FODMAP, és miért okoz panaszt?',
      html: `<p>A FODMAP egy rövidítés: fermentálható oligo-, di-, monoszacharidok és poliolok. Magyarul: rövid szénláncú szénhidrátok, amiket a vékonybél rosszul szív fel, ezért a vastagbélbe jutnak, ahol a baktériumok gázt termelnek belőlük, és vizet vonnak a bélbe. Egészséges bélnél ez észrevétlen. IBS-nél, ahol a bélfal érzékenyebb, ez puffadás, görcs, hasmenés vagy székrekedés.</p>
<div class="tblwrap">
<table class="tbl">
<caption>A FODMAP-csoportok és a legfontosabb forrásaik</caption>
<thead><tr><th>Csoport</th><th>Mi az</th><th>Fő források</th></tr></thead>
<tbody>
<tr><td>Oligoszacharidok (fruktánok, GOS)</td><td>Rövid rostláncok</td><td>Búza, rozs, árpa, hagyma, fokhagyma, hüvelyesek, kesudió, pisztácia</td></tr>
<tr><td>Diszacharid (laktóz)</td><td>Tejcukor</td><td>Tej, joghurt, lágy sajtok, tejes desszertek</td></tr>
<tr><td>Monoszacharid (fruktóz felesleg)</td><td>Gyümölcscukor, ha több, mint a glükóz</td><td>Alma, körte, mangó, görögdinnye, méz, agávé, gyümölcslé</td></tr>
<tr><td>Poliolok (szorbit, mannit)</td><td>Cukoralkoholok</td><td>Szilva, cseresznye, avokádó nagyobb adagban, gomba, karfiol, „cukormentes” rágó és édesség</td></tr>
</tbody>
</table>
</div>
<p>A lényeg, amit a legtöbb internetes lista nem mond ki: a <strong>FODMAP nem allergén és nem káros</strong>. Többségük prebiotikus szénhidrát, ami a jó bélbaktériumokat táplálja. Az IBS-es bél csak a mennyiségükre és az összeadódásukra érzékeny. Ezért a diéta célja nem az elhagyás, hanem a <strong>saját küszöb</strong> megtalálása.</p>`
    },
    {
      id: 'kinek',
      h2: 'Kinek való a low FODMAP diéta, és kinek nem?',
      html: `<p>Az <strong>IBS étrendjeként</strong> (az <strong>irritábilis bél szindróma</strong> étrendi kezeléseként) a low FODMAP-nak akkor van helye, ha:</p>
<ul>
<li>orvos <strong>IBS-diagnózist</strong> állított fel, és a súlyosabb betegségeket (cöliákia, gyulladásos bélbetegség, epe-, hasnyálmirigy-problémák, daganat) kizárta;</li>
<li>az alapvető étrendi rendezés (rendszeres étkezés, kevesebb zsír, koffein, alkohol, szénsav) 4 hét után sem hozott javulást;</li>
<li>a fő panasz puffadás, gáz, hasi fájdalom és/vagy hasmenés. Székrekedés-domináns IBS-nél gyengébb a hatás.</li>
</ul>
<div class="sos">
<p class="sos__t">Előbb diagnózis, utána diéta</p>
<p>A puffadás, hasmenés, hasi fájdalom mögött nem csak IBS állhat. <strong>Vérzés a székletben, fogyás akaratlanul, éjszakai hasmenés, láz, vérszegénység, 50 év feletti kezdet</strong>: ezek nem IBS-jelek, hanem gasztroenterológiai kivizsgálást igénylő tünetek. A FODMAP-diéta ezeket elfedheti. Cöliákia-teszt csak glutént tartalmazó étrend mellett érvényes, tehát a diéta megkezdése előtt kérd.</p>
</div>
<p>Akinek nem ajánlom: aki alultáplált vagy evészavarra hajlamos (a szigorú első fázis ezt rontja), aki terhes vagy szoptat (csak dietetikus felügyelettel), és aki gyulladásos bélbetegséggel él aktív fellángolásban. A táplálékintoleranciák széles témájáról a <a href="/dietetikus-taplalekintolerancia">táplálékintolerancia</a> oldalon írok; a hisztaminérzékenységről, ami gyakran keveredik az IBS-sel, a <a href="/blog/hisztaminerzekenyseg">hisztaminérzékenység</a> cikkben.</p>`
    },
    {
      id: 'fazisok',
      h2: 'A low FODMAP diéta 3 fázisa: időtartam és cél',
      html: `<div class="tblwrap">
<table class="tbl">
<caption>A FODMAP-diéta három fázisa</caption>
<thead><tr><th>Fázis</th><th>Időtartam</th><th>Mit csinálsz</th><th>Cél</th></tr></thead>
<tbody>
<tr class="hl"><td>1. Elimináció</td><td>2–6 hét (nem több!)</td><td>Minden magas FODMAP-tartalmú étel kerülése, alacsony FODMAP-ú helyettesítőkkel</td><td>Tünetmentesség elérése. Ha 6 hét után sincs javulás, nem a FODMAP a probléma</td></tr>
<tr><td>2. Visszavezetés</td><td>6–8 hét</td><td>Csoportonként, 3 napon át emelkedő adagban egy-egy FODMAP tesztelése, közte 2–3 nap szünet</td><td>Kiderül, melyik csoportra és mekkora adagra vagy érzékeny</td></tr>
<tr><td>3. Személyre szabás</td><td>Tartósan</td><td>Csak a problémás csoportot korlátozod, a mennyiségi küszöbödön belül; minden mást visszaépítesz</td><td>A legváltozatosabb étrend, ami még tünetmentes</td></tr>
</tbody>
</table>
</div>
<p>Az első fázisban ragadás a leggyakoribb és legkárosabb hiba. Hónapokig alacsony FODMAP mellett a jótékony bélbaktériumok (különösen a bifidobaktériumok) száma csökken, a rostbevitel leesik, a székrekedés nő, és az étrend annyira szűk lesz, hogy társaságban enni sem lehet. A <strong>visszavezetés nem opcionális</strong>, ez a diéta lényege.</p>
<p>A visszavezetés a gyakorlatban: például a laktóz tesztje: 1. nap 1 dl tej, 2. nap 2 dl, 3. nap 3 dl, tünetek naplózva. Ha rendben, a laktóz nem a te problémád. Utána 2–3 nap szünet, majd a következő csoport, például fruktán (1., 2., 3 szelet búzakenyér). Ez az, amit egyedül a legnehezebb végigvinni, és amiben a dietetikus vezetése a legtöbbet ér.</p>`
    },
    {
      id: 'lista',
      h2: 'FODMAP lista: magas és alacsony FODMAP ételek',
      html: `<p>A <strong>FODMAP lista</strong> mindig adagfüggő: a legtöbb étel kis mennyiségben alacsony, nagyban magas. Az alábbi táblázat a hétköznapi adagokra vonatkozik.</p>
<div class="tblwrap">
<table class="tbl">
<caption>Magas és alacsony FODMAP-tartalmú ételek élelmiszercsoportonként (szokásos adagban)</caption>
<thead><tr><th>Csoport</th><th>Magas FODMAP (1. fázisban kerülendő)</th><th>Alacsony FODMAP (ehető)</th></tr></thead>
<tbody>
<tr><td>Gabona</td><td>Búza, rozs, árpa: kenyér, tészta, kuszkusz, bulgur</td><td>Rizs, zab, kukorica, quinoa, hajdina, köles, gluténmentes kenyér és tészta</td></tr>
<tr><td>Zöldség</td><td>Hagyma, fokhagyma, póréhagyma, karfiol, gomba, spárga, articsóka, cukorborsó</td><td>Sárgarépa, cukkini, paprika, uborka, paradicsom, spenót, saláta, zöldbab, padlizsán, sütőtök (kis adag), újhagyma zöld része</td></tr>
<tr><td>Gyümölcs</td><td>Alma, körte, mangó, görögdinnye, cseresznye, szilva, őszibarack, aszalt gyümölcs</td><td>Banán (érett, kisebb), narancs, mandarin, kivi, eper, málna, áfonya, szőlő, ananász, sárgadinnye</td></tr>
<tr><td>Hüvelyes</td><td>Bab, lencse, csicseriborsó nagy adagban, szójabab</td><td>Konzerv lencse és csicseriborsó leöblítve, kis adag (40–50 g); tofu (kemény), tempeh</td></tr>
<tr><td>Tejtermék</td><td>Tej, joghurt, kefir, lágy sajt, tejes desszert, fagylalt</td><td>Laktózmentes tej és joghurt, kemény sajtok (trappista, parmezán, cheddar), vaj, camembert, feta kis adagban</td></tr>
<tr><td>Fehérje</td><td>Panírozott, fokhagymás-hagymás ételek, felvágottak hagymával</td><td>Hús, hal, tojás, tofu natúr elkészítésben</td></tr>
<tr><td>Olajos mag</td><td>Kesudió, pisztácia</td><td>Dió, mandula (10 db), tökmag, napraforgómag, földimogyoró, chia, lenmag</td></tr>
<tr><td>Édesítő</td><td>Méz, agávé, fruktózszirup, szorbit, mannit, xilit, maltit</td><td>Kristálycukor kis adagban, juharszirup, stevia, rizsszirup</td></tr>
<tr><td>Ital</td><td>Gyümölcslé, almabor, sör nagy adagban, szénsavas üdítő</td><td>Víz, tea, kávé (mértékkel), száraz bor kis adagban</td></tr>
</tbody>
</table>
</div>
<p class="tblnote">A pontos adaghatárok folyamatosan frissülnek a Monash Egyetem laboratóriumi mérései alapján. A hazai listák egy része elavult; a konzultáción az aktuális határokkal dolgozunk.</p>
<p>Ízesítés hagyma és fokhagyma nélkül: a FODMAP vízben oldódik, olajban nem. A fokhagymás olaj (fokhagyma olajban átforrósítva, majd kivéve) adja az ízt FODMAP nélkül. Ugyanez a hagymával. Ez az egyetlen trükk, ami az elimináció konyháját elviselhetővé teszi.</p>`
    },
    {
      id: 'mintaetrend',
      h2: 'Egy alacsony FODMAP nap: mintaétrend',
      html: `<div class="tblwrap">
<table class="tbl">
<caption>1 napos alacsony FODMAP mintaétrend az eliminációs fázisra</caption>
<thead><tr><th>Étkezés</th><th>Mit</th></tr></thead>
<tbody>
<tr><td>Reggeli</td><td>Zabkása laktózmentes tejjel, fél banánnal, 1 ek tökmaggal, fahéjjal</td></tr>
<tr><td>Tízórai</td><td>1 mandarin + 10 szem mandula</td></tr>
<tr class="hl"><td>Ebéd</td><td>Grillezett csirkemell, párolt rizs, sült cukkini és sárgarépa fokhagymás olajjal, friss petrezselyemmel</td></tr>
<tr><td>Uzsonna</td><td>Laktózmentes natúr joghurt 80 g eperrel vagy áfonyával</td></tr>
<tr><td>Vacsora</td><td>Sült lazac vagy pisztráng, sütőben sült burgonya (100–150 g), paradicsom-uborka saláta olívaolajjal, citrommal</td></tr>
</tbody>
</table>
</div>
<p class="tblnote">Kb. 1 800 kcal, 90 g fehérje, 22 g rost. Az elimináció alatt is figyelünk a rostbevitelre: zab, rizs, zöldség, magvak. Rost nélkül az IBS székrekedéses formája romlik.</p>
<p>Ez a nap már elég változatos ahhoz, hogy 2–6 hétig tartható legyen. Ha ennél szűkebb az étrend, valami rosszul van beállítva. Étkezési ritmus IBS-nél külön fontos: 3–4 óránként, kisebb adagok, nyugodt körülmények, lassú evés. A nagy, zsíros, kapkodva megevett étkezés FODMAP nélkül is puffaszt.</p>`
    },
    {
      id: 'hibak',
      h2: 'A FODMAP-diéta 5 leggyakoribb hibája',
      html: `<ol>
<li><strong>Diagnózis nélkül kezdeni.</strong> A cöliákia-teszt érvénytelen lesz, a súlyos betegségek tünetei elfedődnek.</li>
<li><strong>Első fázisban ragadni.</strong> Bélflóra-károsodás, rosthiány, beszűkült étrend. 6 hét a maximum.</li>
<li><strong>„Gluténmentes” = alacsony FODMAP tévedés.</strong> Nem a glutén a probléma, hanem a fruktán. Sok gluténmentes termék inulint, cikóriát, almasűrítményt tartalmaz, ami magas FODMAP.</li>
<li><strong>Adagok figyelmen kívül hagyása.</strong> Fél banán alacsony, egy egész érett banán közepes. 10 mandula alacsony, 20 magas. A mennyiség dönt.</li>
<li><strong>Csak az ételre figyelni.</strong> Az IBS-t a stressz, az alvás, a rendszertelen étkezés és a bélflóra állapota is mozgatja. A FODMAP a tüneteket kezeli, az okot nem mindig. Ezért nézem meg a bélflóra és a hormonok (kortizol, pajzsmirigy) állapotát is a rendelőben.</li>
</ol>
<p>Ha IBS-sel vagy állandó puffadással küzdesz, a <a href="/dietetikus-emesztorendszeri-panaszok">emésztőrendszeri panaszok</a> oldalon leírom, hogyan dolgozom: állapotfelmérés, étkezési-tünet napló, vezetett elimináció és visszavezetés. A <a href="/arak">START konzultáción</a> a testösszetétel mellett a hormon- és ásványianyag-státuszt is nézzük, mert a tartósan rossz felszívódás vas-, magnézium- és B12-hiányt hoz. A háttérben gyakran <a href="/autoimmun-betegsegek/gyulladasos-belbetegsegek">gyulladásos bélbetegség</a> vagy <a href="/autoimmun-betegsegek/coliakia">cöliákia</a> is állhat, amit ki kell zárni. Vidékről az <a href="/online-dietetikai-konzultacio">online konzultáció</a> is megy: a FODMAP-vezetés videóhíváson és naplóval teljes értékű.</p>`
    }
  ],
  faq: [
    { q: 'Meddig kell tartani a low FODMAP diétát?', a: 'Az eliminációs fázist 2–6 hétig, tovább nem. Utána 6–8 hetes visszavezetés jön, ahol csoportonként kiderül, mire vagy érzékeny. A végeredmény egy személyre szabott étrend, amiben csak a problémás csoportot korlátozod. Hónapokig tartó szigorú elimináció károsítja a bélflórát.' },
    { q: 'Mit ehetek FODMAP diétán reggelire?', a: 'Zabkását laktózmentes tejjel és fél banánnal, tojást gluténmentes vagy kovászos tönköly kenyérrel (kis adag), laktózmentes joghurtot eperrel és tökmaggal, vagy rizskekszet mogyoróvajjal. Kerülendő: búzakenyér, tej, alma, méz, müzli aszalt gyümölccsel.' },
    { q: 'A low FODMAP diéta gluténmentes diéta?', a: 'Nem. A búza a fruktántartalma miatt magas FODMAP, nem a glutén miatt. Kis adag kovászos kenyér vagy tönköly sokaknak belefér. A gluténmentes termékek viszont gyakran magas FODMAP-adalékokat (inulin, cikória, almasűrítmény) tartalmaznak. Cöliákia-gyanúnál a gluténmentes étrend külön kérdés, orvosi diagnózis után.' },
    { q: 'Lehet fogyni FODMAP diétával?', a: 'Nem fogyókúra, és nem erre való. A cél a tünetmentesség, nem a súlycsökkenés. Ha az eliminációban fogysz, az általában a beszűkült étrend jele, ami hiányállapotokhoz vezet. Fogyási céllal a <a href="/dietetikus-testsulykontroll">testsúlykontroll</a> oldalon leírt módszer való.' },
    { q: 'Kell dietetikus a FODMAP diétához?', a: 'A nemzetközi ajánlások szerint igen: a diéta bonyolult, adagfüggő, és a visszavezetés egyedül a legtöbbeknek nem sikerül. Dietetikussal vezetve a tünetmentesség aránya 70–75%, egyedül próbálva jelentősen alacsonyabb, és gyakori az első fázisban ragadás.' }
  ],
  cluster: {
    title: 'Kapcsolódó oldalak az emésztés témában',
    links: [
      { href: '/dietetikus-emesztorendszeri-panaszok', label: 'Emésztőrendszeri panaszok dietetikusa' },
      { href: '/dietetikus-taplalekintolerancia', label: 'Táplálékintolerancia – kivizsgálás és étrend' },
      { href: '/blog/hisztaminerzekenyseg', label: 'Hisztaminérzékenység tünetei és étrendje' },
      { href: '/blog/puffadas-etelintolerancia-mikor-gyanakodj', label: 'A puffadás nem normális – mikor gyanakodj?' },
      { href: '/autoimmun-betegsegek/gyulladasos-belbetegsegek', label: 'Gyulladásos bélbetegségek étrendje' },
      { href: '/reflux', label: 'Reflux és az étrend' }
    ]
  },
  medNote: 'ez az oldal általános tájékoztató jellegű, és nem helyettesíti az orvosi vizsgálatot, diagnózist vagy kezelést. Az irritábilis bél szindróma diagnózisát és a súlyosabb betegségek (cöliákia, gyulladásos bélbetegség, daganat) kizárását gasztroenterológus végzi. A low FODMAP diéta az eliminációs fázisban dietetikusi vezetést igényel; vérzés, akaratlan fogyás, éjszakai hasmenés, láz esetén azonnal orvoshoz kell fordulni.',
  reviewsTitle: 'Vélemények a dietetikai munkámról',
  reviewLead: { lead: 'Emésztési panaszokkal érkezett', body: '„Emésztési panaszokkal fordultam Barbihoz. Már az első vizsgálatnál láttam, hogy a legjobb helyre jöttem! Hamar kiderítette, honnan erednek a panaszaim. Sokkal energikusabban, egészségesebben érzem magam!”', by: 'Mariann' },
  conv: {
    h3: 'Ne ragadj az eliminációban. Vigyük végig együtt a visszavezetést.',
    p: 'A FODMAP-diéta akkor működik, ha a végén a saját listáddal állsz fel, nem egy tiltólistával. A START konzultáción ezzel indulunk:',
    bullets: [
      '<strong>Állapotfelmérés</strong> – tünetek, étkezési napló, meglévő leletek áttekintése',
      '<strong>BODY SHAPE testösszetétel-mérés</strong> – a hosszú panaszok gyakran hiányállapottal járnak',
      '<strong>Ásványianyag- és hormonprofil</strong> – vas, magnézium, B12, kortizol, pajzsmirigy',
      '<strong>Írásos, vezetett FODMAP-terv</strong> – elimináció, visszavezetés, személyre szabás ütemezve'
    ],
    cta: 'Időpontot foglalok emésztési panaszokkal'
  },
  related: [
    { href: '/dietetikus-emesztorendszeri-panaszok', img: '/images/blog/mikrobiom-belfora-probiotikum.webp', alt: 'Emésztőrendszeri panaszok dietetikusa', cat: 'Emésztőrendszer', title: 'Emésztőrendszeri panaszok dietetikusa' },
    { href: '/dietetikus-taplalekintolerancia', img: '/images/blog/etelintolerancia-okai-valtozatos-etelek.webp', alt: 'Táplálékintolerancia kivizsgálása', cat: 'Táplálékintolerancia', title: 'Táplálékintolerancia – kivizsgálás és étrend' },
    { href: '/blog/hisztaminerzekenyseg', img: '/images/blog/hisztaminerzekenyseg-tunetek-etrend.webp', alt: 'Hisztaminérzékenység', cat: 'Blog', title: 'Hisztaminérzékenység – tünetek és étrend' },
    { href: '/specialis-dietak', img: '/images/blog/etelintolerancia-okai-valtozatos-etelek.webp', alt: 'Speciális diéták dietetikussal', cat: 'Speciális diéták', title: 'Speciális diéták – gluténmentes, laktózmentes, allergén-mentes' }
  ]
}];
