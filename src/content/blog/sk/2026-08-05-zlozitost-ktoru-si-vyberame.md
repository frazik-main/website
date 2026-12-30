---
title: "Zložitosť, ktorú si vyberáme"
date: 2026-08-05
description: "AI nám môže pomôcť napísať viac softvéru, ale našou skutočnou príležitosťou je urobiť softvér jednoduchším na pochopenie, overenie a vlastnenie."
tags: software-engineering, artificial-intelligence, large-language-models, software-complexity, testing, refactoring
categories: software-engineering, artificial-intelligence
lang: sk
translationKey: the-complexity-we-choose
---

Súčasnou premisou vývoja softvéru je maximalizácia tokenov. Viac tokenov znamená viac kódu, viac vygenerovaného výstupu a viac funkcií dodaných za kratší čas. Predpokladom je, že ak systém AI dokáže vyprodukovať desaťkrát viac kódu, budeme desaťkrát produktívnejší.

Tento predpoklad ignoruje účet, ktorý príde neskôr.

Kód nie je hodnotný preto, že existuje. Je hodnotný preto, že ľudia mu rozumejú, vedia ho meniť, prevádzkovať a vkladajú doň dôveru. Keď je kód ťažšie čítať ako problém, ktorý rieši, každá budúca zmena je drahšia. Tím trávi čas rekonštruovaním zámeru namiesto dodávania hodnoty.

Desaťročia sme sa k tejto zložitosti správali ako k nevyhnutnej cene vývoja softvéru. Nie je vždy nevyhnutná. Často je jednoducho nahromadeným výsledkom rozhodnutí, na ktoré nemal nikto čas sa pozrieť znova.

## Strop tokenov nie je skutočným stropom

Veľké jazykové modely znížili náklady na tvorbu kódu na extrémne nízku úroveň. Vývojár opíše funkciu a za pár sekúnd dostane vierohodnú implementáciu. Agent môže preskúmať repozitár, upraviť niekoľko súborov a navrhnúť pull request skôr, než človek stihne otvoriť editor.

To je silné, ale mení to podobu problému. Vzácny zdroj už nie je len písanie. Je to porozumenie.

Vygenerovaný kód ešte stále treba prečítať. Jeho predpoklady treba overiť. Jeho spôsoby zlyhania treba pochopiť. Niekto musí vedieť, či zmena patrí do doménovej vrstvy, adaptérnej vrstvy alebo nikam. Niekto ho musí o druhej ráno ladiť.

Ak používame AI len na generovanie väčšieho množstva kódu, optimalizujeme lacnú časť práce a zároveň zväčšujeme tú drahú. Repozitár rastie, graf závislostí je hustejší a počet možných interakcií sa zvyšuje. Systém sa môže skompilovať a prejsť úzkou sadou testov, pričom sa stáva postupne menej zrozumiteľným.

Viac tokenov nie je to isté ako viac porozumenia.

## Kto vlastní softvér, ktorý napísal model?

Pod príbehom o produktivite sa skrýva ďalšia otázka: vlastníctvo.

Ak systém AI napíše interný softvér spoločnosti, kto ho vlastní? Praktickú odpoveď zvyčajne určujú pracovné zmluvy, zmluvy s dodávateľmi, platné právo autorských práv a miera ľudského autorstva. Poskytovateľ modelu sa automaticky nestáva vlastníkom každého programu, ktorý jeho model vygeneruje.

Právne vlastníctvo je však len časťou otázky. Spoločnosť môže vlastniť repozitár a pritom stratiť efektívne vlastníctvo systému, ak ho nikto vnútri nedokáže vysvetliť. Ak organizácia nedokáže bezpečne upraviť, nahradiť ani prevádzkovať interný nástroj bez závislosti na konkrétnom modeli alebo dodávateľovi, má kontrolu len na papieri, nie v praxi.

Toto je dôležitejšia forma vlastníctva: schopnosť porozumieť tomu, od čoho závisíte, a meniť to.

Poskytovatelia modelov môžu softvér ovplyvňovať nepriamo. Kontrolujú model, jeho aktualizácie, dostupnosť, podmienky používania a niekedy aj okolité nástroje, ktoré robia agenta efektívnym. Tím, ktorý prijme vygenerovaný kód bez zachovania jeho zdôvodnenia, testov a architektonických hraníc, sa môže stať závislým od systému, ktorý nevlastní.

