# Aufgabenliste

Stand 27. November 2026.

- [x] Grundarchitektur mit React, TypeScript, Vite, Tailwind CSS und React Router.
- [x] Dunkles Dokumentationslayout, Hellmodus, Tastaturnavigation, responsives Layout und dynamisch geladene Unterseiten.
- [x] Grundlagen zu Linux und Betriebssystemvergleich auf Deutsch.
- [x] 50 Distributionsprofile mit eigenen Installationsschritten, Statusbelegen, Systemdaten, Befehlen und Problemlösungen.
- [x] ArcoLinux als Archiv dokumentieren und auf gepflegte Alternativen verweisen.
- [x] ISO-Prüfung, USB-Medien, UEFI, Secure Boot, Partitionierung, Dual-Boot und Erststart mit technischen Diagrammen.
- [x] Mehr als 300 unterschiedliche Befehlsformen in 21 Kategorien mit Parametern, Beispielen, Filtern und Kopierfunktion.
- [x] Distributionsabhängige Paketverwaltung und Übersetzung zwischen Paketmanagern, einschließlich abweichender Systemmodelle.
- [x] Lokaler Terminal-Simulator mit Dateisystem, Verlauf, TAB, Profilen und automatisch ausgewerteten Aufgaben.
- [x] Distribution-Finder und Vergleich für bis zu vier Distributionen.
- [x] 23 Academy-Kapitel in drei Lernstufen mit Praxisaufgaben, Abschlussquiz und lokalem Fortschritt.
- [x] 14 Desktopumgebungen, Window-Manager und Compositoren mit Screenshots und Installationshinweisen.
- [x] Interaktiver Stammbaum mit 50 Profilverweisen, Verschieben, Zoom und Familienfilter.
- [x] Durchsuchbarer Troubleshooting-Bereich und Gaming-Leitfaden mit Distributionsauswahl.
- [x] Alphabetisches Lexikon mit mehr als 150 Begriffen und kontextbezogenen Verlinkungen.
- [x] Globale Volltextsuche mit Strg+K, Filter, Favoriten und zuletzt besuchte Seiten.
- [x] Medien- und Quellenverzeichnis mit Bildlizenzen und Überprüfungsstand.
- [x] TypeScript-Build und automatisierte Inhalts- und Funktionstests.
- [x] Navigationstest am gebauten Stand mit einem lokalen Browser-DOM für Suche, Filter, Kopieren, Favoriten, Simulator, Academy und Finder.

## Nachweise und redaktionelle Grenzen

- Bei RHEL, Raspberry Pi OS und BlackArch zeigen die Profile die offiziellen Markenquellen. Die Bilddateien der Marken werden mangels hinreichender Freigabe nicht lokal weitergegeben.
- Die Tabelle in `src/data/audit.json` protokolliert den URL-Abruf. Browserprüfungen von Quellenhostern und fehlgeschlagene automatische Abrufe erscheinen im Bereich **Quellen & Medien** und am jeweiligen Profil.
- Screenshots können eine ältere Ausgabe zeigen. Die Bildunterschriften dokumentieren die verwendete Ausgabe oder Herkunft.
- Installationsabläufe wurden anhand der Projektquellen redaktionell geprüft. Hardwareabhängige Installationen und Treiber wurden nicht auf allen physischen Geräten durchgeführt.
- Die Live-URL wurde im Cloud-Browser bis zur ChatGPT-Anmeldung geprüft. Die Interaktionstests liefen in einer lokalen Testumgebung gegen denselben Build.

## Prüfung der Überarbeitung

- Alle 50 Profile und 111 referenzierten lokalen Bilddateien sind vorhanden. Drei Distributionsprofile führen aus Lizenzgründen weiterhin nur die Logomarkenquelle.
- 549 eindeutige Shell-Beispiele aus Befehlsbibliothek und Profilen wurden mit `bash -n` geprüft. Dies deckt die Bash-Syntax ab. Laufzeitverhalten und Paketverfügbarkeit hängen von Distribution und Release ab.
- Vier tote Links zu Installations- und Befehlsdokumentation wurden durch erreichbare Referenzen ersetzt. Die Linkprüfung deckt die im Quellcode vorkommenden HTTP- und HTTPS-URLs ab. Serverfehler, Zugriffsprüfungen und Ratenlimits stehen im Abrufprotokoll.
