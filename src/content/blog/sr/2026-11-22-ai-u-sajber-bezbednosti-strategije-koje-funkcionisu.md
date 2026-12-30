---
title: "AI u sajber bezbednosti: strategije koje sada funkcionišu"
date: 2026-11-22 09:00:00
description: "Gde AI zaista pomaže braniocima danas, koji su novi pristupi spremni za stvarnu upotrebu i kako ih usvojiti bez predaje sprovođenja modelu."
tags: AI security, cybersecurity strategy, agentic AI, SOC, detection engineering
categories: Cybersecurity
lang: sr
translationKey: ai-in-cybersecurity-strategies
---

Većina rasprava o AI u sajber bezbednosti ljulja se između dve tvrdnje: da će modeli uskoro sami braniti mreže i da su skupo odvraćanje pažnje. Nijedna ne pomaže da se odluči šta pokrenuti u ponedeljak.

Korisno pitanje je uže. AI je skup sposobnosti koje se uklapaju na određene tačke bezbednosnog toka rada. Neke od tih tačaka sada su praktične jer modeli prate strukturisana uputstva, pozivaju alate i obrađuju dug kontekst po ceni koja čini obogaćivanje po upozorenju isplativim. Druge ostaju demonstracije sa kontrolnom tablom.

Ovo je mapa strategija: gde AI zaslužuje svoje mesto, koji su novi pristupi upotrebljivi sada i šta mora da ostane determinističko.

## Princip: modeli savetuju, sistemi sprovode

Bezbednost je lanac odluka: šta postoji, šta je izloženo, šta je normalno, šta se promenilo, šta je važno i šta treba uraditi. AI je najjači u sredini tog lanca, gde je posao čitati, sažimati, povezivati i objašnjavati. Najslabiji je na krajevima, gde se utvrđuje osnovna istina i preduzimaju nepovratne akcije.

To sugeriše trajnu podelu:

- **Deterministički sistemi utvrđuju činjenice.** Popis sredstava, identitet, konfiguracija, potpisi, mrežna politika i autorizacija sprovode se kodom i testiraju.
- **Modeli tumače te činjenice.** Sažimaju dokaze, predlažu hipoteze, sastavljaju nacrte upita i pravila i rangiraju nalaze.
- **Ljudi donose odluke sa posledicama.** Izolacija hosta, opoziv pristupa, promena firewall pravila ili prihvatanje rizika ostaju na odgovornoj osobi.

Podela je važna jer je izlaz modela verovatnosni i može biti pod uticajem njegovog ulaza. Linija loga, dokument, ime hosta ili web stranica mogu sadržati napadački tekst. Svaki dizajn u kojem nepouzdan sadržaj može uticati na sprovođenje nije AI strategija; to je novi napadački put.

## Strategija 1: Skratite put od upozorenja do dokaza, a ne od upozorenja do akcije

Skupi deo bezbednosnih operacija nije videti upozorenje. Već sastaviti dovoljno konteksta da se odluči da li je važno: koje sredstvo, koji identitet, šta se nedavno promenilo, da li je ponašanje normalno za tu referentnu grupu i šta su poslednja tri slična incidenta zaključila.

Taj posao odgovara ograničenom agentu. Dajte mu alate samo za čitanje: upit ka platformi za krajnje tačke, pretraga provajdera identiteta, pretraga sistema za tikete, dohvatanje vlasništva nad sredstvom, povlačenje ranijih incidenata. Dajte mu šemu za odgovor: vremenska linija, pogođeni entiteti, dokazi za i protiv, otvorena pitanja i preporučeni sledeći korak. Ograničite svaki alat na minimum podataka koji mu treba, nametnite ograničenje brzine i logujte svaki poziv.

Šta se promenilo: pozivanje alata i strukturisani izlazi dovoljno su pouzdani za ovaj obrazac, a inferencija je dovoljno jeftina da se pokreće po upozorenju, a ne jednom dnevno. Lokalni i kvantizovani modeli omogućavaju da telemetrija ostane unutar organizacije, iako manji model sužava zadatke koje dobro rešava. Standardizovani konektori alata, kao što su serveri Model Context Protocol (MCP), smanjuju posao integracije, ali svaki server postaje zavisnost u lancu snabdevanja sa svojim akreditivima i dozvolama.

