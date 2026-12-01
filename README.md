# Linux Compendium

[![Tests und Build](https://github.com/cornyy3333/linux-compendium/actions/workflows/checks.yml/badge.svg)](https://github.com/cornyy3333/linux-compendium/actions/workflows/checks.yml)
[![GitHub Pages](https://github.com/cornyy3333/linux-compendium/actions/workflows/pages.yml/badge.svg)](https://github.com/cornyy3333/linux-compendium/actions/workflows/pages.yml)

Interaktives Linux-Handbuch mit 50 Distributionsprofilen, einer Befehlsbibliothek, Installationsanleitungen und Übungen. Die Website läuft statisch. Suche, Terminal und Lernfortschritt funktionieren im Browser.

**[Website öffnen](https://cornyy3333.github.io/linux-compendium/)** · [Distributionen](https://cornyy3333.github.io/linux-compendium/distributionen/) · [Terminal Playground](https://cornyy3333.github.io/linux-compendium/terminal/) · [Learning Roadmap](https://cornyy3333.github.io/linux-compendium/roadmap/)

[![Startseite des Linux Compendium mit Navigation, Themenübersicht und Command of the Day](docs/screenshots/overview.webp)](https://cornyy3333.github.io/linux-compendium/)

## Funktionen

| Bereich | Was du dort tun kannst |
| --- | --- |
| Distributionen | Profile nach Familie und Niveau filtern, bis zu drei aus dem Verzeichnis vergleichen oder mit Distro Roulette ein aktives Projekt entdecken. |
| Distribution Finder | Drei begründete Empfehlungen anhand von Hardware, Erfahrung, Desktop und Einsatzgebiet erhalten. |
| Terminal Playground | Befehle in einem virtuellen Dateisystem üben. Verlauf, Tab-Vervollständigung, Farbschemata und Aufgaben stehen direkt im Browser zur Verfügung. |
| Linux Academy und Learning Roadmap | Lektionen und Quiz bearbeiten und zehn Lernbereiche als erledigt markieren. |
| Linux History | Historische Ereignisse mit Quellen erkunden und im Stammbaum Distributionsbeziehungen nachvollziehen. |
| Befehlsbibliothek | Befehle nachschlagen und kopieren. Auf der Startseite wechselt der vorgestellte Befehl mit dem lokalen Kalenderdatum. |
| Command Palette | Mit **Strg+K** oder **Cmd+K** öffnen, mit Pfeiltasten auswählen und mit **Enter** öffnen. Die Suche toleriert einzelne Tippfehler und vertauschte Nachbarbuchstaben in Titelwörtern. |
| My Library | Favoriten, Verlauf, Lernfortschritt und abschaltbare Achievements lokal speichern. |

## Einblicke

| Distributionsverzeichnis | Terminal Playground |
| --- | --- |
| [![Distributionsverzeichnis mit Filtern, Distro Roulette und Vergleichsauswahl](docs/screenshots/distributions.webp)](docs/screenshots/distributions.webp) | [![Terminal Playground mit fastfetch-Ausgabe und Übungsaufgaben](docs/screenshots/terminal.webp)](docs/screenshots/terminal.webp) |
| [Distributionen entdecken](https://cornyy3333.github.io/linux-compendium/distributionen/) | [Befehle ausprobieren](https://cornyy3333.github.io/linux-compendium/terminal/) |

## Unter Linux starten

Vorausgesetzt werden Node.js 22.15 oder neuer aus der 22er-Reihe (alternativ Node.js 24 oder neuer) und npm. Nach dem Entpacken im Projektordner:

```sh
npm ci
npm run dev
```

Öffne `http://localhost:5173`. Vite zeigt die tatsächliche Adresse im Terminal an. Für die Linkprüfung wird zusätzlich `curl` mit Internetzugang benötigt.

```sh
npm test                     # Daten, Medien, Routen und Simulator prüfen
npm run check                # TypeScript prüfen
npm run build                # Produktion nach dist/ bauen
npm run preview              # Produktionsstand lokal öffnen
npm run check:links          # Quellen abrufen und audit.json aktualisieren
```

Der Produktionsbuild benötigt einen statischen Webserver. Suche, Favoriten, Verlauf und Lernfortschritt arbeiten clientseitig. Persönliche Einstellungen und Lernfortschritt werden im Local Storage des Browsers abgelegt. Die Anwendung benötigt weder einen App-Server noch API-Schlüssel. Der Terminal-Simulator arbeitet mit einem virtuellen Dateisystem.

## Projektstruktur

| Pfad | Inhalt |
| --- | --- |
| `src/pages/` | Handbuchseiten und interaktive Werkzeuge |
| `src/components/` | Gemeinsame Oberfläche, Suche und Quiz |
| `src/data/` | Profile, Befehle, Lernmaterial, Quellen und Mediennachweise |
| `src/styles.css` | Layout, Farben und Komponentenstile |
| `public/media/` | Mitgelieferte Logos und Screenshots |
| `scripts/` | Build, statische Einstiegspunkte, QS und Linkprüfung |
| `.github/workflows/checks.yml` | Tests und Build für Beiträge |
| `.github/workflows/pages.yml` | Build und Deployment für GitHub Pages |

## Abhängigkeiten

React und React DOM rendern die Oberfläche. React Router übernimmt die Navigation. Lucide liefert Bedienelement-Symbole. Inter und JetBrains Mono werden über Fontsource mitgebaut und lokal ausgeliefert. TypeScript, die Typdeklarationen, Vite, das React-Plug-in und Tailwind CSS mit seinem Vite-Plug-in werden beim Entwickeln und Bauen verwendet. Die aufgelösten Versionen stehen in `package-lock.json`.

## GitHub Pages

1. Wähle unter [Settings → Pages](https://github.com/cornyy3333/linux-compendium/settings/pages) bei **Build and deployment → Source** die Option **GitHub Actions**.
2. Starte den Workflow **GitHub Pages** unter **Actions** oder pushe nach `main`. Der Workflow verwendet den Veröffentlichungsunterpfad aus GitHub Pages und lädt `dist/` hoch.
3. Die URL steht nach erfolgreichem Deployment im Workflow-Lauf und in den Pages-Einstellungen.

Der Workflow **Checks** testet und baut das Projekt auch bei deaktiviertem Pages. Änderungen an `main` und Pull Requests lösen ihn aus.

Für einen manuellen Build unter einem Unterpfad, etwa auf einem eigenen Webserver:

```sh
npm run build -- --base /linux-compendium/
npm run preview -- --base /linux-compendium/
```

Der Build erzeugt HTML-Einstiegspunkte pro Detailroute. Links, Bilder und Skripte verwenden den gewählten Basispfad. Bei Veröffentlichung unter der Domainwurzel genügt `npm run build`.

## Quellen, Medien und Beiträge

Bildquellen, Lizenzen und Bearbeitungshinweise stehen in `src/data/media.ts` und auf der Seite **Quellen & Medien**. Für Bilder und Logos gelten die dort aufgeführten Lizenzen und Markenrichtlinien. Wo ein Logo nicht zur Weitergabe freigegeben ist, verweist das Profil auf die Markenquelle.

Bitte belege Änderungen an Distributionsprofilen oder Befehlen mit den offiziellen Projektquellen und führe vor einem Pull Request die Tests und den Build aus. Prüfe die im [Aufgabenprotokoll](AUFGABEN.md) dokumentierten Grenzen des Inhaltsaudits.

Für den Projektcode ist vor einer Open-Source-Veröffentlichung noch eine Lizenz durch den Rechteinhaber festzulegen.
