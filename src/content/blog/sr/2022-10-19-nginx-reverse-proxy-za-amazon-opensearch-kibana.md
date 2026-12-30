---
title: "Nginx reverse proxy za Amazon OpenSearch Kibana uz Ansible"
date: 2022-10-19 14:34:00
description: "Vodič o tome kako da postavite pristup Amazon OpenSearch Service Kibana-u pomoću Nginx reverse proxy-ja, pripremljenog uz Ansible. Obuhvata definisanje inventara, kreiranje glavnog playbook-a i konfigurisanje Nginx-a za osnovno proxy-ovanje."
tags: ansible, nginx, opensearch, kibana, reverse-proxy, aws, automation, devops
categories: devops, aws
lang: sr
translationKey: kibana-reverse-proxy
---

## Motivacija

Instance klastera Amazon OpenSearch Service rade unutar virtuelnog privatnog oblaka (VPC). Ako želite da pristupite Kibana interfejsu namenjenom za jednu od tih instanci, obično imate dve opcije. Jedna je tunelovanje do EC2 bastion hosta, što je relativno jednostavno. Međutim, nedostatak ovog pristupa je potreba da se klijentima dele ključevi bastion hosta. Druga opcija je postavljanje reverse proxy-ja na bastion hostu koji pokazuje na privatni OpenSearch Kibana endpoint.

Ovaj primer pokazuje kako možete da postavite pristup Kibana-u pomoću Nginx reverse proxy-ja i da ga pripremite uz Ansible.

Ovaj primer predstavlja osnovno podešavanje koje može da posluži kao osnova za buduća poboljšanja. Ne uključuje bezbedne konfiguracije pristupa poput SSL/TLS sertifikata ili autentifikacije. Koristi HTTP između klijenta i proxy servera; za produkcijsko okruženje se u ovom kontekstu snažno preporučuje korišćenje HTTPS-a. Iako je podešavanje lakše, ono je i manje bezbedno.

## Primer

### Inventar

Najpre treba da definišete svoj Ansible inventar sa najmanje jednom promenljivom (`open_search_endpoint`) koja treba da pokazuje na vašu Kibana instancu. Obratite pažnju da u inventaru imamo dve EC2 instance. Jedna može biti za produkcijsko okruženje, a druga, na primer, za staging.

```ini
[opensearch_proxies]
proxy-prod ansible_host=ec2-X-X-X-X.compute-1.amazonaws.com open_search_endpoint="http://your-prod-opensearch-kibana-endpoint.com"
proxy-staging ansible_host=ec2-Y-Y-Y-Y.compute-1.amazonaws.com open_search_endpoint="http://your-staging-opensearch-kibana-endpoint.com"
```

### Glavni playbook

Zatim definišemo glavni Ansible playbook, koji je prilično jednostavan. Da bi radio, potrebno je da se konfiguracioni fajlovi (`default.conf.j2` i osnovni `nginx.conf`) nalaze na putanji vašeg Ansible playbook-a.

```yaml
---
- name: Setup Nginx Reverse Proxy for OpenSearch Kibana
  hosts: opensearch_proxies
  become: yes

  tasks:
    - name: Update apt cache (Debian/Ubuntu)
      ansible.builtin.apt:
        update_cache: yes
      when: ansible_os_family == "Debian"

    - name: Install Nginx (Debian/Ubuntu)
      ansible.builtin.apt:
        name: nginx
        state: present
      when: ansible_os_family == "Debian"

    - name: Install Nginx (RedHat/CentOS)
      ansible.builtin.yum:
        name: nginx
        state: present
      when: ansible_os_family == "RedHat"

    - name: Ensure Nginx service is running and enabled
      ansible.builtin.systemd:
        name: nginx
        state: started
        enabled: yes

    - name: Copy default Nginx configuration for Kibana proxy
      ansible.builtin.template:
        src: default.conf.j2 # This file needs to be in your files/templates directory
        dest: /etc/nginx/sites-available/default
        mode: "0644"
      notify: Reload Nginx

    - name: Enable site by symlinking
      ansible.builtin.file:
        src: /etc/nginx/sites-available/default
        dest: /etc/nginx/sites-enabled/default
        state: link
      notify: Reload Nginx

    - name: Remove default Nginx welcome page config (if present)
      ansible.builtin.file:
        path: /etc/nginx/conf.d/default.conf
        state: absent
      notify: Reload Nginx

  handlers:
    - name: Reload Nginx
      ansible.builtin.systemd:
        name: nginx
        state: reloaded
```

### Podrazumevana konfiguracija

Za `default.conf.j2` koristimo jednostavno prosleđivanje zahteva (proxy pass). Ako želite bezbedniju vezu, ovde biste konfigurisali HTTPS. Ovaj fajl treba da se nalazi u vašem direktorijumu `templates` (npr. `playbook_directory/templates/default.conf.j2`).

```nginx
# templates/default.conf.j2
server {
    listen 80;
    server_name _; # Listen on all hostnames or specify your domain

    location / {
        proxy_pass {{ open_search_endpoint }}/; # Note the trailing slash to correctly proxy paths
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        # Add headers to avoid issues with Kibana
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;

        # Ensure Kibana URLs are handled correctly if it expects a specific base path
        # proxy_redirect default; # Might be needed if Kibana redirects
    }
}
```

### Nginx konfiguracija

To se obično odnosi na glavni `nginx.conf` fajl, koji se često isporučuje uz instalaciju Nginx-a. Ključni deo našeg podešavanja je da se osiguramo da su konfiguracije iz `sites-enabled` uključene. Možda nećete morati eksplicitno da upravljate ovim fajlom kroz Ansible ako podrazumevana instalacija Nginx-a već sadrži potrebne `include` direktive. Međutim, ako želite da prilagodite globalna Nginx podešavanja (kao što su `worker_processes` ili logovanje), smestili biste šablon za to (npr. `nginx.conf.j2`) u svoj `templates` direktorijum i kopirali ga u `/etc/nginx/nginx.conf` pomoću Ansible-a.

```nginx
# /etc/nginx/nginx.conf (Example content for completeness)
user www-data;
worker_processes auto;
pid /run/nginx.pid;
include /etc/nginx/modules-enabled/*.conf;

events {
    worker_connections 768;
}

http {
    sendfile on;
    tcp_nopush on;
    types_hash_max_size 2048;

    include /etc/nginx/mime.types;
    default_type application/octet-stream;

    ssl_protocols TLSv1 TLSv1.1 TLSv1.2 TLSv1.3;
    ssl_prefer_server_ciphers on;

    access_log /var/log/nginx/access.log;
    error_log /var/log/nginx/error.log;

    gzip on;

    include /etc/nginx/conf.d/*.conf;
    include /etc/nginx/sites-enabled/*; # This line ensures our 'default' site config is loaded
}
```
