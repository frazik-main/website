---
title: "Zabezpečenie súkromných systémov LLM a RAG: hranice skôr ako prompty"
date: 2026-10-06 09:30:00
description: "Bezpečnostne orientovaný kontrolný zoznam pre návrh súkromných aplikácií LLM: retrievalové pipeline, prístup k nástrojom, citlivé údaje a hodnotenie AI."
tags: AI security, LLM, RAG, privacy
categories: Cybersecurity
lang: sk
translationKey: securing-private-llm-rag-systems
---

Prevádzka jazykového modelu lokálne môže znížiť vystavenie sa externým poskytovateľom, ale sama o sebe neurobí aplikáciu AI bezpečnou. Súkromné nasadenie má stále používateľov, dokumenty, oprávnenia, softvérové závislosti, logy, sieťové cesty a administratívne rozhrania, ktoré treba chrániť. Správnym východiskom je hranica systému – nie prompt modelu.

## Zmapujte celý tok údajov

Zdokumentujte, čo do systému vstupuje, kde sa to ukladá, ktorý model to spracúva, čo sa zaznamenáva do logov a či niektorý komponent môže odosielať údaje mimo kontrolovaného prostredia. Zahrňte služby embeddingov, vektorové databázy, zdroje na sťahovanie modelov, hodnotiace nástroje a zálohy.

Klasifikujte informácie, ktoré systém môže načítať. Ak majú záznamy rôznych vlastníkov alebo úrovne citlivosti, zakódte tento rozdiel do dátového modelu a návrhu riadenia prístupu. Jediný zdieľaný index, ktorý sa spolieha na to, že model si pamätá, kto smie vidieť ktoré dokumenty, nie je autorizačnou hranicou.

## Vynucujte autorizáciu mimo modelu

Používateľov autentifikujte cez zavedený systém identít organizácie, kde je to praktické. Oprávnenia na dokumenty a akcie uplatňujte v dôveryhodnom aplikačnom kóde skôr, než sa údaje dostanú do kontextu modelu. Autorizáciu znova skontrolujte pri načítaní údajov aj pri vykonaní požadovanej akcie.

Servisné účty držte úzke, oddeľte čítací prístup od zápisu alebo administratívnych možností a chráňte koncové body modelu a rozhrania správy pred neúmyselným sieťovým prístupom. Pokyn v prompte ako „ne prezrádzaj dôverný materiál“ je užitočná rada, ale nie je mechanizmus riadenia prístupu.

## Načítaný obsah považujte za nedôveryhodný vstup

Generovanie rozšírené vyhľadávaním (RAG) vnáša dokumenty do kontextu modelu. Tieto dokumenty môžu obsahovať zastarané pokyny, zavádzajúci text alebo obsah, ktorý sa snaží model ovplyvniť. Takéto podstrkávanie promptov môže byť náhodné aj úmyselné; zmena systémového promptu sama o sebe nedokáže zaručiť, že načítaný obsah je bezpečný.

Znížte dopad pomocou viacvrstvových kontrol:

- Označte a ohraničte indexovaný obsah a autorizáciu uplatnite skôr, než sa výsledky načítania dostanú k modelu.
- Načítané pasáže držte jasne oddelené od dôveryhodných systémových pokynov.
- Nedovoľte, aby text nájdený v dokumente udeľoval nové oprávnenia alebo predefinoval správanie systému.
- Overujte výstupy skôr, než zobrazíte citlivé informácie alebo vyvoláte následné akcie.
- Pri operáciách s vážnymi dôsledkami vyžadujte výslovné potvrdenie a používajte nástroje zo zoznamu povolených s obmedzenými vstupmi.

Pri pracovných postupoch s vysokým dopadom uprednostňujte štruktúrované výstupy validované proti schéme a deterministické obchodné pravidlá. Model môže akciu navrhnúť; či je akcia povolená, musí rozhodnúť aplikačná logika.

## Chráňte prevádzkové prostredie

K serveru modelu a jeho okolitým službám sa správajte ako k produkčnej infraštruktúre. Používajte podporované verzie softvéru, kontrolované zdroje modelov a závislostí, logovanie prístupov, zálohy a proces záplatovania. Obmedzte, kto môže modely sťahovať alebo nahrádzať, a zaznamenávajte verzie modelov, aby sa správanie dalo po zmene vyšetriť.

Logy sú cenné pri riešení problémov a detekcii zneužitia, ale prompty a načítané pasáže môžu obsahovať citlivé informácie. Definujte, čo sa zaznamenáva, kto k tomu má prístup a ako dlho sa to uchováva. Maskujte alebo nezískavajte údaje, ktoré nie sú potrebné. Rovnakú obozretnosť uplatnite na telemetriu, stopy a hodnotiace datasety.

Súkromné nasadenie potrebuje aj politiku odchádzajúcej sieťovej komunikácie. Určte, ktoré komponenty skutočne potrebujú externý prístup, ostatné obmedzte a sledujte zmeny. „On premises“ opisuje umiestnenie; nezaručuje izoláciu ani nebráni úniku údajov.

## Hodnoťte správanie, nielen kvalitu modelu

Aplikáciu testujte s realistickými rolami používateľov, oprávneniami na údaje a prípadmi zlyhania. Zahrňte pokusy získať dokumenty mimo prístupu používateľa, škodlivé alebo konfliktné pokyny v indexovanom obsahu, neočakávané argumenty nástrojov a požiadavky, ktoré by mali byť odmietnuté. Testy spustite znova, keď sa zmenia prompty, modely, nastavenia načítania alebo konektory.

AI môže pomôcť generovať varianty testov a zhrňovať výsledky hodnotenia, nemala by však byť jediným sudcom vlastnej bezpečnosti. Testy so známou odpoveďou, kontroly autorizácie a deterministické vynucovanie politík držte nezávislé od skórovania generovaného modelom. Ľudská kontrola zostáva dôležitá pri nejasných prípadoch alebo prípadoch s vysokým dopadom.

## Praktický kontrolný zoznam pred vydaním

Pred interným pilotom overte, že:

1. Toky údajov, hranice dôvery a externé spojenia sú zdokumentované.
2. Načítavanie a používanie nástrojov vynucujú autorizáciu v aplikačnom kóde.
3. Citlivé informácie sa zbytočne neuchovávajú v logoch ani v hodnotiacich súboroch.
4. Model, závislosti a administratívny prístup majú určených vlastníkov.
5. Prípady zneužitia a scenáre prístupu podľa rolí boli otestované.
6. Používatelia poznajú limity systému a vedia nahlásiť neočakávané správanie.

Súkromne nasadený LLM môže byť rozumnou voľbou návrhu na kontrolu údajov, ale súkromie je iba jednou vlastnosťou nasadenia, nie kompletnou bezpečnostnou stratégiou. Zabezpečte okolitý systém, obmedzte, k čomu má model prístup a čo môže robiť, a udržujte kontroly, ktoré nezávisia od toho, že sa model bude správať bezchybne.
