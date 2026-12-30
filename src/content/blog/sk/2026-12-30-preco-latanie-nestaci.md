---
title: "Prečo samotné záplaty nestačia: navrhovanie systémov s predpokladom narušenia a Zero Trust"
date: 2026-12-30 09:00:00
description: "Prechod od myslenia hradu s vodnou priekopou k zmenšovaniu dosahu incidentu, segmentácii siete a riadeniu prístupu založenému na identite."
tags: cybersecurity strategy, network security, application security, devsecops
categories: Cybersecurity
lang: sk
translationKey: assume-breach-zero-trust
---

Záplaty sú nevyhnutné. Považovať ich za kompletnú bezpečnostnú stratégiu však nestačí. Starý model predpokladá tvrdú vonkajšiu škrupinu – firewally, dobre záplatovaný perimeter a pozorných zamestnancov –, ktorá udrží útočníkov vonku. Vnútri tejto škrupiny sú systémy často ponechané široko otvorené, pretože všetko interné sa považuje za dôveryhodné.

Tento predpoklad neprežil stret s realitou. Otázkou už nie je, či sa niekto dokáže dostať dnu. Je to, čo sa stane so zvyškom prostredia, keď sa mu to podarí.

## Mýtus o nedobytnom hrade

Bezpečnosť hradu s vodnou priekopou zlyháva z troch praktických dôvodov.

Po prvé, exploity nultého dňa existujú skôr, než existujú záplaty. Útočník, ktorý nájde novú chybu, ju môže využiť, kým dodávateľ ešte píše opravu a prevádzka ešte plánuje údržbové okno.

Po druhé, mnohé prieniky nepotrebujú vôbec softvérovú chybu. Phishing, opakovane použité heslá, ukradnuté relačné tokeny a uniknuté API kľúče umožňujú útočníkovi prihlásiť sa ako legitímny používateľ. Perfektne záplatovaný server stále udelí prístup komukoľvek s platnými prihlasovacími údajmi.

Po tretie, produkčné systémy sa nedajú vždy reštartovať na povel. Staršie aplikácie, stroje na výrobných linkách, klinické systémy a interné nástroje často bežia s dlhými zmenovými oknami, bez podpory dodávateľa alebo s obchodným prípadom, ktorý toleruje riziko dlhšie, než by bezpečnostnému tímu bolo po vôli.

Nič z toho nerobí záplatovanie zbytočným. Robí ho neúplným. Posunom je prestať sa snažiť zabrániť každému vstupu a začať navrhovať systémy podľa toho, čo sa stane po tom, ako sa jeden podarí: **obmedziť dosah incidentu**.

## Systémové myslenie: predpoklad narušenia a dobytok namiesto miláčikov

**Predpoklad narušenia** znamená navrhovať každý server, kontajner, identitu a sieťový segment tak, ako keby bol útočník už v prostredí. Neznamená to paranoidiu ani nekonečné kontrolné zoznamy. Znamená to položiť si pri návrhu konkrétnu otázku: ak je tento komponent kompromitovaný, k čomu sa môže dostať ďalej?

### Segmentácia siete: protipožiarne steny vnútri budovy

Plochá interná sieť mení jeden infikovaný notebook na cestu k databázam, rozhraniam správy a zálohám. Segmentácia túto cestu rozdeľuje na menšie, kontrolované kroky. VLAN oddelujú dôveryhodné zariadenia, hosťovské zariadenia a IoT. Interné firewally obmedzujú prevádzku medzi aplikačnými vrstvami namiesto toho, aby dovoľovali každému internému hostiteľovi komunikovať s každým iným. Mikrosegmentácia ide ďalej a viaže politiku na úlohy alebo identity, nie iba na rozsahy IP adries.

Cieľom nie je vytvoriť bludisko, ktoré nedokáže nikto prevádzkovať. Cieľom je urobiť laterálny pohyb drahým a viditeľným. Pracovná stanica by nemala mať priamy prístup k databáze. Webový frontend by nemal mať prístup k záložnému úložisku. Administratívne rozhranie by nemalo byť vystavené tej istej sieti ako používatelia, ktorým slúži.

### Nemenná infraštruktúra: dobytok, nie domáci miláčikovia

Dlho žijúce servery, ktoré sa záplatujú ručne, s námahou sa prevádzajú cez upgrady a považujú sa za nenahraditeľné, sa ťažko zabezpečujú, pretože každá zmena je riskantná a každú anomáliu je ťažké odlíšiť od odklonu konfigurácie.

K serverom sa správajte ako k dobytku, nie ako k domácim miláčikom. Budujte obrazy a konfiguráciu z kódu, držte pipeline, ktorá ich vytvára, pod správou verzií a nahradenie urobte rutinou. Keď je inštancia zastaraná, zle nakonfigurovaná alebo podozrivá, zničte ju a vytvorte čistú z toho istého reprodukovateľného zdroja. Záplatovanie stále záleží, ale stáva sa vlastnosťou buildovacej pipeline, nie hrdinským manuálnym výkonom.

Vyžaduje to disciplínu: konfigurácia musí skutočne byť v kóde, stav musí žiť mimo inštancie a tajné údaje musia mať kontrolovanú cestu doručenia. Pri správnom prevedení to mení reakciu na incident z výmeny krehkého artefaktu na výmenu jednorazového.