Odpoveďou nie je odmietnuť AI. Odpoveďou je urobiť výstup zrozumiteľným a prenosným. Spoločnosť by mala vedieť vysvetliť svoj softvér bez odkazovania na súkromné uvažovanie modelu. Mala by vedieť zmeniť model bez prepísania systému. Mala by vlastniť rozhodnutia, testy, prevádzkové znalosti a obmedzenia, ktoré robia kód bezpečným.

## Zložitosť je problémom aj pre AI

Najmenej diskutovanou príležitosťou generatívnej AI nie je generovanie softvéru. Je to znižovanie zložitosti softvéru.

Systém AI funguje lepšie, keď má spracovať menej irelevantného kontextu. Malý modul s výslovnými hranicami sa pre model ľahšie chápe ako obrovská služba, v ktorej sú zmiešané obchodné pravidlá, trvalé ukladanie, sieťová komunikácia a formátovanie. Jasné názvy sú lepšie prompty ako komentáre opisujúce náhodné správanie. Úzke rozhranie je lepšou zmluvou ako konvencia rozprestretá cez dvadsať súborov.

Softvér, ktorý sa číta ako kniha, pomáha ľuďom aj strojom. Má začiatok, jasnú postupnosť rozhodnutí a zrozumiteľný koniec. Jeho abstrakcie si svoju existenciu zaslúžia. Jeho tok údajov sa dá sledovať bez toho, aby ste celý repozitár držali v pracovnej pamäti.

Toto nie je argument za zjednodušený softvér. Zložité domény zostanú zložité. Cieľom nie je predstierať, že náročné obchodné pravidlo je jednoduché. Cieľom je zabrániť tomu, aby náhodná zložitosť zakrývala tú podstatnú.

AI môže pomôcť s touto prácou:

- identifikovať duplicitnú logiku a konfliktné pravidlá;
- mapovať závislosti a odhaľovať zbytočné prepojenia;
- nájsť mŕtvy kód, zastarané abstrakcie a nepoužívanú konfiguráciu;
- navrhovať menšie moduly a bezpečnejšie hranice;
- zhrnúť správanie pred refaktorovaním;
- generovať charakterizačné testy pre starší kód;
- porovnať implementáciu s dokumentovanými doménovými pravidlami;
- odhaliť, keď nová funkcia pridáva druhý spôsob, ako robiť niečo, čo systém už vie.

Sú to vysoko hodnotné spôsoby využitia, pretože znižujú množstvo kontextu potrebného pre každú budúcu zmenu. Refaktorovanie nie je len estetické zlepšenie. Je to zníženie nákladov na každú nasledujúcu interakciu človeka aj AI.

## Nebojte sa celosystémových refaktorov

Väčšina tímov vie, kde ich softvér bolí. Existuje trieda s príliš mnohými zodpovednosťami, API s protichodnými konvenciami, pracovný postup, ktorý dokáže zmeniť len jeden človek, alebo služba, ktorej správanie je rozptýlené medzi konfiguráciou a vedľajšími účinkami.

Tímy sa často celosystémovému refaktorovaniu vyhýbajú, pretože sa im zdá príliš riskantné. Výsledkom je séria lokálnych úprav, ktoré zachovávajú pôvodný problém a pridávajú okolo neho nové výnimky.

Odpoveďou nie je refaktorovať bezhlavo. Je to refaktorovať s dôkazmi.

Začnite opisom správania, ktoré sa nesmie zmeniť. Zachyťte ho testami, pozorovaniami z produkcie, kontrolami zmlúv alebo starostlivo vybranými príkladmi. Potom vytvorte šev, presúvajte vždy len jednu zodpovednosť a udržujte systém počas celej transformácie spustiteľný. Používajte nástroje, ktoré robia zmenu viditeľnou: grafy závislostí, chyby kompilátora, statickú analýzu, metriky a kontrolu.

Rozsiahly refaktor môže byť bezpečnejší ako nekonečná lokálna práca, keď je zdrojom rizika existujúci návrh. Hranica, cez ktorú je dnes bolestivé prejsť, sa nestane ľahšou len preto, že sme za ňu pridali ďalšiu funkciu.

