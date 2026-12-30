---
title: "Zašto zakrpe nisu dovoljne: projektovanje sistema za pretpostavku proboja i nulto poverenje"
date: 2026-12-30 09:00:00
description: "Prelazak sa mentaliteta tvrđave i šanca na smanjenje radijusa štete, segmentaciju mreže i kontrolu pristupa zasnovanu na identitetu."
tags: cybersecurity strategy, network security, application security, devsecops
categories: Cybersecurity
lang: sr
translationKey: assume-breach-zero-trust
---

Zakrpe su neophodne. Tretirati ih kao potpunu bezbednosnu strategiju nije. Stari model pretpostavlja da će čvrst spoljni oklop — firewall-i, dobro zakrpljen perimetar i pažljivi zaposleni — zadržati napadače napolju. Unutar tog oklopa sistemi su često širom otvoreni jer se pretpostavlja da je sve interno pouzdano.

Ta pretpostavka nije izdržala susret sa stvarnošću. Pitanje više nije da li neko može da uđe. Pitanje je šta se dešava s ostatkom okruženja kada uđe.

## Mit o neosvojivoj tvrđavi

Bezbednost tvrđave i šanca pada iz tri praktična razloga.

Prvo, zero-day eksploiti postoje pre zakrpa. Napadač koji pronađe novu ranjivost može da je iskoristi dok dobavljač još piše ispravku i dok operativa još planira prozor za održavanje.

Drugo, mnogi upadi ne zahtevaju softversku grešku. Fišing, ponovno korišćenje lozinki, ukradeni tokeni sesije i procureli API ključevi omogućavaju napadaču da se prijavi kao legitiman korisnik. Savršeno zakrpljen server i dalje će dati pristup svakome sa važećim podacima za prijavu.

Treće, produkcijski sistemi ne mogu uvek da se ponovo pokrenu na komandu. Nasleđene aplikacije, mašine na proizvodnoj liniji, klinički sistemi i interni alati često rade sa dugim prozorima za promene, bez podrške dobavljača ili sa poslovnim opravdanjem koje toleriše rizik duže nego što bi bezbednosni tim želeo.

Ništa od ovoga ne čini zakrpe besmislenim. Čini ih nepotpunim. Promena je u tome da prestanemo da pokušavamo da sprečimo svaki ulaz i počnemo da projektujemo za ono što sledi kada jedan uspe: **ograničiti radijus štete**.

## Sistemski pristup: pretpostavite proboj i tretirajte servere kao stoku, a ne kao ljubimce

**Pretpostavka proboja** znači projektovati svaki server, kontejner, identitet i mrežni segment kao da je napadač već unutar okruženja. To ne znači paranoju ni beskrajne kontrolne liste. Znači postaviti konkretno pitanje u fazi projektovanja: ako je ova komponenta kompromitovana, do čega sledećeg može da dođe?

### Segmentacija mreže: vatrootporni zidovi unutar zgrade

Ravna interna mreža pretvara jedan zaraženi laptop u put do baza podataka, interfejsa za upravljanje i rezervnih kopija. Segmentacija taj put razbija u manje, kontrolisane korake. VLAN-ovi razdvajaju pouzdane, gostujuće i IoT uređaje. Interni firewall-i ograničavaju saobraćaj između slojeva aplikacije umesto da dozvole bilo kojem internom hostu da razgovara sa bilo kojim drugim. Mikrosegmentacija ide dalje i vezuje politiku za radna opterećenja ili identitete, a ne samo za IP opsege.

Cilj nije da se napravi lavirint kojim niko ne ume da upravlja. Cilj je da lateralno kretanje postane skupo i vidljivo. Radna stanica ne treba da može direktno da dođe do baze podataka. Web frontend ne treba da može da dođe do skladišta rezervnih kopija. Administrativni interfejs ne treba da bude izložen istoj mreži kao korisnici kojima služi.

### Nepromenljiva infrastruktura: stoka, a ne ljubimci

Serveri koji dugo žive, koji se ručno zakrpaju, neguju kroz nadogradnje i tretiraju kao nezamenljivi teško je obezbediti jer je svaka promena rizična, a svaku anomaliju je teško razlikovati od odstupanja.

Tretirajte servere kao stoku, a ne kao kućne ljubimce. Gradite slike i konfiguraciju iz koda, držite pipeline koji ih proizvodi pod kontrolom verzija i učinite zamenu rutinskom. Kada je instanca zastarela, pogrešno konfigurisana ili sumnjiva, uništite je i napravite čistu iz istog ponovljivog izvora. Zakrpe su i dalje važne, ali postaju svojstvo build pipeline-a, a ne herojski ručni poduhvat.

To zahteva disciplinu: konfiguracija mora zaista da bude u kodu, stanje mora da živi izvan instance, a tajne moraju da imaju kontrolisan put dostave. Kada se uradi kako treba, odgovor na incident prestaje da bude zamena krhkog artefakta i postaje zamena potrošnog.

## Pristupni mentalitet: identitet je novi perimetar

