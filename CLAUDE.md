# Project Brief: Verbissinventur PWA — GitHub Deployment

## Ziel

Erstelle ein GitHub-Repository für die **Verbissinventur PWA** und deploye die App via **GitHub Pages**, damit sie auf Smartphones über eine öffentliche URL erreichbar ist.

## Projektstruktur (bereits vorhanden)

```
verbissinventur-app/
├── docs/                  ← GitHub Pages Source (FERTIG, NICHT VERÄNDERN)
│   ├── index.html         ← App Entry Point
│   ├── app.js             ← Komplette App-Logik (alle Daten inline)
│   ├── sw.js              ← Service Worker (Cache v2)
│   ├── manifest.json      ← PWA Manifest
│   ├── styles/
│   │   └── main.css       ← Alle Styles
│   ├── images/            ← 36 Referenzbilder
│   │   ├── beschattung/
│   │   ├── winterverbiss/
│   │   ├── sommerverbiss/
│   │   ├── messung/
│   │   ├── andere_schaeden/
│   │   └── logo/
│   ├── data/              ← JSON-Referenzdateien (nicht zur Laufzeit geladen)
│   └── i18n/              ← Übersetzungs-Referenzdateien (nicht zur Laufzeit geladen)
├── src/                   ← Source-Kopie (identisch mit docs/)
└── CLAUDE.md              ← Diese Datei
```

## Aufgaben (in dieser Reihenfolge)

### 1. Git-Repository initialisieren

```bash
cd verbissinventur-app
git init
```

### 2. .gitignore erstellen

```
.DS_Store
Thumbs.db
node_modules/
*.log
```

### 3. Initialen Commit erstellen

```bash
git add -A
git commit -m "Initial commit: Verbissinventur PWA - Bilingual DE/FR forest browsing inventory app"
```

### 4. GitHub-Repository erstellen und pushen

Erstelle ein **öffentliches** Repository mit dem Namen `verbissinventur` auf GitHub:

```bash
gh repo create verbissinventur --public --source=. --push
```

Falls `gh` nicht verfügbar ist, manuell:

```bash
git remote add origin https://github.com/<USERNAME>/verbissinventur.git
git branch -M main
git push -u origin main
```

### 5. GitHub Pages aktivieren

Via GitHub CLI:

```bash
gh api repos/<USERNAME>/verbissinventur/pages -X POST -f source.branch=main -f source.path=/docs
```

Oder manuell:
1. Gehe zu Repository → Settings → Pages
2. Source: **Deploy from a branch**
3. Branch: **main**, Folder: **/docs**
4. Save

### 6. Verify Deployment

Die App sollte nach 1–2 Minuten erreichbar sein unter:

```
https://<USERNAME>.github.io/verbissinventur/
```

## Wichtige Hinweise

- **KEINE Änderungen am Code in `docs/`** — die App ist fertig und getestet
- Die App funktioniert komplett **offline** dank Service Worker
- Alle Daten (Baumarten, Kantone, Codes, Übersetzungen) sind **inline in `app.js`** eingebettet — es gibt keine `fetch()`-Aufrufe für Datendateien
- Bildpfade werden automatisch über `getImageBase()` aufgelöst
- Die App ist eine **reine Client-Side PWA** — kein Backend nötig
- Nach dem ersten Laden auf dem Smartphone kann sie als **App zum Homescreen hinzugefügt** werden

## Technologie

- Vanilla JavaScript (ES5-kompatibel, kein Framework)
- IndexedDB für Offline-Datenpersistenz
- Service Worker für Caching
- CSS Custom Properties für Theming
- PWA Manifest für Install-Prompt

## App-Beschreibung (für GitHub Repo)

> Verbissinventur PWA — Mobile Webanwendung für die Jungwalderhebung (Verbissinventur) nach WSL-Methodik. Bilingual DE/FR. Offline-fähig mit IndexedDB-Speicherung und CSV/JSON-Export.