## Prístupové myslenie: identita je nový perimeter

Keď má útočník platné prihlasovacie údaje, na umiestnení v sieti záleží menej ako na tom, čo smie daná identita robiť. To robí z identity najdôležitejšiu riadiacu rovinu systému.

### Princíp najmenších oprávnení

Používatelia, aplikácie a služby by mali dostať len oprávnenia potrebné na úlohu, ktorá je pred nimi. To znamená žiadne plošné `sudo`, žiadne trvalé roly správcu a žiadny zdieľaný servisný účet s právom čítať a zapisovať všetko. Začnite od odmietnutia a udeľte konkrétne schopnosti, ideálne s krátkou dobou platnosti a jasným vlastníkom.

Najmenšie oprávnenia sa netýkajú len používateľov. Aplikácia by sa nemala pripájať k databáze s právami vlastníka schémy, ak potrebuje čítať iba jednu tabuľku. CI úloha by nemala môcť meniť produkčnú infraštruktúru, ak iba builduje artefakty. Agent AI by nemal prevziať prihlasovacie údaje len preto, že ich vývojár mal vo svojom termináli.

### Prístup just-in-time

Trvalé oprávnenia sú trvalou záťažou. Prístup just-in-time ich odstraňuje: človek požiada o zvýšený prístup, keď má konkrétnu úlohu, dostane ho na krátke časové okno a po ňom ho automaticky stratí. Schválenie, obchodné zdôvodnenie a auditná stopa robia výnimku viditeľnou, namiesto toho, aby sa stala normou.

JIT nie je náhradou za najmenšie oprávnenia; je to spôsob, ako najmenšie oprávnenia fungujú v praxi, keď ľudia občas potrebujú viac. Cieľom je, aby predvoleným stavom bol „žiadny prístup“ a výnimka bola dočasná, priraditeľná a kontrolovateľná.

### Oddelenie povinností

Akcie s vysokým dopadom si zaslúžia viac ako jeden pár očí. Produkčné nasadenia, zmeny firewallu, zmeny oprávnení a mazanie záloh by mali vyžadovať dve schválenia alebo samostatné účty na prípravu a vykonanie. Oddelenie povinností nie je vyhlásením nedôvery voči jednotlivcovi. Je to poistka proti kompromitovaným účtom, unáhleným chybám a riziku insidera.

## Kybernetická odolnosť: prežiť zásah

Predpoklad narušenia neznamená vzdať sa prevencie. Znamená uznať, že obmedzenie šírenia a obnova sú súčasťou návrhu.

**Obmedzenie šírenia nad dokonalosťou.** Centralizovaný zber logov, detekcia a reakcia na koncových zariadeniach a upozornenia, ktoré niekto skutočne číta, sú dôležitejšie ako skóre zraniteľnosti, ktoré dobre vyzerá na prezentácii. Rýchla detekcia a schopnosť izolovať hostiteľa alebo zrušiť reláciu dokážu premeniť prienik na incident namiesto katastrofy. Cestu izolácie navrhnite skôr, než ju budete potrebovať, a otestujte, že funguje bez spoliehania sa na kompromitovaný systém.

**Nemenné zálohy.** Ransomware nešifruje iba produkčné údaje. Zameriava sa na zálohy, snímky a konzoly správy práve preto, že obnova je to, čo mení výpadok na zvládnuteľnú udalosť. Uchovajte aspoň jednu kópiu offline alebo chránenú proti zápisu, so samostatnými prihlasovacími údajmi a otestovaným procesom obnovy. Záloha, ktorú útočník s právami správcu dokáže zmazať, nie je plán obnovy.

## Praktické zistenia

Kontrolný zoznam na začiatok, nie osvedčenie o zhode:

- [ ] **Audit trvalých oprávnení:** odstráňte trvalé práva správcu a root, kde ich každodenná práca nevyžaduje.
- [ ] **Segmentujte kritické aktíva:** izolujte databázy, rozhrania správy a záložné servery do samostatných VLAN alebo podsietí.
- [ ] **Automatizujte prebudovanie:** smerujte k infraštruktúre ako kódu, aby sa kompromitované alebo zastarané systémy dali rýchlo nahradiť namiesto spoliehania sa iba na záplaty na mieste.
- [ ] **Overte nemennosť záloh:** potvrďte, že útočník s prihlasovacími údajmi správcu nemôže zmazať ani zašifrovať vaše obnovovacie kópie.
- [ ] **Otestujte cestu izolácie:** nacvičte izoláciu hostiteľa, zrušenie relácie a obnovu služby skôr, než vás incident prinúti improvizovať.
- [ ] **Výnimky robte dočasnými:** každému zvýšenému oprávneniu dajte vlastníka, dôvod a dátum vypršania.

Záplatovanie zostáva súčasťou práce. Jednoducho nie je celou prácou. Systémy navrhnuté s predpokladom narušenia počítajú s tým, že prihlasovacie údaje uniknú, záplata príde neskoro a používateľ klikne na nesprávny odkaz. Sú postavené tak, aby žiadna z týchto udalostí okamžite nevystavila všetko ostatné. Cieľom nie je dokonalá stena. Je to systém, v ktorom jedno zlyhanie zostáva malé, viditeľné a obnoviteľné.