Šta se nije promenilo: konektori su težak deo. Kvalitet podataka o sredstvima, uklanjanje duplikata, razrešavanje identiteta i definicija normalnog i dalje odlučuju da li je sažetak koristan. Agent nad lošim popisom brže proizvodi samouverene besmislice.

Zaštitna ograda je jednostavna: agent nikada ne zatvara, ne blokira i ne izoluje. On proizvodi dosije slučaja. Čovek ga vidi pre nego što se dogodi bilo šta nepovratno.

## Strategija 2: Tretirajte detekcioni sadržaj kao kod, sa AI kao mlađim autorom

Detekcijsko inženjerstvo ima pravi oblik za AI pomoć: jasan artefakt, cilj koji se može testirati i proces pregleda. Model može da sastavi nacrt Sigma pravila iz opisa incidenta, prevede ga između jezika upita, objasni koju ATT&CK tehniku pokriva i predloži koja polja će izazivati lažne pozitive.

Korisna nova praksa nije „generiši više pravila“. To je petlja oko pravila:

1. Napišite nameru detekcije običnim jezikom i povežite je sa tehnikom ili incidentom.
2. Generišite prvi nacrt.
3. Proverite sintaksu i šemu u CI-ju.
4. Ponovo pustite reprezentativnu telemetriju i proverite očekivana poklapanja.
5. Testirajte poznatu bezopasnu aktivnost na lažne pozitive.
6. Zabeležite vlasnika, izvor podataka i datum pregleda ili isteka.

Šta se promenilo: modeli su dovoljno dobri da proizvedu verodostojan prvi nacrt i objasne nepoznate jezike upita. Pipeline-i za detekciju kao kod omogućavaju da se loši nacrti automatski odbiju.

Način neuspeha je repozitorijum pravila koja niko ne razume, a svako proizvodi upozorenja koja niko ne trijažira. Model može pomoći da se napiše i podesi; ne može da obezbedi operativno vlasništvo koje pravilo čini stvarnim.

## Strategija 3: Odredite prioritete izloženosti na osnovu konteksta, a ne ocena

Upravljanje ranjivostima je preplavljeno nalazima i lišeno konteksta. CVSS ocena opisuje koliko bi defekt mogao biti loš u apstraktnom smislu. Ne kaže da li je ranjiva funkcija dostupna, da li je usluga izložena internetu, da li su podaci iza nje važni ili se eksploit koristi protiv sistema kao što su naši.

AI pomaže na tri mesta:

- Sažimanje upozorenja i smernica dobavljača u kratku, uporedivu formu.
- Praćenje putanja zavisnosti i poziva radi podrške ili osporavanja tvrdnji o dostupnosti.
- Sastavljanje nacrta plana ispravke koji poštuje vlasništvo, prozore za promene i kompenzujuće kontrole.

Šta se promenilo: modeli koji razumeju kod mogu zajedno da razmatraju repozitorijum, SBOM i definicije infrastrukture, što analizu dostupnosti čini praktičnijom za timove bez posebne grupe za bezbednost proizvoda. Agentni alati mogu da prate reference kroz datoteke umesto da se oslanjaju na jedan prompt.

Ograničenje: tvrdnja modela da je putanja nedostupna je hipoteza, a ne dokaz. Proverite je skenerom, kompajlerom, telemetrijom u vreme izvršavanja ili ciljanim testom. Zadržite determinističke skenere kao izvor činjenica, a modelu dozvolite da poboljša redosled rada.

## Strategija 4: Pregledajte AI-generisani kod kao bezbednosnu granicu

Najbrže rastući izvor nove napadačke površine je softver pisan uz AI pomoć. Defekti su poznati — nedostaju provere autorizacije, tajne u kodu na strani klijenta, permisivni CORS, nesigurni podrazumevani parametri, nedostajuća izolacija zakupaca — ali stižu brže i sa više samopouzdanja.

Praktičan odgovor je dodati pregled specifičan za AI u pipeline:

- Proverite da se autorizacija sprovodi na strani servera, a ne u promptu ili korisničkom interfejsu.
- Tražite tajne i interne endpoint-e u generisanim front-end paketima.
- Proverite da su bezbednost na nivou reda baze podataka i filteri zakupaca zaista primenjeni.
- Tretirajte generisani infrastrukturni kod kao produkcijski kod: pregledajte mrežnu izloženost, IAM obim i javno skladište.
- Zahtevajte testove za granice dozvola, a ne samo za srećne tokove.

Model može pomoći u pregledu ovoga u velikom obimu, ali ne treba da bude jedini recenzent koda koji je pomogao da se napiše. Koristite determinističke provere za klase defekata koje je jeftino otkriti i ljudski pregled za one koje zahtevaju razumevanje namere.

## Strategija 5: Odbranite ljudski kanal od sintetičkih medija

AI je učinio fišing jeftinijim, a lažno predstavljanje uverljivijim. Kloniranje glasa i realističan video uklanjaju znakove na koje se oslanjala starija obuka o svesti. Strateški odgovor nije bolji detektor deepfake-a; detekcija je nadmetanje i verovatnosna.

Upotrebljive kontrole su proceduralne:

- Proverite prenos novca, resetovanje akreditiva i promene pristupa kroz odvojen kanal sa poznatim identitetom.
- Zahtevajte proveru povratnim pozivom za promene bankovnih podataka i hitne zahteve za plaćanje.
- Vezujte poverenje za uređaje i identitete, a ne za izgled pozivaoca.
- Koristite signale porekla sadržaja gde postoje, ali ih ne tretirajte kao dokaz.
- Obucite ljude da proveravaju, a ne da uočavaju artefakte.

Promenila se cena sintetičkog glasa i videa, koja sada pogađa obične zaposlene, a ne samo rukovodioce. Mora da se promeni proces oko zahteva sa velikim posledicama.

## Novi pristupi koji su spremni i njihovi uslovi

Kratka lista obrazaca vrednih pilotiranja sada, svaki sa uslovom koji ga čini bezbednim:

**Agenti za trijažu samo za čitanje.** Spremni kada su dozvole alata uske, a izlaz je pregledan dosije slučaja. Nisu spremni za autonomno ograničavanje štete.

**Ko-piloti za detekciju sa testovima ponavljanja.** Spremni kada pipeline može da odbije nevažeća ili neistestirana pravila. Nisu spremni kao zamena za vlasništvo nad detekcijom.

**Određivanje prioriteta ranjivosti uz uvažavanje konteksta.** Spremno kada skeneri daju osnovnu istinu, a tvrdnje o dostupnosti su proverene. Nije spremno kao jedini osnov za prihvatanje rizika.

**Modelovanje pretnji uz AI pomoć.** Spremno kao alat za razmišljanje i pokrivenost: opišite arhitekturu, zatražite granice poverenja, slučajeve zloupotrebe i nedostajuće kontrole, a zatim neka inženjeri potvrde. Nije spremno kao proročište.

**Analitika bezbednosnih podataka na prirodnom jeziku.** Spremna sa akreditivima samo za čitanje, ograničenjima upita, kontrolom troškova i listom dozvoljenih tabela. Nije spremna sa pravom upisa ili neograničenim produkcijskim upitima.

**Mali lokalni modeli za klasifikaciju osetljivih podataka.** Spremni za uske zadatke kao što su klasterisanje logova, trijaža DLP-a i sažimanje upozorenja koja ne smeju da napuste okruženje. Nisu spremni kao opšta zamena za analitičara.

**Ofenzivni agenti ograničenog obima.** Spremni za autorizovano testiranje u sandbox-u sa definisanim pravilima angažovanja, bez destruktivnih akcija i uz ljudski nadzor. Nisu spremni za iskorišćavanje u produkciji bez nadzora.

**Mapiranje kontrola i sastavljanje dokaza.** Spremno da mapira postojeće dokaze na okvire i sastavi nacrte revizijskih izveštaja, uz ljudsku validaciju svake tvrdnje. Nije spremno da sertifikuje usklađenost.

## Obezbedite i samog asistenta

