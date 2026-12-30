---
title: "Reverzný proxy Nginx pre Amazon OpenSearch Kibana s Ansible"
date: 2022-10-19 14:34:00
description: "Návod, ako nastaviť prístup ku Kibana v Amazon OpenSearch Service cez reverzný proxy Nginx vytvorený pomocou Ansible. Zahŕňa definíciu inventára, vytvorenie hlavného playbooku a konfiguráciu Nginx na základné proxyovanie."
tags: ansible, nginx, opensearch, kibana, reverse-proxy, aws, automation, devops
categories: devops, aws
lang: sk
translationKey: kibana-reverse-proxy
---

## Motivácia

Inštancie clusterov Amazon OpenSearch Service bežia vo Virtual Private Cloud (VPC). Ak chcete pristupovať k rozhraniu Kibana priradenému k jednej z týchto inštancií, zvyčajne máte dve možnosti. Jednou je tunelovanie na EC2 bastion host, čo je pomerne priamočiare. Nevýhodou tohto prístupu je však potreba zdieľať kľúče bastion hostu s klientmi. Ďalšou možnosťou je nastaviť reverzný proxy na bastion hoste, ktorý smeruje na privátny endpoint OpenSearch Kibana.

Tento príklad ukazuje, ako môžete nastaviť prístup ku Kibana pomocou reverzného proxy Nginx a vytvoriť ho pomocou Ansible.

Tento príklad predstavuje základné nastavenie, ktoré môže slúžiť ako základ pre budúce vylepšenia. Nezahŕňa zabezpečené konfigurácie prístupu, ako sú SSL/TLS certifikáty alebo autentifikácia. Medzi klientom a proxy serverom používa HTTP; v produkčnom prostredí sa v tomto kontexte dôrazne odporúča používať HTTPS. Hoci je nastavenie jednoduchšie, je aj menej bezpečné.

## Príklad

### Inventár

Najprv si musíte definovať svoj Ansible inventár aspoň s jednou premennou (`open_search_endpoint`), ktorá by mala smerovať na vašu inštanciu Kibana. Všimnite si, že v inventári máme dve EC2 inštancie. Jedna môže byť napríklad pre produkčné prostredie a druhá pre staging.

```ini
[opensearch_proxies]
proxy-prod ansible_host=ec2-X-X-X-X.compute-1.amazonaws.com open_search_endpoint="http://your-prod-opensearch-kibana-endpoint.com"
proxy-staging ansible_host=ec2-Y-Y-Y-Y.compute-1.amazonaws.com open_search_endpoint="http://your-staging-opensearch-kibana-endpoint.com"
```

### Hlavný playbook

Ďalej definujeme hlavný Ansible playbook, ktorý je celkom priamočiary. Aby fungoval, potrebujete mať konfiguračné súbory (`default.conf.j2` a základný `nginx.conf`) umiestnené v ceste vášho Ansible playbooku.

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

### Predvolená konfigurácia

Pre `default.conf.j2` používame jednoduchý proxy pass. Ak chcete bezpečnejšie spojenie, tu nakonfigurujete HTTPS. Tento súbor by mal byť umiestnený v adresári `templates` (napr. `playbook_directory/templates/default.conf.j2`).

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

### Konfigurácia Nginx

Zvyčajne to znamená hlavný súbor `nginx.conf`, ktorý je často súčasťou inštalácie Nginx. Kľúčovou časťou nášho nastavenia je zabezpečiť, aby boli zahrnuté konfigurácie zo `sites-enabled`. Tento súbor možno nebudete musieť spravovať pomocou Ansible explicitne, ak predvolená inštalácia Nginx už obsahuje potrebné direktívy `include`. Ak však potrebujete prispôsobiť globálne nastavenia Nginx (napríklad `worker_processes` alebo logovanie), umiestnili by ste jeho šablónu (napr. `nginx.conf.j2`) do adresára `templates` a skopírovali ju do `/etc/nginx/nginx.conf` pomocou Ansible.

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
