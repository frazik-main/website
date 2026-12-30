---
title: "Složenost koju biramo"
date: 2026-08-05
description: "AI može da nam pomogne da napišemo više softvera, ali naša prava prilika je da softver učinimo jednostavnijim za razumevanje, proveru i posedovanje."
tags: software-engineering, artificial-intelligence, large-language-models, software-complexity, testing, refactoring
categories: software-engineering, artificial-intelligence
lang: sr
translationKey: the-complexity-we-choose
---

Trenutna premisa razvoja softvera je maksimizacija tokena. Više tokena znači više koda, više generisanog izlaza i više funkcionalnosti isporučenih za manje vremena. Pretpostavka je da ćemo, ako AI sistem može da proizvede deset puta više koda, biti deset puta produktivniji.

Ta pretpostavka ignoriše račun koji stiže kasnije.

Kod nije vredan zato što postoji. Vredan je zato što ljudi mogu da ga razumeju, menjaju, održavaju i pouzdaju se u njega. Kada kod postane teži za čitanje od problema koji rešava, svaka buduća promena postaje skuplja. Tim troši vreme na rekonstruisanje namere umesto na isporuku vrednosti.

Decenijama tretiramo tu složenost kao neizbežan trošak razvoja softvera. Ona nije uvek neizbežna. Često je samo nagomilani rezultat odluka koje niko nije imao vremena da preispita.

## Gornja granica tokena nije prava granica

Veliki jezički modeli učinili su cenu proizvodnje koda izuzetno niskom. Programer može da opiše funkcionalnost i dobije verodostojnu implementaciju u nekoliko sekundi. Agent može da pregleda repozitorijum, izmeni nekoliko datoteka i predloži pull request pre nego što je čovek završio sa otvaranjem editora.

To je moćno, ali menja oblik problema. Oskudan resurs više nije samo kucanje. To je razumevanje.

Generisani kod i dalje treba pročitati. Njegove pretpostavke treba proveriti. Njegove načine neuspeha treba razumeti. Neko mora da zna da li promena pripada domenskom sloju, sloju adaptera ili nigde. Neko mora da ga otklanja u dva sata ujutru.

Ako AI koristimo samo da generišemo više koda, optimizujemo jeftin deo posla dok skupi deo uvećavamo. Repozitorijum postaje veći, graf zavisnosti gušći, a broj mogućih interakcija raste. Sistem može da se kompajlira i prođe uzak skup testova dok postaje sve nerazumljiviji.

Više tokena nije isto što i više razumevanja.

## Ko poseduje softver koji je napisao model?

Ispod priče o produktivnosti krije se još jedno pitanje: vlasništvo.

Ako AI sistem napiše interni softver kompanije, ko poseduje taj softver? Praktičan odgovor obično određuju ugovori o radu, ugovori sa dobavljačima, primenljivo zakonodavstvo o autorskim pravima i količina ljudskog autorstva uključenog u delo. Provajder modela ne postaje automatski vlasnik svakog programa generisanog njegovim modelom.

Ali pravno vlasništvo je samo deo pitanja. Kompanija može da poseduje repozitorijum i ipak izgubi stvarno vlasništvo nad sistemom ako niko unutar kompanije ne može da ga objasni. Ako organizacija ne može bezbedno da menja, zameni ili održava interni alat bez zavisnosti od određenog modela ili dobavljača, ima kontrolu na papiru, ali ne u praksi.

To je važniji oblik vlasništva: sposobnost da razumete i menjate ono od čega zavisite.

Provajderi modela mogu indirektno da utiču na softver. Kontrolišu model, njegova ažuriranja, dostupnost, uslove korišćenja i ponekad prateće alate koji agenta čine delotvornim. Tim koji prihvata generisani kod bez čuvanja njegovog obrazloženja, testova i arhitektonskih granica može postati zavisan od sistema koji ne poseduje.

Odgovor nije odbacivanje AI. Odgovor je učiniti izlaz razumljivim i prenosivim. Kompanija treba da može da objasni svoj softver bez pozivanja na privatno zaključivanje modela. Treba da može da promeni model bez prepisivanja sistema. Treba da poseduje odluke, testove, operativno znanje i ograničenja koja kod čine bezbednim.

## Složenost je i AI problem

Najmanje razmatrana prilika u generativnoj AI nije generisanje softvera. To je smanjenje složenosti softvera.

AI sistem radi bolje kada ima manje irelevantnog konteksta za obradu. Mali modul sa izričitim granicama lakše je modelu za razmišljanje od ogromne usluge u kojoj su poslovna pravila, perzistencija, umrežavanje i formatiranje pomešani. Jasna imena bolji su promptovi od komentara koji opisuju slučajno ponašanje. Uzak interfejs bolji je ugovor od konvencije rasute po dvadeset datoteka.

Softver koji se čita kao knjiga pomaže i ljudima i mašinama. Ima početak, jasan niz odluka i razumljiv zaključak. Njegove apstrakcije zaslužuju svoje postojanje. Njegov tok podataka može se pratiti bez držanja celog repozitorijuma u radnoj memoriji.

Ovo nije argument za pojednostavljen softver. Složeni domeni će ostati složeni. Cilj nije pretvarati se da je teško poslovno pravilo lako. Cilj je sprečiti slučajnu složenost da zakloni suštinsku složenost.

AI može pomoći u ovom poslu:

- prepoznati dupliranu logiku i pravila koja se sukobljavaju;
- mapirati zavisnosti i otkriti nepotrebno povezivanje;
- pronaći mrtav kod, zastarele apstrakcije i neiskorišćenu konfiguraciju;
- predložiti manje module i bezbednije granice;
- sažeti ponašanje pre refaktorisanja;
- generisati karakterizacione testove za nasleđeni kod;
- uporediti implementaciju sa dokumentovanim pravilima domena;
- otkriti kada nova funkcionalnost dodaje drugi način da se uradi nešto što sistem već ume.

To su visoko vredne upotrebe jer smanjuju količinu konteksta potrebnog za svaku buduću promenu. Refaktorisanje nije samo estetsko poboljšanje. To je smanjenje troška svake ljudske i AI interakcije koja sledi.

## Budite hrabri sa refaktorisanjem celog sistema

Većina timova zna gde je njihov softver bolan. Postoji klasa sa previše odgovornosti, API sa protivrečnim konvencijama, tok rada koji samo jedna osoba može da menja ili usluga čije je ponašanje rasuto po konfiguraciji i nuspojavama.

Ipak, timovi često izbegavaju refaktorisanje celog sistema jer deluje previše rizično. Rezultat je niz lokalnih zakrpa koje čuvaju izvorni problem i dodaju nove izuzetke oko njega.

Odgovor nije nepromišljeno refaktorisanje. Odgovor je refaktorisanje sa dokazima.

Počnite opisivanjem ponašanja koje ne sme da se promeni. Zabeležite ga testovima, posmatranjem u produkciji, proverama ugovora ili pažljivo odabranim primerima. Zatim uspostavite šav, premeštajte po jednu odgovornost i držite sistem pokrenutim tokom cele tranzicije. Koristite alate koji promenu čine vidljivom: grafove zavisnosti, greške kompajlera, statičku analizu, metrike i pregled.

Široko refaktorisanje može biti bezbednije od beskrajnog lokalnog rada kada je postojeći dizajn izvor rizika. Granica koju je danas bolno preći neće postati lakša zato što smo iza nje dodali još jednu funkcionalnost.

Treba posebno da budemo spremni da pojednostavimo kod koji se često menja. Složenost u stabilnom kodu ponekad je podnošljiva. Složenost u centralnoj putanji koja se razvija je porez koji se plaća na svako izdanje.

## Čuvajte softver testovima

Čitljiv kod je cilj. Povratna informacija je način da do njega stignemo bezbedno.

Jedinični testovi štite lokalna pravila i male izmene dizajna čine jeftinim. Integracioni testovi i testovi ugovora štite granice između komponenti. Gherkin scenariji mogu da izraze važno poslovno ponašanje jezikom koji proizvod, QA i inženjerstvo mogu zajedno da pregledaju. Istraživačko QA hvata iznenađujuće interakcije koje nijedan formalni skup testova nije predvideo.

Metrike kvaliteta pružaju drugu perspektivu. Pokrivenost testovima može otkriti neispitani kod, iako visok procenat sam po sebi ne dokazuje korisno ponašanje. Mutaciono testiranje postavlja teže pitanje: ako se implementacija namerno promeni, da li testovi to primećuju? Statička analiza može da sprovodi arhitektonska pravila. Provere performansi, pouzdanosti, pristupačnosti i bezbednosti mogu postati deo definicije završenog posla umesto hitne faze na kraju.

Nijedan od ovih alata nije dovoljan sam po sebi. Zajedno stvaraju mrežu bezbednosti koja omogućava inženjerima da poboljšaju strukturu bez nagađanja da li su pokvarili ponašanje.

Ova mreža bezbednosti još je važnija kada AI piše kod. Model može da generiše samouverenu implementaciju koja je lokalno verodostojna, a globalno pogrešna. Testovi pretvaraju repozitorijum u izvršnu specifikaciju. Daju agentu način da nauči granice sistema bez trošenja celog koda kao konteksta.

Najjači AI-asistirani tok rada stoga nije:

> Zatraži kod, prihvati kod, ponovi.

Već:

> Opiši nameru, učini ponašanje posmatljivim, pojednostavi dizajn, generiši fokusiranu promenu i pusti nezavisne provere da je ospore.

## Drugačija definicija produktivnosti

Treba da merimo više od broja izmenjenih linija, potrošenih tokena ili zatvorenih tiketa. Korisni signali uključuju:

- koliko vremena novom inženjeru treba da napravi bezbednu promenu;
- koliko sistema programer mora da razume da bi izmenio jedno pravilo;
- koliko često promene zahtevaju izmene koje nisu povezane;
- koliko brzo se neuspelo postavljanje može dijagnostikovati;
- koliko dupliranog ponašanja postoji;
- da li testovi otkrivaju značajne regresije;
- da li tim može da zameni model ili dobavljača bez gubljenja inženjerskog znanja.

Ove mere nagrađuju softver koji ostaje čitljiv. Nagrađuju i inženjerski rad koji je lako odložiti, a skupo ignorisati.

Budućnost može sadržati mnogo više AI-generisanog koda. Ta budućnost ne zahteva da prihvatimo mnogo više složenosti. Zapravo, daje nam razlog da zahtevamo manje. Ako mašine mogu brzo da proizvode kod, ljudi mogu više vremena da provode odlučujući šta treba da postoji, pojednostavljujući ono što već postoji i gradeći ograničenja koja drže i ljude i mašine iskrenim.

Nagrada nije najveći kod koji možemo da generišemo. To je softver koji se može čitati kao knjiga, proveriti kao tvrdnja i menjati bez straha.

Konačno imamo alate koji nam mogu pomoći da dostignemo taj standard. Treba da ih koristimo da softver učinimo manjim u duhu, čak i kada postaje veći u sposobnostima.