Mali by sme byť ochotní zjednodušovať najmä kód, ktorý sa často mení. Zložitosť stabilného kódu je niekedy tolerovateľná. Zložitosť na ústrednej, vyvíjajúcej sa ceste je daň účtovaná pri každom vydaní.

## Chráňte softvér testami

Čitateľný kód je cieľ. Spätná väzba je spôsob, ako sa tam dostaneme bezpečne.

Unit testy chránia lokálne pravidlá a robia malé dizajnové zmeny lacnými. Integračné a kontraktné testy chránia hranice medzi komponentmi. Scenáre Gherkin môžu vyjadriť dôležité obchodné správanie jazykom, ktorý môžu spolu skontrolovať produktový tím, QA a inžinierstvo. Prieskumné QA zachytí prekvapivé interakcie, ktoré žiadna formálna sada testov nepredpokladala.

Metriky kvality poskytujú ďalší pohľad. Pokrytie testami môže odhaliť neskontrolovaný kód, hoci vysoké percento samo o sebe nedokazuje užitočné správanie. Mutacné testovanie kladie ťažšiu otázku: ak sa implementácia úmyselne zmení, všimnú si to testy? Statická analýza dokáže vynucovať architektonické pravidlá. Kontroly výkonu, spoľahlivosti, prístupnosti a bezpečnosti sa môžu stať súčasťou definície dokončenia namiesto núdzovej fázy na konci.

Žiadny z týchto nástrojov nestačí sám o sebe. Spoločne vytvárajú záchrannú sieť, ktorá umožňuje inžinierom vylepšovať štruktúru bez hádania, či neporušili správanie.

Táto záchranná sieť je ešte dôležitejšia, keď kód píše AI. Model dokáže vygenerovať sebavedomú implementáciu, ktorá je lokálne vierohodná a globálne nesprávna. Testy menia repozitár na spustiteľnú špecifikáciu. Dávajú agentovi spôsob, ako spoznať hranice systému bez toho, aby celú kódovú základňu spotreboval ako kontext.

Najsilnejší pracovný postup s podporou AI preto nie je:

> Vypýtať si kód, prijať kód, zopakovať.

Je to:

> Opísať zámer, urobiť správanie pozorovateľným, zjednodušiť návrh, vygenerovať cielenú zmenu a nechať ju nezávislé kontroly spochybniť.

## Iná definícia produktivity

Mali by sme merať viac než zmenené riadky, spotrebované tokeny alebo uzavreté tikety. Užitočné signály zahŕňajú:

- ako dlho trvá novému inžinierovi urobiť bezpečnú zmenu;
- koľko zo systému musí vývojár pochopiť, aby upravil jedno pravidlo;
- ako často zmeny vyžadujú nesúvisiace úpravy;
- ako rýchlo sa dá diagnostikovať zlyhané nasadenie;
- koľko duplicitného správania existuje;
- či testy odhalia zmysluplné regresie;
- či tím dokáže nahradiť model alebo dodávateľa bez straty svojich inžinierskych znalostí.

Tieto merania odmeňujú softvér, ktorý zostáva čitateľný. Odmeňujú aj inžiniersku prácu, ktorú je ľahké odložiť a drahé ignorovať.

Budúcnosť môže obsahovať oveľa viac kódu vygenerovaného AI. Táto budúcnosť nevyžaduje, aby sme prijali oveľa viac zložitosti. Naopak, dáva nám dôvod žiadať menej. Ak stroje dokážu rýchlo produkovať kód, ľudia môžu venovať viac času rozhodovaniu, čo má existovať, zjednodušovaniu toho, čo už existuje, a budovaniu obmedzení, ktoré udržujú čestnosť ľudí aj strojov.

Výhrou nie je najväčšia kódová základňa, akú dokážeme vygenerovať. Je to softvér, ktorý sa dá čítať ako kniha, overiť ako tvrdenie a meniť bez strachu.

Konečne máme nástroje, ktoré nám môžu pomôcť dosiahnuť tento štandard. Mali by sme ich používať na to, aby bol softvér menší duchom, aj keď bude väčší schopnosťami.
