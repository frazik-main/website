---
title: "AI v kyberbezpečnosti: stratégie, ktoré fungujú už dnes"
date: 2026-11-22 09:00:00
description: "Kde AI dnes skutočne pomáha obrancom, ktoré nové prístupy sú pripravené na reálne použitie a ako ich zaviesť bez toho, aby ste vynucovanie pravidiel odovzdali modelu."
tags: AI security, cybersecurity strategy, agentic AI, SOC, detection engineering
categories: Cybersecurity
lang: sk
translationKey: ai-in-cybersecurity-strategies
---

Väčšina diskusií o AI v kyberbezpečnosti sa zvrtáva medzi dvoma tvrdeniami: že modely čoskoro budú brániť siete samy a že sú len drahým rozptyľovaním. Ani jedno nepomôže nikomu rozhodnúť sa, čo v pondelok spustiť.

Užitočná otázka je užšia. Pod AI si možno predstaviť súbor schopností, ktoré sa hodia na konkrétne miesta bezpečnostného pracovného postupu. Niektoré z týchto miest sú už praktické, pretože modely nasledujú štruktúrované pokyny, volajú nástroje a zvládajú dlhý kontext za cenu, ktorá robí obohatenie každého alertu uskutočniteľným. Iné zostávajú len ukážkami s dashboardom.

Toto je mapa stratégií: kde si AI zaslúži svoje miesto, ktoré nové prístupy sú použiteľné už teraz a čo musí zostať deterministické.

## Princíp: modely radia, systémy vynucujú

Bezpečnosť je reťaz rozhodnutí: čo existuje, čo je vystavené, čo je normálne, čo sa zmenilo, na čom záleží a čo urobiť. AI je najsilnejšia v strede tohto reťazca, kde prácou je čítať, zhrnúť, korelovať a vysvetľovať. Najslabšia je na koncoch, kde sa stanovujú overené fakty a kde sa vykonávajú nezvratné akcie.

To naznačuje trvanlivé rozdelenie:

- **Deterministické systémy stanovujú fakty.** Inventár aktív, identita, konfigurácia, podpisy, sieťová politika a autorizácia sú vynucované kódom a testované.
- **Modely tieto fakty interpretujú.** Zhrňujú dôkazy, navrhujú hypotézy, píšu návrhy dopytov a pravidiel a zoraďujú zistenia podľa dôležitosti.
- **Ľudia nesú zodpovednosť za závažné rozhodnutia.** Izolácia hostiteľa, odobratie prístupu, zmena pravidla firewallu alebo akceptovanie rizika zostávajú na zodpovednej osobe.

Toto rozdelenie je dôležité, pretože výstup modelu je pravdepodobnostný a možno ho ovplyvniť vstupom. Riadok logu, dokument, názov hostiteľa alebo webová stránka môžu obsahovať text útočníka. Akýkoľvek návrh, v ktorom môže nedôveryhodný obsah ovplyvniť vynucovanie pravidiel, nie je stratégia AI, ale nová útočná cesta.

## Stratégia 1: Skracujte cestu od alertu k dôkazom, nie k zásahu

Drahá časť bezpečnostných operácií nie je to, že alert uvidíte. Je to skladanie dostatočného kontextu na rozhodnutie, či na ňom záleží: ktoré aktívum, ktorá identita, čo sa nedávno zmenilo, či je správanie bežné pre danú skupinu rovesníkov a ako sa skončili posledné tri podobné incidenty.

Táto práca sa hodí pre ohraničeného agenta. Dajte mu nástroje len na čítanie: dopytovať sa na platformu koncových zariadení, nahliadnuť do poskytovateľa identity, prehľadať systém tiketov, zistiť vlastníka aktíva, načítať predchádzajúce incidenty. Zadajte mu schému odpovede: časová os, dotknuté entity, dôkazy za aj proti, otvorené otázky a odporúčaný ďalší krok. Obmedzte každý nástroj na minimum údajov, ktoré potrebuje, nastavte limit rýchlosti volaní a logujte každé volanie.

Čo sa zmenilo: volanie nástrojov a štruktúrované výstupy sú na tento vzor už dostatočne spoľahlivé a inferencia je taká lacná, že sa dá spustiť pri každom alerte, nie raz za deň. Lokálne a kvantizované modely umožňujú udržať telemetriu v rámci organizácie, hoci menší model zužuje spektrum úloh, s ktorými sa dobre vyrovná. Štandardizované konektory nástrojov, napríklad servery Model Context Protocol (MCP), znižujú prácu s integráciou, no každý server sa stáva závislosťou dodávateľského reťazca s vlastnými prihlasovacími údajmi a oprávneniami.

