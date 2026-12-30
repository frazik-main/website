---
title: "AI proti AI na okraji siete: realistický návrh lokálneho obranného zariadenia"
date: 2026-11-09 09:00:00
description: "Čo dokáže lokálny firewall s podporou AI realisticky robiť, kam patrí model a ako zabrániť tomu, aby sa domáci sieťový obranca stal ďalším útočným povrchom."
tags: AI security, network security, local AI, threat detection, home lab
categories: Cybersecurity
lang: sk
translationKey: ai-vs-ai-local-defensive-appliance
---

Spojenie „AI proti AI“ je užitočná skratka pre ďalšiu fázu ochrany siete, ale zlé návrhové zadanie. Naznačuje symetrický súboj autonómnych modelov. Skutočné siete sú menej filmové. Útočníci používajú automatizáciu na skenovanie, zneužívanie a pivotovanie. Obrancovia používajú automatizáciu na filtrovanie, koreláciu a vysvetľovanie. Otázkou nie je, či model dokáže poraziť iný model. Ide o to, kde môže model skrátiť cestu od signálu k rozhodnutiu bez toho, aby sa sám stal súčasťou útočného povrchu.

Táto otázka je konkrétna, keď je obrancom malé zariadenie v domácnosti alebo domácej kancelárii. Musí smerovať prevádzku, vynucovať politiky, prežiť aktualizácie a zostať zrozumiteľné pre svojho vlastníka. Lokálny jazykový model môže pomôcť s poslednou časťou. Prvé tri nahradiť nedokáže.

## Prečo lokálne

Domáce siete miešajú pracovné notebooky, telefóny, kamery, inteligentné zámky a ovládanie kúrenia na jednej plochej sieti. Lokálne zariadenie dokáže oddeliť dôveryhodné, hosťovské a IoT zariadenia bez inštalácie agentov. Dokáže predvolene odmietať prichádzajúce spojenia, filtrovať DNS a sledovať, ktoré zariadenia komunikujú s akými názvami a adresami.

Udržať túto telemetriu lokálne je architektonická voľba, nie len preferencia súkromia. Obranca závislý od cloudu vytvára novú hranicu dôvery: dodávateľ vidí vzorce domácej prevádzky, internetové pripojenie sa stáva časťou riadiacej cesty a výpadok sa mení na slepé miesto. Lokálna inferencia tieto závislosti odstraňuje, ale iba vtedy, ak je zariadenie navrhnuté ako bezpečnostný produkt, nie ako ukážka s Ethernetovým portom.

Lokálne neznamená bezpečné. Zariadenie v strede siete je vysoko hodnotný cieľ. Potrebuje podpísané aktualizácie, minimálnu prevádzkovú stopu služieb, šifrovanie disku, secure boot, kde je dostupný, a rozhranie správy, ktoré nie je vystavené sieti, ktorú chráni.

## Čo má robiť

Vierohodný lokálny obranca má štyri úlohy a model patrí len do jednej z nich:

1. **Smerovať a vynucovať.** Pravidlá firewallu, NAT, DHCP, DNS, VLAN a predvolené odmietanie prichádzajúcich spojení.
2. **Pozorovať.** Zbierať záznamy o tokoch, DNS dopyty a udalosti detekcie narušenia. Šifrované dáta zostávajú nepriehľadné; tento limit uveďte, namiesto toho, aby ste ho potichu obchádzali.
3. **Korelovať.** Pomocou deterministických pravidiel zoskupujte súvisiace udalosti. Zariadenie, ktoré kontaktuje novú doménu, otvára nezvyčajný port a opakovane zlyháva pri autentifikácii, je zaujímavejšie ako ktorákoľvek jednotlivá udalosť.
4. **Vysvetľovať.** Dovoľte lokálnemu modelu zhrnúť dôkazy, zoradiť ich a navrhnúť ďalšie kroky v jazyku, ktorému vlastník rozumie.

