---
title: "Obezbeđenje privatnih LLM i RAG sistema: granice pre promptova"
date: 2026-10-06 09:30:00
description: "Kontrolna lista za projektovanje sa bezbednošću na prvom mestu za privatne LLM aplikacije, pipeline-ove za dohvatanje, pristup alatima, osetljive podatke i AI evaluaciju."
tags: AI security, LLM, RAG, privacy
categories: Cybersecurity
lang: sr
translationKey: securing-private-llm-rag-systems
---

Pokretanje jezičkog modela lokalno može da smanji izloženost spoljnim provajderima, ali ne čini AI aplikaciju bezbednom po podrazumevanju. Privatno postavljanje i dalje ima korisnike, dokumente, dozvole, softverske zavisnosti, logove, mrežne putanje i administrativne interfejse koje treba zaštititi. Prava početna tačka je granica sistema — a ne prompt modela.

## Mapirajte kompletan tok podataka

Dokumentujte šta ulazi u sistem, gde se čuva, koji model ga obrađuje, šta se beleži u logovima i da li bilo koja komponenta može da pošalje podatke izvan kontrolisanog okruženja. Uključite servise za embedding, vektorske baze podataka, izvore za preuzimanje modela, alate za evaluaciju i rezervne kopije.

Klasifikujte informacije koje sistem može da dohvati. Ako zapisi imaju različite vlasnike ili nivoe osetljivosti, ugradite tu razliku u model podataka i dizajn kontrole pristupa. Jedan zajednički indeks koji se oslanja na to da model pamti ko sme da vidi koji dokument nije granica autorizacije.

## Sprovodite autorizaciju izvan modela

Autentifikujte korisnike kroz uspostavljeni sistem identiteta organizacije gde je to praktično. Primenjujte dozvole za dokumente i akcije u pouzdanom aplikativnom kodu pre nego što podatke uključite u kontekst modela. Ponovo proverite autorizaciju kada se podaci dohvataju i kada se izvršava zatražena akcija.

Držite servisne naloge uske, razdvojite čitanje od upisa ili administrativnih sposobnosti i zaštitite endpoint-e modela i interfejse za upravljanje od nenamernog mrežnog pristupa. Uputstvo u promptu kao što je „ne otkrivaj poverljive podatke“ korisna je smernica, ali nije mehanizam kontrole pristupa.

## Tretirajte dohvaćeni sadržaj kao nepouzdan ulaz

Generisanje uz pomoć dohvatanja (RAG) unosi dokumente u kontekst modela. Ti dokumenti mogu sadržati zastarela uputstva, obmanjujući tekst ili sadržaj koji pokušava da utiče na model. Takvo ubacivanje prompta može biti slučajno ili namerno; promena sistemskog prompta sama po sebi ne može da utvrdi da je dohvaćeni sadržaj bezbedan.

Smanjite uticaj slojevitim kontrolama:

- Označite i ograničite indeksirani sadržaj i primenite autorizaciju pre nego što rezultati dohvatanja stignu do modela.
- Držite dohvaćene odlomke jasno odvojene od pouzdanih sistemskih uputstava.
- Ne dozvolite da tekst pronađen u dokumentu dodeljuje nove dozvole ili redefiniše ponašanje sistema.
- Validirajte izlaze pre prikazivanja osetljivih informacija ili pokretanja daljih akcija.
- Zahtevajte izričitu potvrdu za operacije sa posledicama i koristite alate sa liste dozvoljenih, sa ograničenim ulazima.

Za tokove rada sa velikim uticajem preferirajte strukturisane izlaze validirane prema šemi i determinističkim poslovnim pravilima. Model može da predloži akciju; aplikativna logika mora da odluči da li je akcija dozvoljena.

## Zaštitite operativno okruženje

Tretirajte server modela i njegove prateće servise kao produkcijsku infrastrukturu. Koristite podržane verzije softvera, kontrolisane izvore modela i zavisnosti, logovanje pristupa, rezervne kopije i proces zakrpi. Ograničite ko može da preuzme ili zameni model i beležite verzije modela kako bi se ponašanje moglo istražiti nakon promene.

Logovi su korisni za rešavanje problema i otkrivanje zloupotrebe, ali promptovi i dohvaćeni odlomci mogu sadržati osetljive informacije. Definišite šta se beleži, ko može da pristupi i koliko se dugo čuva. Uklonite ili maskirajte podatke koji nisu potrebni, odnosno izbegavajte njihovo prikupljanje. Primenite istu pažnju na telemetriju, tragove i skupove podataka za evaluaciju.

Privatno postavljanje takođe zahteva politiku odlaznog mrežnog saobraćaja. Utvrdite koje komponente zaista zahtevaju spoljni pristup, ograničite ostale i pratite promene. „Na sopstvenoj lokaciji“ opisuje mesto; ne garantuje izolaciju niti sprečava curenje podataka.

## Procenjujte ponašanje, a ne samo kvalitet modela

Testirajte aplikaciju sa realističnim korisničkim ulogama, dozvolama za podatke i slučajevima neuspeha. Uključite pokušaje dohvatanja dokumenata izvan korisničkog pristupa, zlonamerne ili suprotstavljene instrukcije u indeksiranom sadržaju, neočekivane argumente alata i zahteve koje treba odbiti. Ponovo pokrenite testove kada se promene promptovi, modeli, podešavanja dohvatanja ili konektori.

AI može pomoći da generiše varijacije testova i sažme rezultate evaluacije, ali ne treba da bude jedini sudija sopstvene bezbednosti. Držite testove sa poznatim odgovorima, provere autorizacije i determinističko sprovođenje politike nezavisnim od ocenjivanja koje generiše model. Ljudski pregled ostaje važan za dvosmislene slučajeve ili slučajeve sa velikim uticajem.

## Praktična kontrolna lista za izdavanje

Pre internog pilota potvrdite sledeće:

1. Tokovi podataka, granice poverenja i spoljne veze su dokumentovani.
2. Dohvatanje i upotreba alata sprovode autorizaciju u aplikativnom kodu.
3. Osetljive informacije se ne čuvaju nepotrebno u logovima ili skupovima za evaluaciju.
4. Model, zavisnosti i administrativni pristup imaju imenovane vlasnike.
5. Slučajevi zloupotrebe i scenariji pristupa zasnovani na ulogama su testirani.
6. Korisnici znaju ograničenja sistema i kako da prijave neočekivano ponašanje.

Privatni LLM može biti ispravan izbor dizajna za kontrolu podataka, ali privatnost je jedna osobina postavljanja, a ne kompletna bezbednosna strategija. Obezbedite okolni sistem, ograničite čemu model može da pristupi i šta može da radi i zadržite kontrole koje ne zavise od savršenog ponašanja modela.
