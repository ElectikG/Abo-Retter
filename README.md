# Abo-Retter

Eine Progressive Web App (PWA) zur Verwaltung von Abo-Testphasen. Trage deine laufenden Abonnements ein und lass dich 48 Stunden vor Ablauf der Testphase erinnern – per Kalender-Export oder Browser-Notification.

**Läuft 100 % lokal im Browser. Kein Backend, keine Cloud, keine Daten verlassen dein Gerät.**

---

## Features

- **Abo-Verwaltung** – Name, Kosten und Testphasen-Ablaufdatum eintragen
- **Kalender-Export** – `.ics`-Datei herunterladen, die Erinnerung 48h vor Ablauf in deinen Kalender importiert (kompatibel mit Google Calendar, Apple Calendar, Outlook)
- **Browser-Benachrichtigungen** – lokale Push-Notifications über die Web Notifications API, solange die App im Browser geöffnet ist
- **Status-Anzeige** – farbige Badges: Aktiv / Läuft bald ab / Abgelaufen
- **Offline-fähig** – PWA mit Service Worker, installierbar auf Desktop und Mobilgerät
- **Datenpersistenz** – alle Abos werden im `localStorage` des Browsers gespeichert

> **Hinweis zu Notifications:** Benachrichtigungen werden nur angezeigt, wenn die App im Browser geöffnet ist. Für zuverlässige Hintergrund-Notifications wäre ein Push-Server nötig.

---

## Tech-Stack

| | |
|---|---|
| Framework | React 18 + Vite 8 |
| Sprache | TypeScript |
| Styling | Tailwind CSS v4 |
| PWA | vite-plugin-pwa (Workbox) |
| Persistenz | localStorage |
| Notifications | Web Notifications API |

---

## Lokale Entwicklung

**Voraussetzungen:** Node.js 18+

```bash
# Abhängigkeiten installieren
npm install --legacy-peer-deps

# Dev-Server starten
npm run dev

# Produktions-Build erstellen
npm run build

# Build lokal vorschauen
npm run preview
```

---

## Deployment

Die App wird als statische PWA gebaut und kann auf jedem Static-Hosting-Dienst deployed werden.

### Netlify

```bash
npm run build
# dist/ Ordner auf Netlify deployen
```

Oder per Git-Integration: Repository verbinden, Build-Einstellungen werden automatisch aus `netlify.toml` gelesen.

### Manuell

Baue das Projekt mit `npm run build` und deploye den `dist/`-Ordner auf einen beliebigen Webserver oder CDN (Vercel, GitHub Pages, Cloudflare Pages, etc.).

---

## Projektstruktur

```
src/
├── components/
│   ├── SubscriptionForm.tsx   # Eingabeformular
│   ├── SubscriptionList.tsx   # Listenansicht
│   ├── SubscriptionCard.tsx   # Einzelne Abo-Karte
│   └── ToggleSwitch.tsx       # Barrierefreier Toggle
├── hooks/
│   ├── useSubscriptions.ts    # State + localStorage-CRUD
│   └── useNotifications.ts    # Web Notifications API
├── lib/
│   ├── storage.ts             # localStorage-Abstraktion
│   ├── icsGenerator.ts        # .ics-Datei-Generator (RFC 5545)
│   └── scheduler.ts           # Datums- und Status-Logik
└── types/
    └── index.ts               # Subscription-Typen
```

---

## Datenschutz

- Keine externen API-Calls
- Kein Tracking, keine Analytics
- Alle Daten verbleiben im Browser des Nutzers (`localStorage`)
- Der Service Worker cached ausschließlich App-Shell-Assets