Čo sa nezmenilo: najťažšou časťou sú konektory. Kvalita údajov o aktívach, deduplikácia, rozpoznávanie identít a definícia normálu stále rozhodujú o tom, či je zhrnutie užitočné. Agent nad zlým inventárom vytvára sebavedomé nezmysly rýchlejšie.

Poistka je jednoduchá: agent nikdy incident neuzatvára, neblokuje ani neizoluje. Vytvára spis prípadu. Človek ho uvidí skôr, než sa stane čokoľvek nezvratné.

## Stratégia 2: Považujte obsah detekcie za kód, pričom AI je len začínajúci autor

Detekčné inžinierstvo má správnu podobu pre podporu AI: jasný artefakt, testovateľný cieľ a proces kontroly. Model dokáže z popisu incidentu napísať pravidlo Sigma, preložiť ho medzi dopytovacími jazykmi, vysvetliť, ktorú techniku ATT&CK pokrýva, a navrhnúť, ktoré polia budú spôsobovať falošné poplachy.

Užitočnou novou praxou nie je „generovať viac pravidiel“. Je to cyklus okolo pravidla:

1. Opíšte zámer detekcie bežným jazykom a prepojte ho s technikou alebo incidentom.
2. Vygenerujte prvý návrh.
3. Overte syntax a schému v CI.
4. Prehrajte reprezentatívnu telemetriu a potvrďte očakávané zhody.
5. Otestujte známu neškodnú aktivitu na falošné poplachy.
6. Zaznamenajte vlastníka, zdroj údajov a dátum kontroly alebo vypršania platnosti.

Čo sa zmenilo: modely už dokážu vytvoriť vierohodný prvý návrh a vysvetliť neznáme dopytovacie jazyky. Pipeline detekcie ako kódu umožňujú automaticky zamietnuť nekvalitné návrhy.

Zlyhanie vyzerá ako repozitár pravidiel, ktorým nikto nerozumie a každé z nich generuje alerty, ktoré nikto netriážuje. Model môže pomôcť pravidlo napísať a vyladiť; nedokáže však zabezpečiť prevádzkovú zodpovednosť, ktorá z pravidla robí skutočnú kontrolu.

## Stratégia 3: Uprednostňujte vystavenie s kontextom, nie podľa skóre

Manažment zraniteľností je presýtený zisteniami a trpí nedostatkom kontextu. Skóre CVSS opisuje, aký vážny môže byť defekt v abstrakcii. Nehovorí, či je zraniteľná funkcia dosiahnuteľná, či je služba vystavená internetu, či záleží na údajoch za ňou alebo či sa exploit používa proti systémom, ako sú naše.

AI pomáha na troch miestach:

- Zhrňovanie poradenských dokumentov a odporúčaní dodávateľov do krátkej, porovnateľnej podoby.
- Sledovanie závislostí a ciest volaní na podporu alebo spochybnenie tvrdení o dosiahnuteľnosti.
- Písanie návrhu plánu nápravy, ktorý rešpektuje vlastníctvo, zmenové okná a kompenzačné kontroly.

Čo sa zmenilo: modely rozumejúce kódu dokážu uvažovať nad repozitárom, SBOM a definíciami infraštruktúry súčasne, čo robí analýzu dosiahnuteľnosti praktickejšou pre tímy bez špecializovanej produktovej bezpečnostnej skupiny. Agentické nástroje dokážu sledovať odkazy medzi súbormi namiesto spoliehania sa na jediný prompt.

Obmedzenie: tvrdenie modelu, že cesta je nedosiahnuteľná, je hypotéza, nie dôkaz. Overte ho skenerom, kompilátorom, telemetriou za behu alebo cieleným testom. Deterministické skenery nechajte ako zdroj faktov a modelu dovoľte iba zlepšovať poradie práce.

## Stratégia 4: Kód vytvorený AI recenzujte ako bezpečnostnú hranicu

Najrýchlejšie rastúcim zdrojom nového útočného povrchu je softvér písaný s pomocou AI. Chyby sú dôverne známe – chýbajúce kontroly autorizácie, tajné údaje v klientskom kóde, príliš benevolentné CORS, nebezpečné predvolené nastavenia, chýbajúca izolácia nájomníkov –, ale pribúdajú rýchlejšie a s väčším sebavedomím.

