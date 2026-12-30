---
title: "Application Load Balancer – smerovanie podľa hostiteľa a cesty pre viacero služieb ECS"
date: 2022-04-28 22:58:00
description: "Tento článok vysvetľuje, ako využiť jeden AWS Application Load Balancer pre viacero služieb Amazon ECS kombináciou pravidiel smerovania podľa hostiteľa a cesty, čím sa zvyšuje efektivita a znižujú náklady."
tags: aws, alb, ecs, fargate, load-balancing, routing, cloud
categories: aws-cloud
lang: sk
translationKey: alb-rules-terraform
---

Od roku 2017 podporujú Amazon Application Load Balancery (ALB) smerovanie podľa hostiteľa. Predtým bolo dostupné iba smerovanie podľa cesty (obsahu). ALB teda teraz podporujú pravidlá založené na hostiteľovi aj ceste, čo umožňuje ich kombinovať a vytvárať zložité pravidlá riadenia prevádzky pre vaše služby.

Podrobné vysvetlenie, ako skombinovať oba typy smerovania, nájdete v tejto odpovedi na Stack Overflow: [Kombinácia pravidiel podľa hostiteľa a cesty](https://stackoverflow.com/a/46304567).

## Výzva smerovania na viacero služieb ECS

Tento článok ukáže, ako využiť jeden Application Load Balancer (ALB) na smerovanie prevádzky na viacero rozdielnych služieb Amazon ECS.

Predstavte si scenár, v ktorom máte 30 služieb ECS bežiacich na AWS Fargate, ale iba 10 z nich treba verejne sprístupniť. Použitie samostatného ALB pre každú sprístupnenú službu ECS by bolo neefektívne a drahé. Na riešenie tohto problému AWS umožňuje ALB smerovať prevádzku do rôznych cieľových skupín (target groups) na základe definovaných pravidiel, pričom služba ECS môže byť ich ukážkovým príkladom. Tento prístup umožňuje jednému ALB efektívne presmerovať prevádzku na príslušnú službu ECS.

## Praktický príklad implementácie

Nižšie je praktický príklad ilustrujúci, ako túto architektúru implementovať, s komentármi poskytujúcimi konkrétne podrobnosti. Celý príklad kódu nájdete v nasledujúcom GitHub Giste:

[GitHub Gist: Príklad smerovania ALB](https://gist.github.com/spookysleeper/72085ce300f4af9fcfa1dbd1836be1be)
