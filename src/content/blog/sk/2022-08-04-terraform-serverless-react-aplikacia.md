---
title: "Príklad Terraform: Serverless React aplikácia s AWS API Gateway a Lambda"
date: 2022-08-04 16:09:00
description: "Príklad Terraformu, ktorý ukazuje, ako vytvoriť serverless React aplikáciu využívajúcu AWS API Gateway na volanie funkcie AWS Lambda, vrátane konfigurácie CORS."
tags: terraform, aws, serverless, react, api-gateway, lambda, programming
categories: aws, terraform, serverless
lang: sk
translationKey: serverless-react
---

Tento príklad Terraformu ukazuje, ako vytvoriť **serverless React aplikáciu**, ktorá využíva **AWS API Gateway** na volanie funkcie **AWS Lambda**. API Gateway je nakonfigurovaná tak, aby proxyovala GET požiadavky na funkciu Lambda, ktorá jednoducho vráti „Hello World.“

### Definícia infraštruktúry Terraform

Táto časť obsahuje samotnú definíciu infraštruktúry Terraform, ktorá zahŕňa konfiguráciu CORS.

[Zobraziť gist s definíciou infraštruktúry Terraform](https://gist.github.com/spookysleeper/b8ebded1d37f3eeb564e47eaeff8d93f)

### Funkcia Lambda

Toto je kód Python funkcie Lambda, ktorý vráti „Hello World.“

[Zobraziť gist s funkciou Lambda](https://gist.github.com/spookysleeper/754b0ea994cb2d305dcc781f9aee8998)