Praktickou odpoveďou je pridať do pipeline kontrolu špecifickú pre AI:

- Skontrolujte, že autorizácia sa vynucuje na strane servera, nie v prompte alebo v používateľskom rozhraní.
- Hľadajte tajné údaje a interné endpointy vo vygenerovaných balíkoch pre frontend.
- Overte, že riadková bezpečnosť databázy (row-level security) a filtre nájomníkov sa skutočne uplatňujú.
- Vygenerovaný infraštruktúrny kód berte ako produkčný kód: skontrolujte sieťovú expozíciu, rozsah IAM a verejné úložisko.
- Vyžadujte testy pre hranice oprávnení, nielen pre šťastné scenáre.

Model môže pomôcť s kontrolou vo veľkom rozsahu, nemal by však byť jediným recenzentom kódu, ktorý sám pomohol napísať. Používajte deterministické kontroly na triedy chýb, ktoré sa dajú lacno odhaliť, a ľudskú kontrolu na tie, ktoré vyžadujú pochopenie zámeru.

## Stratégia 5: Chráňte ľudský kanál pred syntetickými médiami

AI zlacnela phishing a urobila podvrhovanie identity presvedčivejším. Klonovanie hlasu a realistické video odstraňujú signály, na ktoré sa spoliehali staršie školenia o bezpečnostnom povedomí. Strategickou odpoveďou nie je lepší detektor deepfake; detekcia je protivnícka a pravdepodobnostná hra.

Použiteľné kontroly sú procesné:

- Overujte presuny peňazí, resetovanie prihlasovacích údajov a zmeny prístupu cez samostatný kanál so známou identitou.
- Pri zmenách bankových údajov a naliehavých žiadostiach o platbu vyžadujte overenie spätným volaním.
- Dôveru viažte na zariadenia a identity, nie na to, ako volajúci vyzerá.
- Používajte signály pôvodu obsahu, kde existujú, ale neberte ich ako dôkaz.
- Školiť ľudí na overovanie, nie na rozpoznávanie artefaktov.

Zmenila sa cena syntetického hlasu a videa, ktorá dnes zasahuje aj bežných zamestnancov, nielen vedenie. Zmeniť sa musí proces okolo požiadaviek s vážnymi dôsledkami.

## Nové prístupy, ktoré sú pripravené, a ich podmienky

Krátky zoznam vzorov, ktoré sa už oplatí pilotovať, s podmienkou, ktorá ich robí bezpečnými:

**Triážovací agenti len na čítanie.** Pripravení, keď sú oprávnenia nástrojov úzke a výstupom je skontrolovaný spis prípadu. Nie sú pripravení na autonómne zamedzenie šírenia incidentu.

**Kopiloti detekcie s replay testami.** Pripravení, keď pipeline dokáže zamietnuť neplatné alebo netestované pravidlá. Nie sú pripravení nahradiť vlastníka detekcie.

**Prioritizácia zraniteľností s kontextom.** Pripravená, keď skenery dodávajú overené fakty a tvrdenia o dosiahnuteľnosti sa overujú. Nie je pripravená ako jediný základ na akceptovanie rizika.

**Threat modeling s podporou AI.** Pripravené ako nástroj na brainstorming a pokrytie: opíšte architektúru, opýtajte sa na hranice dôvery, prípady zneužitia a chýbajúce kontroly a potom nechajte inžinierov potvrdiť. Nie je pripravené ako orákulum.

**Analytika bezpečnostných údajov v prirodzenom jazyku.** Pripravená s prístupmi len na čítanie, limitmi dopytov, kontrolou nákladov a zoznamom povolených tabuliek. Nie je pripravená s prístupom na zápis alebo s neobmedzenými produkčnými dopytmi.

**Malé lokálne modely na citlivú klasifikáciu.** Pripravené na úzke úlohy, ako je zhlukovanie logov, triáž DLP a zhrňovanie alertov, ktoré nesmú opustiť prostredie. Nie sú pripravené ako náhrada za všeobecného analytika.

**Úzko vymedzení ofenzívni agenti.** Pripravení na autorizované testovanie v sandboxe s definovanými pravidlami angažovanosti, bez deštruktívnych akcií a pod ľudským dohľadom. Nie sú pripravení na bezdozorné zneužívanie produkčných systémov.

**Mapovanie kontrol a príprava dôkazov.** Pripravené na priraďovanie existujúcich dôkazov k rámcom a na písanie návrhov auditných správ, pričom človek overí každé tvrdenie. Nie je pripravené na certifikáciu zhody.

