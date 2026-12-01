# Linux Compendium

Deutschsprachiges Linux-Handbuch mit 50 Distributionsprofilen, Installations- und USB-Anleitungen, Befehlsreferenz sowie interaktiver Suche und Vergleich. Die Academy, der Distributionsfinder, der Stammbaum und der Terminal-Simulator laufen lokal im Browser.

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
| `.github/workflows/pages.yml` | Build und Deployment für GitHub Pages |

## Abhängigkeiten

React und React DOM rendern die Oberfläche. React Router übernimmt die Navigation. Lucide liefert Bedienelement-Symbole. Inter und JetBrains Mono werden über Fontsource mitgebaut und lokal ausgeliefert. TypeScript, die Typdeklarationen, Vite, das React-Plug-in und Tailwind CSS mit seinem Vite-Plug-in werden beim Entwickeln und Bauen verwendet. Die aufgelösten Versionen stehen in `package-lock.json`.

## GitHub Pages

1. Lade den Inhalt des Projektordners in ein GitHub-Repository mit Branch `main`. Die versteckten Dateien und Verzeichnisse gehören dazu.
2. Wähle im Repository unter **Settings → Pages → Build and deployment** die Quelle **GitHub Actions**.
3. Starte den Workflow **GitHub Pages** unter **Actions** oder pushe nach `main`. Der Workflow liest den Veröffentlichungsunterpfad von GitHub und lädt `dist/` hoch.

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

## Interactive features

- The **Distribution Finder** includes desktop preference in its ranked recommendations. Select profiles in the distribution directory to open a shared comparison, or use **Distro Roulette** to discover an active project.
- The **Terminal Playground** supports command history, Tab completion, three color schemes and optional exercises. Its parser and virtual filesystem run in the browser, and every simulated session starts fresh.
- **Command of the Day** rotates using the browser’s local calendar date. Use **Ctrl+K** or **Cmd+K** to open the command palette and select a result with the arrow keys and Enter. Search accepts single-character typos and adjacent transpositions in title words.
- The **Learning Roadmap** links existing Academy chapters and command references. **Linux History** links each event to its source and connects to the existing interactive distribution family tree.
- **My Library** shows bookmarks, recently opened pages, Academy scores and roadmap progress. Its achievement switch controls local activity recording. The browser stores progress and preferences locally using the existing storage key plus a terminal color preference. The site sends no activity data to a server.