AI sposobnost unutar bezbednosnog programa je i sistem koji mora da se obezbedi. Glavni rizici su obični, samo sa novim imenima:

- **Ubacivanje prompta kroz telemetriju.** Logovi, dokumenti, imejl poruke i web sadržaj su nepouzdan ulaz. Držite uputstva i podatke odvojeno i nikada ne dozvolite da dohvaćeni tekst dodeljuje dozvole ili definiše ponašanje alata.
- **Preširoki akreditivi agenta.** Agent koji može sve da čita i svuda da piše pretvara grešku u promptu u incident. Koristite namenske servisne identitete, najmanje privilegije i kratkotrajne tokene.
- **Lanac snabdevanja alata i modela.** Svaki model, konektor i dodatak je zavisnost. Fiksirajte verzije, proveravajte izvore i beležite šta se promenilo.
- **Curenje podataka kroz promptove i logove.** Uklonite ili maskirajte osetljiva polja, ograničite čuvanje i primenite istu politiku izlaznog saobraćaja na AI put kao na svaku drugu odlaznu vezu.
- **Odstupanje evaluacije.** Ponovo testirajte slučajeve zloupotrebe kada se model, prompt, alati ili izvori dohvatanja promene. Ranije bezbedna konfiguracija nije trajno bezbedna.

Ove kontrole nisu egzotične. To su isti principi koji se već primenjuju na produkcijske sisteme, prošireni na komponentu koja čita prirodni jezik i poziva alate.

## Šta meriti

Tačnost modela je slab pokazatelj bezbednosne vrednosti. Merite tok rada:

- Vreme od upozorenja do ispravne odluke.
- Procenat upozorenja obogaćenih automatski i uzorkovanih radi kvaliteta.
- Stopa lažnih pozitiva prema poznatoj ispravnoj osnovi.
- Vreme do otkrivanja nove tehnike nakon što stigne obaveštajna informacija o pretnji.
- Broj vraćenih promena sprovođenja.
- Cena po istraženom upozorenju, uključujući inferenciju i inženjersko vreme.
- Koliko često analitičar nadjačava model i da li je to nadjačavanje bilo ispravno.

Poslednja metrika je najiskrenija. Sistem koji analitičari tiho ignorišu je propao bez obzira na ocene na testovima.

## Put usvajanja

1. **Prvo popravite temelje.** Popis sredstava, identitet, centralizovano logovanje, rezervne kopije, zakrpe i testiran put oporavka. AI ne može da nadoknadi telemetriju koja nedostaje.
2. **Pomažite, u režimu samo za čitanje.** Počnite sa obogaćivanjem, sažimanjem, sastavljanjem nacrta upita i dokumentacijom. Zadržite čoveka u petlji i uzorkujte izlaz radi kvaliteta.
3. **Automatizujte korake koji se mogu vratiti.** Usmeravanje tiketa, uklanjanje duplikata, prikupljanje dokaza i nacrti izveštaja. Zahtevajte odobrenje za sve što menja pristup ili dostupnost.
4. **Dozvolite usku autonomiju.** Samo u ograničenim, posmatljivim i povratnim domenima sa putem vraćanja i imenovanim vlasnikom. Obogaćivanje u sandbox-u za malware ili suzbijanje dupliciranih upozorenja bolji su prvi kandidati od izolacije hosta.

Svaka faza treba da ima kriterijum izlaska i plan vraćanja. Ako model nestane, bezbednosne kontrole moraju i dalje da rade.

## Deo koji se ne menja

Napadači dobijaju iste modele. Mogu brže da pišu fišing, generišu varijante malware-a, mapiraju odbranu i automatizuju izviđanje. Prednost ne dolazi od boljeg modela. Dolazi od boljih podataka, strožih dozvola, brže povratne informacije i discipline da se odluke sa posledicama drže pod ljudskom kontrolom.

Novi pristupi su stvarni, ali uski. Pobednička strategija nije glamurozna: instrumentirajte okruženje, ograničite alate, merite odluke umesto demonstracija i pustite AI da skrati put od signala do razumevanja, dok deterministički sistemi nastavljaju da rade poslove u kojima su oduvek bili bolji.
