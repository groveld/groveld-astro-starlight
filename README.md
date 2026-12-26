# groveld.com

De kast van Martin Groeneveld: uitgezochte dingen, gemaakt met [Astro](https://astro.build) en [Starlight](https://starlight.astro.build).

## Een notitie toevoegen

Zet een Markdown-bestand in een lade, dus een map in `src/content/docs/`:

```md
---
title: Titel van de notitie
description: Een zin over wat het is
slug: articles/mijn-notitie
posted: 2026-12-23
status: ruw # actueel, ruw, nakijken, verouderd of herinnering
taal: nl # of en
tags: [linux]
---
```

De notitie komt vanzelf op de voorpagina en in de zijbalk van die lade.

## Een lade toevoegen

Maak een map met een `index.mdx` (kopieer die van een andere lade) en voeg een regel toe aan `src/laden.ts`. De tekeningen staan in `src/components/Tekening.astro`.

## Feeds

`/feed.xml` bevat alle notities en `/<lade>/feed.xml` die van één lade; nieuwe notities en laden komen er vanzelf in. De inhoud staat in `src/feed.ts`, het uiterlijk in de browser in `src/styles/xml.css`.

## Statuspagina's

`src/statuscodes.ts` bevat alle foutcodes met hun tekst; elke regel wordt een pagina op `/status/<code>/`. Cloudflare Pages toont zelf alleen de 404 (`src/pages/404.astro`). Voor de andere codes op eigen pagina's zijn Custom Errors nodig, en die zitten in de betaalde pakketten van Cloudflare. Vul daar dan het adres van de statuspagina in.

## Contactformulier

`functions/contact.js` is een Cloudflare Pages Function. Zet in het Pages-project: `TURNSTILE_SECRET_KEY`, `MAILGUN_API_KEY`, `MAILGUN_API_URI`, `MAILGUN_FROM_NAME`, `MAILGUN_FROM_EMAIL`, `MAILGUN_TO_NAME` en `MAILGUN_TO_EMAIL`.

## Standaardbestanden

`robots.txt`, `humans.txt`, `llms.txt` en `/.well-known/security.txt` worden bij het bouwen gemaakt uit `src/pages/`; de sitemap ook, met dezelfde opmaak in de browser als de feeds. Een nieuwe pagina buiten `src/content/docs/` zet je zelf in `src/pages/sitemap.xml.ts`; de build waarschuwt als je er een vergeet. `security.txt` is een jaar geldig vanaf de laatste deploy. De beveiligingsheaders staan in `public/_headers`.

## Tabellen en codeblokken

De tabelstijl staat in `src/styles/site.css`, de kleuren van codeblokken in `ec.config.mjs`. Zet `title="/etc/postfix/main.cf"` achter de taal van een codeblok om er een bestandsnaam boven te zetten.

## Opdrachten

`npm run dev` start de site lokaal, `npm run build` bouwt naar `dist/`. De build begint met `--force`, omdat Astro anders oude codeblokken uit zijn cache haalt als `ec.config.mjs` verandert.
