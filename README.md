# Verbissinventur — Mobile PWA

[![App starten](https://img.shields.io/badge/%F0%9F%8C%B2%20App%20starten-Verbissinventur-brightgreen?style=for-the-badge&logoColor=white)](https://michaeljkahler.github.io/verbissinventur/)

> **[https://michaeljkahler.github.io/verbissinventur/](https://michaeljkahler.github.io/verbissinventur/)**
> Einfach Link auf dem Smartphone öffnen und als App installieren.

---

Mobile Progressive Web App (PWA) für die Verjüngungsinventur nach WSL-Methodik (Kupferschmid, rev. 1.3.2026, passend zu Film 2020).

**Zweisprachig:** Deutsch (DE) und Français (FR)

## Was macht die App?

Die App ersetzt die umständliche Excel-Vorlage auf dem Smartphone durch ein geführtes, touchfreundliches Aufnahmeformular mit integrierten Referenzbildern, Validierung und Datenexport.

### Features

- Geführte Step-by-Step Baumaufnahme mit 24 Baumarten
- Referenzbilder für Beschattung, Winter-/Sommerverbiss und Messanleitungen
- Offline-fähig (Service Worker, IndexedDB)
- CSV-Export (Excel-kompatibel, Semikolon, UTF-8-BOM) und JSON-Export
- Sprachumschalter DE/FR auf allen Screens
- PWA: Installierbar auf iOS und Android

## Technologie

- **Vanilla JavaScript** — kein Framework, kein Build-Step, kein npm
- **Mobile-first CSS** — optimiert für Smartphone-Bedienung im Feld
- **IndexedDB** — lokale Datenspeicherung, kein Server nötig
- **Service Worker** — Cache-First, vollständig offline nutzbar

## Setup & Nutzung

### Einfachste Variante: GitHub Pages

1. Repository klonen oder forken
2. GitHub Settings → Pages → Source: `main` branch, `/docs` Ordner
3. URL öffnen, als PWA installieren, offline nutzen

### Lokale Entwicklung

```bash
cd verbissinventur-app/src
python3 -m http.server 8080
# → http://localhost:8080
```

## Methodische Grundlage

- WSL-Methodik: A.D. Kupferschmid, Revision 1.3.2026
- Instruktionsfilm WSL 2020
- k-Baum-Methode: Max. 2 nächste Bäumchen pro Baumart × Höhenklasse im 5m-Suchradius