## Zabezpečte samotného asistenta

Schopnosť AI v bezpečnostnom programe je zároveň systém, ktorý treba zabezpečiť. Hlavné riziká sú bežné, len majú nové názvy:

- **Podstrkávanie promptov cez telemetriu.** Logy, dokumenty, e-maily a webový obsah sú nedôveryhodným vstupom. Držte pokyny a údaje oddelene a nikdy nedovoľte, aby načítaný text udeľoval oprávnenia alebo určoval správanie nástrojov.
- **Príliš široké prihlasovacie údaje agenta.** Agent, ktorý môže čítať všetko a zapisovať kamkoľvek, mení chybu v prompte na incident. Používajte vyhradené servisné identity, najmenšie oprávnenia a krátkodobé tokeny.
- **Dodávateľský reťazec nástrojov a modelov.** Každý model, konektor a plugin je závislosť. Pripínajte verzie, overujte zdroje a zaznamenávajte, čo sa zmenilo.
- **Únik údajov cez prompty a logy.** Maskujte citlivé polia, obmedzte uchovávanie a na cestu AI uplatňujte rovnakú politiku odchádzajúcej komunikácie ako na akékoľvek iné odchádzajúce spojenie.
- **Drift hodnotenia.** Keď sa zmení model, prompt, nástroje alebo zdroje načítania, znova otestujte prípady zneužitia. Predtým bezpečná konfigurácia nie je bezpečná navždy.

Tieto kontroly nie sú exotické. Sú to rovnaké princípy, ktoré sa už uplatňujú na produkčné systémy, rozšírené o komponent, ktorý číta prirodzený jazyk a volá nástroje.

## Čo merať

Presnosť modelu je slabým ukazovateľom bezpečnostnej hodnoty. Merajte pracovný postup:

- Čas od alertu po správne rozhodnutie.
- Percento alertov obohatených automaticky a vzorkovaných na kontrolu kvality.
- Miera falošných poplachov voči známej dobrej základni.
- Čas na detekciu novej techniky po tom, čo príde spravodajská informácia o hrozbách.
- Počet vynútených zmien, ktoré boli vrátené späť.
- Náklady na jeden vyšetrený alert vrátane inferencie a inžinierskeho času.
- Ako často analytik prepíše rozhodnutie modelu a či bol jeho zásah správny.

Posledný ukazovateľ je najúprimnejší. Systém, ktorý analytici potichu ignorujú, zlyhal bez ohľadu na výsledky v benchmarkoch.

## Cesta k zavedeniu

1. **Najprv napravte základy.** Inventár aktív, identity, centralizované logovanie, zálohy, záplatovanie a otestovaná cesta obnovy. AI nedokáže nahradiť chýbajúcu telemetriu.
2. **Pomáhajte len na čítanie.** Začnite obohacovaním, zhrňovaním, písaním návrhov dopytov a dokumentáciou. Udržujte človeka v slučke a kontrolujte kvalitu výstupu na vzorkách.
3. **Automatizujte vratné kroky.** Smerovanie tiketov, deduplikáciu, zber dôkazov a návrhy správ. Pre všetko, čo mení prístup alebo dostupnosť, vyžadujte schválenie.
4. **Povoľte úzku autonómiu.** Iba v ohraničených, pozorovateľných a vratných oblastiach s cestou späť a určeným vlastníkom. Obohatenie zo sandboxu malvéru alebo potlačenie duplicitných alertov sú lepšími prvými kandidátmi ako izolácia hostiteľa.

Každá etapa potrebuje kritérium na postúpenie ďalej a plán návratu. Ak model zmizne, bezpečnostné kontroly musia stále fungovať.

## Časť, ktorá sa nemení

Útočníci majú tie isté modely. Dokážu rýchlejšie písať phishing, generovať varianty malvéru, mapovať obranu a automatizovať prieskum. Výhoda neprichádza z lepšieho modelu. Prichádza z lepších údajov, prísnejších oprávnení, rýchlejšej spätnej väzby a disciplíny udržať závažné akcie pod ľudskou kontrolou.

Nové prístupy sú skutočné, ale úzke. Víťazná stratégia je nevzhľadná: instrumentujte prostredie, obmedzte nástroje, merajte rozhodnutia namiesto ukážok a nechajte AI skrátiť cestu od signálu k pochopeniu, kým deterministické systémy ďalej robia to, v čom boli vždy lepšie.
