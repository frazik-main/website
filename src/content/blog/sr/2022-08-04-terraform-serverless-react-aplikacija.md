---
title: "Terraform primer: Serverless React aplikacija sa AWS API Gateway-om i Lambda-om"
date: 2022-08-04 16:09:00
description: "Terraform primer koji pokazuje kako da napravite serverless React aplikaciju koristeći AWS API Gateway za pozivanje AWS Lambda funkcije, uključujući CORS konfiguraciju."
tags: terraform, aws, serverless, react, api-gateway, lambda, programming
categories: aws, terraform, serverless
lang: sr
translationKey: serverless-react
---

Ovaj Terraform primer pokazuje kako da napravite **serverless React aplikaciju** koja koristi **AWS API Gateway** za pozivanje **AWS Lambda** funkcije. API Gateway je konfigurisan da prosleđuje GET zahteve Lambda funkciji, koja jednostavno vraća „Hello World“.

### Definicija Terraform infrastrukture

Ovaj odeljak sadrži stvarnu definiciju Terraform infrastrukture, koja uključuje CORS konfiguraciju.

[Pogledajte Gist sa definicijom Terraform infrastrukture](https://gist.github.com/spookysleeper/b8ebded1d37f3eeb564e47eaeff8d93f)

### Lambda funkcija

Ovo je kod Python Lambda funkcije koja će vratiti „Hello World“.

[Pogledajte Gist sa Lambda funkcijom](https://gist.github.com/spookysleeper/754b0ea994cb2d305dcc781f9aee8998)