Model nie je firewall. Neotvára porty, nemení trasy ani neblokuje adresy. Sedí v konzole analytika, kde sú jeho chyby viditeľné a vratné.

## Model držte mimo vynucovania

- **Politika je deterministická.** Pravidlá firewallu, segmentácia a blokovacie zoznamy sú testované, verzované a auditované.
- **Výstup modelu je len odporúčanie.** Dostáva ohraničené zhrnutie udalostí, nie surové zachytené dáta ani prihlasovacie údaje, a jeho odpoveď sa validuje proti schéme.
- **Akcie vyžadujú schválenie.** Blokovanie zariadenia alebo zmena pravidla je ľudské rozhodnutie.
- **Brána funguje aj bez modelu.** Ak inferencia zlyhá, smerovanie a vynucovanie pokračujú.
- **Telemetria je nedôveryhodná.** Názvy zariadení, DNS menovky, URL adresy a polia logov môžu obsahovať text útočníka. Model ich musí považovať za údaje, nikdy za pokyny.

## Ťažké problémy

**Šifrovaná prevádzka.** TLS 1.3 a QUIC sú predvolené. Zariadenie vidí metadáta spojenia, DNS, v mnohých prípadoch SNI a objem dát, ale nie obsah. Kontrola obsahu vyžaduje dôveryhodný certifikát na každom zariadení a vážny kompromis v súkromí.

**Falošné poplachy.** Domáce siete produkujú neškodné zvláštnosti: notebooky sa prebúdzajú, kamery sa aktualizujú, konzoly otvárajú porty. Systém upozornení, ktorý príliš často kričí „vlk“, naučí svojho vlastníka ho ignorovať.

**Súťaž o zdroje.** Smerovanie je citlivé na latenciu. Inferencia nesmie vyhladovať dátovú rovinu, čo znamená malý kvantizovaný model, ohraničený kontext a plánovanie na pozadí.

**Dodávateľský reťazec a údržba.** Modely, podpisy a aktualizácie operačného systému sú všetky cesty dodávateľského reťazca. Podpísané artefakty, postupné zavádzanie a otestovaný návrat sú dôležitejšie ako ďalšie detekčné pravidlo.

**Fyzický prístup.** Domáce zariadenie sa dá zdvihnúť alebo resetovať. Šifrovanie disku, secure boot, dôkazy o manipulácii a zdokumentovaný postup obnovy sú súčasťou modelu hrozieb.

## Architektúra a hodnotenie

Oddeľte štyri roviny: dátovú (brána, prepínanie, senzory), riadiacu (mechanizmus politík, podpísaná konfigurácia, návrat), analytickú (úložisko udalostí, korelácia, runtime modelu) a správu (lokálne UI a kanál aktualizácií na vyhradenej sieti). Runtime modelu nemôže meniť riadiacu rovinu. Číta kurátorované zobrazenie udalostí a zapisuje štruktúrované zhrnutie.

Zariadenie hodnoťte podľa rozhodnutí, nie podľa alertov: miera falošných poplachov na známej dobrej základni, čas do správneho vysvetlenia, ako často sú zhrnutia hodnotené ako presné a vykonateľné, koľko vynútených zmien bolo vrátených späť a režijné náklady na CPU, pamäť a latenciu. Red-teamujte celý systém, nielen model.

Začnite niekoľko týždňov len na čítanie. Zmapujte zariadenia, vytvorte východiskový stav a porovnávajte zhrnutia modelu s ľudskou analýzou. Potom vynucujte malý súbor pravidiel s vysokou mierou istoty s jasnou cestou späť a určeným vlastníkom.

„AI proti AI“ opisuje tlak, ktorý automatizácia vytvára na obrancov. Nemalo by sľubovať, že model bude viesť vojnu v mene vlastníka. Realistický cieľ je užší: skrátiť cestu od signálu k pochopeniu, udržať vynucovanie deterministické a nechať človeka zodpovedného za rozhodujúce kroky.