Kada napadač ima važeće podatke za prijavu, mrežna lokacija je manje važna od onoga što taj identitet sme da uradi. Zato je identitet najvažnija kontrolna ravan u sistemu.

### Princip najmanjih privilegija

Korisnici, aplikacije i usluge treba da dobiju samo dozvole potrebne za zadatak pred njima. To znači bez opšteg `sudo`, bez stalnih administratorskih uloga i bez zajedničkog servisnog naloga sa dozvolom da čita i piše sve. Počnite od odbijanja i dodeljujte konkretne sposobnosti, idealno sa kratkim rokom važenja i jasnim vlasnikom.

Najmanje privilegije nisu samo pitanje korisnika. Aplikacija ne treba da se povezuje na bazu sa pravima vlasnika šeme ako joj je potrebno samo da čita jednu tabelu. CI posao ne treba da može da menja produkcijsku infrastrukturu ako samo gradi artefakte. AI agent ne treba da nasledi akreditive samo zato što ih je programer imao u svom terminalu.

### Pristup tačno na vreme (JIT)

Stalne privilegije su trajni rizik. Pristup tačno na vreme ih uklanja: osoba zatraži povišen pristup kada ima konkretan zadatak, dobije ga na kratak period i automatski ga izgubi nakon toga. Odobrenje, poslovno opravdanje i revizijski trag čine izuzetak vidljivim umesto da ga normalizuju.

JIT nije zamena za najmanje privilegije; to je način na koji najmanje privilegije funkcionišu u praksi kada ljudima povremeno treba više. Cilj je da podrazumevano stanje bude „nema pristupa“, a izuzetak privremen, pripisiv i proverljiv.

### Razdvajanje dužnosti

Akcije sa velikim uticajem zaslužuju više od jednog para očiju. Produkcijska postavljanja, promene firewall pravila, promene dozvola i brisanje rezervnih kopija treba da zahtevaju dva odobrenja ili odvojene naloge za pripremu i izvršenje. Razdvajanje dužnosti nije izraz nepoverenja prema pojedincu. To je zaštita od kompromitovanih naloga, brzopletih grešaka i rizika od insajdera.

## Sajber otpornost: preživeti udar

Pretpostavka proboja ne znači odustajanje od prevencije. Znači priznavanje da su ograničavanje štete i oporavak deo dizajna.

**Ograničavanje štete važnije je od savršenstva.** Centralizovani pipeline za logove, otkrivanje i odgovor na krajnjim tačkama i upozorenja koja neko zaista čita važniji su od ocene ranjivosti koja dobro izgleda na slajdu. Brzo otkrivanje i sposobnost izolacije hosta ili opoziva sesije mogu proboj da pretvore u incident, a ne u katastrofu. Projektujte put izolacije pre nego što vam zatreba i testirajte da radi bez oslanjanja na kompromitovani sistem.

**Nepromenljive rezervne kopije.** Ransomware ne šifruje samo produkcijske podatke. Cilja rezervne kopije, snapshot-ove i upravljačke konzole upravo zato što oporavak pretvara prekid rada u događaj koji se može preživeti. Držite barem jednu kopiju van mreže ili zaštićenu od upisa, sa odvojenim akreditivima i testiranim postupkom vraćanja. Rezervna kopija koju napadač sa administratorskim pravima može da obriše nije plan oporavka.

## Praktični zaključci

Kontrolna lista za početak, a ne sertifikat o usklađenosti:

- [ ] **Proverite stalne privilegije:** uklonite trajna administratorska i root prava tamo gde svakodnevni rad ne zahteva.
- [ ] **Segmentirajte kritične resurse:** izolujte baze podataka, interfejse za upravljanje i servere za rezervne kopije na odvojene VLAN-ove ili podmreže.
- [ ] **Automatizujte ponovnu izgradnju:** pređite na infrastrukturu kao kod kako bi kompromitovani ili zastareli sistemi mogli brzo da se zamene umesto da se oslanjate samo na zakrpe na licu mesta.
- [ ] **Proverite nepromenljivost rezervnih kopija:** potvrdite da napadač sa administratorskim akreditivima ne može da obriše ili šifruje vaše kopije za oporavak.
- [ ] **Testirajte put ograničavanja štete:** uvežbajte izolaciju hosta, opoziv sesije i vraćanje usluge pre nego što vas incident natera da improvizujete.
- [ ] **Učinite izuzetke privremenim:** svakom odobrenju povišenog pristupa dajte vlasnika, razlog i rok važenja.

Zakrpe ostaju deo posla. One jednostavno nisu ceo posao. Sistemi projektovani za pretpostavku proboja polaze od toga da će akreditivi procureti, da će zakrpa stići kasno i da će korisnik kliknuti pogrešan link. Građeni su tako da nijedan od tih događaja odmah ne izloži sve ostalo. Cilj nije savršen zid. Cilj je sistem u kojem jedan otkaz ostaje mali, vidljiv i takav da se od njega može oporaviti.
