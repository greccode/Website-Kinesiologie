# Kinesiologie Sabine Holland

Landingpage für eine Life Coach & Kinesiologin aus Hofheim am Taunus.  
Gebaut mit **React**, **TypeScript**, **Vite** und **Tailwind CSS**.

---

## Tech Stack

- **React 18** + **TypeScript** — typsicheres UI
- **Vite** — blitzschneller Dev-Server und optimierter Production Build
- **Tailwind CSS** — utility-first Styling ohne CSS-Bloat
- **shadcn/ui** — zugängliche, anpassbare UI-Komponenten
- **React Router** — clientseitiges Routing ohne Seitenreloads

---

## Was hier umgesetzt wurde

### Self-hosted Fonts
Google Fonts wurde bewusst **nicht** über `fonts.googleapis.com` geladen.
Stattdessen liegen alle `.woff2`-Dateien lokal im Repo.
→ Kein Datentransfer zur Google-Infrastruktur beim Seitenaufruf — DSGVO-konform.

### Deutsches Impressum & Datenschutz
Pflichtangaben nach **§ 5 DDG** (Impressum) und **DSGVO Art. 13** (Datenschutzerklärung) sind als eigene Routen (`/impressum`, `/datenschutz`) umgesetzt und aus dem Footer verlinkt (max. 2 Klicks erreichbar — gesetzliche Anforderung).

### SPA-Routing mit `.htaccess`
React Router nutzt die HTML5 History API (`BrowserRouter`). Damit ein direkter Aufruf von `/impressum` nach einem Browser-Refresh nicht mit einem Server-404 endet, liegt eine `.htaccess` im `public/`-Ordner, die alle Anfragen auf `index.html` umleitet.

### Preisangaben nach PAngV
Der angezeigte Preis enthält einen expliziten Hinweis gemäß **§ 19 UStG** (Kleinunternehmerregelung). Ohne diesen Hinweis ist die Preisangabe in Deutschland abmahnfähig.

### Schema.org LocalBusiness (JSON-LD)
Strukturierte Daten im `<head>` als `application/ld+json` — Google kann damit Name, Adresse, Telefon und Preis direkt in den Suchergebnissen anzeigen (Rich Results). Besonders wichtig für lokale Dienstleister.

### Open Graph & Twitter Cards
Vollständige OG-Tags (`og:title`, `og:description`, `og:url`, `og:image`, `og:locale`) sorgen dafür, dass beim Teilen auf WhatsApp, Facebook oder LinkedIn eine saubere Vorschau erscheint.

### Sitemap + robots.txt
`/sitemap.xml` listet alle Unterseiten auf — erleichtert Suchmaschinen das schnelle Crawlen. `robots.txt` verweist direkt auf die Sitemap.

### Logo als Inline-SVG-Komponente
Das Lotus-Logo ist kein Bild-Asset, sondern eine handgebaute React-Komponente (`LotusLogo.tsx`) mit rohen SVG-Pfaden. Vorteile: skaliert verlustfrei in jede Größe, erbt `currentColor` (Theme-aware), kein separater Netzwerk-Request und kein Flash of broken image.

### Schema.org-Typ `HealthAndBeautyBusiness`
Statt dem generischen `LocalBusiness` wird der semantisch passendere Typ `HealthAndBeautyBusiness` verwendet. Google kann den Eintrag dadurch gezielter in lokalen Suchen (`"Kinesiologie Hofheim"`) einordnen.


## Lizenz

Privates Kundenprojekt — kein Open Source.
