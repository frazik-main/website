---
title: "Application Load Balancer — rutiranje po hostu i putanji za više ECS servisa"
date: 2022-04-28 22:58:00
description: "Ovaj tekst objašnjava kako da iskoristite jedan AWS Application Load Balancer za više Amazon ECS servisa kombinovanjem pravila rutiranja po hostu i putanji, čime se povećava efikasnost i smanjuju troškovi."
tags: aws, alb, ecs, fargate, load-balancing, routing, cloud
categories: aws-cloud
lang: sr
translationKey: alb-rules-terraform
---

Od 2017. godine Amazon Application Load Balancer-i (ALB) podržavaju rutiranje na osnovu hosta. Ranije je bilo dostupno samo rutiranje na osnovu putanje (sadržaja). To znači da ALB-ovi sada podržavaju i pravila po hostu i pravila po putanji, omogućavajući vam da kombinujete ove vrste rutiranja i napravite složena pravila za upravljanje saobraćajem za svoje servise.

Za detaljno objašnjenje kako da kombinujete oba tipa rutiranja, pogledajte ovaj odgovor na Stack Overflow-u: [Kombinovanje pravila po hostu i putanji](https://stackoverflow.com/a/46304567).

## Izazov rutiranja ka više ECS servisa

Ovaj članak će pokazati kako da iskoristite jedan Application Load Balancer (ALB) za rutiranje saobraćaja ka više različitih Amazon ECS servisa.

Zamislite scenario u kojem imate 30 ECS servisa koji rade na AWS Fargate-u, ali samo 10 njih treba da bude javno izloženo. Korišćenje zasebnog ALB-a za svaki izloženi ECS servis bilo bi neefikasno i skupo. Da bi to rešio, AWS omogućava ALB-ovima da usmeravaju saobraćaj ka različitim ciljnim grupama (target groups), pri čemu je ECS servis tipičan primer ciljne grupe, na osnovu definisanih pravila. Ovaj pristup omogućava jednom ALB-u da efikasno usmeri saobraćaj ka odgovarajućem ECS servisu.

## Praktičan primer implementacije

Ispod je praktičan primer koji pokazuje kako da implementirate ovu arhitekturu, sa komentarima koji pružaju konkretne detalje. Kompletan primer koda možete pronaći u sledećem GitHub Gist-u:

[GitHub Gist: Primer ALB rutiranja](https://gist.github.com/spookysleeper/72085ce300f4af9fcfa1dbd1836be1be)
