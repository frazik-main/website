---
title: "AI protiv AI na ivici mreže: realan dizajn lokalnog odbrambenog uređaja"
date: 2026-11-09 09:00:00
description: "Šta lokalni firewall uz AI pomoć zaista može da radi, gde model pripada i kako zaštitnik kućne mreže da ne postane još jedna napadačka površina."
tags: AI security, network security, local AI, threat detection, home lab
categories: Cybersecurity
lang: sr
translationKey: ai-vs-ai-local-defensive-appliance
---

Izraz „AI protiv AI“ korisna je skraćenica za sledeću fazu odbrane mreže, ali je loš projektni zadatak. Sugeriše simetrično nadmetanje između autonomnih modela. Stvarne mreže su manje kinematografske. Napadači koriste automatizaciju za skeniranje, iskorišćavanje ranjivosti i lateralno kretanje. Branioci koriste automatizaciju za filtriranje, povezivanje i objašnjavanje. Pitanje nije da li model može da pobedi drugi model. Pitanje je gde model može da skrati put od signala do odluke, a da ne postane deo napadačke površine.

To pitanje je konkretno kada je branilac mali uređaj u kući ili kućnoj kancelariji. Mora da usmerava saobraćaj, sprovodi politiku, preživi ažuriranja i ostane razumljiv svom vlasniku. Lokalni jezički model može pomoći u poslednjem delu. Ne može da zameni prva tri.

## Zašto lokalno

Kućne mreže mešaju poslovne laptopove, telefone, kamere, pametne brave i kontrole grejanja na jednoj ravnoj mreži. Lokalni uređaj može da segmentira pouzdane, gostujuće i IoT uređaje bez instaliranja agenata. Može da podrazumevano odbija dolazne veze, filtrira DNS i posmatra koji uređaji razgovaraju sa kojim imenima i adresama.

Zadržavanje te telemetrije lokalno je arhitektonska odluka, a ne samo preferencija privatnosti. Branilac koji zavisi od clouda stvara novu granicu poverenja: dobavljač vidi obrasce kućnog saobraćaja, internet veza postaje deo kontrolnog puta, a prekid rada postaje slepa tačka. Lokalna inferencija uklanja te zavisnosti, ali samo ako je uređaj projektovan kao bezbednosni proizvod, a ne kao demonstracija sa Ethernet portom.

Lokalno ne znači bezbedno. Uređaj u središtu mreže je meta visoke vrednosti. Potrebna su mu potpisana ažuriranja, minimalan servisni otisak, šifrovanje diska, bezbedno pokretanje gde je dostupno i interfejs za upravljanje koji nije izložen mreži koju štiti.

## Šta treba da radi

Verodostojan lokalni branilac ima četiri posla, a model pripada samo jednom:

1. **Usmeravaj i sprovodi.** Firewall pravila, NAT, DHCP, DNS, VLAN-ovi i podrazumevano odbijanje dolaznog saobraćaja.
2. **Posmatraj.** Prikupljaj zapise tokova, DNS upite i događaje detekcije upada. Šifrovani sadržaj ostaje neproziran; navedite to ograničenje umesto da ga tiho zaobilazite.
3. **Povezuj.** Koristite deterministička pravila da grupišete povezane događaje. Uređaj koji kontaktira novi domen, otvara neobičan port i više puta ne uspeva da se autentifikuje zanimljiviji je od bilo kog pojedinačnog događaja.
4. **Objasni.** Neka lokalni model sažme dokaze, rangira ih i predloži sledeće korake jezikom koji vlasnik razume.

Model nije firewall. Ne otvara portove, ne menja rute i ne blokira adrese. Sedi u konzoli analitičara, gde su njegove greške vidljive i povratne.

## Držite model izvan sprovođenja

- **Politika je deterministička.** Firewall pravila, segmentacija i liste blokada se testiraju, verzioniraju i revidiraju.
- **Izlaz modela je savetodavan.** Dobija ograničen sažetak događaja, a ne sirove snimke ili akreditive, i njegov odgovor se validira prema šemi.
- **Akcije zahtevaju odobrenje.** Blokiranje uređaja ili promena pravila je ljudska odluka.
- **Mrežni prolaz radi bez modela.** Ako inferencija ne uspe, usmeravanje i sprovođenje se nastavljaju.
- **Telemetrija je nepouzdana.** Imena uređaja, DNS oznake, URL-ovi i polja logova mogu sadržati napadački tekst. Model ih mora tretirati kao podatke, nikada kao uputstva.

## Teški problemi

**Šifrovan saobraćaj.** TLS 1.3 i QUIC su podrazumevani. Uređaj može da vidi metapodatke veze, DNS, SNI u mnogim slučajevima i obim, ali ne i sadržaj. Pregled sadržaja zahteva pouzdan sertifikat na svakom uređaju i ozbiljan kompromis po pitanju privatnosti.

**Lažni pozitivi.** Kućne mreže proizvode bezopasne neobičnosti: laptopovi se bude, kamere se ažuriraju, konzole otvaraju portove. Sistem upozorenja koji diže lažnu uzbunu navikava vlasnika da ga ignoriše.

**Nadmetanje za resurse.** Usmeravanje je osetljivo na kašnjenje. Inferencija ne sme da izgladni podatkovnu ravan, što znači mali kvantizovani model, ograničen kontekst i planiranje u pozadini.

**Lanac snabdevanja i održavanje.** Modeli, potpisi i ažuriranja operativnog sistema su sve putevi lanca snabdevanja. Potpisani artefakti, postepena uvođenja i testirano vraćanje važniji su od još jednog detekcionog pravila.

**Fizički pristup.** Kućni uređaj može da se uzme ili resetuje. Šifrovanje diska, bezbedno pokretanje, dokazi o neovlašćenom otvaranju i dokumentovana procedura oporavka deo su modela pretnji.

## Arhitektura i evaluacija

Razdvojite četiri ravni: podatkovnu (mrežni prolaz, komutacija, senzori), kontrolnu (mehanizam politike, potpisana konfiguracija, vraćanje), analitičku (skladište događaja, korelacija, okruženje za izvršavanje modela) i upravljačku (lokalni korisnički interfejs i kanal ažuriranja na namenskoj mreži). Okruženje za izvršavanje modela ne može da menja kontrolnu ravan. Čita odabrani prikaz događaja i piše strukturisan sažetak.

Procenjujte uređaj po odlukama, a ne po upozorenjima: stopa lažnih pozitiva na poznatoj ispravnoj osnovi, vreme do ispravnog objašnjenja, koliko često se sažeci ocenjuju kao tačni i primenljivi, koliko je promena sprovođenja vraćeno i preopterećenje procesora, memorije i kašnjenja. Radite red-team testiranje celog sistema, a ne samo modela.

Počnite samo za čitanje na nekoliko nedelja. Mapirajte uređaje, uspostavite osnovno stanje i uporedite sažetke modela sa ljudskom analizom. Zatim sprovodite mali skup pravila sa visokim stepenom pouzdanosti, uz jasan put vraćanja i imenovanog vlasnika.

„AI protiv AI“ opisuje pritisak koji automatizacija vrši na branioce. Ne treba da obećava da će model voditi rat u ime vlasnika. Realan cilj je uži: skratiti put od signala do razumevanja, zadržati sprovođenje determinističkim i ostaviti čoveka odgovornog za akcije koje su važne.
